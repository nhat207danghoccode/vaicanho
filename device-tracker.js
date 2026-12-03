(() => {
  "use strict";
  const script = document.currentScript;
  const site = "vaicanho";
  const API = "https://nhatdnsloket.nhatnguyenphi2k7.workers.dev";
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
  async function check() {
    try {
      const r=await fetch(API+"/api/device/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({site,id,browser:browserName(),os:osName(),device:/Mobile|Android|iPhone/i.test(navigator.userAgent)?"Mobile":"Desktop"}),cache:"no-store"});
      if (!r.ok) return;
      const d=await r.json();
      if (!d.allowed) showBlock(d.reason,d.until||0);
    } catch {}
  }
  function start() { check(); timer=setInterval(check,30000); }
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded",start,{once:true}); else start();
})();