(()=>{ // Bear: đồng hồ học, báo top 3, giao diện BXH, ADM xoá sạch Firebase
const ROOT='https://anime-f57e6-default-rtdb.asia-southeast1.firebasedatabase.app/',BASE=ROOT+'rooms/nhom1/';
const ls=k=>{try{return localStorage.getItem(k)||''}catch(e){return''}};
let session=null;try{session=JSON.parse(ls('lumi_session'))}catch(e){}
const uid=window.lumiGid?lumiGid():ls('classroom_uid');
const json=u=>fetch(u,{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()});
const fmt=s=>Math.floor(s/3600)+'g '+Math.floor(s%3600/60)+'p';
const hms=s=>[s/3600,s%3600/60,s%60].map(x=>String(Math.floor(x)).padStart(2,'0')).join(':');

/* đồng hồ */
const clock=document.createElement('div');clock.id='studyClock';document.body.append(clock);
let here=0,total=null,live=0;
setInterval(()=>{if(!document.hidden)here++;clock.innerHTML='⏱ <b>'+hms(here)+'</b><small>'+(total===null?'':'Tổng '+fmt(total)+' · ')+live+' đang học</small>'},1000);

/* báo top 3 */
const queue=[];let showing=false,prev=null;
function banner(t){queue.push(t);next()}
function next(){if(showing||!queue.length)return;showing=true;const d=document.createElement('div');d.id='topBanner';d.textContent=queue.shift();document.body.append(d);setTimeout(()=>{d.remove();showing=false;next()},4500)}
async function poll(){
  if(document.hidden)return;
  try{
    const [m,p]=await Promise.all([json(BASE+'nexusMembers.json'),json(BASE+'presence.json').catch(()=>null)]);
    const all=m||{};total=all[uid]?Number(all[uid].studySec)||0:null;
    live=Object.values(p||{}).filter(x=>x&&x.online===true&&Date.now()-x.lastSeen<15000).length;
    const top=Object.keys(all).filter(i=>{const x=all[i];return x&&!x.adm&&!x.hidden&&!x.hideTop&&x.studySec>0}).sort((a,b)=>all[b].studySec-all[a].studySec||a.localeCompare(b)).slice(0,3);
    if(prev){
      top.forEach((id,i)=>{const o=prev.indexOf(id);if(o<0||o>i)banner(id===uid?'🏆 Bạn đã lên top '+(i+1)+'!':'🏆 '+(all[id].name||'Ẩn danh')+' vừa lên top '+(i+1)+'!')});
      if(prev.includes(uid)&&!top.includes(uid))banner('💔 Bạn đã rớt khỏi top 3');
    }
    prev=top;
  }catch(e){}
}
poll();setInterval(poll,15000);

/* xoá sạch Firebase (chỉ hiện trong Menu ADM) */
async function wipe(btn){
  if(prompt('Xoá TOÀN BỘ dữ liệu Firebase của mọi người, không hoàn tác được.\nGõ XOA HET để tiếp tục:')!=='XOA HET')return;
  btn.disabled=true;btn.textContent='Đang sao lưu…';
  try{
    const all=await json(ROOT+'.json').catch(async()=>({rooms:{nhom1:await json(BASE.slice(0,-1)+'.json')}}));
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(all)],{type:'application/json'}));a.download='firebase-sao-luu-'+Date.now()+'.json';a.click();
    if(!confirm('Đã tải file sao lưu. Kiểm tra file xong bấm OK để xoá.')){btn.disabled=false;btn.textContent='Reset toàn bộ Firebase';return}
    btn.textContent='Đang xoá…';
    const del=u=>fetch(u,{method:'DELETE'}).then(r=>r.ok);
    if(!await del(ROOT+'.json')){
      const room=(all&&all.rooms&&all.rooms.nhom1)||{};
      const res=await Promise.all(Object.keys(room).map(k=>del(BASE+encodeURIComponent(k)+'.json')));
      alert('Rules không cho xoá ở gốc. Đã xoá '+res.filter(Boolean).length+'/'+res.length+' mục trong phòng nhom1; dữ liệu ngoài phòng này còn nguyên.');
    }else alert('Đã xoá sạch.');
    location.reload();
  }catch(e){alert('Không sao lưu được nên chưa xoá gì.');btn.disabled=false;btn.textContent='Reset toàn bộ Firebase'}
}
new MutationObserver(()=>{const box=document.querySelector('#rankPanel .rk-adm');if(box&&!box.querySelector('.rk-wipe')){const b=document.createElement('button');b.type='button';b.className='rk-wipe';b.textContent='Reset toàn bộ Firebase';b.onclick=()=>wipe(b);box.append(b)}
  const t=document.querySelector('#rankPanel .rk-head b');if(t&&!t.dataset.x){t.dataset.x=1;t.textContent='🏆 Xếp hạng học tập'}}).observe(document.body,{childList:true,subtree:true});
})();
