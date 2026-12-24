(() => { // Bảng xếp hạng học tập Nexus (chỉ đọc)
const BASE='https://anime-f57e6-default-rtdb.asia-southeast1.firebasedatabase.app/rooms/nhom1/';
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
const btn=el('button');btn.innerHTML=boIcon('trophy')+'<span>BXH</span>';btn.id='btnRank';btn.type='button';
const more=document.getElementById('btnMore');more.parentNode.insertBefore(btn,more);
const panel=el('div','hidden');panel.id='rankPanel';
const head=el('div','rk-head'),close=el('button'),body=el('div','rk-body');
const title=el('b');title.innerHTML=boIcon('trophy')+' Xếp hạng học tập';close.innerHTML=boIcon('close');head.append(title,close);panel.append(head,body);document.body.append(panel);
const get=p=>fetch(BASE+p+'.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();});
const fmt=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+'g '+m+'p':m+' phút';};
let timer,busy=false;
function draw(members,presence){
 const top=Object.keys(members).map(id=>Object.assign({id},members[id]))
  .filter(m=>!m.adm&&!m.hidden&&!m.hideTop&&m.studySec>0)
  .sort((a,b)=>b.studySec-a.studySec).slice(0,30);
 body.textContent='';
 if(!top.length)body.append(el('p','','Chưa có ai trên bảng.'));
 top.forEach((m,i)=>{
  const row=el('div','rk-row'),p=presence[m.id],on=p&&p.online===true&&Date.now()-p.lastSeen<15000;
  row.append(el('span','rk-no'+(i<3?' top'+(i+1):''),String(i+1)),el('span','rk-name'+(on?' on':''),m.name||'Ẩn danh'),el('span','',m.hideTime?'Ẩn giờ':fmt(m.studySec)));
  body.append(row);
 });
}
function load(){
 if(busy)return;busy=true;
 Promise.all([get('nexusMembers'),get('presence').catch(()=>null)])
  .then(([m,p])=>draw(m||{},p||{}))
  .catch(()=>{body.textContent='Không tải được bảng xếp hạng. Kiểm tra mạng rồi mở lại.';})
  .then(()=>{busy=false;});
}
function show(on){
 panel.classList.toggle('hidden',!on);clearInterval(timer);
 if(on){if(!body.childElementCount)body.textContent='Đang tải...';load();timer=setInterval(load,60000);}
}
btn.onclick=()=>show(panel.classList.contains('hidden'));
close.onclick=()=>show(false);
})();
