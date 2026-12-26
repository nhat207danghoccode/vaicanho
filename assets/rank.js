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
let timer,busy=false,view='board',all={},online={},ticks={},topIds=[];
const nav=el('div','rk-nav');panel.insertBefore(nav,body);
let session=null,me=null;try{session=JSON.parse(localStorage.getItem('lumi_session'));me=window.lumiGid?lumiGid():localStorage.getItem('classroom_uid');}catch(e){}
const isAdm=!!(session&&!session.guest&&(session.admin===true||session.key==='admin'));
const enc=k=>encodeURIComponent(k).replace(/\./g,'%2E');
function ticked(id){ // top 3, được ADM cấp, hoặc tài khoản đã gắn có tích
 const m=all[id]||{};
 const own=i=>topIds.includes(i)||!!ticks[enc('nx~'+i)];
 return !!m.adm||own(id)||!!(m.lk&&(ticks[enc(m.lk)]||Object.keys(all).some(i=>all[i]&&all[i].lk===m.lk&&own(i))));
}
const send=(path,data)=>fetch(BASE+path+'.json',{method:'PATCH',body:JSON.stringify(data)}).then(r=>{if(!r.ok)throw new Error(r.status);});
const day=back=>new Date(Date.now()+7*36e5-back*864e5).toISOString().slice(0,10); // giờ VN
const okImg=a=>typeof a==='string'&&/^(data:image\/|https:\/\/)/.test(a);
function catKey(m){return m.adm?'admin':m.lk||(m.id===me&&session&&!session.guest&&session.key)||m.id||m.name;}
function avatar(m){
 const a=el('span','rk-ava',(m.name||'?').trim().charAt(0).toUpperCase());a.style.background=m.color||'#aab';
 const src=okImg(m.avatar)?m.avatar:window.lumiCat&&lumiCat(catKey(m));
 if(okImg(src)){const img=el('img');img.alt='';img.src=src;img.onerror=()=>img.remove();a.append(img);}
 return a;
}
// ----- tên và ảnh của mình -----
const ls=k=>{try{return localStorage.getItem(k)||'';}catch(e){return '';}};
const keep=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
const myName=()=>ls('chat_name').trim()||(all[me]&&all[me].name)||'Khách-'+String(me).slice(-6);
function saveMe(data){
 if(isAdm){saveAdm(data).then(load).catch(()=>alert('Không lưu được, thử lại nhé.'));return;}
 all[me]=Object.assign({},all[me],data);render();
 send('nexusMembers/'+me,Object.assign({uid:me},data)).then(load).catch(()=>alert('Không lưu được, thử lại nhé.'));
}
function rename(){
 const name=(prompt('Tên mới (tối đa 20 ký tự):',myName())||'').trim().slice(0,20);
 if(!name)return;
 if(!isAdm&&/admin|nhat adm|adm web|nhật npc|nhat npc/i.test(name)){alert('Tên này dành cho ADM.');return;}
 ['chat_name','lumi_nexus_shared_name'].forEach(k=>keep(k,name));keep('chat_name_user_set','1');
 send('presence/'+me,{uid:me,name}).catch(()=>{});saveMe({name});
}
function pickAvatar(){if(window.lumiPickAvatar)lumiPickAvatar(v=>{keep('shared_avatar',v);saveMe({avatar:v||null});});}
function meBar(members){
 const m=Object.assign({},members[me],{id:me,name:myName()});
 const bar=el('div','rk-me'),pic=el('button','rk-mepic'),edit=el('button','rk-edit','Đổi tên'),photo=el('button','rk-edit','Đổi ảnh');
 pic.type=edit.type=photo.type='button';pic.title='Đổi ảnh';pic.append(avatar(m));
 pic.onclick=photo.onclick=pickAvatar;edit.onclick=rename;
 bar.append(pic,el('span','rk-name',m.name),edit,photo);return bar;
}
function framed(m,i){const w=el('span','rk-frame');w.append(avatar(m));
 try{w.insertAdjacentHTML('beforeend',window.boFrame(m,i));}catch(e){}return w;}
function streak(all,m){ // chuỗi ngày, gộp các máy chung một tài khoản
 const rows=m.lk?Object.values(all).filter(x=>x&&!x.adm&&x.lk===m.lk):[m];
 const n=Math.max(0,...rows.map(x=>x.lastDay===day(0)||x.lastDay===day(1)?Number(x.streak)||0:0));
 return flame(n,rows.some(x=>x.lastDay===day(0)));
}
function flame(n,lit){ // màu lửa theo mốc chuỗi, giống Nexus
 const t=n>=100?6:n>=60?5:n>=30?4:n>=14?3:n>=7?2:n>=3?1:0;
 const s=el('span','rk-fire f'+t+(lit?'':' off'));s.title='Chuỗi '+n+' ngày';s.append(el('i'),String(n));return s;
}
const SHARED=['name','avatar','color','customFrame'];
const admRows=members=>Object.values(members).filter(x=>x&&x.adm===true).sort((a,b)=>(b.profileAt||0)-(a.profileAt||0)||(b.lastSeen||0)-(a.lastSeen||0));
function unify(){
 if(isAdm&&me&&!(all[me]&&all[me].adm)&&admRows(all).length){ // máy ADM mới: nhập vào chung
  all[me]=Object.assign({},all[me],{adm:true,uid:me});send('nexusMembers/'+me,{adm:true,uid:me}).catch(()=>{});}
 const rows=admRows(all);if(!rows.length)return;
 const top=rows[0];
 SHARED.forEach(k=>{const v=top.profileAt?top[k]:(rows.find(x=>x[k])||{})[k];
  rows.forEach(x=>{if(v==null)delete x[k];else x[k]=v;});});
 if(isAdm){if(rows[0].name)['chat_name','lumi_nexus_shared_name'].forEach(k=>keep(k,rows[0].name));if(rows[0].avatar)keep('shared_avatar',rows[0].avatar);}
}
function saveAdm(data){ // ghi hồ sơ ADM cho mọi máy, máy chưa có đủ trường cũng được chép sang
 const cur=admRows(all)[0]||{},full={profileAt:Date.now()};
 SHARED.forEach(k=>full[k]=k in data?data[k]:cur[k]??null);
 const ids=new Set(Object.keys(all).filter(i=>all[i]&&all[i].adm===true).concat(me));
 ids.forEach(i=>all[i]=Object.assign({},all[i],full,{adm:true}));render();
 return Promise.all([...ids].map(i=>send('nexusMembers/'+i,Object.assign({adm:true},full,data))));
}
function adCard(members){ // thẻ ADM, gộp mọi máy ADM làm một
 const rows=admRows(members);
 if(!rows.length)return null;
 const days=rows.map(x=>Number(x.admStreak)).filter(Number.isFinite);
 const custom=rows[0].profileAt?rows[0]:rows.find(x=>x.customFrame);
 const m={adm:true,id:'admin',name:rows[0].name||'ADM',color:rows[0].color,avatar:(rows.find(x=>okImg(x.avatar))||{}).avatar,customFrame:!rows[0].profileAt&&rows.some(x=>x.customFrame==='off')?'off':custom&&custom.customFrame};
 const c=el('div','rk-adcard'),info=el('div','rk-adinfo'),name=el('b','',m.name),tick=el('i','rk-tick'),sub=el('small');
 tick.innerHTML=boIcon('check');name.append(tick);sub.append(flame(days.length?Math.max(...days):999,true),'Quản trị viên');
 info.append(name,sub);c.append(framed(m,0),info,el('span','rk-adtag','ADM'));return c;
}
window.boAdCard=adCard;
function draw(members,presence){
 const top=Object.keys(members).map(id=>Object.assign({id},members[id]))
  .filter(m=>!m.adm&&!m.hidden&&!m.hideTop&&m.studySec>0)
  .sort((a,b)=>b.studySec-a.studySec||a.id.localeCompare(b.id)).slice(0,30);
 const time=m=>m.hideTime?'Ẩn giờ':fmt(m.studySec);
 const name=m=>{const p=presence[m.id],on=p&&p.online===true&&Date.now()-p.lastSeen<15000;const n=el('span','rk-name'+(on?' on':''),m.name||'Ẩn danh');
  if(ticked(m.id)){const v=el('i','rk-tick');v.innerHTML=boIcon('check');n.append(v);}return n;};
 topIds=top.slice(0,3).map(m=>m.id);if(view!=='board')return;
 const scroll=body.scrollTop;body.textContent='';
 body.append(meBar(members));
 const ad=adCard(members);if(ad)body.append(ad);
 if(!top.length){body.append(el('p','','Chưa có ai trên bảng.'));return;}
 const mine=top.findIndex(m=>m.id===me);
 if(mine>=0){const up=top[mine-1];body.append(el('div','rk-mine','Bạn đang hạng '+(mine+1)+(up&&!up.hideTime?' · học thêm '+fmt(up.studySec-top[mine].studySec+60)+' để vượt hạng '+mine:'')));}
 const podium=el('div','rk-podium');
 [1,0,2].forEach(i=>{const m=top[i],c=el('div','rk-pod p'+(i+1));
  if(m)c.append(framed(m,i),el('span','rk-no top'+(i+1),String(i+1)),name(m),el('small','',time(m)),streak(members,m));
  else c.append(el('small','','Còn trống'));
  podium.append(c);});
 body.append(podium);
 top.slice(3).forEach((m,i)=>{const row=el('div','rk-row'+(m.id===me?' me':''));
  row.append(el('span','rk-no',String(i+4)),framed(m,i+3),name(m),streak(members,m),el('span','rk-time',time(m)));body.append(row);});
 body.scrollTop=scroll;
}
function load(){
 if(busy)return;busy=true;
 Promise.all([get('nexusMembers'),get('presence').catch(()=>null),get('nexusStats/ticks').catch(()=>null)])
  .then(([m,p,t])=>{all=m||{};online=p||{};ticks=t||{};unify();render();})
  .catch(()=>{body.textContent='Không tải được bảng xếp hạng. Kiểm tra mạng rồi mở lại.';})
  .then(()=>{busy=false;});
}
function show(on){
 panel.classList.toggle('hidden',!on);window.boPause=on;clearInterval(timer);
 if(on){if(!body.childElementCount)body.textContent='Đang tải...';load();timer=setInterval(load,60000);}
}
function render(){if(window.boAdShow)window.boAdShow(all);if(view==='board')draw(all,online);else views[view]();}
const views={};
function tab(key,label){const b=el('button',key===view?'active':'',label);b.onclick=()=>{view=key;[...nav.children].forEach(x=>x.classList.toggle('active',x===b));body.scrollTop=0;body.textContent='';render();};nav.append(b);}
tab('board','Bảng');tab('quests','Nhiệm vụ');tab('frames','Tủ khung');if(isAdm)tab('adm','Menu ADM');

// ----- tủ khung -----
// chỉ vẽ khung đang nhìn thấy: vẽ cả trăm SVG động cùng lúc làm điện thoại hết RAM và tự tải lại trang
const lazy=window.IntersectionObserver&&new IntersectionObserver(list=>list.forEach(e=>{const f=e.target,s=f.querySelector('.fx');
 if(e.isIntersecting){if(!s)f.insertAdjacentHTML('beforeend',boFrameSvg(f.dataset.k));}else if(s)s.remove();}),{rootMargin:'80px'});
const putFrame=(f,key)=>{if(!lazy)return f.insertAdjacentHTML('beforeend',boFrameSvg(key));f.dataset.k=key;lazy.observe(f);};
const preview=(key,label,cur,fn)=>{const b=el('button','rk-choice'+(cur?' active':'')),f=el('span','rk-frame');f.append(el('span','rk-ava',''));
 if(key)putFrame(f,key);b.append(f,el('small','',label));b.onclick=fn;return b;};
const run=(p,msg)=>p.then(()=>{alertLine=msg;load();}).catch(()=>{alertLine='Không lưu được, kiểm tra quyền Firebase.';render();});
let alertLine='';
// ----- nhiệm vụ + tủ khung (cùng mốc và phần thưởng với Nexus cũ) -----
const KEYS=Object.keys(boCatalog),groupOf=k=>boCatalog[k][4]||'Lấp lánh';
const thisWeek=()=>{const d=new Date(Date.now()+7*36e5);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);return d.toISOString().slice(0,10);};
const QUESTS=[];
{const G=g=>KEYS.filter(k=>groupOf(k)===g),take=(l,n,i)=>l.slice(Math.floor(i*l.length/n),Math.floor((i+1)*l.length/n));
 const ladder=(type,marks,label,group)=>marks.forEach((v,i)=>QUESTS.push({id:type+v,type,v,label:label(v),rewards:take(G(group),marks.length,i)}));
 ladder('hour',[1,3,6],v=>'Học tổng cộng '+v+' giờ','Tai thú');
 ladder('hour',[10],v=>'Học tổng cộng '+v+' giờ','Thú xinh');
 ladder('streak',[3,5],v=>'Giữ chuỗi '+v+' ngày','Đồ ngọt');
 ladder('streak',[7],v=>'Giữ chuỗi '+v+' ngày','Hoa lá');
 ladder('week',[5,10],v=>'Học '+v+' giờ trong tuần','Mạng nhện');
 const used=new Set(QUESTS.flatMap(q=>q.rewards)),left=KEYS.filter(k=>!used.has(k)),legend=left.filter(k=>['Huyền thoại','Cao cấp'].includes(groupOf(k))),rest=left.filter(k=>!legend.includes(k)),hard=['hour10','week10','streak7'].map(id=>QUESTS.find(q=>q.id===id));
 legend.forEach((k,i)=>hard[i%hard.length].rewards.push(k));
 rest.forEach((k,i)=>QUESTS[Math.floor(i*QUESTS.length/rest.length)].rewards.push(k));}
const mineM=()=>all[me]||{};
const owned=()=>new Set(isAdm?KEYS:Object.keys(mineM().frames||{}).concat(mineM().customFrame||[]).filter(k=>boCatalog.hasOwnProperty(k)));
const myStreak=()=>{const m=mineM(),rows=m.lk?Object.values(all).filter(x=>x&&!x.adm&&x.lk===m.lk):[m];return Math.max(0,...rows.map(x=>x.lastDay===day(0)||x.lastDay===day(1)?Number(x.streak)||0:0));};
function state(q){
 const m=mineM(),have=owned(),claimed=q.rewards.every(k=>have.has(k));
 const cur=q.type==='hour'?(Number(m.studySec)||0)/3600:q.type==='week'?(m.week===thisWeek()?Number(m.weekSec)||0:0)/3600:myStreak();
 return {claimed,ready:!claimed&&cur>=q.v,pct:claimed?100:Math.min(100,cur/q.v*100),text:q.type==='streak'?Math.min(Math.floor(cur),q.v)+'/'+q.v+' ngày':Math.min(cur,q.v).toFixed(1)+'/'+q.v+' giờ'};
}
const frameIcon=key=>{const f=el('span','rk-frame');f.append(el('span','rk-ava',''));if(key)putFrame(f,key);return f;};
const noProfile=()=>{if(all[me])return false;body.append(el('p','','Máy này chưa có hồ sơ Nexus. Vào trang trắc nghiệm một lần rồi mở lại.'));return true;};
let saving=false;
function savePatch(patch,msg){
 if(saving)return;saving=true;
 const ids=isAdm?Object.keys(all).filter(i=>all[i]&&all[i].adm===true):[];
 run(Promise.all((ids.length?ids:[me]).map(i=>send('nexusMembers/'+i,patch))),msg).then(()=>{saving=false;});
}
views.quests=()=>{
 const top=body.scrollTop;body.textContent='';
 if(noProfile())return;
 if(alertLine)body.append(el('p','',alertLine));
 const order=s=>s.ready?0:s.claimed?2:1;
 QUESTS.map(q=>({q,s:state(q)})).sort((a,b)=>order(a.s)-order(b.s)).forEach(({q,s})=>{
  const box=el('div','rk-quest'+(s.ready?' ready':'')),row=el('div','rk-qrow'),info=el('div'),bar=el('div','rk-qbar'),fill=el('i'),rw=el('div','rk-qrw');
  info.append(el('b','',q.label),el('small','',(s.claimed?'Đã nhận':s.text)+' · thưởng '+q.rewards.length+' khung'));
  const b=el('button','',s.claimed?'✓':'Nhận');b.type='button';b.disabled=!s.ready;
  b.onclick=()=>{b.disabled=true;savePatch(Object.fromEntries(q.rewards.map(k=>['frames/'+k,true])),'🎉 Đã nhận '+q.rewards.length+' khung, mở Tủ khung để dùng.');};
  row.append(info,b);fill.style.width=s.pct+'%';bar.append(fill);
  q.rewards.forEach(k=>{const f=frameIcon(k);f.title=boCatalog[k][0];rw.append(f);});
  box.append(row,bar,rw);body.append(box);
 });
 body.scrollTop=top;
};
views.frames=()=>{
 const top=body.scrollTop;body.textContent='';
 if(noProfile())return;
 const m=mineM(),have=owned();
 const wear=k=>{if(isAdm)return run(saveAdm({customFrame:k}),'Đã đổi khung.');const patch={customFrame:k};if(!isAdm&&boCatalog.hasOwnProperty(m.customFrame))patch['frames/'+m.customFrame]=true;savePatch(patch,'Đã đổi khung.');};
 const grid=el('div','rk-grid');
 grid.append(preview('','Mặc định',!m.customFrame,()=>wear(null)),preview('','Tắt khung',m.customFrame==='off',()=>wear('off')));
 let group='';
 KEYS.forEach(k=>{
  if(groupOf(k)!==group)grid.append(el('div','rk-group',group=groupOf(k)));
  const has=have.has(k),b=preview(k,boCatalog[k][0],m.customFrame===k,()=>{if(has)wear(k);});
  if(!has){b.classList.add('locked');b.disabled=true;b.append(el('span','rk-lock','🔒'));}
  grid.append(b);
 });
 body.append(el('p','',alertLine||'Bạn có '+have.size+'/'+KEYS.length+' khung. Khung khoá mở bằng nhiệm vụ.'),grid);
 body.scrollTop=top;
};

// ----- menu ADM -----
let who='';
views.adm=()=>{
 if(body.querySelector('.rk-adm')&&body.contains(document.activeElement)&&/INPUT|SELECT/.test(document.activeElement.tagName))return; // đang nhập thì không vẽ lại
 body.textContent='';
 const box=el('div','rk-adm'),sel=el('select');
 Object.keys(all).filter(id=>all[id]&&!all[id].adm).sort((a,b)=>String(all[a].name).localeCompare(String(all[b].name))).forEach(id=>{const o=el('option','',(all[id].name||'Ẩn danh')+(all[id].hidden?' (đã ẩn)':''));o.value=id;sel.append(o);});
 if(all[who])sel.value=who;who=sel.value;const m=all[who];
 if(!m){body.append(el('p','','Chưa có thành viên.'));return;}
 sel.onchange=()=>{who=sel.value;alertLine='';sel.blur();views.adm();};
 const act=(label,fn)=>{const b=el('button','',label);b.onclick=()=>{b.blur();fn();};return b;};
 const line=(...x)=>{const d=el('div','rk-line');d.append(...x);box.append(d);};
 const input=ph=>{const i=el('input');i.type='number';i.min='0';i.placeholder=ph;return i;};
 const patch=(data,msg)=>run(send('nexusMembers/'+who,data),msg);
 const hours=input('Số giờ'),days=input('Số ngày');
 const val=i=>{const v=parseFloat(i.value);if(v>=0)return v;alertLine='Nhập số trước đã.';i.blur();views.adm();return null;};
 const time=mode=>{const h=val(hours);if(h===null)return;const s=Math.round(h*3600);
  patch({studySec:mode==='add'?{'.sv':{increment:s}}:mode==='sub'?Math.max(0,(m.studySec||0)-s):s},'Đã cập nhật giờ học.');};
 const fire=add=>{const d=val(days);if(d===null)return;patch({streak:Math.min(9999,Math.round(add?(Number(m.streak)||0)+d:d)),lastDay:day(0),gift:true},'Đã cập nhật chuỗi.');};
 box.append(sel,el('small','','Giờ học: '+fmt(m.studySec||0)+' · Chuỗi: '+(m.streak||0)+' ngày'));
 line(hours,act('Cộng',()=>time('add')),act('Trừ',()=>time('sub')),act('Đặt',()=>time('set')));
 line(days,act('Cộng',()=>fire(true)),act('Đặt',()=>fire(false)));
 const has=ticked(who);
 line(act(has?'Thu hồi tích xanh':'Cấp tích xanh',()=>{const up={};
   if(has){up[enc('nx~'+who)]=null;if(m.lk){up[enc(m.lk)]=null;Object.keys(all).forEach(i=>{if(all[i]&&all[i].lk===m.lk)up[enc('nx~'+i)]=null;});}}else up[enc('nx~'+who)]=true;
   run(send('nexusStats/ticks',up),has?'Đã thu hồi (top 3 vẫn tự có tích).':'Đã cấp tích xanh.');}),
  act(m.hidden?'Bỏ ẩn':'Ẩn khỏi bảng',()=>patch({hidden:m.hidden?null:true},'Đã lưu.')),
  act('Gỡ khung',()=>{const d={customFrame:null};if(boCatalog.hasOwnProperty(m.customFrame))d['frames/'+m.customFrame]=null;patch(d,'Đã gỡ khung.');}));
 const grid=el('div','rk-grid');
 Object.keys(boCatalog).forEach(k=>grid.append(preview(k,boCatalog[k][0],m.customFrame===k,()=>patch({customFrame:k,['frames/'+k]:true},'Đã cấp '+boCatalog[k][0]+'.'))));
 box.append(el('p','',alertLine),el('b','','Cấp khung'),grid);body.append(box);
};

btn.onclick=()=>show(panel.classList.contains('hidden'));
close.onclick=()=>show(false);
})();

// thẻ ADM ngay trên map (khung, chuỗi, tích xanh như trong BXH), bấm vào mở bảng xếp hạng
(() => {
 const wrap=document.getElementById('viewportWrap');
 if(!wrap||!window.boAdCard)return;
 const b=document.createElement('div');b.id='admChip';b.title='Tài khoản quản trị viên';
 document.head.appendChild(document.createElement('style')).textContent='#admChip{position:absolute;right:8px;top:8px;z-index:6;max-width:62%;cursor:pointer}#admChip .rk-adcard{margin:0;padding:3px 12px 3px 4px;border:1px solid #f5c451;border-radius:999px;background:#fffcf2;color:#3f2d1c;box-shadow:0 4px 12px #0002}#admChip .rk-adinfo small{display:flex;align-items:center;gap:4px;font-size:10.5px;color:#8a7a68;white-space:nowrap}#admChip .rk-adinfo small .rk-fire{margin:0;color:#e8651a}#admChip .rk-adtag{display:none}';
 b.onclick=()=>{const r=document.getElementById('btnRank');if(r)r.click();};
 const show=all=>{const c=window.boAdCard(all||{})||window.boAdCard({adm:{adm:true,name:'Nhật NPC'}});if(c){b.textContent='';b.append(c);if(!b.parentNode)wrap.append(b);}};
 show({});
 const load=()=>fetch('https://anime-f57e6-default-rtdb.asia-southeast1.firebasedatabase.app/rooms/nhom1/nexusMembers.json').then(r=>r.ok?r.json():null).then(show).catch(()=>{});
 window.boAdShow=show;
 load();setInterval(()=>{if(!document.hidden)load();},60000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)load();});
})();
