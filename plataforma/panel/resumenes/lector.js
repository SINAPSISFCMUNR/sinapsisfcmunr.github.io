"use strict";
/* Resúmenes por UP (#resumenes, #resumenes/<up>, #resumenes/<up>/<materia>[/<tema>]): en cada UP, una carpeta por asunto («Fisiología de la visión») con todo en un solo texto corrido.
   Los temas de la guía son los capítulos. El caso, la mesa oral y las preguntas de todos los capítulos van juntos al final.
   RESINDICE (fila RES de `contenidos`) dice qué temas tienen material; el texto de cada UP (fila RES_<ÁREA>_<letra>) se pide al abrirla.
   Ese texto trae {temas:{id:{t,h,q,m}}, materias:{grupo:{h:"<p>entrada</p>",e:{id:"<p>enlace</p>"}}}}; `materias` es opcional. */
const LECTOR=(()=>{
const LIMPIA={ALLOWED_TAGS:["p","h2","h3","section","ul","ol","li","strong","em","b","small","aside","div","table","thead","tbody","tr","th","td"],ALLOWED_ATTR:["class","id","scope","data-sim","data-lam","data-t","data-cla","data-atlas"],ALLOW_DATA_ATTR:false};
/* las claves de `contenidos` no admiten números: cyd-1 es RES_CYD_A, cyd-2 es RES_CYD_B... */
const fila=up=>{const [a,n]=up.split("-");return"RES_"+a.toUpperCase()+"_"+String.fromCharCode(64+ +n)};
const textos=new Map(),indice=up=>window.RESINDICE?.[up]||[];
const trae=up=>{if(!textos.has(up))textos.set(up,TEXTOS(fila(up)).then(v=>{if(!v?.temas)throw Error("vacío");return v}).catch(e=>{textos.delete(up);throw e}));return textos.get(up)};
const grupo=id=>id.replace(/\d+$/,""),tiempo=m=>m<60?m+" min":Math.floor(m/60)+" h"+(m%60?" "+m%60+" min":"");
/* cada grupo de la guía es una carpeta con nombre propio; actividades y autoevaluación van en una sola */
const CARPETAS={"Química Biológica: glúcidos":"Química de los glúcidos","Química Biológica: lípidos":"Química de los lípidos","Salud Mental: módulo Infancias":"Salud Mental de las infancias","Salud Mental: módulo Adolescencias":"Salud Mental de las adolescencias","Salud Mental: módulo Adultez Joven":"Salud Mental de la adultez joven","Salud Mental: módulo Adultez Mayor":"Salud Mental de la adultez mayor","Secretaría de Género":"Género y salud","Fisiología Humana: páncreas endócrino":"Fisiología del páncreas endócrino","Fisiología: metabolismo fosfocálcico":"Metabolismo fosfocálcico",
 "Anatomía Normal: generalidades":"Anatomía general","Anatomía Normal: columna vertebral":"Anatomía de la columna vertebral","Anatomía Normal: cráneo":"Anatomía del cráneo","Química Biológica: nociones básicas":"Química básica","Química Biológica: proteínas":"Química de las proteínas","Química Biológica: enzimas":"Enzimas",
 "Biología: genética mendeliana":"Genética mendeliana","Histología y Embriología: la célula":"Histología de la célula","Química Biológica: bases moleculares de la herencia":"Bases moleculares de la herencia","Química Biológica: del ADN a la síntesis proteica":"Del ADN a la síntesis proteica","Química Biológica: membranas":"Membranas biológicas",
 "Inmunología (se evalúa en el 3.er parcial)":"Inmunología","Anatomía Normal: sistema genital":"Anatomía del sistema genital","Anatomía Normal: sistema nervioso":"Anatomía del sistema nervioso","Salud Mental: infancias":"Salud Mental de las infancias","Fisiología Humana: procesos sensoriales":"Fisiología de los procesos sensoriales","Fisiología Humana: sensibilidad somática":"Fisiología de la sensibilidad somática","Salud Mental: adolescencias":"Salud Mental de las adolescencias",
 "Inmunología: sistema inmune e inmunidad innata":"Sistema inmune e inmunidad innata","Inmunología: inmunidad adquirida":"Inmunidad adquirida","Química Biológica: inmunoglobulinas":"Química de las inmunoglobulinas","Anatomía: huesos y articulaciones del miembro superior":"Huesos y articulaciones del miembro superior","Anatomía: músculos del miembro superior":"Músculos del miembro superior","Anatomía: huesos y articulaciones del miembro inferior":"Huesos y articulaciones del miembro inferior","Anatomía: músculos y marcha":"Músculos del miembro inferior y marcha","Fisiología Humana: dolor":"Fisiología del dolor","Salud Mental: adultez":"Salud Mental de la adultez","Salud Mental: adultez mayor":"Salud Mental de la adultez mayor",
 "Fisiología Humana: músculo":"Fisiología del músculo","Anatomía Normal: corazón":"Anatomía del corazón","Fisiología Humana: circulación":"Fisiología de la circulación","Fisiología Humana: el corazón":"Fisiología del corazón","Física Biológica: hemodinamia":"Física de la circulación","Salud Mental: trabajo infantil":"Trabajo infantil y salud mental","Salud Mental: trabajo y funciones de la mente":"Funciones de la mente en la infancia","Anatomía Normal: aparato respiratorio":"Anatomía del aparato respiratorio","Química Biológica: metabolismo del hemo":"Metabolismo del hemo","Anatomía Normal: grandes vasos":"Anatomía de los grandes vasos","Fisiología Humana: regulación de la circulación":"Regulación de la circulación","Fisiología Humana: electrocardiograma":"Electrocardiograma","Fisiología Humana: temperatura corporal":"Temperatura corporal","Anatomía Normal: sistema nervioso autónomo":"Anatomía del sistema nervioso autónomo","Fisiología Humana: estrés":"Estrés","Fisiología Humana: sistema nervioso autónomo":"Fisiología del sistema nervioso autónomo","Fisiología Humana: glándula suprarrenal":"Fisiología de la glándula suprarrenal","Química Biológica: regulación del metabolismo":"Regulación del metabolismo","Fisiología Humana: actividad física":"Fisiología de la actividad física","Fisiología Humana: ritmos circadianos":"Ritmos circadianos","Fisiología Humana: hormonas y trabajo muscular":"Hormonas y trabajo muscular","Fisiología Humana: envejecimiento":"Fisiología del envejecimiento",
 "Anatomía: visión":"Anatomía de la visión","Anatomía: audición":"Anatomía de la audición","Física Biológica: óptica y visión":"Física de la visión","Física Biológica: sonido y audición":"Física del sonido y la audición","Fisiología Humana: visión":"Fisiología de la visión","Fisiología Humana: audición":"Fisiología de la audición"};
const nombre=(n,up)=>/^(Actividades|Autoevaluación)/.test(n)?"Para integrar":n==="Anatomía: vasos, nervios y topografía"?`Vasos, nervios y topografía del miembro ${up==="cyd-10"?"superior":"inferior"}`:CARPETAS[n]||n.replace(/: módulo /,": ");
function materias(up){
  const l=indice(up),m=new Map();
  for(const g of GUIA[up]?.grupos||[]){const t=l.filter(x=>grupo(x[0])===g.id);if(!t.length)continue;const n=nombre(g.n,up);
    if(!m.has(n))m.set(n,{id:g.id,n,partes:[],min:0,temas:0});const x=m.get(n);x.partes.push({id:g.id,n:g.n,t});x.min+=t.reduce((s,y)=>s+y[2],0);x.temas+=t.length}
  return[...m.values()]}
const donde=(up,tema)=>{const g=grupo(tema),m=indice(up).some(x=>x[0]===tema)&&materias(up).find(m=>m.partes.some(p=>p.id===g));return m?`#resumenes/${up}/${m.id}/${tema}`:""};
let voz=null;const calla=()=>{if(voz){voz=null;speechSynthesis.cancel()}};
const llano=s=>new DOMParser().parseFromString(s,"text/html").body.textContent;
const tela=()=>document.querySelector("#tela");

/* ---- elegir ---- */
function elegir(){
  const a=AREAS.find(x=>x.id===area);
  tela().innerHTML=topo("Resúmenes <span>por UP</span>","Elegí el área y la UP. Cada una tiene sus carpetas, y cada carpeta, un resumen completo.")+`<div class="ars" role="group" aria-label="Área">${AREAS.map(x=>`<button class="ar" data-f="area" data-v="${x.id}" aria-pressed="${x.id===area}" ${x.u?"":"disabled"}>${icone(x)}<b>${esc(x.n)}</b><small>${rotuloArea(x)}</small></button>`).join("")}</div>
  <div class="ups">${UPS.filter(x=>x.a===a).map(x=>{const m=materias(x.id),d=`<b>UP ${x.n}</b><span>${esc(tituloUp(x.id))}</span><small class="qt-up">${m.length?pl(m.length,"resumen","resúmenes")+", "+tiempo(m.reduce((s,y)=>s+y.min,0)):"En preparación"}</small>`;return m.length?`<a class="upc" href="#resumenes/${x.id}">${d}</a>`:`<div class="upc rs-no">${d}</div>`}).join("")}</div>${sinUps()}`}
function unaUp(u){
  area=u.a.id;const m=materias(u.id);
  tela().innerHTML=`<a class="volta" href="#resumenes">Volver a las UPs</a>`+topo(`${u.a.n} <span>UP ${u.n}</span>`,esc(tituloUp(u.id)))+(m.length?`<div class="rs-ms">${m.map(x=>`<a class="rs-m" href="#resumenes/${u.id}/${x.id}">${CAPA.de(u.id,x.id)}<b>${esc(x.n)}</b><span>${x.partes.flatMap(p=>p.t).map(t=>esc(t[1].split(":")[0])).join(" · ")}</span><small>${tiempo(x.min)} · ${pl(x.temas,"capítulo","capítulos")}</small></a>`).join("")}</div>`:`<p class="vazio">Los resúmenes de esta UP están en preparación.</p>`);
  if(m.length)trae(u.id).catch(()=>{})}

/* ---- armar el texto único ---- */
function une(u,m,v){
  const d=document.implementation.createHTMLDocument(""),R=d.body,caso=[],mesa=[],pre=[],libro=[],vistos=new Set(),caps=[];let casoN="",n=0,h=v.materias?.[m.id]?`<div class="rs-en">${v.materias[m.id].h}</div>`:"";
  for(const p of m.partes){if(m.partes.length>1&&p.n)h+=`<p class="rs-pa-t">${esc(p.n)}</p>`;
    for(const [id] of p.t){const t=v.temas[id];if(!t)throw Error("falta "+id);n++;caps.push({id,n,t:t.t,p:p.n});
      R.innerHTML=t.h;
      R.querySelectorAll("aside").forEach(a=>{const c=[...a.children].slice(1).map(x=>x.innerHTML).join(" "),q=a.classList.contains("rs-mesa")?mesa:a.classList.contains("rs-caso")?caso:a.classList.contains("rs-libro")?libro:null;if(!q)return;if(q===caso)casoN=a.firstElementChild.textContent;q.push([t.t,c]);a.remove()});
      R.querySelectorAll("[data-sim],[data-lam],[data-atlas]").forEach(e=>{const k=e.dataset.sim?"s"+e.dataset.sim:e.dataset.lam?"l"+e.dataset.lam:"a"+e.dataset.atlas;if(vistos.has(k))e.remove();else vistos.add(k)});
      R.querySelectorAll("h2").forEach(x=>{const y=d.createElement("h3");y.id=id+"-"+x.id;y.innerHTML=x.innerHTML;x.replaceWith(y)});
      h+=`<section class="rs-cap"><h2 id="c-${id}"><small>${n}</small> ${esc(t.t)}</h2>${v.materias?.[p.id]?.e?.[id]||""}${R.innerHTML}</section>`;pre.push([t.t,t.q])}}
  const jun=(id,t,l)=>{if(!l.length)return"";caps.push({id,t,fin:1});return`<section class="rs-cap rs-j"><h2 id="c-${id}">${t}</h2>${l.map(([a,c])=>`<div class="rs-ju"><b>${esc(a)}</b><p>${c}</p></div>`).join("")}</section>`};
  h+=jun("caso",esc(casoN),caso)+jun("mesa","Para la mesa oral",mesa)+jun("libro","Para profundizar",libro);caps.push({id:"pre",t:"Preguntate",fin:1});
  return{h,caps,pre}}

async function leer(u,m,tema){
  const T=tela(),clave=u.id+"/"+m.id,ya=T.querySelector(".rs");area=u.a.id;
  if(ya?.dataset.k===clave){if(tema&&ya.dataset.t!==tema){ya.dataset.t=tema;salta(ya,tema)}return} // llegó algo de la cuenta: no se rehace la página que está leyendo
  calla();const ms=materias(u.id),k=ms.findIndex(x=>x.id===m.id),an=ms[k-1],si=ms[k+1];
  T.innerHTML=`<article class="rs" lang="es" data-k="${clave}" data-t="${esc(tema||"")}"><a class="volta" href="#resumenes/${u.id}">Volver a la UP ${u.n}</a>
   <header class="rs-cab">${CAPA.de(u.id,m.id)}<p>${esc(u.a.n)} · UP ${u.n}${tituloUp(u.id)?" · "+esc(tituloUp(u.id)):""}</p><h1>${esc(m.n)}</h1><p>${tiempo(m.min)} de lectura · ${pl(m.temas,"capítulo","capítulos")}</p><div class="rs-ac"></div></header>
   <div class="rs-gr"><div class="rs-cuerpo"><p class="vazio">Abriendo el resumen.</p></div><nav class="rs-in" aria-label="Capítulos"></nav></div></article>`;
  let o;try{o=une(u,m,await trae(u.id))}catch(e){console.warn(e);const c=T.querySelector(`.rs[data-k="${clave}"] .rs-cuerpo`);if(c){c.innerHTML=`<p class="vazio">No pude abrir el resumen. Revisá internet.</p><button class="btn" type="button">Probar de nuevo</button>`;c.querySelector("button").onclick=()=>{T.querySelector(".rs").dataset.k="";leer(u,m,tema)}}return}
  const art=T.querySelector(`.rs[data-k="${clave}"]`);if(!art)return; // ya se fue a otra pantalla
  const cu=art.querySelector(".rs-cuerpo"),caps=o.caps,opc=c=>`<option value="${c.id}">${c.n?c.n+". ":""}${esc(c.t)}</option>`;
  cu.innerHTML=`<label class="rs-ir"><span>Capítulo</span><select>${caps.map(opc).join("")}</select></label>`+DOMPurify.sanitize(o.h,LIMPIA)+`<section class="rs-pr rs-cap"><h2 id="c-pre">Preguntate</h2>${o.pre.map(([t,q])=>`<h3>${esc(t)}</h3>${q.map(([q,a])=>`<details><summary>${DOMPurify.sanitize(q,LIMPIA)}</summary><p>${DOMPurify.sanitize(a,LIMPIA)}</p></details>`).join("")}`).join("")}</section>
   <footer class="rs-pie"><nav aria-label="Otros resúmenes">${an?`<a href="#resumenes/${u.id}/${an.id}"><small>Anterior</small>${esc(an.n)}</a>`:"<span></span>"}${si?`<a class="sg" href="#resumenes/${u.id}/${si.id}"><small>Siguiente</small>${esc(si.n)}</a>`:""}</nav>
   <p class="fonte">Texto propio de SINAPSIS, según los contenidos de la guía 2026. No reemplaza la bibliografía de la cátedra.${CAPA.foto(u.id,m.id)?` Foto de la portada: ${esc(CAPA.foto(u.id,m.id))}, en OpenStax, CC BY 4.0, recortada.`:""}${CAPA.atlas(u.id,m.id)||/data-lam|data-atlas|"planos"/.test(o.h)?' Imágenes: atlas SINAPSIS, a partir de <a href="https://www.z-anatomy.com" target="_blank" rel="noopener noreferrer">Z-Anatomy</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>.':""}</p></footer>`;
  SIMUL.monta(cu);
  cu.querySelectorAll(".rs-tb").forEach(b=>{if(b.querySelectorAll("tbody tr").length<3)return;const p=document.createElement("button");p.type="button";p.className="rs-lk";p.dataset.rs="tapa";p.setAttribute("aria-pressed","false");p.textContent="Tapar y practicar";b.before(p)});
  let pa="";art.querySelector(".rs-in").innerHTML=caps.map(c=>{const t=m.partes.length>1&&c.p&&c.p!==pa?`<b>${esc(pa=c.p)}</b>`:c.fin&&pa!=="fin"?(pa="fin","<b>Para cerrar</b>"):"";return t+`<button type="button" data-rs="va" data-v="${c.id}">${c.n?`<i>${c.n}</i>`:""}<span>${esc(c.t)}</span></button>`}).join("");
  art.querySelector(".rs-ac").innerHTML=("speechSynthesis"in window?`<button type="button" class="btn vz" data-rs="voz">Escuchar</button>`:"")+(MIRA?"":`<button type="button" class="btn vz" data-rs="tarj">Pasar a flashcards</button>`)+`<span class="rs-av" role="status"></span>`;
  art.addEventListener("click",e=>toca(e,art,u,m));cu.querySelector(".rs-ir select").addEventListener("change",e=>salta(art,e.target.value));
  sigue(art);if(tema)salta(art,tema)}
function salta(art,id){const h=art.querySelector("#c-"+CSS.escape(id));if(!h)return;h.tabIndex=-1;h.scrollIntoView({behavior:"auto"});h.focus({preventScroll:true})}
/* marca en el índice el capítulo que se está leyendo */
const actual=art=>{let a=null;for(const h of art.querySelectorAll(".rs-cap>h2")){if(a&&h.getBoundingClientRect().top>innerHeight*.35)break;a=h}return a?.id.slice(2)};
function sigue(art){let p=0;const ve=()=>{p=0;if(!art.isConnected){removeEventListener("scroll",on,true);return}const id=actual(art);art.querySelector(".rs-ir select").value=id;
    art.querySelectorAll(".rs-in button").forEach(b=>{const s=b.dataset.v===id;if(s===b.hasAttribute("aria-current"))return;if(s){b.setAttribute("aria-current","true");const n=b.parentElement;if(b.offsetTop<n.scrollTop||b.offsetTop+b.offsetHeight>n.scrollTop+n.clientHeight)n.scrollTop=b.offsetTop-n.clientHeight/2}else b.removeAttribute("aria-current")})},on=()=>{p||=requestAnimationFrame(ve)};
  addEventListener("scroll",on,{passive:true,capture:true});ve()}
function toca(e,art,u,m){
  const celda=e.target.closest(".rs-tb.tapada td");if(celda){celda.classList.toggle("ve");return}
  const b=e.target.closest("[data-rs]");if(!b)return;const av=x=>{art.querySelector(".rs-av").innerHTML=x},q=b.dataset.rs;
  if(q==="tapa"){const c=b.nextElementSibling,on=c.classList.toggle("tapada");c.querySelectorAll("td").forEach(x=>{x.classList.remove("ve");if(on)x.tabIndex=0;else x.removeAttribute("tabindex")});b.setAttribute("aria-pressed",on);b.textContent=on?"Mostrar todo":"Tapar y practicar"}
  else if(q==="va")salta(art,b.dataset.v)
  else if(q==="voz"){if(voz){calla();b.textContent="Escuchar";return}
    const cs=[...art.querySelectorAll(".rs-cap")],c0=Math.max(0,cs.findIndex(c=>c.querySelector("h2").id==="c-"+actual(art)));
    const fr=cs.slice(c0).flatMap(c=>{const d=c.cloneNode(true);d.querySelectorAll(".rs-sim,.rs-at,.rs-cla,.rs-lk,h2 small").forEach(x=>x.remove());return[...d.querySelectorAll("p,li,h2,h3,tbody tr,.rs-ju>b,aside>b,summary")].map(x=>x.tagName==="TR"?[...x.children].map(c=>c.textContent).join(". "):x.textContent+(/^H/.test(x.tagName)?".":""))}).flatMap(s=>s.match(/[^.;:?]+[.;:?]?/g)||[]).map(s=>s.trim()).filter(Boolean);
    const vs=speechSynthesis.getVoices(),v=vs.find(x=>/es[-_]AR/i.test(x.lang))||vs.find(x=>/es[-_](MX|US|419)/i.test(x.lang))||vs.find(x=>/^es/i.test(x.lang)),yo=voz={};b.textContent="Detener";
    const sig=i=>{if(voz!==yo)return;if(i>=fr.length||!art.isConnected){voz=null;b.textContent="Escuchar";return}const s=new SpeechSynthesisUtterance(fr[i]);s.lang=v?.lang||"es-AR";if(v)s.voice=v;s.rate=1;s.onend=()=>sig(i+1);s.onerror=()=>{if(voz===yo){voz=null;b.textContent="Escuchar";av("Este navegador no pudo leer en voz alta.")}};speechSynthesis.speak(s)};sig(0)}
  else if(MIRA)return;
  else if(q==="tarj")trae(u.id).then(v=>{const mz="rs-"+u.id;if(!S.mazos[mz]||S.mazos[mz].x){S.mazos={...S.mazos,[mz]:{n:"Resúmenes de la UP "+u.n,p:"a-"+u.a.id}};guarda("mazos",false)}
    const n={};m.partes.flatMap(p=>p.t).forEach(([id])=>v.temas[id].q.forEach(([a,c],i)=>{const k=`rs-${u.id}-${id}-${i}`;if(!S.meus[k])n[k]={q:llano(a),a:llano(c),ar:u.a.id,mz}}));const c=Object.keys(n).length;if(c){S.meus={...S.meus,...n};guarda("meus",false)}
    av((c?pl(c,"tarjeta agregada","tarjetas agregadas"):"Estas tarjetas ya estaban")+` en <a href="#flashcards/${mz}">Resúmenes de la UP ${u.n}</a>.`)}).catch(()=>av("No pude abrir las preguntas. Revisá internet."))
}
function pantalla(sub,mat,tema){const u=UPS.find(x=>x.id===sub);if(!u)return elegir();const m=mat&&materias(u.id).find(x=>x.id===mat);return m?leer(u,m,tema):unaUp(u)}
addEventListener("hashchange",calla);addEventListener("pagehide",calla);
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches?.(".rs-tb.tapada td")){e.preventDefault();e.target.classList.toggle("ve")}});
return{pantalla,donde,materias,hay:up=>indice(up).length>0}})();
