/* Yol haritası tarihleri.
   Tarihler depodaki tarihler.json dosyasında durur. ✎ DÜZENLE → kutulara yazın → KAYDET:
   dosya GitHub API ile doğrudan depoya yazılır (commit). Bir kez GitHub anahtarı istenir,
   bu tarayıcıda saklanır. Kaydedilen tarih sayfayı açan herkese görünür. */
(function(){
  const REPO='mbyaman/project-silent-steam', FILE='tarihler.json', BRANCH='main', TK='psSteamTok';
  const API=`https://api.github.com/repos/${REPO}/contents/${FILE}`;
  const ins=[...document.querySelectorAll('.tr-in[data-tarih]')];
  const $=id=>document.getElementById(id);
  const btn=$('edBtn'), save=$('edSave'), cancel=$('edCancel'), st=$('edSt'), tok=$('tok');
  let before={};

  const say=t=>{st.textContent=t;};
  const vals=()=>Object.fromEntries(ins.map(i=>[i.dataset.tarih,i.value.trim()]));
  const fill=d=>ins.forEach(i=>{i.value=(window.psT?psT((d&&d[i.dataset.tarih])||''):((d&&d[i.dataset.tarih])||''));});
  const b64=s=>btoa(unescape(encodeURIComponent(s)));

  async function load(){
    // önce API (kaydedilen hemen görünür), olmazsa sitedeki kopya
    try{const r=await fetch(API+'?ref='+BRANCH,{headers:{Accept:'application/vnd.github.raw+json'},cache:'no-store'});
      if(r.ok){fill(await r.json());return;}}catch(e){}
    try{const r=await fetch(FILE+'?t='+Date.now(),{cache:'no-store'});if(r.ok)fill(await r.json());}catch(e){}
  }

  function edit(on){
    document.body.classList.toggle('edit',on);
    ins.forEach(i=>{i.readOnly=!on;i.placeholder=on?'örn. Mart 2027':'—';});
    btn.classList.toggle('hide',on);save.classList.toggle('hide',!on);cancel.classList.toggle('hide',!on);
    if(on){before=vals();say('TARİH KUTULARINA YAZIN');(ins.find(i=>i.offsetParent)||ins[0]).focus();}
    else{tok.classList.remove('on');}
  }

  async function push(){
    const t=localStorage.getItem(TK);
    if(!t){tok.classList.add('on');$('tokIn').focus();say('ANAHTAR GEREKLİ');return;}
    const H={Authorization:'Bearer '+t,Accept:'application/vnd.github+json'};
    say('KAYDEDİLİYOR…');save.disabled=true;
    try{
      let sha;
      const g=await fetch(API+'?ref='+BRANCH,{headers:H,cache:'no-store'});
      if(g.status===401){localStorage.removeItem(TK);tok.classList.add('on');throw new Error('ANAHTAR GEÇERSİZ · YENİSİNİ GİRİN');}
      if(g.ok)sha=(await g.json()).sha;
      const body={message:'Yol haritası tarihleri güncellendi',content:b64(JSON.stringify(vals(),null,2)+'\n'),branch:BRANCH};
      if(sha)body.sha=sha;
      const p=await fetch(API,{method:'PUT',headers:H,body:JSON.stringify(body)});
      if(p.status===401){localStorage.removeItem(TK);tok.classList.add('on');throw new Error('ANAHTAR GEÇERSİZ · YENİSİNİ GİRİN');}
      if(p.status===403||p.status===404)throw new Error('BU ANAHTARIN DEPOYA YAZMA İZNİ YOK');
      if(p.status===409)throw new Error('BAŞKASI AYNI ANDA KAYDETTİ · TEKRAR KAYDET');
      if(!p.ok)throw new Error('KAYDEDİLEMEDİ ('+p.status+')');
      edit(false);say('KAYDEDİLDİ ✓');setTimeout(()=>say(''),6000);
    }catch(e){say(e.message||'BAĞLANTI HATASI');}
    finally{save.disabled=false;}
  }

  btn.onclick=()=>edit(true);
  cancel.onclick=()=>{fill(before);edit(false);say('');};
  save.onclick=push;
  $('tokOk').onclick=()=>{const v=$('tokIn').value.trim();if(!v)return;localStorage.setItem(TK,v);$('tokIn').value='';tok.classList.remove('on');push();};
  $('tokIn').addEventListener('keydown',e=>{if(e.key==='Enter')$('tokOk').click();});
  // aynı tarih iki yerde duruyorsa birlikte değişsin
  ins.forEach(i=>i.addEventListener('input',()=>ins.forEach(o=>{if(o!==i&&o.dataset.tarih===i.dataset.tarih)o.value=i.value;})));
  ins.forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!i.readOnly)push();if(e.key==='Escape')cancel.click();}));
  load();
})();
