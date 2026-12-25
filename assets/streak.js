
window.lumiStreakParty=function(n,from){
  document.getElementById('streakParty')?.remove();
  const el=document.createElement('div');el.id='streakParty';el.setAttribute('role','dialog');
  const T=n>=100?['#ffe600','#ff2d95','#7b2ff7']:n>=60?['#d4ff5c','#00b894','#0077ff']:n>=30?['#5ff2ff','#3ba4ff','#2456ff']:n>=14?['#ff5db1','#bd46d4','#7b2ff7']:n>=7?['#ffb300','#ff7034','#ff2d55']:['#ffd43b','#ffa71d','#ff7a00'];
  const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
  ['--c1','--c2','--c3'].forEach((v,i)=>el.style.setProperty(v,T[i]));
  if(n>=100)el.classList.add('sp-rainbow');
  /* n ngày liên tiếp tính tới hôm nay, nên tô đúng từng đó ô cuối */
  const names=['CN','T2','T3','T4','T5','T6','T7'],today=new Date().getDay();
  let week='';
  for(let k=6;k>=0;k--){const on=k<n;week+='<div class="sp-day'+(on?' on':'')+'">'+names[(today-k+7)%7]+'<i'+(on?' style="animation-delay:'+(1.25+(6-k)*.09)+'s"':'')+'>'+(on?'✓':'')+'</i></div>'}
  el.innerHTML='<div class="sp-stage"><div class="sp-glow"></div><div class="sp-ring"></div>'+
   '<svg class="sp-flame" viewBox="0 0 200 220" aria-hidden="true"><defs>'+
   '<linearGradient id="spA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+T[0]+'"/><stop offset=".55" stop-color="'+T[1]+'"/><stop offset="1" stop-color="'+T[2]+'"/></linearGradient>'+
   '<linearGradient id="spB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+mix(T[0],'#ffffff',.25)+'"/><stop offset="1" stop-color="'+mix(T[1],'#ffffff',.15)+'"/></linearGradient>'+
   '<linearGradient id="spC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="'+mix(T[0],'#ffffff',.45)+'"/></linearGradient></defs>'+
   '<path fill="url(#spA)" d="M106 6C112 46 150 62 168 100C192 152 160 212 100 212C42 212 10 164 30 114C36 99 46 90 54 80C54 98 60 108 72 112C62 68 82 34 106 6Z"/>'+
   '<path fill="url(#spB)" d="M104 66C110 96 144 116 144 156C144 188 126 208 100 208C72 208 54 188 56 160C57 142 66 132 76 122C76 136 82 143 90 144C84 112 90 88 104 66Z"/>'+
   '<path fill="url(#spC)" d="M101 126C106 148 126 158 126 180C126 196 115 206 100 206C85 206 74 196 74 180C74 162 92 150 101 126Z"/></svg></div>'+
   '<div class="sp-num"><div class="sp-roll"><span>'+from+'</span><span>'+n+'</span></div></div>'+
   '<h3>ngày chuỗi</h3><p>'+([3,7,14,30,60].includes(n)||n%100===0?'Bạn đã đạt mốc '+n+' ngày. Quá đỉnh!':'Lửa đang cháy. Mai quay lại để giữ chuỗi nhé!')+'</p>'+
   '<div class="sp-week">'+week+'</div><button type="button">Tiếp tục</button>';
  for(let k=0;k<22;k++){const e=document.createElement('b'),z=2+Math.random()*4;e.className='sp-ember';
    e.style.cssText='left:'+Math.random()*100+'%;width:'+z+'px;height:'+z+'px;animation-duration:'+(2.5+Math.random()*3)+'s;animation-delay:'+Math.random()*3+'s;--x:'+(Math.random()*90-45)+'px';el.appendChild(e)}
  document.body.appendChild(el);
  setTimeout(()=>{el.querySelector('.sp-roll').style.transform='translateY(-92px)';navigator.vibrate?.([40,50,90])},750);
  el.querySelector('button').onclick=()=>el.remove();
};

window.lumiStreakGuide=function(replay){
  if(document.getElementById('streakGuide'))return false;
  const el=document.createElement('div');el.id='streakGuide';el.setAttribute('role','dialog');
  el.innerHTML='<div><h3>🔥 Cách giữ chuỗi</h3><ul>'+
   '<li><span>⏱️</span><div>Chỉ cần <b>mở web mỗi ngày</b> là được tính 1 ngày chuỗi, ở trang nào cũng được.</div></li>'+
   '<li><span>🩶</span><div>Sang ngày mới lửa chuyển <b>xám</b>, mở web là <b>cháy lại</b>.</div></li>'+
   '<li><span>💔</span><div><b>Cả ngày không thắp</b> là chuỗi về 0.</div></li>'+
   '<li><span>🏆</span><div>Hiệu ứng ăn mừng ở mốc <b>3, 7, 14, 30, 60, 100</b> ngày, sau đó mỗi 100 ngày.</div></li>'+
   '<li><span>👆</span><div>Mở BXH, bấm ngọn lửa của bạn để xem lại bảng này.</div></li></ul>'+
   (replay>0?'<button type="button" class="sg-replay">Xem hiệu ứng của mình</button>':'')+'<button type="button" class="sg-ok">Đã hiểu</button></div>';
  document.body.appendChild(el);
  el.querySelector('.sg-ok').onclick=()=>el.remove();
  const r=el.querySelector('.sg-replay');if(r)r.onclick=()=>{el.remove();lumiStreakParty(replay,replay-1)};
  return true;
};


(()=>{ // cộng chuỗi ngay trong Bear + ăn mừng ở mốc, cùng cách tính với index và Nexus
const BASE='https://anime-f57e6-default-rtdb.asia-southeast1.firebasedatabase.app/rooms/nhom1/';
const day=back=>new Date(Date.now()+7*36e5-(back||0)*864e5).toISOString().slice(0,10);
const level=n=>n>=100?Math.floor(n/100)*100:[60,30,14,7,3].find(x=>n>=x)||0;
let session=null;try{session=JSON.parse(localStorage.getItem('lumi_session'));}catch(e){}
const admin=!!(session&&!session.guest&&(session.admin===true||session.key==='admin'));
const uid=window.lumiGid?lumiGid():localStorage.getItem('classroom_uid');
if(!uid)return;
const req=(path,opt)=>fetch(BASE+path+'.json',Object.assign({cache:'no-store'},opt)).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();});
const visible=()=>!document.hidden&&(!window.frameElement||window.frameElement.getClientRects().length>0);
function notice(text){document.getElementById('streakNotice')?.remove();const d=document.createElement('div');d.id='streakNotice';d.textContent=text;document.body.append(d);setTimeout(()=>d.remove(),3500);}
let done='',busy=false,mine=0,retryAt=0;
async function tick(){
  const today=day();
  if(busy||done===today||!visible()||Date.now()<retryAt)return;
  busy=true;
  try{
    const all=await req('nexusMembers')||{},me=all[uid]||{};
    if(me.ban===true||me.kick===true){done=today;return;}
    const adm=admin||me.adm===true;let n,key;
    if(adm){const v=Object.values(all).filter(x=>x&&x.adm===true).map(x=>Number(x.admStreak)).filter(Number.isFinite);n=v.length?Math.max(...v):999;key='lumi_streak_fx3_admin';}
    else{
      const lk=me.lk||(session&&!session.guest&&session.key!=='admin'&&session.key)||'';
      const rows=lk?Object.values(all).filter(r=>r&&!r.adm&&r.lk===lk).concat(me.lk?[]:[me]):[me];
      const streakAt=d=>Math.max(0,...rows.filter(r=>r.lastDay===d).map(r=>Number(r.streak)||0));
      if(rows.some(r=>r.lastDay===today))n=streakAt(today);
      else{
        n=streakAt(day(1))+1;
        const up={uid,streak:n,lastDay:today};if(n>=3)up.gift=true;if(lk)up.lk=lk;
        await req('nexusMembers/'+uid,{method:'PATCH',body:JSON.stringify(up)});
      }
      key='lumi_streak_fx3_'+uid;
    }
    mine=n;
    let old=null;try{old=JSON.parse(localStorage.getItem(key)||'null');}catch(e){}
    const lv=level(n);
    if(lv>(old?old.level:0))lumiStreakParty(n,n-1);
    else if(!adm&&(!old||old.day!==today))notice('🔥 Đã thắp lửa hôm nay: '+n+' ngày');
    try{localStorage.setItem(key,JSON.stringify({level:lv,day:today,off:old&&old.off}));}catch(e){}
    done=today;
  }catch(e){retryAt=Date.now()+15000;}
  finally{busy=false;}
}
setTimeout(tick,1200);setInterval(tick,1000);
document.addEventListener('click',e=>{ // bấm lửa của mình trong BXH để xem lại
  const f=e.target.closest('.rk-fire');if(!f||!mine)return;
  const row=f.closest('.rk-row.me,.rk-adcard,.rk-pod');if(!row)return;
  if(row.classList.contains('rk-pod')&&!row.querySelector('.rk-name')?.textContent.includes(localStorage.getItem('chat_name')||'\u0000'))return;
  e.stopPropagation();lumiStreakGuide(mine);
},true);
})();

(()=>{ // chỉ khi mở thẳng 1.html; nếu nằm trong index thì index đã cộng giờ
if(window.frameElement)return;
const BASE='https://anime-f57e6-default-rtdb.asia-southeast1.firebasedatabase.app/rooms/nhom1/';
const uid=window.lumiGid?lumiGid():localStorage.getItem('classroom_uid');
if(!uid)return;
let last=Date.now();['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{last=Date.now();},{capture:true,passive:true}));
setInterval(async()=>{
  if(document.hidden||Date.now()-last>120000)return;
  try{
    const url=BASE+'nexusMembers/'+uid+'.json',r=await fetch(url,{cache:'no-store'});if(!r.ok)return;
    const m=await r.json()||{};if(m.ban===true||m.kick===true)return;
    const d=new Date(Date.now()+7*36e5);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);const week=d.toISOString().slice(0,10),inc={'.sv':{increment:15}};
    await fetch(url,{method:'PATCH',body:JSON.stringify({uid,studySec:inc,week,weekSec:m.week===week?inc:15})});
  }catch(e){}
},15000);
})();
