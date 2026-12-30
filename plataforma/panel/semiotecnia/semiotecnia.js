"use strict";
/* Pestaña "Semiotecnia". Los textos llegan del banco (SEMIO); cuerpo.js dibuja al paciente y maniobras.js lo mueve. */
window.pantallaSemio=(()=>{
const S=window.SEMIO,M=window.MANIOBRAS,V=(document.querySelector('script[src*="semiotecnia.js"]')?.src.match(/\?.*$/)||[""])[0],CANT=10,MEZCLA=1.1;
const CALMO=matchMedia("(prefers-reduced-motion: reduce)"),casos=S?S.casos.filter(c=>M[c.id]):[],caso=id=>casos.find(c=>c.id===id);
const E={modo:"explorar",id:casos[0]?.id,busca:"",pos:true,i:0,anda:!CALMO.matches,son:false},P={fase:"",fila:[],i:0,mal:[],dada:-1};
const puro=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const mezcla=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- escena: se arma una sola vez y se vuelve a colgar en la página ---------- */
const caja=document.createElement("div");caja.className="se-3d";caja.innerHTML='<div class="se-et" aria-hidden="true"></div><p class="se-av" role="status">Cargando el paciente en 3D…</p>';
/* la rueda mueve la página, salvo con el gesto de pellizco o después de tocar la escena */
caja.addEventListener("wheel",e=>{if(!e.ctrlKey&&document.activeElement!==C?.lienzo)e.stopPropagation()},{capture:true,passive:true});
let C=null,pide=null,t=0,antes=0,de=null,k=1,cuadro=0,visto=true,golpes=-1,toca=0;
const mueve=()=>{toca=performance.now()+1500};
function arma(){
  return pide||=(async()=>{
    const previo=window.THREE;
    await new Promise((ok,mal)=>{const s=document.createElement("script");s.src="../three.min.js"+V;s.onload=ok;s.onerror=mal;document.head.append(s)});
    const three=window.THREE;if(previo)window.THREE=previo;
    const r=await fetch("semiotecnia/cuerpo.json"+V);if(!r.ok)throw Error(r.status);
    C=await crearCuerpo(caja,{three,datos:await r.json(),etiquetas:caja.querySelector(".se-et")});
    C.lienzo.setAttribute("aria-label","Animación en 3D de la maniobra. Arrastrá para girar; con el teclado, usá las flechas.");
    C.lienzo.style.touchAction="pan-y";for(const e of["start","change","end"])C.ctl.addEventListener(e,()=>{if(C.libre)mueve()});C.lienzo.addEventListener("keydown",mueve);new ResizeObserver(mueve).observe(caja);caja.querySelector(".se-av").hidden=true;new IntersectionObserver(e=>{visto=e.at(-1).isIntersecting}).observe(caja);reinicia();
  })().catch(e=>{console.warn(e);pide=null;const a=caja.querySelector(".se-av");a.classList.add("mal");a.textContent="No pude abrir la escena en 3D. Recargá la página. La explicación de la maniobra está completa más abajo."})}
const quien=()=>E.modo==="practicar"?P.fila[P.i]:{id:E.id,pos:E.pos};
const pasos=()=>M[quien().id].pasos.length;
/* cada paso dura lo que se tarda en leerlo */
const dura=()=>{if(E.modo==="practicar")return 5.5;const p=caso(E.id).pasos[E.i];return Math.max(6.5,(p[0].length+p[1].length)/15+1.5)};
function reinicia(){if(!C)return;C.olvida();C.centra();E.i=0;t=0;de=null;k=1;golpes=-1;caja.classList.add("cambia");dibuja();requestAnimationFrame(()=>caja.classList.remove("cambia"));camina()}
function va(i){if(!C){E.i=i;return textoPaso()}de=C.guarda();k=CALMO.matches?1:0;C.centra();E.i=i;t=0;golpes=-1;textoPaso();camina();dibuja()}
function dibuja(){
  const q=quien();if(!C||!q)return;const s=estadoDe(q.id,E.i,!E.anda&&!t&&CALMO.matches?2.4:t,q.pos,C.VACIO);
  if(E.modo==="practicar"&&P.fase!=="ve")s.tags=[];
  C.pinta(s,de,k,t);percute(s.son);
  const b=document.querySelector(`.se-ps button:nth-child(${E.i+1}) i`);if(b)b.style.transform=`scaleX(${E.anda?Math.min(1,t/dura()):1})`}
function camina(){if(!cuadro){antes=0;cuadro=requestAnimationFrame(anima)}}
function anima(ms){
  cuadro=0;if(!C||!caja.isConnected)return;cuadro=requestAnimationFrame(anima);if(!visto||document.hidden){antes=0;return}
  const d=antes?Math.min(.05,(ms-antes)/1000):0;antes=ms;if(k<1)k=Math.min(1,k+d/MEZCLA);
  if(E.anda){t+=d;if(k>=1&&t>dura()){const u=E.i===pasos()-1;if(!u)return va(E.i+1);if(E.modo==="practicar")return va(0)}}
  /* en pausa solo se redibuja si alguien gira la escena o cambia el tamaño */
  if(E.anda||k<1||ms<toca)dibuja()}
function anda(si){E.anda=si;const b=$("#se-play");if(b){b.classList.toggle("on",si);b.setAttribute("aria-label",si?"Pausar":"Reproducir")}if(si)camina()}

/* ---------- sonido de la percusión: sintetizado, solo si se lo pide ---------- */
let ac=null;const TONO={claro:[118,.26,.5],mate:[74,.07,.75],timp:[205,.34,.45]};
function percute(son){
  const b=$("#se-son");if(b&&b.hidden!==!son)b.hidden=!son;if(!son||!E.son||!E.anda||!ac||k<1)return;const n=Math.floor((t-son.f)/son.p);if(n===golpes||t<son.f)return;golpes=n;
  const[f,l,v]=TONO[son.k],a=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),o2=ac.createOscillator(),g2=ac.createGain();
  o.frequency.setValueAtTime(f*1.35,a);o.frequency.exponentialRampToValueAtTime(f,a+.03);g.gain.setValueAtTime(v,a);g.gain.exponentialRampToValueAtTime(.0008,a+l);o.connect(g).connect(ac.destination);o.start(a);o.stop(a+l);
  o2.type="triangle";o2.frequency.value=f*3.1;g2.gain.setValueAtTime(v*.32,a);g2.gain.exponentialRampToValueAtTime(.0008,a+l*.45);o2.connect(g2).connect(ac.destination);o2.start(a);o2.stop(a+l)}

/* ---------- pantalla ---------- */
const bot=(f,v,x,on)=>`<button data-se="${f}" data-v="${v}" aria-pressed="${on}">${x}</button>`;
const cabeza=()=>topo("Semiotecnia","Las maniobras del examen físico, paso a paso y en 3D.")+`<div class="se-top"><div class="seg gr" role="group" aria-label="Modo">${bot("modo","explorar","Explorar",E.modo==="explorar")}${bot("modo","practicar","Practicar",E.modo==="practicar")}</div>${E.modo==="explorar"?`<input class="campo" id="se-q" type="search" placeholder="Buscar maniobra u órgano" aria-label="Buscar maniobra u órgano" autocomplete="off" value="${esc(E.busca)}">`:""}</div>`;
const NOTA=`<p class="cred">Las animaciones muestran la técnica y una respuesta típica; no reemplazan la práctica con un docente. Nervios, ligamentos, meniscos y tiroides son esquemáticos. Modelo del cuerpo adaptado de BodyParts3D, © The Database Center for Life Science, CC BY 4.0.</p>`;
function lista(){
  const g=caso(E.id).g,q=puro(E.busca),l=q?casos.filter(c=>puro([c.n,...c.o,c.explora].join(" ")).includes(q)):casos.filter(c=>c.g===g);
  return`${q?"":`<div class="au-gr" role="group" aria-label="Región">${S.grupos.map(([a,n])=>bot("grupo",a,esc(n),a===g)).join("")}</div>`}${l.length?`<div class="fichas" role="group" aria-label="Maniobras">${l.map(c=>`<button class="ficha" data-se="id" data-v="${c.id}" aria-pressed="${c.id===E.id}">${esc(c.n)}</button>`).join("")}</div>`:`<p class="se-nada">No encontré ninguna maniobra con “${esc(E.busca)}”. Probá con el órgano o con otro nombre.</p>`}`}
const mandos=()=>{const n=pasos();return`<div class="se-h">${E.modo==="explorar"?`<div class="seg" role="group" aria-label="Respuesta">${bot("pos","1","Signo positivo",E.pos)}${bot("pos","0","Normal",!E.pos)}</div>`:""}<div class="se-r"><button class="se-i" id="se-son" data-se="son" aria-pressed="${E.son}" aria-label="Sonido de la percusión" title="Sonido de la percusión" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg></button><button class="se-i" data-se="centra" aria-label="Volver a la vista inicial" title="Volver a la vista inicial"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><circle cx="12" cy="12" r="2"/></svg></button></div></div>`};
const barra=()=>`<div class="se-ps" role="group" aria-label="Pasos">${Array.from({length:pasos()},(_,i)=>`<button data-se="paso" data-v="${i}" aria-label="Paso ${i+1}" ${i===E.i?'aria-current="step"':""}><i style="transform:scaleX(${i<E.i?1:0})"></i></button>`).join("")}</div>`;
const play=()=>`<button class="se-pl${E.anda?" on":""}" id="se-play" data-se="play" aria-label="${E.anda?"Pausar":"Reproducir"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M8 5.500v13l11-6.500z"/><path class="p2" d="M7 5.500h3.500v13H7zM13.500 5.500H17v13h-3.500z"/></svg></button>`;
function textoPaso(){
  const c=$("#se-c");if(!c)return;const foco=document.activeElement?.dataset?.se==="paso";
  c.innerHTML=E.modo==="practicar"?barra():barra()+`<div class="se-m">${play()}<div class="se-tx"><h3>${E.i+1}. ${esc(caso(E.id).pasos[E.i][0])}</h3><p>${esc(caso(E.id).pasos[E.i][1])}</p></div></div>`;
  if(foco)$(`.se-ps button:nth-child(${E.i+1})`)?.focus({preventScroll:true})}
function ficha(){
  const c=caso(E.id);return`<h2>${esc(c.n)}</h2><p class="au-clave">${esc(c.clave)}</p><dl>${[["Qué explora",c.explora],["Respuesta normal",c.neg],["Signo positivo",c.pos],["Por qué pasa",c.porque],["Causas para pensar",c.causas],["Cuánto vale",c.valor],["Error frecuente",c.ojo]].map(([a,x])=>`<div><dt>${a}</dt><dd>${esc(x)}${a==="Cuánto vale"&&c.fuente?` <a href="https://doi.org/${esc(c.fuente[1])}" target="_blank" rel="noopener noreferrer">${esc(c.fuente[0])}</a>`:""}</dd></div>`).join("")}</dl>`}
function cuelga(){$("#se-esc").prepend(caja);caja.querySelector(".se-h")?.remove();caja.insertAdjacentHTML("beforeend",mandos());textoPaso();if(C)reinicia();else arma()}
function pinta(){
  if(E.modo==="practicar"){
    if(!P.fase||P.fase==="fin"){$("#tela").innerHTML=cabeza()+(P.fase==="fin"?final():inicio())+NOTA;return}
    $("#tela").innerHTML=cabeza()+`<div class="se pr"><section class="cx se-e" id="se-esc" aria-label="Animación"><div class="se-c" id="se-c"></div></section><section class="cx se-q" id="se-p">${pregunta()}</section></div>`+NOTA;return cuelga()}
  $("#tela").innerHTML=cabeza()+`<div class="se"><section class="cx au-c se-l" id="se-l">${lista()}</section><section class="cx se-e" id="se-esc" aria-label="Animación"><div class="se-c" id="se-c"></div></section><article class="cx se-f" id="se-f">${ficha()}</article></div>`+NOTA;cuelga();centraLista()}
/* en el celular las filas se deslizan: deja a la vista lo elegido */
function centraLista(){$$("#se-l [aria-pressed=true]").forEach(b=>{const f=b.parentElement;f.scrollLeft=b.offsetLeft-f.offsetLeft-(f.clientWidth-b.offsetWidth)/2})}
function abre(id){E.id=id;E.i=0;$("#se-l").innerHTML=lista();$("#se-f").innerHTML=ficha();textoPaso();if(!CALMO.matches)anda(true);reinicia();centraLista()}

/* ---------- práctica ---------- */
/* para decidir si la respuesta es normal hace falta que la diferencia se vea en el cuerpo, no en un cartel */
const SE_VE=["murphy","rovsing","babinski","trendelenburg","thompson","lachman","cajon","allen","godet","romberg","mingazzini","brudzinski","kernig","lasegue","thomas","clonus"].filter(x=>caso(x));
function opciones(c){const cerca=mezcla(casos.filter(x=>x.g===c.g&&x!==c));return mezcla([c,...cerca,...mezcla(casos.filter(x=>x.g!==c.g))].slice(0,4)).map(x=>x.id)}
function empieza(g,l){
  const b=l||mezcla(casos.filter(c=>!g||c.g===g)).slice(0,CANT).map(c=>c.id);let v=0;
  P.g=g;P.fila=b.map((id,n)=>{const r=!l&&n%3===2&&SE_VE.includes(id);return r?{id,tipo:"r",pos:v++%2?Math.random()<.5:false,o:["1","0"]}:{id,tipo:"n",pos:true,o:opciones(caso(id))}});
  P.i=0;P.mal=[];P.dada=-1;P.fase="pide";E.i=0;E.anda=true;pinta();RUEDA().scrollTop=0;$("#se-preg")?.focus({preventScroll:true})}
const inicio=()=>`<div class="au-ser">${[["","De todo un poco"],...S.grupos].map(([g,n])=>{const x=Math.min(CANT,casos.filter(c=>!g||c.g===g).length);return`<button class="cx" data-se="tema" data-v="${g}"><b>${esc(n)}</b><small>${x} preguntas mirando la animación</small></button>`}).join("")}</div>`;
const buena=q=>q.tipo==="r"?(q.pos?"1":"0"):q.id,nombre=(q,x)=>q.tipo==="r"?(x==="1"?"Signo positivo":"Respuesta normal"):caso(x).n;
function pregunta(){
  const q=P.fila[P.i],c=caso(q.id),ya=P.fase==="ve",ok=ya&&q.o[P.dada]===buena(q),pct=(P.i+(ya?1:0))/P.fila.length*100;
  return`<div class="au-barra" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance"><i style="width:${pct}%"></i></div><p class="au-paso"><span>${esc(P.g?S.grupos.find(x=>x[0]===P.g)[1]:"Todas las regiones")}</span><span>${P.i+1} de ${P.fila.length}</span></p>
  <h2 id="se-preg" tabindex="-1">${q.tipo==="r"?esc(c.n)+": ¿qué respuesta ves?":"¿Qué maniobra es?"}</h2>
  ${q.o.map((x,j)=>`<button class="op ${!ya?"":x===buena(q)?"c":j===P.dada?"e":""}" data-se="op" data-v="${j}" ${ya?"disabled":""}><b>${"ABCD"[j]}</b><span>${esc(nombre(q,x))}</span>${!ya?"":x===buena(q)?"<small>Correcta</small>":j===P.dada?"<small>Tu respuesta</small>":""}</button>`).join("")}
  <div aria-live="polite">${ya?`<div class="ex"><b>${ok?"¡Correcto!":"Incorrecto"}</b><span>${esc(q.tipo==="r"?(q.pos?c.pos:c.neg):c.clave)}</span></div>`:""}</div>
  ${ya?`<button class="btn" data-se="sigue">${P.i+1<P.fila.length?"Siguiente":"Ver resultado"}</button>`:""}<button class="link au-sale" data-se="sale">Salir de la práctica</button>`}
function final(){
  const n=P.fila.length,ok=n-P.mal.length;return`<section class="cx au-fin"><h2 id="se-preg" tabindex="-1">${ok===n?`Acertaste las ${n}`:`Acertaste ${ok} de ${n}`}</h2>${P.mal.length?`<ul>${P.mal.map(id=>`<li><span><b>${esc(caso(id).n)}</b>${esc(caso(id).clave)}</span><button class="btn vz" data-se="ver" data-v="${id}">Ver maniobra</button></li>`).join("")}</ul>`:""}<div class="au-acc">${P.mal.length?`<button class="btn" data-se="fallos">Practicar las que fallé</button>`:""}<button class="btn ${P.mal.length?"vz":""}" data-se="otra">Otras preguntas</button><button class="btn vz" data-se="sale">Elegir otra región</button></div></section>`}

/* ---------- eventos ---------- */
function hacer(f,v){
  if(f==="modo"){if(E.modo===v&&v!=="practicar")return;E.modo=v;E.busca="";P.fase="";E.i=0;pinta();return $(`[data-se=modo][data-v="${v}"]`).focus({preventScroll:true})}
  if(f==="grupo"){abre(casos.find(c=>c.g===v).id);return $(`[data-se=grupo][data-v="${v}"]`).focus({preventScroll:true})}
  if(f==="id"){abre(v);const r=$("#se-esc").getBoundingClientRect();/* que la escena quede a la vista */if(r.top>innerHeight*.45||r.top<0)$("#se-esc").scrollIntoView({block:"start",behavior:CALMO.matches?"auto":"smooth"});return $(`[data-se=id][data-v="${v}"]`)?.focus({preventScroll:true})}
  if(f==="ver"){E.modo="explorar";E.id=v;E.i=0;P.fase="";pinta();return RUEDA().scrollTop=0}
  if(f==="pos"){const p=v==="1";if(p===E.pos)return;E.pos=p;$$("[data-se=pos]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v));/* la diferencia se ve en el último paso */return va(pasos()-1)}
  if(f==="paso")return va(+v);
  if(f==="play"){if(!E.anda&&E.i===pasos()-1&&t>dura()){va(0);return anda(true)}return anda(!E.anda)}
  if(f==="centra"){if(C){C.centra();dibuja()}return}
  if(f==="son"){E.son=!E.son;$("#se-son").setAttribute("aria-pressed",E.son);if(E.son)try{ac||=new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}return}
  if(f==="tema")return empieza(v);if(f==="otra")return empieza(P.g);if(f==="fallos")return empieza(P.g,P.mal);
  if(f==="sale"){P.fase="";E.i=0;pinta();return RUEDA().scrollTop=0}
  if(f==="op"&&P.fase==="pide"){const q=P.fila[P.i];P.dada=+v;P.fase="ve";if(q.o[P.dada]!==buena(q))P.mal.push(q.id);$("#se-p").innerHTML=pregunta();dibuja();return $("[data-se=sigue]").focus()}
  if(f==="sigue"){P.dada=-1;if(++P.i>=P.fila.length){P.fase="fin";pinta()}else{P.fase="pide";E.i=0;$("#se-p").innerHTML=pregunta();textoPaso();reinicia()}RUEDA().scrollTop=0;$("#se-preg").focus({preventScroll:true})}}
const T=$("#tela");
T.addEventListener("click",e=>{const b=e.target.closest("[data-se]");if(b)hacer(b.dataset.se,b.dataset.v)});
T.addEventListener("input",e=>{if(e.target.id==="se-q"){E.busca=e.target.value;$("#se-l").innerHTML=lista()}});
window.__semio={E,P,casos,hacer,caja,get C(){return C},get t(){return t},fija(x){t=x;k=1;de=null;dibuja()}};
return()=>{if($(".se-top"))return;/* un dato nuevo del banco no debe cortar la animación */
  if(!S){$("#tela").innerHTML=topo("Semiotecnia","No pude abrir esta sección. Recargá la página en un momento.");return}pinta()};
})();
/* app.js pinta la primera pantalla antes de que llegue este archivo */
if(location.hash.startsWith("#semiotecnia"))mostra(false);
