(() => {
const P={music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',note:'<path d="M10 18V4c2 3 6 3 7 7"/><circle cx="7" cy="18" r="3"/>',
head:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
play:'<path d="m8 5 11 7-11 7Z"/>',pause:'<path d="M8 5v14m8-14v14"/>',next:'<path d="m6 5 10 7-10 7Zm13 0v14"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
trophy:'<path d="M8 4h8v6a4 4 0 0 1-8 0Zm0 2H4a4 4 0 0 0 4 5m8-5h4a4 4 0 0 1-4 5m-4 3v5m-4 1h8"/>'};
P.fire='<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 1 2 2 2 4 2-2 2-5 1-9Z"/>';
P.check='<path d="m5 12 5 5 9-10"/>';
window.boIcon=k=>'<svg class="bo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[k]+'</svg>';
window.boClean=t=>t.replace(/ ?(\ud83c[\udc00-\udfff]|\ud83d[\udc00-\udfff]|\ud83e[\udc00-\udfff]|[\u2600-\u27bf\u2300-\u23ff\u2b00-\u2bff])[\ufe0f\u200d]*/g,'');
})();
