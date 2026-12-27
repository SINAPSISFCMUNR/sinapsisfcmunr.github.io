/* Meus resumos: textos com fotos, separados por área e por UP.
   Tudo fica neste navegador (IndexedDB) e na conta do aluno (Supabase).
   Cada resumo é {id,up,t,h,m,x}: título, conteúdo, última mudança e x=1 quando excluído. */
/* MIRA: el profesor está viendo el panel de un alumno. Nada se guarda ni queda copiado en este navegador. */
const MIRA=!!CUENTA.mira;
const resDB="sinapsis-resumos-"+CUENTA.id;
let R=new Map(),resAberto="",resPronto=false,resNuvem=null,resFotos=null;
const urlsFoto={};let resBase;
const bd=()=>resBase||(resBase=new Promise((ok,no)=>{const q=indexedDB.open(resDB,1);q.onupgradeneeded=()=>{q.result.createObjectStore("resumos",{keyPath:"id"});q.result.createObjectStore("fotos",{keyPath:"id"})};q.onsuccess=()=>{const b=q.result;b.onversionchange=()=>{b.close();resBase=null};ok(b)};q.onerror=()=>no(q.error)}));
const noBd=async(loja,modo,f)=>{if(MIRA)return null;const b=await conLimite(bd(),5000);return conLimite(new Promise((ok,no)=>{const t=b.transaction(loja,modo),q=f(t.objectStore(loja));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=()=>no(t.error)}),8000)};
(async()=>{try{for(const r of await noBd("resumos","readonly",l=>l.getAll())||[]){const a=R.get(r.id);if(!a||a.m<r.m)R.set(r.id,r)}}catch(e){console.warn(e)}resPronto=true;if(typeof rota!=="undefined"&&rota==="resumos")redesenha()})();
const resumosDe=up=>[...R.values()].filter(r=>r.up===up&&!r.x).sort((a,b)=>a.c-b.c);
const resAviso=t=>{const e=document.getElementById("res-st");if(e)e.textContent=t};

/* ---- limpeza do que é colado ou vem da conta ---- */
const PERMITE={ALLOWED_TAGS:["p","div","br","h2","h3","b","strong","i","em","u","mark","ul","ol","li","blockquote","a","figure","figcaption"],ALLOWED_ATTR:["href","data-foto","data-arq","data-larg","data-pos"],ALLOW_DATA_ATTR:false,ADD_URI_SAFE_ATTR:["data-foto","data-arq","data-larg","data-pos"],ALLOWED_URI_REGEXP:/^https:/i};
function limpo(html){
  if(!window.DOMPurify)return esc(new DOMParser().parseFromString(html,"text/html").body.textContent);
  const d=DOMPurify.sanitize(html,{...PERMITE,RETURN_DOM:true});
  d.querySelectorAll("figure").forEach(f=>{if(!/^[\w-]+$/.test(f.dataset.foto||""))f.remove()});return d.innerHTML;
}

/* ---- salvar ---- */
const resSujos=new Set(),resVoo=new Set();let resRel=0,resRelN=0;
const agora=r=>Math.max(Date.now(),(r?.m||0)+1); // um relógio atrasado não faz uma mudança nova parecer velha
async function salvaResumo(r){
  if(MIRA)return;
  R.set(r.id,r);resSujos.add(r.id);resAviso("Guardando");
  try{await noBd("resumos","readwrite",l=>l.put(r));resAviso(resNuvem?"Guardando en tu cuenta":"Guardado en este navegador")}
  catch{resAviso("Este navegador no permitió guardar. Copiá el texto antes de salir.")}
  clearTimeout(resRelN);resRelN=setTimeout(enviaResumos,1200);
}
async function enviaResumos(){
  if(MIRA||!resNuvem)return;
  for(const id of [...resSujos]){if(resVoo.has(id))continue;resSujos.delete(id);resVoo.add(id);
    try{await resNuvem.doc(id).set({...R.get(id)});if(!resSujos.size)resAviso(estadoCuenta())}
    catch(e){resSujos.add(id);resAviso("Guardado en este navegador. La cuenta no respondió.")}
    resVoo.delete(id)}
  if(resSujos.size){clearTimeout(resRelN);resRelN=setTimeout(enviaResumos,6000)}
}
/* fotos: se suben apenas entran; si internet falla, se intenta de nuevo hasta que estén en la cuenta */
const fotosFaltan=()=>[...R.values()].some(r=>!r.x&&fotosDe(r.h||"").some(f=>!f.arq&&!sinFoto.has(f.id)));
const estadoCuenta=()=>MIRA?"Solo lectura":fotosFaltan()?"Texto guardado en tu cuenta. Falta subir una foto.":"Guardado en tu cuenta";
const sinFoto=new Set();let resSube=false,relSube=0; // sinFoto: la imagen no está en este navegador, no hay qué subir
async function subeFaltantes(){
  if(MIRA||!resFotos||!resNuvem||resSube)return;resSube=true;clearTimeout(relSube);let quedan=false;
  for(const r of [...R.values()])if(!r.x)for(const {id,arq} of fotosDe(r.h||"")){
    if(arq||sinFoto.has(id))continue;
    let g;try{g=await noBd("fotos","readonly",l=>l.get(id))}catch{continue}
    if(!g){sinFoto.add(id);continue}
    try{await resFotos.upload(g.b,id);marcaFoto(r.id,id)}catch(e){console.warn(e);quedan=true}
  }
  resSube=false;if(quedan)relSube=setTimeout(subeFaltantes,10000);
}
function marcaFoto(rid,id){ // la foto ya está en la cuenta: queda escrito en el resumen
  arqDe[id]=id;const f=document.querySelector(`.folha[data-r="${rid}"] .fr-x figure[data-foto="${id}"]`);
  if(f){f.dataset.arq=id;return gravaAberto?.()}
  const a=R.get(rid);if(a&&!a.x&&fotosDe(a.h).some(x=>x.id===id&&!x.arq))salvaResumo({...a,h:a.h.replace(`data-foto="${id}"`,`data-foto="${id}" data-arq="${id}"`),m:agora(a)});
}
async function borraLocal(){ // primero vacía y después borra: si el navegador traba el borrado, igual no queda nada
  try{await conLimite((async()=>{
    for(const l of ["resumos","fotos"])await noBd(l,"readwrite",s=>s.clear());
    (await bd()).close();await new Promise(ok=>{const q=indexedDB.deleteDatabase(resDB);q.onsuccess=q.onerror=q.onblocked=ok});
  })(),2500)}catch(e){console.warn(e)}
}
function ligaResumos(db,id,fotos){
  resFotos=fotos;const col=db.collection("data/users/"+id+"/lists/resumos");
  col.onSnapshot(s=>{
    if(s.metadata?.fromCache)return;
    const primeira=!resNuvem;let mudou=false;const la=new Map(s.docs.map(d=>[d.id,d.data()]));
    for(const [k,v] of la){const a=R.get(k);if(!a||a.m<v.m){R.set(k,{...v});noBd("resumos","readwrite",l=>l.put({...v})).catch(()=>{});mudou=true}}
    if(primeira){resNuvem=col;for(const [k,v] of R)if(!la.has(k)||la.get(k).m<v.m)resSujos.add(k);if(resSujos.size)enviaResumos();else resAviso(estadoCuenta());subeFaltantes()}
    if(mudou&&rota==="resumos"&&!document.activeElement?.closest?.(".folha"))redesenha();
  },e=>console.warn(e));
}

/* ---- telas ---- */
const contaR=n=>n?pl(n,"resumen","resúmenes"):"Ninguno todavía";
function telaPorUp(titulo,txt,base,rotulo,extra=""){
  const a=AREAS.find(x=>x.id===area);
  $("#tela").innerHTML=topo(titulo,txt)+`<div class="ars" role="group" aria-label="Área">${AREAS.map(x=>`<button class="ar" data-f="area" data-v="${x.id}" aria-pressed="${x.id===area}" ${x.u?"":"disabled"}>${icone(x)}<b>${x.n}</b><small>${x.u?x.u+" unidades":"Próximamente"}</small></button>`).join("")}</div>
  <div class="ups">${UPS.filter(x=>x.a===a).map(x=>`<a class="upc" href="#${base}/${x.id}"><b>UP ${x.n}</b><span>${esc(tituloUp(x.id))}</span><small class="qt-up">${rotulo(x.id)}</small></a>`).join("")}</div>${extra}`;
}
function resumos(sub){
  const u=UPS.find(x=>x.id===sub);
  if(!u)return telaPorUp(MIRA?"Resúmenes":"Mis resúmenes",MIRA?"Elegí una UP para leer lo que escribió.":"Elegí el área y la UP. En cada una escribís a tu manera y ponés tus fotos."+LEE_PROFE,"resumos",id=>contaR(resumosDe(id).length));
  area=u.a.id;const l=resumosDe(u.id),r=l.find(x=>x.id===resAberto)||l[0];resAberto=r?.id||"";
  $("#tela").innerHTML=`<header class="r-cab"><a class="volta" href="#resumos">${MIRA?"Resúmenes":"Mis resúmenes"}</a><h1>${u.a.n} <span>UP ${u.n}</span></h1><p>${esc(tituloUp(u.id))}</p></header>`+
  `<div class="rs"><nav class="rl" aria-label="Resúmenes de esta UP"><button class="btn" data-f="r-novo" data-v="${u.id}">Nuevo resumen</button>${l.map(x=>`<button class="ri" data-f="r-abre" data-v="${x.id}" aria-current="${x===r}">${esc(x.t)||"Sin título"}</button>`).join("")}${r?`<button class="btn vz r-ch" data-f="r-cheia" aria-pressed="${document.body.classList.contains("cheia")}">${document.body.classList.contains("cheia")?"Salir de pantalla completa":"Pantalla completa"}</button>`:""}</nav>
  ${r?`<article class="cx folha" data-r="${r.id}"><div class="fr-bar" role="toolbar" aria-label="Dar formato y poner fotos"><div class="fr-tx">${BARRA.map(([c,n,t])=>c?`<button type="button" data-ed="${c}" aria-label="${n}" title="${n}">${t}</button>`:"<i></i>").join("")}</div><div class="fr-ft" role="group" aria-label="Foto seleccionada">${BARRA_FT.map(([c,t])=>c?`<button type="button" data-ft="${c}">${t}</button>`:"<i></i>").join("")}</div><label class="fr-foto">${ICF}<span>Foto</span><input type="file" id="r-foto" accept="image/*" multiple></label></div>
   <input class="fr-t" id="r-t" maxlength="120" placeholder="Título del resumen" aria-label="Título del resumen" value="${esc(r.t)}">
   <div class="fr-x" id="r-x" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Texto del resumen" data-vazio="Escribí acá. También podés pegar o arrastrar fotos."></div><div class="mira" hidden></div>
   <div class="fr-pe"><span id="res-st" role="status">${resNuvem?resSujos.size?"Guardando en tu cuenta":estadoCuenta():"Guardado en este navegador"}</span><button class="tira" data-f="r-tira" data-v="${r.id}">Eliminar resumen</button></div></article>`
  :`<div class="cx folha vz-r"><h2>${MIRA?"Todavía no escribió resúmenes en esta UP":resPronto?"No hay resúmenes en esta UP":"Abriendo tus resúmenes"}</h2><p>${MIRA?"":resPronto?"Creá el primero y escribilo con tus palabras.":""}</p></div>`}</div>`;
  if(r)(MIRA?muestraResumen:montaEditor)(r);
}
const ICF='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="8.500" cy="10" r="1.500"/><path d="m4 17 5-4 3.500 2.500L16 12l5 4.500"/></svg>';
/* aparecem na barra quando uma foto está selecionada */
const BARRA_FT=[["esq","Izquierda"],["centro","Centro"],["dir","Derecha"],[],["35","Pequeña"],["60","Mediana"],["100","Grande"],[],["sobe","Subir"],["desce","Bajar"],[],["tira","Eliminar"],["ok","Listo"]];
const BARRA=[["h2","Título","<b>Título</b>"],["h3","Subtítulo","Subtítulo"],["p","Texto normal","Texto"],[],["bold","Negrita","<b>N</b>"],["italic","Cursiva","<em>C</em>"],["underline","Subrayado","<u>S</u>"],["marca","Resaltador","<mark>Resaltar</mark>"],[],["insertUnorderedList","Lista",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h12M9 12h12M9 18h12M4 6v.01M4 12v.01M4 18v.01"/></svg>'],["insertOrderedList","Lista numerada",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6h11M10 12h11M10 18h11M4 4v4M3 11h2.500L3 14.500h2.500M3 17h2.500v3.500H3"/></svg>'],[],["undo","Deshacer",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5 4 9l4 4M4 9h10a5.500 5.500 0 0 1 0 11h-3"/></svg>'],["redo","Rehacer",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m16 5 4 4-4 4M20 9H10a5.500 5.500 0 0 0 0 11h3"/></svg>']];

/* ---- fotos ---- */
async function menor(arq){ // no máximo 1600 px, para caber muita foto
  const img=await createImageBitmap(arq,{imageOrientation:"from-image"}),k=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement("canvas");
  c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);img.close();
  return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error("imagem")),"image/jpeg",.84));
}
async function mostraFoto(f){
  const id=f.dataset.foto,img=f.querySelector("img");
  try{if(!urlsFoto[id]){let g=await noBd("fotos","readonly",l=>l.get(id)).catch(()=>null);
    if(!g&&f.dataset.arq){g={id,b:await CUENTA.foto(id)};noBd("fotos","readwrite",l=>l.put(g)).catch(()=>{})} // otro aparato: viene de la cuenta
    if(g)urlsFoto[id]=URL.createObjectURL(g.b)}}catch(e){console.warn(e)}
  if(urlsFoto[id])img.src=urlsFoto[id];else f.classList.add("falta");
}
const arqDe={}; // foto guardada na conta: id local -> id do arquivo
const LADOS=["esq","centro","dir"];
function medeFoto(f,larg){ // largura em % da folha
  if(larg)f.dataset.larg=Math.round(Math.min(100,Math.max(15,larg)));
  const l=+f.dataset.larg;f.style.width=l+"%";f.classList.toggle("larga",l>55);f.classList.toggle("toda",l>80);
}
function vesteFoto(f){ // põe a imagem e as alças, que não são salvas
  f.contentEditable="false";const leg=f.querySelector("figcaption")?.textContent||"";f.textContent="";
  const img=new Image();img.alt=leg||"Foto del resumen";img.tabIndex=0;img.draggable=false;img.onerror=()=>f.classList.add("falta");
  const m=document.createElement("div");m.className="ft-m";m.append(img);
  for(const c of ["ne","nd","se","sd"]){const a=document.createElement("span");a.className="alca "+c;a.dataset.alca=c;m.append(a)}
  const c=document.createElement("figcaption");c.contentEditable="true";c.dataset.vazio="Epígrafe";c.textContent=leg;f.append(m,c);
  if(!(+f.dataset.larg>=15&&+f.dataset.larg<=100))f.dataset.larg="100";if(!LADOS.includes(f.dataset.pos))f.dataset.pos="centro";
  if(arqDe[f.dataset.foto])f.dataset.arq=arqDe[f.dataset.foto];medeFoto(f);f.classList.remove("falta");mostraFoto(f);
}
function conteudo(x){const c=x.cloneNode(true);c.querySelectorAll("figure").forEach(f=>{const t=f.querySelector("figcaption")?.textContent.trim()||"";f.textContent="";f.removeAttribute("class");f.removeAttribute("style");f.removeAttribute("contenteditable");if(t){const g=document.createElement("figcaption");g.textContent=t;f.append(g)}});return limpo(c.innerHTML)}
const fotosDe=h=>[...h.matchAll(/data-foto="([\w-]+)"(?:[^>]*?data-arq="([\w-]+)")?/g)].map(m=>({id:m[1],arq:m[2]}));

/* vista del profesor: el mismo texto y las mismas fotos, sin nada para editar */
function muestraResumen(r){
  const x=$("#r-x");$("#r-t").readOnly=true;x.contentEditable="false";x.removeAttribute("role");x.removeAttribute("aria-multiline");
  x.innerHTML=limpo(r.h||"")||"<p>Resumen vacío.</p>";x.querySelectorAll("figure").forEach(vesteFoto);x.querySelectorAll("figcaption").forEach(c=>{c.contentEditable="false";if(!c.textContent)c.remove()});
  x.querySelectorAll("a").forEach(a=>{a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer"});
}
function montaEditor(r){
  const x=$("#r-x"),t=$("#r-t"),folha=$(".folha");let alcance=null;
  x.innerHTML=limpo(r.h||"")||"<p><br></p>";x.querySelectorAll("figure").forEach(vesteFoto);
  try{document.execCommand("defaultParagraphSeparator",false,"p")}catch{}
  const vazio=()=>x.classList.toggle("vazio",!x.textContent.trim()&&!x.querySelector("figure,li"));vazio();
  let rel=0;const grava=()=>{clearTimeout(rel);rel=0;const h=conteudo(x),a=R.get(r.id);if(!a||a.x||(h===a.h&&t.value===a.t))return;salvaResumo({...a,t:t.value,h,m:agora(a)})};
  /* desfazer e refazer próprios, porque o do navegador não enxerga as mudanças nas fotos */
  const onde=()=>{const g=getSelection();if(!g.rangeCount||!x.contains(g.anchorNode))return -1;const a=document.createRange();a.selectNodeContents(x);a.setEnd(g.anchorNode,g.anchorOffset);return a.toString().length};
  const poeCursor=n=>{if(n<0)return;const w=document.createTreeWalker(x,NodeFilter.SHOW_TEXT);let no;while(no=w.nextNode()){if(n<=no.length){getSelection().collapse(no,n);break}n-=no.length}guardaSel()};
  let hist=[{h:conteudo(x),c:-1}],pos=0,relH=0;
  const marcaH=()=>{clearTimeout(relH);relH=0;const h=conteudo(x);if(h===hist[pos].h)return;hist=hist.slice(Math.max(0,pos-99),pos+1);hist.push({h,c:onde()});pos=hist.length-1};
  const anda=d=>{marcaH();const e=hist[pos+d];if(!e)return;pos+=d;escolhe(null);x.innerHTML=limpo(e.h)||"<p><br></p>";x.querySelectorAll("figure").forEach(vesteFoto);x.focus({preventScroll:true});poeCursor(e.c);vazio();clearTimeout(rel);rel=setTimeout(grava,300)};
  const muda=ja=>{if(ja===true)marcaH();else if(!relH)relH=setTimeout(marcaH,450);vazio();resAviso("Guardando");clearTimeout(rel);rel=setTimeout(grava,500)};gravaAberto=grava;
  const guardaSel=()=>{const s=getSelection();if(s.rangeCount&&x.contains(s.anchorNode)&&!s.anchorNode.parentElement?.closest("figure"))alcance=s.getRangeAt(0).cloneRange()};
  const volta=()=>{x.focus({preventScroll:true});const s=getSelection();if(alcance&&x.contains(alcance.startContainer)){s.removeAllRanges();s.addRange(alcance)}else{s.selectAllChildren(x);s.collapseToEnd()}};
  x.addEventListener("keyup",guardaSel);x.addEventListener("mouseup",guardaSel);x.addEventListener("blur",guardaSel);
  x.addEventListener("input",()=>{guardaSel();muda()});
  t.addEventListener("input",()=>{const b=$(`.ri[data-v="${r.id}"]`);if(b)b.textContent=t.value||"Sin título";muda()});
  t.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();volta()}});
  x.addEventListener("keydown",e=>{if(e.target.tagName==="FIGCAPTION"&&e.key==="Enter"){e.preventDefault();const p=e.target.closest("figure").nextElementSibling;alcance=document.createRange();alcance.selectNodeContents(p);alcance.collapse(true);volta()}});
  /* clicar na foto troca a barra de texto pelas opções da foto */
  let foto=null;const escolhe=f=>{foto?.classList.remove("sel");foto=f;folha.classList.toggle("com-foto",!!f);if(!f)return;f.classList.add("sel");$(".fr-bar").scrollLeft=0;
    folha.querySelectorAll("[data-ft]").forEach(b=>/^(\d+|esq|centro|dir)$/.test(b.dataset.ft)&&b.setAttribute("aria-pressed",b.dataset.ft===f.dataset.larg||b.dataset.ft===f.dataset.pos))};
  x.addEventListener("keydown",e=>{const f=e.target.tagName==="IMG"&&e.target.closest("figure");if(f&&(e.key==="Enter"||e.key===" ")){e.preventDefault();e.stopImmediatePropagation();escolhe(f)}});
  folha.addEventListener("keydown",e=>{if(e.key==="Escape")escolhe(null)});
  x.addEventListener("beforeinput",e=>{if(e.inputType==="historyUndo"||e.inputType==="historyRedo"){e.preventDefault();return anda(e.inputType==="historyUndo"?-1:1)}if(foto)escolhe(null)});
  x.addEventListener("keydown",e=>{const k=e.key.toLowerCase();if((e.metaKey||e.ctrlKey)&&!e.altKey&&(k==="z"||k==="y")){e.preventDefault();anda(k==="y"||e.shiftKey?1:-1)}
    else if(foto&&e.target.tagName==="IMG"&&(k==="delete"||k==="backspace")){e.preventDefault();tiraFoto()}});
  const fimP=()=>{const u=x.lastElementChild;if(!u||u.tagName==="FIGURE"){const p=document.createElement("p");p.append(document.createElement("br"));x.append(p)}};
  function tiraFoto(){const f=foto;escolhe(null);f.remove();fimP();muda(true);avisoCom("Foto eliminada.",()=>{if(x.isConnected)anda(-1)})}

  /* mouse: alças mudam o tamanho, a foto inteira muda de lugar */
  const mira=$(".mira");
  function vaga(f,cx,cy){ // antes de qual bloco a foto entra, e de que lado
    const c=x.getBoundingClientRect(),e=getComputedStyle(x),ini=c.left+parseFloat(e.paddingLeft),lar=c.width-parseFloat(e.paddingLeft)-parseFloat(e.paddingRight);
    const k=(cx-ini)/lar,lado=k<.34?"esq":k>.66?"dir":"centro",bl=[...x.children].filter(b=>b!==f);
    const alvo=bl.find(b=>{const q=b.getBoundingClientRect();return cy<(lado==="centro"?q.top+q.height/2:q.bottom)})||null;
    const y=alvo?alvo.getBoundingClientRect().top-6:(bl.at(-1)?.getBoundingClientRect().bottom??c.top)+2,w=lar*f.dataset.larg/100;
    return{alvo,lado,y,w,x:ini+(lado==="esq"?0:lado==="dir"?lar-w:(lar-w)/2)};
  }
  x.addEventListener("pointerdown",e=>{
    if(e.button)return;const f=e.target.closest("figure");if(!f)return;const alca=e.target.closest("[data-alca]");
    if(alca){
      e.preventDefault();escolhe(f);alca.setPointerCapture(e.pointerId);const ini=e.clientX,l0=f.getBoundingClientRect().width,cs=getComputedStyle(x),W=x.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
      const s=alca.dataset.alca[1]==="d"?1:-1,k=f.dataset.pos==="centro"?2:1;folha.classList.add("medindo");
      const mv=q=>medeFoto(f,(l0+(q.clientX-ini)*s*k)/W*100);
      const fim=()=>{alca.removeEventListener("pointermove",mv);folha.classList.remove("medindo");escolhe(f);muda(true)};
      alca.addEventListener("pointermove",mv);alca.addEventListener("lostpointercapture",fim,{once:true});return;
    }
    if(e.target.tagName!=="IMG"||e.pointerType==="touch")return; // no toque, mover é pela barra, para não travar a rolagem
    const img=e.target,x0=e.clientX,y0=e.clientY;let g=null,v=null,cx=x0,cy=y0,q=0;
    const desenha=()=>{q=requestAnimationFrame(desenha);if(!g)return;
      const vel=cy<110?cy-110:cy>innerHeight-90?cy-innerHeight+90:0;if(vel)scrollBy(0,vel/6);
      g.style.transform=`translate(${cx+12}px,${cy+12}px)`;v=vaga(f,cx,cy);const b=folha.getBoundingClientRect();
      mira.style.cssText=`left:${v.x-b.left}px;top:${v.y-b.top}px;width:${v.w}px`};
    const mv=n=>{cx=n.clientX;cy=n.clientY;if(!g&&Math.hypot(cx-x0,cy-y0)>5){g=img.cloneNode();g.className="fantasma";g.removeAttribute("tabindex");document.body.append(g);mira.hidden=false;escolhe(f);f.classList.add("indo");document.body.classList.add("levando");q=requestAnimationFrame(desenha)}};
    const fim=(ok)=>{cancelAnimationFrame(q);removeEventListener("pointermove",mv);removeEventListener("pointerup",up);removeEventListener("pointercancel",no);removeEventListener("keydown",esc_,true);
      if(!g)return;g.remove();mira.hidden=true;f.classList.remove("indo");document.body.classList.remove("levando");
      if(ok&&x.isConnected){v=vaga(f,cx,cy);if(v.alvo)v.alvo.before(f);else x.append(f);f.dataset.pos=v.lado;fimP();escolhe(f);muda(true)}};
    const up=()=>fim(true),no=()=>fim(false),esc_=k=>{if(k.key==="Escape"){k.stopPropagation();fim(false)}};
    addEventListener("pointermove",mv);addEventListener("pointerup",up);addEventListener("pointercancel",no);addEventListener("keydown",esc_,true);
  });
  /* fotos entram onde estava o cursor */
  async function poe(arqs){
    const imgs=[...arqs].filter(a=>a.type.startsWith("image/")||/\.(jpe?g|png|webp|gif|heic)$/i.test(a.name));if(!imgs.length)return;
    guardaSel();for(const a of imgs){
      resAviso("Poniendo la foto");let b;try{b=await menor(a)}catch{resAviso("Este navegador no abre ese formato de foto. Usá JPG o PNG.");continue}
      const id=novoId();try{await noBd("fotos","readwrite",l=>l.put({id,b}))}catch{resAviso("No hay más espacio en este navegador para fotos.");return}
      urlsFoto[id]=URL.createObjectURL(b);if(!x.isConnected)return;
      const f=document.createElement("figure");f.dataset.foto=id;f.dataset.larg="60";f.dataset.pos="centro";
      let n=alcance&&x.contains(alcance.endContainer)?alcance.endContainer:null;while(n&&n!==x&&n.parentNode!==x)n=n.parentNode;
      if(n&&n!==x)n.after(f);else x.append(f);
      vesteFoto(f);if(!f.nextElementSibling||f.nextElementSibling.tagName==="FIGURE"){const p=document.createElement("p");p.append(document.createElement("br"));f.after(p)}
      alcance=document.createRange();alcance.selectNodeContents(f.nextElementSibling);alcance.collapse(true);muda(true);escolhe(f);f.scrollIntoView({block:"nearest"});grava();subeFaltantes();
    }
  }
  $("#r-foto").addEventListener("change",e=>{poe([...e.target.files]);e.target.value=""});
  x.addEventListener("paste",e=>{const d=e.clipboardData;if(!d)return;e.preventDefault();
    if(e.target.closest?.("figcaption"))return document.execCommand("insertText",false,d.getData("text/plain").replace(/\s+/g," "));
    const h=d.getData("text/html"),tx=d.getData("text/plain");
    if([...d.files].length&&!tx)return poe([...d.files]);
    if(h)document.execCommand("insertHTML",false,limpo(h).replace(/<figure[\s\S]*?<\/figure>/g,""));else document.execCommand("insertText",false,tx)});
  folha.addEventListener("dragover",e=>{if([...e.dataTransfer.types].includes("Files")){e.preventDefault();folha.classList.add("solta")}});
  folha.addEventListener("dragleave",e=>{if(!folha.contains(e.relatedTarget))folha.classList.remove("solta")});
  folha.addEventListener("drop",e=>{folha.classList.remove("solta");if(e.dataTransfer.files.length){e.preventDefault();poe([...e.dataTransfer.files])}});
  /* barra: mousedown não rouba a seleção do texto */
  folha.addEventListener("mousedown",e=>{if(e.target.closest("[data-ed],[data-ft]"))e.preventDefault()});
  folha.addEventListener("click",e=>{
    const b=e.target.closest("[data-ed]"),g=e.target.closest("[data-ft]"),lk=e.target.closest(".fr-x a");
    if(lk&&(e.metaKey||e.ctrlKey)){lk.target="_blank";lk.rel="noopener noreferrer";lk.referrerPolicy="no-referrer";return}
    if(b){volta();const c=b.dataset.ed;
      if(/^(h2|h3|p)$/.test(c))document.execCommand("formatBlock",false,c);
      else if(c==="marca"){const s=getSelection(),m=s.anchorNode?.parentElement?.closest("mark");
        if(m&&x.contains(m))m.replaceWith(...m.childNodes);
        else if(!s.isCollapsed){const d=document.createElement("div");d.append(s.getRangeAt(0).cloneContents());if(!d.querySelector("p,li,h2,h3,figure,div"))document.execCommand("insertHTML",false,`<mark>${limpo(d.innerHTML).replace(/<\/?mark>/g,"")}</mark>`);else resAviso("Seleccioná un fragmento dentro del mismo párrafo.")}}
      else if(c==="undo"||c==="redo")return anda(c==="undo"?-1:1);
      else document.execCommand(c);
      x.querySelectorAll("figure:not(:has(img))").forEach(vesteFoto);guardaSel();muda()}
    const fig=e.target.closest(".fr-x figure");
    if(fig)escolhe(fig);else if(foto&&!e.target.closest(".fr-bar"))escolhe(null);
    if(g&&foto){const f=foto,c=g.dataset.ft;
      if(c==="ok")return escolhe(null);
      if(c==="tira")return tiraFoto();
      if(LADOS.includes(c))f.dataset.pos=c;else if(c==="sobe")f.previousElementSibling?.before(f);else if(c==="desce"){f.nextElementSibling?.after(f);fimP()}else medeFoto(f,+c);
      f.scrollIntoView({block:"nearest"});escolhe(f);muda(true)}
  });
}
let gravaAberto=null;
addEventListener("visibilitychange",()=>{if(document.hidden){gravaAberto?.();enviaResumos()}});
addEventListener("pagehide",()=>gravaAberto?.());
/* fotos de um resumo excluído saem do navegador e da conta */
function apagaFotos(r){for(const {id,arq} of fotosDe(r.h||"")){noBd("fotos","readwrite",l=>l.delete(id)).catch(()=>{});if(arq&&resFotos)resFotos.delete(arq).catch(()=>{})}}
const ACOES_R={
  "r-cheia"(_,b){const c=document.body.classList.toggle("cheia");b.setAttribute("aria-pressed",c);b.textContent=c?"Salir de pantalla completa":"Pantalla completa"},
  "r-novo"(up){gravaAberto?.();const id="r"+novoId(),n=Date.now();salvaResumo({id,up,t:"",h:"",c:n,m:n});resAberto=id;mostra(false);$("#r-t").focus()},
  "r-abre"(id){gravaAberto?.();gravaAberto=null;resAberto=id;mostra(false);$(`.ri[data-v="${id}"]`)?.focus({preventScroll:true})},
  "r-tira"(id){gravaAberto?.();gravaAberto=null;const r=R.get(id);R.set(id,{...r,x:1});resAberto="";mostra(false);
    avisoCom("Resumen eliminado.",()=>{R.set(id,r);resAberto=id;mostra(false)},()=>{salvaResumo({id,up:r.up,c:r.c,t:"",h:"",x:1,m:agora(r)});apagaFotos(r)})}
};
