/* İki sunum arasında geçiş şeridi ve geliştirici düğmesi (index.html ve steam.html bu dosyayı yükler).
   Düzenleme araçları (✎ DÜZENLE, KAYDET, tarih düzenleme) varsayılan olarak gizlidir; sol üstteki
   GELİŞTİRİCİ düğmesi bu tarayıcıda açar ya da kapatır. Telefonda düzenleme araçları hiç görünmez. */
(function(){
  const VERSIONS=[
    {file:'index.html',tag:'1', name:'YAYINCI SUNUMU'},
    {file:'steam.html', tag:'2', name:'STEAM KAPSAMI'}
  ];
  const MOB='(max-width:900px),(max-height:500px)';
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
#psDev{position:fixed;left:10px;top:10px;z-index:701;font:11px "PT Mono",Consolas,monospace;letter-spacing:.14em;color:#efe6cf;
  background:rgba(12,13,10,.82);border:1px solid rgba(239,230,207,.18);padding:7px 10px;cursor:pointer;opacity:.25;transition:opacity .25s}
#psDev:hover{opacity:1}
body.dev #psDev{opacity:1;background:#2c4a24;border-color:#9fe08a;color:#9fe08a}
body:not(.dev) .ps-edit-btn,body:not(.dev) #psEditBar,body:not(.dev) #psNote,body:not(.dev) #ed,body:not(.dev) #tok{display:none!important}
@media print{#psSunum,#psDev{display:none!important}}
@media ${MOB}{
  #psDev,.ps-edit-btn,#psEditBar,#psNote,#psSaved,#ed,#tok{display:none!important}
  #psSunum{left:0;right:0;top:0;transform:none;opacity:1;justify-content:space-between;font-size:10px;letter-spacing:.08em;
    border-width:0 0 1px;background:rgba(12,13,10,.96);box-shadow:none}
  #psSunum a,#psSunum span{padding:9px 10px}
  #psSunum .cur{display:flex;flex:1;justify-content:center}
}`;
  document.head.appendChild(css);

  const box=document.createElement('nav');
  box.id='psSunum';box.setAttribute('aria-label','Sunumlar');
  box.innerHTML=
    (prev?`<a href="${url(prev)}" title="${prev.tag} · ${prev.name}">‹ ÖNCEKİ</a>`:`<span class="off">‹ ÖNCEKİ</span>`)+
    `<span class="cur"><b>${cur.tag}</b>${cur.name}</span>`+
    (next?`<a href="${url(next)}" title="${next.tag} · ${next.name}">SONRAKİ ›</a>`:`<span class="off">SONRAKİ ›</span>`);

  /* geliştirici düğmesi: düzenleme araçlarını bu tarayıcıda açar ya da kapatır */
  const dev=document.createElement('button');
  dev.id='psDev';dev.type='button';dev.textContent='GELİŞTİRİCİ';dev.title='Düzenleme araçlarını göster / gizle';
  let on=false;try{on=localStorage.getItem('psDev')==='1';}catch(e){}
  const apply=()=>{document.body.classList.toggle('dev',on);dev.setAttribute('aria-pressed',on);};
  dev.onclick=()=>{on=!on;try{localStorage.setItem('psDev',on?'1':'0');}catch(e){}
    if(!on){document.querySelector('#psEditBar [data-a="done"]')?.click();   // açık düzenleme varsa kapat
      if(document.body.classList.contains('edit'))document.getElementById('edCancel')?.click();}
    apply();};
  apply();

  // tıklama ve dokunma sayfa çevirmesin
  [box,dev].forEach(el=>['click','touchstart','touchend','mousedown'].forEach(ev=>el.addEventListener(ev,e=>e.stopPropagation())));
  document.body.appendChild(box);document.body.appendChild(dev);
})();
