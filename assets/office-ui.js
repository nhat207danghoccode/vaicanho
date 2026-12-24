(() => {
const paths={
 office:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V3h8v4M8 12h2m4 0h2m-8 4h2m4 0h2"/>',
 users:'<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 4 5"/>',
 chat:'<path d="M21 11a8 8 0 0 1-8 8H8l-5 3 1.5-5A8 8 0 1 1 21 11Z"/><path d="M8 11h8"/>',
 reset:'<path d="M3 11a9 9 0 1 1 3 7M3 4v7h7"/>', settings:'<path d="M12 3l2 3 3-.2 1.5 2.6-1.5 2.5 1.5 2.6-1.5 2.6-3-.2-2 3-2-3-3 .2-1.5-2.6L6 11 4.5 8.4 6 5.8l3 .2Z"/><circle cx="12" cy="11" r="3"/>',
 full:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>', pause:'<path d="M8 5v14m8-14v14"/>', play:'<path d="m8 5 11 7-11 7Z"/>', camera:'<path d="M3 7h5l2-3h4l2 3h5v13H3Z"/><circle cx="12" cy="13" r="4"/>',
 video:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-3v10l-6-3"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>', plus:'<path d="M12 5v14M5 12h14"/>', send:'<path d="m3 3 19 9-19 9 4-9-4-9Zm4 9h15"/>',
 sliders:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="18" r="2"/>',
 list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1"/>', file:'<path d="M5 2h9l5 5v15H5Z M14 2v6h5M8 13h8m-8 4h8"/>', folder:'<path d="M2 6h8l2 3h10v11H2Z"/>', eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 desk:'<path d="M3 12h18M5 12v8m14-8v8M7 3h10v7H7Z"/>', mail:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m2 6 10 8L22 6"/>', check:'<path d="m4 12 5 5L20 6"/>',
 action:'<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>', bear:'<circle cx="5" cy="6" r="3"/><circle cx="19" cy="6" r="3"/><circle cx="12" cy="13" r="8"/><path d="M9 12h.1m6 0h.1m-5 4q2 2 4 0"/>'};
const svg=k=>`<svg class="bo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[k]||paths.action}</svg>`;
const ids={btnModeOffice:'office',btnModeChars:'users',btnBossChat:'chat',btnResetRoom:'reset',btnQuickSettings:'sliders',btnTopFullscreen:'full',btnFullscreen:'full',btnScreenshot:'camera',btnCamDefault:'video',btnReopenToolbar:'sliders',btnToggleToolbar:'close',cpClose:'close',cpNewThread:'plus',cpSend:'send',insClose:'close',btnCloseToast:'close'};
const emoji={'🕶️':'eye','⬆️':'action','🖱️':'desk','🤔':'action','🥤':'action','🫖':'action','🙆':'action','😵':'action','💤':'clock','😴':'clock','🏃':'action','🪟':'office','😲':'action','😪':'clock','🤩':'action','😵‍💫':'action','🥰':'action','🎀':'users','🐼':'bear','🐨':'bear','💬':'chat','📋':'list','👥':'users','✉️':'mail','🎯':'eye','👁':'eye','🪑':'desk','📄':'file','🗂':'folder','📷':'camera','🎥':'video','⏸':'pause','▶':'play','⛶':'full','🎛':'sliders','🤖':'action','🐻':'bear','🏢':'office','×':'close','➤':'send','+':'plus','✓':'check','💻':'desk','⌨️':'desk','👋':'action','😌':'action','😄':'action','🧐':'eye','🛋️':'desk','📌':'file','🌐':'office','⏳':'clock','✅':'check'};
function enhance(){
 document.querySelectorAll('button, .tc-btn, .act-tile .em, .char-chip > span').forEach(el=>{
  if(el.querySelector('svg.bo-icon'))return;
  const k=ids[el.id];
  if(k){ if(['btnModeOffice','btnModeChars','btnBossChat','btnScreenshot','btnCamDefault','btnFullscreen'].includes(el.id)){
    let icon=el.querySelector('.ic'); if(icon){icon.innerHTML=svg(k);return;}
    for(const n of [...el.childNodes])if(n.nodeType===3)n.textContent=n.textContent.replace(/^[\s📷🎥⛶]+/u,' ');
    el.insertAdjacentHTML('afterbegin',svg(k));
   }else if(['cpClose','cpNewThread','cpSend','insClose','btnCloseToast','btnResetRoom','btnQuickSettings','btnTopFullscreen','btnReopenToolbar','btnToggleToolbar'].includes(el.id)){el.innerHTML=svg(k);} return;
  }
  for(const n of [...el.childNodes])if(n.nodeType===3){let t=n.textContent;for(const [e,k] of Object.entries(emoji))if(t.trimStart().startsWith(e)){n.textContent=t.replace(e,'');const span=document.createElement('span');span.innerHTML=svg(k);el.insertBefore(span.firstChild,n);break;}}
 });
}
let pending=false;const observer=new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;enhance()})}});
observer.observe(document.body,{childList:true,subtree:true});enhance();
const dialog=document.createElement('dialog');dialog.id='boResult';dialog.innerHTML='<div class="bo-dialog-head"><strong>Kết quả nhiệm vụ</strong><button type="button" aria-label="Đóng">'+svg('close')+'</button></div><pre></pre><button type="button" class="bo-copy">Sao chép kết quả</button>';document.body.append(dialog);
dialog.querySelector('button').onclick=()=>dialog.close?dialog.close():dialog.removeAttribute('open');dialog.querySelector('.bo-copy').onclick=async()=>{try{await navigator.clipboard.writeText(dialog.querySelector('pre').textContent);dialog.querySelector('.bo-copy').textContent='Đã sao chép';}catch{dialog.querySelector('.bo-copy').textContent='Không sao chép được';}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-task-result]');if(!b)return;const id=b.dataset.taskResult;dialog.querySelector('pre').textContent=window.bearTaskResults?.[id]||'Nhiệm vụ mẫu cũ, chưa có kết quả lưu. Hãy giao việc mới để xem bản mô phỏng.';dialog.querySelector('.bo-copy').textContent='Sao chép kết quả';if(dialog.showModal)dialog.showModal();else dialog.setAttribute('open','');});
})();
