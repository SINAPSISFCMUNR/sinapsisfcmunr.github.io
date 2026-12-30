"use strict";
/* Pestaña "Diccionario médico". Términos, prefijos/sufijos/raíces y siglas llegan del banco (DICCIONARIO). */
window.pantallaDic=(()=>{
const D=window.DICCIONARIO,E={modo:"terminos",tema:"",busca:""},P={fase:"",tema:"",fila:[],i:0,dada:-1,mal:[]};
const puro=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const orden=(a,b)=>a.n.localeCompare(b.n,"es",{sensitivity:"base"}),TIPOS=[["pre","Prefijos"],["suf","Sufijos"],["rai","Raíces"]];
const CANT=10,letra=n=>n.normalize("NFD")[0].toUpperCase();
if(D){
  D.terminos.sort(orden);D.siglas.sort(orden);
  for(const t of D.terminos){t.id="dic-"+puro(t.n).replace(/ /g,"-");t.k=[puro(t.n),...(t.o||[]).map(puro)];t.kd=puro(t.d+" "+(t.x||""))}
  for(const s of D.siglas){s.k=[puro(s.n)];s.kd=puro(s.d+" "+(s.x||""))}
  for(const p of D.piezas){p.k=p.n.split(",").map(puro);p.kd=puro(p.d+" "+p.x)}
}
const grupo=id=>D.grupos.find(g=>g[0]===id)?.[1]||"";

/* ---------- lista y búsqueda ---------- */
/* primero lo que empieza igual, después lo que lo contiene y al final lo que lo nombra en la definición */
const puntos=(x,q)=>x.k.some(k=>k===q)?0:x.k[0].startsWith(q)?1:x.k.some(k=>(" "+k).includes(" "+q))?2:x.k.some(k=>k.includes(q)&&q.length>2)?3:q.length>2&&(" "+x.kd).includes(" "+q)?4:9;
const halla=(l,q)=>l.map(x=>[puntos(x,q),x]).filter(p=>p[0]<9).sort((a,b)=>a[0]-b[0]).map(p=>p[1]);
const tarjeta=t=>MIRA?"":`<button class="dc-fc" data-dc="fc" data-v="${t.id}" aria-pressed="${!!S.meus[t.id]}" aria-label="${esc(t.n)} en mis flashcards">${S.meus[t.id]?"En mis flashcards":"Agregar a mis flashcards"}</button>`;
const termino=t=>`<article class="dc-t"><header><h3>${esc(t.n)}</h3>${t.o?`<p>También: ${esc(t.o.join(", "))}</p>`:""}${E.tema&&!E.busca?"":`<small>${esc(grupo(t.g))}</small>`}</header><div><p class="dc-d">${esc(t.d)}</p>${t.x?`<p class="dc-x">${esc(t.x)}</p>`:""}${t.e?`<p class="dc-e"><b>Origen</b> ${esc(t.e)}</p>`:""}${tarjeta(t)}</div></article>`;
const corto=x=>`<div class="dc-s"><dt>${esc(x.n)}</dt><dd>${esc(x.d)}${x.x?`<small>${esc(x.x)}</small>`:""}</dd></div>`;
const cortos=l=>`<dl class="dc-ss">${l.map(corto).join("")}</dl>`;
const seccion=(h,x)=>`<section class="cx dc-sec"><h2>${h}</h2>${x}</section>`;
function cuerpo(){
  const q=puro(E.busca);
  if(q){
    const t=halla(D.terminos,q),s=halla(D.siglas,q),p=halla(D.piezas,q),partes={terminos:t.length?seccion("Términos",t.map(termino).join("")):"",siglas:s.length?seccion("Siglas",cortos(s)):"",raices:p.length?seccion("Prefijos, sufijos y raíces",cortos(p)):""};
    /* lo que coincide por el nombre va antes que lo que solo aparece en una definición */
    const mejor={terminos:t[0]?puntos(t[0],q):9,siglas:s[0]?puntos(s[0],q):9,raices:p[0]?puntos(p[0],q):9},n=t.length+s.length+p.length;
    return`<p class="dc-n" role="status">${n?pl(n,"resultado","resultados"):`No encontré “${esc(E.busca.trim())}”. Probá con una parte de la palabra.`}</p>`+Object.keys(partes).sort((a,b)=>mejor[a]-mejor[b]).map(k=>partes[k]).join("")}
  if(E.modo==="siglas")return`<p class="dc-n">${D.siglas.length} siglas de historias clínicas y estudios</p>`+seccion("Siglas",cortos(D.siglas));
  if(E.modo==="raices")return`<p class="dc-n">Con estas piezas podés deducir una palabra que nunca viste: hepato (hígado) + megalia (agrandamiento).</p>`+TIPOS.map(([k,n])=>seccion(n,cortos(D.piezas.filter(p=>p.t===k)))).join("");
  const l=D.terminos.filter(t=>!E.tema||t.g===E.tema),porL=new Map();for(const t of l){const x=letra(t.n);porL.has(x)?porL.get(x).push(t):porL.set(x,[t])}
  return`<nav class="dc-az" aria-label="Ir a la letra">${[...porL.keys()].map(x=>`<button data-dc="letra" data-v="${x}">${x}</button>`).join("")}</nav><p class="dc-n">${pl(l.length,"término","términos")}</p>`+[...porL].map(([x,ts])=>`<section class="cx dc-sec" id="dc-${x}" tabindex="-1"><h2>${x}</h2>${ts.map(termino).join("")}</section>`).join("")}

/* ---------- pantalla ---------- */
const bt=(v,n)=>`<button data-dc="modo" data-v="${v}" aria-pressed="${E.modo===v}">${n}</button>`;
const cabeza=()=>topo("Diccionario médico","Los términos que más vas a leer y escuchar, con su origen y un dato para la práctica.")+`<div class="dc-top"><div class="seg gr" role="group" aria-label="Sección">${bt("terminos","Términos")}${bt("raices","Raíces")}${bt("siglas","Siglas")}${bt("practicar","Practicar")}</div></div>`;
const filtros=()=>`<div class="dc-f"><input id="dc-q" class="campo" type="search" placeholder="Buscar un término o una sigla" aria-label="Buscar en el diccionario" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(E.busca)}">${E.modo==="terminos"?`<select id="dc-g" class="campo" aria-label="Tema"><option value="">Todos los temas</option>${D.grupos.map(([k,n])=>`<option value="${k}" ${k===E.tema?"selected":""}>${esc(n)}</option>`).join("")}</select>`:""}</div>`;
const NOTA=`<p class="cred dc-nota">Definiciones breves para estudiar, con palabras propias. Los valores de corte pueden cambiar según la guía o el laboratorio: ante una duda, vale lo que indique tu cátedra.</p>`;
function pinta(){
  $("#tela").innerHTML=cabeza()+(E.modo==="practicar"?`<div id="dc-p">${P.fase==="fin"?final():P.fase?pregunta():temas()}</div>`:filtros()+`<div id="dc-c">${cuerpo()}</div>`)+NOTA}
const lista=()=>{$("#dc-c").innerHTML=cuerpo()},enfoca=s=>$(s)?.focus({preventScroll:true});
function marcas(){$$(".dc-fc").forEach(b=>{const si=!!S.meus[b.dataset.v];b.setAttribute("aria-pressed",si);b.textContent=si?"En mis flashcards":"Agregar a mis flashcards"})}
function flashcard(id){
  if(MIRA)return;const t=D.terminos.find(x=>x.id===id);
  if(S.meus[id]){delete S.meus[id];if(S.rev[id]){delete S.rev[id];guarda("rev",false)}}
  else S.meus[id]={q:`¿Qué significa “${t.n}”?`,a:t.d,ar:"dic"};
  guarda("meus",false);marcas()}

/* ---------- práctica: diez preguntas de opción múltiple ---------- */
const mezcla=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const palabras=s=>puro(s).split(" ").filter(w=>w.length>3);
/* la definición no puede llevar escondida la respuesta */
const delata=t=>palabras(t.n).some(w=>w.length>5&&puro(t.d).includes(w.slice(0,Math.max(6,w.length-3))));
const sirven=D?D.terminos.filter(t=>!delata(t)):[];
const banco=tema=>tema==="sig"?D.siglas:TIPOS.some(t=>t[0]===tema)?D.piezas.filter(p=>p.t===tema):sirven.filter(t=>!tema||t.g===tema);
const deTermino=x=>!!x.g;
function opciones(x){
  let otros;
  if(deTermino(x))otros=sirven.filter(t=>t.g===x.g&&t!==x);
  else if(x.t){const w=palabras(x.d);otros=D.piezas.filter(p=>p.t===x.t&&p!==x&&!palabras(p.d).some(y=>w.includes(y)))}
  else{const c=D.siglas.filter(s=>s!==x&&s.d!==x.d);const igual=c.filter(s=>s.n[0]===x.n[0]);otros=igual.length>2?igual:c}
  const v=deTermino(x)?"n":"d",l=[],ya=new Set([x[v]]);
  for(const o of mezcla(otros))if(l.length<3&&!ya.has(o[v])){ya.add(o[v]);l.push(o)}
  return mezcla([x,...l])}
const nombreTema=t=>t===""?"Todos los temas":t==="sig"?"Siglas":TIPOS.find(x=>x[0]===t)?.[1]||grupo(t);
const temas=()=>`<div class="au-ser">${[["","De todo un poco"],...D.grupos,...TIPOS,["sig","Siglas"]].map(([k,n])=>`<button class="cx" data-dc="tema" data-v="${k}"><b>${esc(n)}</b><small>${k===""?"Diez términos al azar":pl(banco(k).length,TIPOS.some(t=>t[0]===k)?"pieza":k==="sig"?"sigla":"término",TIPOS.some(t=>t[0]===k)?"piezas":k==="sig"?"siglas":"términos")}</small></button>`).join("")}</div>`;
function empieza(tema,l){P.tema=tema;P.fila=mezcla(l||banco(tema)).slice(0,CANT).map(x=>({x,o:opciones(x)}));P.i=0;P.mal=[];P.fase="pide";P.dada=-1;pinta();RUEDA().scrollTop=0;enfoca("#dc-preg")}
/* si falló, primero qué era lo que eligió y aparte el dato de la respuesta correcta */
const explica=(x,dada,ok)=>deTermino(x)?(ok?"":`${esc(dada.n)}: ${esc(dada.d)}<br><br>`)+esc([(ok||!x.x&&!x.e?"":x.n+". ")+(x.x||""),x.e&&"Origen: "+x.e+"."].filter(Boolean).join(" ")):esc(x.t?"Ejemplo: "+x.x+".":x.n+": "+x.d+"."+(x.x?" "+x.x+".":""));
function pregunta(){
  const{x,o}=P.fila[P.i],ya=P.fase==="ve",ok=ya&&o[P.dada]===x,v=deTermino(x)?"n":"d",pct=(P.i+(ya?1:0))/P.fila.length*100;
  return`<section class="cx dc-preg"><div class="au-barra" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance"><i style="width:${pct}%"></i></div><p class="au-paso"><span>${esc(nombreTema(P.tema))}</span><span>${P.i+1} de ${P.fila.length}</span></p>
  <h2 id="dc-preg" tabindex="-1">${deTermino(x)?"¿Qué término es?":x.t?`¿Qué significa <em>${esc(x.n)}</em>?`:`¿Qué quiere decir <em>${esc(x.n)}</em>?`}</h2>${deTermino(x)?`<p class="dc-q">${esc(x.d)}</p>`:""}
  ${o.map((y,j)=>`<button class="op ${!ya?"":y===x?"c":j===P.dada?"e":""}" data-dc="op" data-v="${j}" ${ya?"disabled":""}><b>${"ABCD"[j]}</b><span>${esc(y[v])}</span>${!ya?"":y===x?"<small>Correcta</small>":j===P.dada?"<small>Tu respuesta</small>":""}</button>`).join("")}
  <div aria-live="polite">${ya?`<div class="ex"><b>${ok?"¡Correcto!":"Incorrecto"}</b><span>${explica(x,o[P.dada],ok)}</span></div>`:""}</div>
  ${ya?`<button class="btn" data-dc="sigue">${P.i+1<P.fila.length?"Siguiente":"Ver resultado"}</button>`:""}<button class="link au-sale" data-dc="sale">Salir de la práctica</button></section>`}
function final(){
  const n=P.fila.length,ok=n-P.mal.length;
  return`<section class="cx au-fin"><h2 id="dc-preg" tabindex="-1">${ok===n?`Acertaste las ${n}`:`Acertaste ${ok} de ${n}`}</h2>${P.mal.length?`<ul>${P.mal.map(x=>`<li><span><b>${esc(x.n)}</b>${esc(x.d)}</span>${deTermino(x)?tarjeta(x):""}</li>`).join("")}</ul>`:""}<div class="au-acc">${P.mal.length?`<button class="btn" data-dc="fallos">Practicar las que fallé</button>`:""}<button class="btn ${P.mal.length?"vz":""}" data-dc="otra">Otras preguntas</button><button class="btn vz" data-dc="sale">Elegir otro tema</button></div></section>`}

/* ---------- eventos ---------- */
function hacer(f,v){
  if(f==="modo"){if(E.modo===v&&!E.busca&&v!=="practicar")return;E.modo=v;E.busca="";P.fase="";pinta();return enfoca(`[data-dc=modo][data-v="${v}"]`)}
  if(f==="letra"){const s=$("#dc-"+v);s.scrollIntoView();return s.focus({preventScroll:true})}
  if(f==="fc")return flashcard(v);
  if(f==="tema")return empieza(v);if(f==="otra")return empieza(P.tema);if(f==="fallos")return empieza(P.tema,P.mal);
  if(f==="sale"){P.fase="";pinta();return RUEDA().scrollTop=0}
  if(f==="op"&&P.fase==="pide"){const{x,o}=P.fila[P.i];P.dada=+v;P.fase="ve";if(o[P.dada]!==x)P.mal.push(x);$("#dc-p").innerHTML=pregunta();return $("[data-dc=sigue]").focus()}
  if(f==="sigue"){P.dada=-1;if(++P.i>=P.fila.length)P.fase="fin";else P.fase="pide";$("#dc-p").innerHTML=P.fase==="fin"?final():pregunta();RUEDA().scrollTop=0;enfoca("#dc-preg")}}
const T=$("#tela");
T.addEventListener("click",e=>{const b=e.target.closest("[data-dc]");if(b)hacer(b.dataset.dc,b.dataset.v)});
T.addEventListener("input",e=>{if(e.target.id==="dc-q"){E.busca=e.target.value;lista()}});
T.addEventListener("change",e=>{if(e.target.id==="dc-g"){E.tema=e.target.value;E.busca="";$("#dc-q").value="";lista()}});
window.__dic={E,P,puro,sirven,banco,opciones,hacer};
return()=>{if($(".dc-top"))return marcas();/* un dato nuevo del banco no debe borrar lo que se está haciendo */
  if(!D){$("#tela").innerHTML=topo("Diccionario médico","No pude abrir esta sección. Recargá la página en un momento.");return}pinta()};
})();
/* app.js pinta la primera pantalla antes de que llegue este archivo */
if(location.hash.startsWith("#diccionario"))mostra(false);
