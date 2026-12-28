"use strict";
/* Flashcards, pestaña Importar: elegir archivo, elegir mazos y sumarlos a S.meus y S.mazos.
   Los lectores (leeanki.js y fzstd.min.js) se bajan recién al elegir un archivo. */
const IMPORTA=(()=>{
/* todas las tarjetas del alumno van en una sola fila de `progreso`, que acepta hasta 2 MB */
const MAX_T=3000,MAX_B=1.4e6;
const nada=()=>({fase:"",n:0,error:"",R:null,arbol:[],si:new Set(),p:"",agenda:true,img:false,fin:null});let I=nada(),turno=0;
const pesa=o=>new Blob([JSON.stringify(o)]).size;
let lectores=null;
const baja=()=>lectores??=Promise.all(["mazos/fzstd.min.js","mazos/leeanki.js"].map(s=>new Promise((ok,mal)=>{const e=document.createElement("script");e.src=s+(document.querySelector('script[src*="nube.js"]')?.src.match(/\?.*/)?.[0]||"");e.onload=ok;e.onerror=mal;document.body.append(e)}))).catch(e=>{lectores=null;throw e});

/* los mazos del archivo, en orden y con los de arriba aunque no tengan tarjetas propias */
function ramas(R){
  const m=new Map(),clave=p=>p.join("\x1f"),cuantas=new Map();for(const c of R.cartas)cuantas.set(c.m,(cuantas.get(c.m)||0)+1);
  for(const[k,p]of R.mazos){if(!p.length)p.push("Importadas");for(let i=1;i<=p.length;i++){const q=p.slice(0,i),c=clave(q);if(!m.has(c))m.set(c,{c,p:q,n:0,ks:new Set()});if(i===p.length){const x=m.get(c);x.ks.add(k);x.n+=cuantas.get(k)||0}}}
  return[...m.values()].sort((a,b)=>{for(let i=0;;i++){if(a.p[i]===undefined)return b.p[i]===undefined?0:-1;if(b.p[i]===undefined)return 1;const o=a.p[i].localeCompare(b.p[i],"es",{numeric:true,sensitivity:"base"})||(a.p[i]<b.p[i]?-1:a.p[i]>b.p[i]?1:0);if(o)return o}})}
const debajo=(a,b)=>b.c===a.c||b.c.startsWith(a.c+"\x1f");
/* qué entraría con lo elegido ahora */
function plan(){
  const ks=new Set(I.arbol.filter(m=>I.si.has(m.c)).flatMap(m=>[...m.ks])),el=I.R.cartas.filter(c=>ks.has(c.m)),ya=el.filter(c=>S.meus[c.id]).length;
  const nuevas=el.filter(c=>!S.meus[c.id]),foto=nuevas.filter(c=>c.iq),van=I.img?nuevas:nuevas.filter(c=>!c.iq);
  let lugar=MAX_T-Object.keys(S.meus).length,b=MAX_B-pesa(S.meus),i=0;for(;i<van.length&&lugar>0;i++,lugar--){b-=pesa([van[i].q,van[i].a])+80;if(b<0)break}
  return{ya,foto:foto.length,resp:van.filter(c=>c.ia).length,quiere:van.length,van:van.slice(0,i),agenda:van.some(c=>c.r)}}

/* ---------- pantalla ---------- */
const frase=x=>`<p>${x}</p>`,marca=(id,v,t)=>`<label class="chave"><input type="checkbox" id="${id}" ${v?"checked":""}>${t}</label>`;
const elegir=()=>`<section class="cx i-caja" id="i-suelta"><h2>Traé los mazos que ya usás en Anki</h2><p>Elegí un archivo .apkg, o un texto con pregunta y respuesta separadas por tabulación.</p>${I.error?`<p class="z-err" role="alert">${esc(I.error)}</p>`:""}<button class="btn" data-f="i-abre">Elegir archivo</button><p class="fonte">El archivo no se sube: se lee en tu dispositivo y se guardan solo las tarjetas que elijas.</p></section>
  <section class="cx i-como"><h2>Cómo sacar el archivo de Anki</h2><ol class="pontos"><li>En la computadora, abrí Anki y tocá la rueda al lado del mazo.</li><li>Elegí Exportar y dejá el formato “Paquete de mazos de Anki (.apkg)”.</li><li>Para traer también tus repasos, marcá la opción de incluir la programación.</li><li>Guardá el archivo y elegilo acá.</li></ol><p class="fonte">Por ahora llega el texto de las tarjetas, sin imágenes ni audio.</p></section>`;
function resumen(){
  const x=plan(),l=[];
  if(x.ya)l.push(`${pl(x.ya,"tarjeta ya estaba","tarjetas ya estaban")} en tus mazos y no se repite${x.ya===1?"":"n"}.`);
  if(x.quiere&&!x.van.length)l.push(`<b>No queda lugar.</b> Llegaste al máximo de ${MAX_T.toLocaleString("es-AR")} tarjetas propias: eliminá las que ya no uses para importar otras.`);
  else if(x.van.length<x.quiere)l.push(`<b>Entran ${x.van.length} de ${x.quiere}.</b> Podés tener hasta ${MAX_T.toLocaleString("es-AR")} tarjetas propias: desmarcá los mazos que no necesites.`);
  if(x.resp)l.push(`${pl(x.resp,"respuesta tenía","respuestas tenían")} una imagen que no se importa.`);
  if(I.R.vacias)l.push(`${pl(I.R.vacias,"tarjeta quedó","tarjetas quedaron")} afuera porque no ${I.R.vacias===1?"tiene":"tienen"} texto de un lado.`);
  return(x.foto?marca("i-img",I.img,`Traer también ${pl(x.foto,"tarjeta","tarjetas")} con imagen en la pregunta, solo con el texto`):"")+(x.agenda?marca("i-ag",I.agenda,"Traer mis repasos: cada tarjeta vuelve el día que le tocaba"):"")+l.map(frase).join("")+`<div class="linha"><button class="btn" data-f="i-trae" ${x.van.length?"":"disabled"}>${x.van.length?"Importar "+pl(x.van.length,"tarjeta","tarjetas"):"Nada para importar"}</button><button class="btn vz" data-f="i-otro">Elegir otro archivo</button></div>`}
const mazos=A=>`<section class="cx i-caja"><h2>Elegí qué mazos traer</h2><ul class="i-l">${I.arbol.map((m,i)=>`<li style="--nv:${Math.min(m.p.length-1,6)}"><label><input type="checkbox" data-i="${i}" ${I.si.has(m.c)?"checked":""}><span>${esc(m.p.at(-1))}</span><b>${m.n||""}</b></label></li>`).join("")}</ul><label class="rot i-p">Guardar dentro de<select class="campo" id="i-p">${MZ.opciones(A,I.p,[],"Ninguno, como mazos principales")}</select></label><div id="i-res">${resumen()}</div></section>`;
function pantalla(A){
  return topo("Importar")+MZ.nav("importar")+(I.fase==="lee"?`<section class="cx i-caja"><h2>Leyendo el archivo</h2><p id="i-n" role="status">${I.n?I.n.toLocaleString("es-AR")+" tarjetas leídas":"Un momento."}</p></section>`
  :I.fase==="fin"?`<section class="cx i-caja"><h2 tabindex="-1" id="i-fin">${I.fin.n===1?"Se importó 1 tarjeta":`Se importaron ${I.fin.n.toLocaleString("es-AR")} tarjetas`}</h2><p>Cada mazo muestra hasta 20 nuevas por día. Podés cambiarlo en los ajustes del mazo.</p><div class="linha"><a class="btn" href="#flashcards">Ver mis mazos</a><button class="btn vz" data-f="i-otro">Importar otro archivo</button></div></section>`
  :I.fase==="elige"?mazos(A):elegir())}
function limpia(){turno++;I=nada()}

/* ---------- acciones ---------- */
async function lee(f){
  if(!f||MIRA)return;const yo=++turno;I=nada();I.fase="lee";refaz();
  let R,error="";
  try{await baja();R=await LeeAnki(f,n=>{if(yo!==turno)return;I.n=n;const e=$("#i-n");if(e)e.textContent=n.toLocaleString("es-AR")+" tarjetas leídas"})}
  catch(e){console.info(e);error=e.propio?e.message:lectores?"No pude leer este archivo. Volvé a exportarlo de Anki y probá de nuevo.":"No pude cargar el lector. Revisá internet y probá de nuevo."}
  if(yo!==turno)return; // se fue de la pantalla o eligió otro
  I.error=error;I.fase=error?"":"elige";if(R){I.R=R;I.arbol=ramas(R);I.si=new Set(I.arbol.map(m=>m.c))}
  refaz(error?"[data-f=i-abre]":"[data-f=i-trae]")}
function trae(){
  const x=plan();if(!x.van.length)return;const vuelve=MZ.foto(),destino=new Map(),usadas=new Set(x.van.map(c=>c.m)),A=MZ.arma(),mz={...S.mazos},igual=(a,b)=>a.localeCompare(b,"es",{sensitivity:"base"})===0;
  /* se reutiliza el mazo que ya tenga ese nombre en ese lugar */
  const hijos=new Map([["",A.raices.map(m=>[m.n,m.id])],...[...A.ms.values()].map(m=>[m.id,m.h.map(h=>[h.n,h.id])])]);
  for(const m of I.arbol)for(const k of m.ks)if(usadas.has(k)){
    let id=I.p&&A.ms.has(I.p)?I.p:"";
    for(const n0 of m.p){const n=n0.slice(0,60),l=hijos.get(id)||hijos.set(id,[]).get(id);let h=l.find(y=>igual(y[0],n))?.[1];if(!h){h=novoId();mz[h]={n,p:id};l.push([n,h])}id=h}
    destino.set(k,id)}
  const meus={...S.meus},rev={...S.rev};let r=false;
  for(const c of x.van){meus[c.id]={q:c.q,a:c.a,ar:"",mz:destino.get(c.m)};if(I.agenda&&c.r){rev[c.id]={...c.r};r=true}}
  S.mazos=mz;S.meus=meus;guarda("mazos",false);guarda("meus",false);if(r){S.rev=rev;guarda("rev",false)}
  I={...nada(),fase:"fin",fin:{n:x.van.length}};refaz("#i-fin");avisoCom("Importación lista.",()=>{limpia();vuelve()})}
/* el campo vive fuera de #tela: con el selector abierto la pantalla se puede volver a dibujar, y el archivo elegido se perdería */
const arch=document.createElement("input");arch.type="file";arch.id="i-arch";arch.hidden=true;arch.setAttribute("aria-label","Archivo para importar");document.body.append(arch);
arch.addEventListener("change",()=>{const f=arch.files[0];if(f&&/^#flashcards\/importar/.test(location.hash))lee(f);arch.value=""});
const acciones={"i-abre"(){arch.click()},"i-otro"(){limpia();refaz("[data-f=i-abre]")},"i-trae":trae};
const t=document.querySelector("#tela"),re=()=>{const e=$("#i-res");if(e)e.innerHTML=resumen()};
t.addEventListener("change",e=>{
  const x=e.target;if(MIRA)return;
  if(x.id==="i-p")I.p=x.value;
  if(x.id==="i-img"||x.id==="i-ag"){I[x.id==="i-img"?"img":"agenda"]=x.checked;re();$("#"+x.id)?.focus({preventScroll:true})}
  if(x.dataset.i){const m=I.arbol[x.dataset.i];I.arbol.forEach((o,i)=>{if(debajo(m,o)){I.si[x.checked?"add":"delete"](o.c);$(`[data-i="${i}"]`).checked=x.checked}});re()}});
const cae=e=>e.dataTransfer?.types.includes("Files")&&$("#i-suelta");
addEventListener("dragover",e=>{const c=cae(e);if(c){e.preventDefault();c.classList.toggle("z-sobre",c.contains(e.target))}});
addEventListener("drop",e=>{const c=cae(e);if(c){e.preventDefault();c.classList.remove("z-sobre");if(c.contains(e.target))lee(e.dataTransfer.files[0])}});
return{pantalla,limpia,acciones};
})();
