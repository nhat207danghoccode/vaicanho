(() => {
  "use strict";
  const script = document.currentScript;
  const site = "vaicanho";
  // Quản lý thiết bị chạy hoàn toàn trên Firebase Realtime Database "anime-f57e6" (databaseURL lấy từ tn.html).
  // Worker chỉ còn dùng cho đăng nhập admin, không còn được tracker gọi.
  // Cấu trúc dữ liệu dùng chung với trang admin (locketgold/index.html):
  //   deviceControl/devices/{id}/sites/{site}     = { lastSeen, browser, os, device }  <- tracker ghi mỗi 30 giây
  //   deviceControl/commands/{id}/kicks/{site}    = { until, at }                      <- admin ghi, tracker đọc
  //   deviceControl/commands/{id}/bans/{all|site} = { until, at }   (until = 0: chặn vĩnh viễn)
  const FB_ROOT = "https://anime-f57e6-default-rtdb.asia-southeast1.firebasedatabase.app/deviceControl";
  if (!["vaicanho","tkbtest"].includes(site)) return;
  const KEY = "nhat_device_control_id";
  let id = localStorage.getItem(KEY);
  if (!id || !/^[a-f0-9-]{32,64}$/i.test(id)) {
    id = crypto.randomUUID ? crypto.randomUUID() : Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,"0")).join("");
    localStorage.setItem(KEY,id);
  }
  function browserName() {
    const u=navigator.userAgent;
    if (/Edg\//.test(u)) return "Edge";
    if (/OPR\//.test(u)) return "Opera";
    if (/Chrome\//.test(u)) return "Chrome";
    if (/Firefox\//.test(u)) return "Firefox";
    if (/Safari\//.test(u)) return "Safari";
    return "Trình duyệt khác";
  }
  function osName() {
    const u=navigator.userAgent;
    if (/Windows/.test(u)) return "Windows";
    if (/Android/.test(u)) return "Android";
    if (/iPhone|iPad|iPod/.test(u)) return "iOS";
    if (/Mac OS/.test(u)) return "macOS";
    if (/Linux/.test(u)) return "Linux";
    return "Khác";
  }
  let blocked=false, timer=null;
  function showBlock(reason,until) {
    if (blocked) return;
    blocked=true;
    const overlay=document.createElement("div");
    overlay.id="nhat-device-control-overlay";
    Object.assign(overlay.style,{position:"fixed",inset:"0",zIndex:"2147483647",background:"#080d19",color:"#fff",display:"grid",placeItems:"center",padding:"24px",font:"16px/1.6 system-ui",textAlign:"center"});
    const box=document.createElement("div");
    box.style.maxWidth="440px";
    const title=document.createElement("h2");
    title.textContent=reason==="banned"?"Thiết bị đã bị chặn":"Phiên truy cập đã bị kick";
    const msg=document.createElement("p");
    msg.textContent=reason==="banned"?(until===0?"Thiết bị này bị chặn truy cập website.":"Thiết bị này tạm thời bị chặn truy cập."):"Quản trị viên đã kết thúc phiên truy cập. Vui lòng thử lại sau.";
    const note=document.createElement("small");
    note.textContent="Mã thiết bị: "+id;
    box.append(title,msg,note); overlay.append(box); document.body.append(overlay);
    if (until>0) {
      const remain=Math.max(1,Math.ceil((until-Date.now())/1000));
      const countdown=document.createElement("p"); box.append(countdown);
      let left=remain; countdown.textContent="Thử lại sau "+left+" giây";
      const t=setInterval(()=>{left--;countdown.textContent=left>0?"Thử lại sau "+left+" giây":"Đang tải lại…";if(left<=0){clearInterval(t);location.reload();}},1000);
    }
  }
  let fbWarned=false;
  function fbWarn(status) { if (!fbWarned) { fbWarned=true; console.warn("Firebase bị từ chối (HTTP "+status+"). Kiểm tra rules của nhánh deviceControl."); } }
  async function fbWriteActivity() {
    const r=await fetch(FB_ROOT+"/devices/"+id+"/sites/"+site+".json",{method:"PATCH",body:JSON.stringify({lastSeen:{".sv":"timestamp"},browser:browserName(),os:osName(),device:/Mobile|Android|iPhone/i.test(navigator.userAgent)?"Mobile":"Desktop"}),cache:"no-store"});
    if (!r.ok) fbWarn(r.status);
  }
  // undefined: đọc lỗi | null: chưa có lệnh | object: {bans:{...},kicks:{...}}
  async function fbReadCommands() {
    const r=await fetch(FB_ROOT+"/commands/"+id+".json",{cache:"no-store"});
    if (!r.ok) { fbWarn(r.status); return undefined; }
    return await r.json();
  }
  function commandState(c) {
    const now=Date.now();
    if (c && c.bans) for (const ban of [c.bans.all,c.bans[site]]) {
      if (ban && typeof ban==="object") { const u=Number(ban.until); if (u===0 || u>now) return {blocked:true,reason:"banned",until:u}; }
    }
    const kick=c && c.kicks && c.kicks[site];
    if (kick && Number(kick.until)>now) return {blocked:true,reason:"kicked",until:Number(kick.until)};
    return {blocked:false};
  }
  let running=false;
  async function check() {
    if (running) return;
    running=true;
    try {
      await fbWriteActivity().catch(()=>{});
      const c=await fbReadCommands();
      if (c===undefined) return;
      const s=commandState(c);
      if (s.blocked) showBlock(s.reason,s.until||0);
    } catch {} finally { running=false; }
  }
  function start() { check(); timer=setInterval(check,30000); }
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded",start,{once:true}); else start();
})();