"use strict";
/* Resúmenes por tema: el símbolo al final de cada tema del checklist y la pantalla de lectura (#unidades/<up>/<tema>).
   RESINDICE (fila RES de `contenidos`) dice qué temas tienen material; el texto de cada UP (fila RES_<ÁREA>_<letra>) se pide al abrirla. */
const LECTOR=(()=>{
const LIBRO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.500C10 4.800 6.800 4.500 3.500 5v13.500c3.300-.5 6.500-.2 8.500 1.500 2-1.700 5.200-2 8.500-1.500V5C17.200 4.500 14 4.800 12 6.500ZM12 6.500V20"/></svg>';
const LIMPIA={ALLOWED_TAGS:["p","h2","ul","ol","li","strong","em","b","aside","div","table","thead","tbody","tr","th","td"],ALLOWED_ATTR:["class","id","scope","data-sim","data-lam","data-t","data-cla","data-atlas"],ALLOW_DATA_ATTR:false};
/* las claves de `contenidos` no admiten números: cyd-1 es RES_CYD_A, cyd-2 es RES_CYD_B... */
const fila=up=>{const [a,n]=up.split("-");return"RES_"+a.toUpperCase()+"_"+String.fromCharCode(64+ +n)};
const textos=new Map(),indice=up=>window.RESINDICE?.[up]||[],de=(up,id)=>indice(up).find(x=>x[0]===id);
const trae=up=>{if(!textos.has(up))textos.set(up,TEXTOS(fila(up)).then(v=>{if(!v?.temas)throw Error("vacío");return v.temas}).catch(e=>{textos.delete(up);throw e}));return textos.get(up)};
const simbolo=(up,x)=>{const r=de(up,x.id);return r?`<a class="it-r" href="#unidades/${up}/${esc(x.id)}" data-res="${esc(x.id)}" title="Resumen del tema" aria-label="Leer el resumen: ${esc(r[1])}">${LIBRO}</a>`:""};
const leyenda=up=>indice(up).length?`<p class="it-ley">${LIBRO}<span>Este símbolo abre el resumen del tema.</span></p>`:"";
const hecho=(up,id)=>!!lista(up).i.find(x=>x.id===id)?.f;
let voz=null;const calla=()=>{if(voz){voz=null;speechSynthesis.cancel()}};
const llano=s=>{const d=new DOMParser().parseFromString(s,"text/html");return d.body.textContent};

/* copia para Mis resúmenes: el editor no usa tablas, así que cada fila pasa a ser un renglón */
function paraCopiar(t){
  const d=new DOMParser().parseFromString(t.h,"text/html");d.querySelectorAll("[data-sim],[data-lam],[data-cla],[data-atlas]").forEach(e=>e.remove());
  d.querySelectorAll(".rs-tb").forEach(b=>{const cab=[...b.querySelectorAll("thead th")].map(x=>x.textContent),ul=d.createElement("ul");
    b.querySelectorAll("tbody tr").forEach(f=>{const li=d.createElement("li"),c=[...f.children];const n=d.createElement("b");n.textContent=c[0].textContent;li.append(n,": "+c.slice(1).map((x,i)=>(c.length>2?cab[i+1]+": ":"")+x.textContent).join("; "));ul.append(li)});b.replaceWith(ul)});
  d.querySelectorAll("aside").forEach(a=>{const q=d.createElement("blockquote");q.innerHTML=a.innerHTML;a.replaceWith(q)});d.querySelectorAll("h2").forEach(h=>{const n=d.createElement("h3");n.innerHTML=h.innerHTML;h.replaceWith(n)});
  return limpo(d.body.innerHTML+"<h3>Preguntas</h3>"+t.q.map(([q,a])=>`<p><b>${q}</b><br>${a}</p>`).join(""))}

async function pantalla(u,id){
  const tela=$("#tela"),clave=u.id+"/"+id,ya=tela.querySelector(".rs");
  if(ya?.dataset.k===clave){pone(ya,u,id);return} // llegó algo de la cuenta: no se rehace la página que está leyendo
  calla();const l=indice(u.id),k=l.findIndex(x=>x[0]===id),r=l[k],g=GUIA[u.id].grupos.find(b=>b.id===id.replace(/\d+$/,"")),an=l[k-1],si=l[k+1];
  tela.innerHTML=`<article class="rs" lang="es" data-k="${clave}"><a class="volta" href="#unidades/${u.id}">Volver a la UP ${u.n}</a>
   <header class="rs-cab"><p>${esc(g?.n||"")}</p><h1>${esc(r[1])}</h1><p>${r[2]} min de lectura · Tema ${k+1} de ${l.length}</p><div class="rs-ac"></div></header>
   <div class="rs-gr"><div class="rs-cuerpo"><p class="vazio">Abriendo el resumen.</p></div><nav class="rs-in" aria-label="En este tema"></nav></div></article>`;
  let t;try{t=(await trae(u.id))[id];if(!t)throw Error("falta "+id)}catch(e){console.warn(e);const c=tela.querySelector(`.rs[data-k="${clave}"] .rs-cuerpo`);if(c){c.innerHTML=`<p class="vazio">No pude abrir el resumen. Revisá internet.</p><button class="btn" type="button">Probar de nuevo</button>`;c.querySelector("button").onclick=()=>{tela.querySelector(".rs").dataset.k="";pantalla(u,id)}}return}
  const art=tela.querySelector(`.rs[data-k="${clave}"]`);if(!art)return; // ya se fue a otra pantalla
  const cu=art.querySelector(".rs-cuerpo");
  cu.innerHTML=DOMPurify.sanitize(t.h,LIMPIA)+`<section class="rs-pr"><h2 id="pre">Preguntate</h2>${t.q.map(([q,a])=>`<details><summary>${DOMPurify.sanitize(q,LIMPIA)}</summary><p>${DOMPurify.sanitize(a,LIMPIA)}</p></details>`).join("")}</section>
   <footer class="rs-pie"><div class="rs-fin"></div><nav aria-label="Otros temas">${an?`<a href="#unidades/${u.id}/${an[0]}"><small>Anterior</small>${esc(an[1])}</a>`:"<span></span>"}${si?`<a class="sg" href="#unidades/${u.id}/${si[0]}"><small>Siguiente</small>${esc(si[1])}</a>`:""}</nav>
   <p class="fonte">Texto propio de SINAPSIS, según los contenidos de la guía 2026. No reemplaza la bibliografía de la cátedra.${/data-lam|data-atlas|"planos"/.test(t.h)?' Imágenes: atlas SINAPSIS, a partir de <a href="https://www.z-anatomy.com" target="_blank" rel="noopener noreferrer">Z-Anatomy</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.':""}</p></footer>`;
  SIMUL.monta(cu);
  cu.querySelectorAll(".rs-tb").forEach(b=>{if(b.querySelectorAll("tbody tr").length<3)return;const p=document.createElement("button");p.type="button";p.className="rs-lk";p.dataset.rs="tapa";p.setAttribute("aria-pressed","false");p.textContent="Tapar y practicar";b.before(p)});
  const hs=[...cu.querySelectorAll("h2[id]")];art.querySelector(".rs-in").innerHTML=hs.length>2?`<b>En este tema</b>${hs.map(h=>`<button type="button" data-rs="va" data-v="${h.id}">${h.innerHTML}</button>`).join("")}`:"";
  art.addEventListener("click",e=>toca(e,art,u,id,t));pone(art,u,id,t);
}
function pone(art,u,id,t){
  const f=hecho(u.id,id),en=lista(u.id).i.some(x=>x.id===id),a=art.querySelector(".rs-ac"),fin=art.querySelector(".rs-fin");if(!a||!fin)return;
  const marca=en&&!MIRA?`<button type="button" class="btn ${f?"vz":""}" data-rs="marca" aria-pressed="${f}">${f?"Estudiado ✓":"Marcar como estudiado"}</button>`:MIRA&&f?"<span>El alumno lo marcó como estudiado.</span>":"";
  if(!a.children.length)a.innerHTML=("speechSynthesis"in window?`<button type="button" class="btn vz" data-rs="voz">Escuchar</button>`:"")+(MIRA?"":`<button type="button" class="btn vz" data-rs="tarj">Pasar a flashcards</button><button type="button" class="btn vz" data-rs="copia">Copiar a Mis resúmenes</button>`)+`<span class="rs-av" role="status"></span>`;
  const foco=document.activeElement?.dataset?.rs==="marca";fin.innerHTML=marca;if(foco)fin.querySelector("button")?.focus({preventScroll:true})}
function toca(e,art,u,id,t){
  const celda=e.target.closest(".rs-tb.tapada td");if(celda){celda.classList.toggle("ve");return}
  const b=e.target.closest("[data-rs]");if(!b)return;const av=x=>{art.querySelector(".rs-av").innerHTML=x},q=b.dataset.rs;
  if(q==="tapa"){const c=b.nextElementSibling,on=c.classList.toggle("tapada");c.querySelectorAll("td").forEach(x=>{x.classList.remove("ve");if(on)x.tabIndex=0;else x.removeAttribute("tabindex")});b.setAttribute("aria-pressed",on);b.textContent=on?"Mostrar todo":"Tapar y practicar"}
  else if(q==="va"){const h=art.querySelector("#"+b.dataset.v);h.tabIndex=-1;h.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});h.focus({preventScroll:true})}
  else if(q==="voz"){if(voz){calla();b.textContent="Escuchar";return}
    const d=new DOMParser().parseFromString(t.h,"text/html");d.querySelectorAll("[data-sim],[data-lam],[data-cla],[data-atlas]").forEach(x=>x.remove());
    const fr=[t.t+".",...[...d.querySelectorAll("p,li,h2,tbody tr,aside>b")].map(x=>x.tagName==="TR"?[...x.children].map(c=>c.textContent).join(". "):x.textContent)].flatMap(s=>s.match(/[^.;:?]+[.;:?]?/g)||[]).map(s=>s.trim()).filter(Boolean);
    const vs=speechSynthesis.getVoices(),v=vs.find(x=>/es[-_]AR/i.test(x.lang))||vs.find(x=>/es[-_](MX|US|419)/i.test(x.lang))||vs.find(x=>/^es/i.test(x.lang)),yo=voz={};b.textContent="Detener";
    const sig=i=>{if(voz!==yo)return;if(i>=fr.length||!art.isConnected){voz=null;b.textContent="Escuchar";return}const s=new SpeechSynthesisUtterance(fr[i]);s.lang=v?.lang||"es-AR";if(v)s.voice=v;s.rate=1;s.onend=()=>sig(i+1);s.onerror=()=>{if(voz===yo){voz=null;b.textContent="Escuchar";av("Este navegador no pudo leer en voz alta.")}};speechSynthesis.speak(s)};sig(0)}
  else if(MIRA)return;
  else if(q==="marca"){const f=!hecho(u.id,id);muda(u.id,l=>{const x=l.i.find(i=>i.id===id);if(x)x.f=f},f);pone(art,u,id)}
  else if(q==="tarj"){const mz="rs-"+u.id;if(!S.mazos[mz]||S.mazos[mz].x){S.mazos={...S.mazos,[mz]:{n:"Resúmenes de la UP "+u.n,p:"a-"+u.a.id}};guarda("mazos",false)}
    const n={};t.q.forEach(([a,c],i)=>{const k=`rs-${u.id}-${id}-${i}`;if(!S.meus[k])n[k]={q:llano(a),a:llano(c),ar:u.a.id,mz}});const c=Object.keys(n).length;if(c){S.meus={...S.meus,...n};guarda("meus",false)}
    av((c?pl(c,"tarjeta agregada","tarjetas agregadas"):"Estas tarjetas ya estaban")+` en <a href="#flashcards/${mz}">Resúmenes de la UP ${u.n}</a>.`)}
  else if(q==="copia"){const r={id:novoId(),up:u.id,t:t.t,h:paraCopiar(t),c:Date.now(),m:Date.now()};salvaResumo(r);b.disabled=true;av(`Listo. Está en <a href="#resumos/${u.id}">Mis resúmenes</a> y lo podés editar.`)}
}
addEventListener("hashchange",calla);addEventListener("pagehide",calla);
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches?.(".rs-tb.tapada td")){e.preventDefault();e.target.classList.toggle("ve")}});
return{de,simbolo,leyenda,pantalla,calienta:up=>{if(indice(up).length)trae(up).catch(()=>{})}}})();
