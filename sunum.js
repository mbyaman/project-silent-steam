/* İki sunum arasında geçiş düğmesi (index.html ve steam.html bu dosyayı yükler). */
(function(){
  const VERSIONS=[
    
    {file:'index.html',tag:'1', name:'YAYINCI SUNUMU'},
    
    {file:'steam.html', tag:'2', name:'STEAM KAPSAMI'}
  ];
  const here=(location.pathname.split('/').pop()||'index.html');
  const i=VERSIONS.findIndex(v=>v.file===here);
  if(i<0)return;
  const url=v=>v.file==='index.html'?'./':v.file;
  const prev=VERSIONS[i-1],next=VERSIONS[i+1],cur=VERSIONS[i];

  const css=document.createElement('style');
  css.textContent=`
#psSunum{position:fixed;left:50%;transform:translateX(-50%);top:10px;z-index:700;display:flex;align-items:stretch;
  font:12px "PT Mono",Consolas,"Courier New",monospace;letter-spacing:.14em;color:#efe6cf;
  background:rgba(12,13,10,.82);border:1px solid rgba(239,230,207,.18);box-shadow:0 6px 18px rgba(0,0,0,.45);
  opacity:.4;transition:opacity .25s;user-select:none}
#psSunum:hover,#psSunum:focus-within{opacity:1}
#psSunum a,#psSunum span{display:flex;align-items:center;gap:8px;padding:8px 12px;color:inherit;text-decoration:none;white-space:nowrap}
#psSunum a:hover{background:rgba(200,55,42,.85)}
#psSunum .cur{border-left:1px solid rgba(239,230,207,.18);border-right:1px solid rgba(239,230,207,.18);color:#a69e88}
#psSunum .cur b{color:#9fe08a;font-weight:400}
#psSunum .off{color:rgba(239,230,207,.25);cursor:default}
@media print{#psSunum{display:none!important}}
@media (max-width:700px){#psSunum .cur{display:none}}`;
  document.head.appendChild(css);

  const box=document.createElement('nav');
  box.id='psSunum';box.setAttribute('aria-label','Sunumlar');
  box.innerHTML=
    (prev?`<a href="${url(prev)}" title="${prev.tag} · ${prev.name}">‹ ÖNCEKİ SUNUM</a>`:`<span class="off">‹ ÖNCEKİ SUNUM</span>`)+
    `<span class="cur"><b>${cur.tag}</b>${cur.name}</span>`+
    (next?`<a href="${url(next)}" title="${next.tag} · ${next.name}">SONRAKİ SUNUM ›</a>`:`<span class="off">SONRAKİ SUNUM ›</span>`);
  // tıklama ve dokunma sayfa çevirmesin
  ['click','touchstart','touchend','mousedown'].forEach(ev=>box.addEventListener(ev,e=>e.stopPropagation()));
  document.body.appendChild(box);
})();
