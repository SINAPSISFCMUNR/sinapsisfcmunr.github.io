"use strict";
/* Mesa oral: el profesor sortea, maneja el reloj y evalúa por Meet; al alumno la mesa se le abre sola. Aparte, el alumno puede practicar solo.
   El banco elige la UP y guarda las horas.
   Los dos abren la misma mesa (#mesa/ID), cada uno en su pantalla. ORAL (nube.js) habla con la tabla `mesas`. */
(()=>{
const PROFE=!MIRA&&CUENTA.role==="admin",$t=$("#tela");
const PREP=[0,5,10],EXPO=[10,15,20];
let practica=false,entradas=new Set(); // mesas en las que ya entró: volver atrás no lo mete de nuevo
let lista_=null,alumnos=[],desfase=0,mal="",pintado="",confirma="",girando="",aviso_="",ocupado=false,leyendo=false,errores=0;
const borrador={}; // evaluación sin guardar: {id:{temas,nota,devolucion}}
const F={area:UPS.find(u=>GUIA[u.id])?.a.id||abertas[0]?.id,fuera:new Set(),cuantas:1,prep:5,expo:15,alumno:""};

/* ---- datos ---- */
const ahora=()=>Date.now()+desfase,ms=t=>new Date(t).getTime();
const areaDe=id=>AREAS.find(a=>a.id===id),nombreArea=id=>areaDe(id)?.n||id;
const quien=m=>m.alumno===CUENTA.id?(MIRA?CUENTA.nombre:"Vos, de prueba"):alumnos.find(a=>a.id===m.alumno)?.nombre||"Alumno";
const fase=m=>m.evaluada?"evaluada":m.termino?m.empezo?"terminada":"cancelada":m.empezo?"expone":"prepara";
const abierta=m=>!m.termino;
const temasDe=(m,n)=>(GUIA[m.area+"-"+n]?.grupos||[]).filter(g=>!/^(actividades|autoevaluaci)/i.test(g.n));
const fecha=t=>new Date(t).toLocaleDateString("es-AR",{day:"numeric",month:"long"})+", "+new Date(t).toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const upsTxt=m=>m.ups.map(n=>"UP "+n).join(" y ");
const firma=()=>JSON.stringify([lista_,alumnos,mal]);
async function lee(){
  if(leyendo)return;leyendo=true;
  try{
    if(!lista_){const t=Date.now(),h=await ORAL.hora();desfase=ms(h)-(t+Date.now())/2;if(PROFE)alumnos=await ORAL.alumnos()}
    lista_=await ORAL.lee();mal="";errores=0;avisa();
  }catch{if(++errores>1||!lista_)mal="No pude leer las mesas. Pruebo de nuevo en unos segundos."}
  leyendo=false;if(rota==="mesa"&&firma()!==pintado&&!escribiendo())mostra(false);
}
/* mesa nueva del profesor: en la pestaña Mesa oral se abre sola; en otra, un aviso con el botón, para no cortar lo que está haciendo */
const delProfe=()=>!PROFE&&!MIRA&&lista_?.find(m=>abierta(m)&&!m.solo);
function avisa(){
  if(PROFE||MIRA)return;const m=delProfe();
  if(m&&rota==="mesa"&&!entradas.has(m.id)&&location.hash!=="#mesa/"+m.id){if(ahora()-ms(m.creada)<2e4)girando=m.id;location.hash="mesa/"+m.id}
  faja();
}
function faja(){
  const m=delProfe(),v=$("#ms-aviso");if(!m||location.hash.startsWith("#mesa")){v?.remove();return}
  if(v)return;const d=document.createElement("div");d.id="ms-aviso";d.setAttribute("role","status");d.innerHTML=`<span>Tu profesor abrió tu mesa oral.</span><a class="btn" href="#mesa/${m.id}">Entrar a la mesa</a>`;document.body.append(d);
}
const escribiendo=()=>{const f=document.activeElement;return f&&$t.contains(f)&&/^(TEXTAREA|INPUT|SELECT)$/.test(f.tagName)};
const pone=m=>{lista_=[m,...(lista_||[]).filter(x=>x.id!==m.id)].sort((a,b)=>ms(b.creada)-ms(a.creada))};

/* ---- portada ---- */
const ops=(k,l,t)=>l.map(v=>`<button type="button" class="ficha" data-ms="${k}" data-v="${v}" aria-pressed="${F[k]===v}">${t(v)}</button>`).join("");
const grupo=(n,h)=>`<div class="ms-op" role="group" aria-label="${n}"><b>${n}</b><div class="fichas">${h}</div></div>`;
function formulario(){
  const us=UPS.filter(u=>u.a.id===F.area),van=us.filter(u=>!F.fuera.has(u.id)).length;
  return`<form class="cx ms-form" id="ms-f"><h2>${PROFE?"Nueva mesa":"Practicar por tu cuenta"}</h2>${PROFE?"":`<p>Un sorteo solo para vos. Tu profesor no la evalúa.</p>`}
  ${PROFE?`<label class="rot">Alumno<select class="campo" id="ms-al"><option value="">Elegí quién rinde</option>${alumnos.map(a=>`<option value="${esc(a.id)}" ${F.alumno===a.id?"selected":""}>${esc(a.nombre)}</option>`).join("")}<option value="${esc(CUENTA.id)}" ${F.alumno===CUENTA.id?"selected":""}>Yo, para probar</option></select></label>`:""}
  ${grupo("Área",abertas.map(a=>`<button type="button" class="ficha" data-ms="area" data-v="${a.id}" aria-pressed="${a.id===F.area}">${esc(a.n)}</button>`).join(""))}
  ${grupo("Unidades que entran en el sorteo",us.map(u=>`<button type="button" class="ficha ms-n" data-ms="up" data-v="${u.id}" aria-pressed="${!F.fuera.has(u.id)}" aria-label="UP ${u.n}">${u.n}</button>`).join(""))}
  ${grupo("Cuántas se sortean",ops("cuantas",[1,2],v=>v===1?"Una UP":"Dos UP"))}
  ${grupo("Para preparar",ops("prep",PREP,v=>v?v+" min":"Sin preparación"))}
  ${grupo("Para exponer",ops("expo",EXPO,v=>v+" min"))}
  <p class="erro ms-e" role="alert">${esc(aviso_)}</p><button class="btn ms-sortea" ${van<F.cuantas||ocupado?"disabled":""}>${van<F.cuantas?`Elegí al menos ${F.cuantas===1?"una unidad":"dos unidades"}`:PROFE?"Sortear":"Sortear para practicar"}</button>${PROFE?"":`<button type="button" class="btn vz" data-ms="cierra">Cerrar</button>`}</form>`;
}
const CHAPA={prepara:"Preparando",expone:"Exponiendo",terminada:"Sin evaluar",evaluada:"Evaluada",cancelada:"Cancelada"};
const fila=m=>{const f=fase(m);return`<a class="ms-fila" href="#mesa/${m.id}"><span class="ms-nota ${m.nota?"":"va"}">${m.nota||"–"}</span><span><b>${PROFE?esc(quien(m))+", ":""}${esc(nombreArea(m.area))} ${upsTxt(m)}</b><small>${fecha(m.creada)}${m.solo?", práctica sin profesor":""}</small></span><span class="ms-ch ${f}">${m.solo&&f==="terminada"?"Terminada":CHAPA[f]}</span></a>`};
const bloque=(t,l,vacio)=>l.length||vacio?`<section class="cx ms-l"><h2>${t}</h2>${l.length?l.map(fila).join(""):`<p class="vazio">${vacio}</p>`}</section>`:"";
function portada(){
  const l=lista_||[],ab=l.filter(abierta),mia=delProfe(),pr=!PROFE&&ab.find(m=>m.solo),falta_=l.filter(m=>fase(m)==="terminada"&&!m.solo),resto=l.filter(m=>!abierta(m)&&!(PROFE&&falta_.includes(m)));
  const meet=window.MESA?.meet||"";
  $t.innerHTML=topo("Mesa oral",MIRA?"Las mesas que hizo este alumno.":PROFE?"Elegí al alumno y sorteá la unidad. Aparece en su pantalla, y vos marcás los temas y dejás la nota.":"Rendí con tu profesor por Meet, como en el examen, o practicá por tu cuenta.")+
  (mal?`<p class="cx" role="alert">${mal}</p>`:"")+(!lista_?mal?"":`<div class="cx"><p>Abriendo las mesas.</p></div>`:
  `<div class="${MIRA?"":"ms-g"}">${MIRA?"":PROFE?formulario():`<div class="pilha"><section class="cx ms-ab ${mia?"ya":""}"><h2>Mesa con tu profesor</h2>${mia?`<p>${esc(nombreArea(mia.area))} ${upsTxt(mia)}. Ya está abierta.</p><a class="btn" href="#mesa/${mia.id}">Entrar a la mesa</a>`:`<p>El sorteo lo hace tu profesor. Dejá esta pantalla abierta: cuando sortee, tu unidad aparece acá sola.</p><p class="ms-esp" role="status">Esperando el sorteo</p>${meet?enlace(meet):""}`}</section>
  ${pr?`<section class="cx ms-ab"><h2>Tu práctica sigue abierta</h2><p>${esc(nombreArea(pr.area))} ${upsTxt(pr)}.</p><a class="btn vz" href="#mesa/${pr.id}">Seguir practicando</a></section>`:practica?formulario():`<section class="cx ms-ab"><h2>Practicar por tu cuenta</h2><p>Sorteá una unidad y exponela con el reloj corriendo, sin profesor.</p><button type="button" class="btn vz" data-ms="abre">Preparar una práctica</button></section>`}</div>`}
  <div class="pilha">${PROFE?bloque("En curso",ab)+bloque("Para evaluar",falta_,"No hay mesas esperando tu evaluación."):MIRA?bloque("En curso",ab):""}${bloque(PROFE?"Historial":"Mesas anteriores",resto,PROFE?"":MIRA?"Todavía no hizo ninguna mesa.":"Todavía no hiciste ninguna mesa. La primera queda guardada acá.")}
  ${PROFE?`<form class="cx ms-meet" id="ms-m"><label class="rot">Enlace de tu sala de Meet<input class="campo" id="ms-u" type="url" inputmode="url" placeholder="https://meet.google.com/abc-defg-hij" value="${esc(meet)}"></label><p class="fonte">Los alumnos lo ven como un botón durante la mesa. Dejalo vacío para quitarlo.</p><p class="erro ms-me" role="alert"></p><button class="btn vz">Guardar enlace</button></form>`:""}</div></div>`);
}

/* ---- una mesa ---- */
const enlace=u=>`<a class="btn vz" href="${esc(u)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Entrar al Meet</a>`;
const maneja=m=>PROFE||m.solo; // el reloj de la mesa con profesor es del profesor
const boton=(k,t,si)=>`<button type="button" class="btn vz" data-ms="${k}">${confirma===k?si:t}</button>`;
function detalle(m){
  entradas.add(m.id);
  const f=fase(m),g=girando===m.id,b=PROFE&&f!=="cancelada"&&(borrador[m.id]??={temas:{...m.temas},nota:m.nota,devolucion:m.devolucion}),meet=window.MESA?.meet;
  const caso=n=>{const u=GUIA[m.area+"-"+n],id=m.area+"-"+n,t=u?.t||(PROFE?"":tituloUp(id));return`<section class="cx ms-up"><div class="ms-num"><small>${esc(nombreArea(m.area))}</small><b data-gira>UP ${n}</b></div><div class="ms-caso">${t?`<h2>${esc(t)}</h2>`:""}${u?.caso?`<blockquote>${esc(u.caso)}</blockquote>`:""}${abierta(m)&&!PROFE?"":`<a href="#unidades/${id}">Abrir la unidad</a>`}</div></section>`};
  const reloj=abierta(m)?`<section class="ms-reloj ${f}" id="ms-r"><p id="ms-rt"></p><b id="ms-rn" role="timer"></b><span class="barra"><i id="ms-rb"></i></span>
    ${MIRA?"":`<div class="linha">${!maneja(m)?"":f==="prepara"?`<button type="button" class="btn" data-ms="empieza">Empezar a exponer</button>${boton("cancela","Cancelar mesa","¿Cancelar la mesa?")}`:boton("termina","Terminar","¿Terminar ahora?")}${meet&&!m.solo?enlace(meet):""}</div>`}<p class="erro ms-e" role="alert">${esc(aviso_)}</p></section>`:"";
  $t.innerHTML=`<a class="volta" href="#mesa">Volver a las mesas</a>`+topo("Mesa oral",(PROFE?esc(quien(m))+". ":"")+fecha(m.creada)+(m.solo?". Práctica sin profesor":"")+(f==="cancelada"?". Cancelada":"")+".")+
  `<div class="ms-d ${g?"girando":""}">${reloj}${m.ups.map(caso).join("")}${b?evalua(m,b):f==="cancelada"?"":resultado(m,f)}</div>`;
  if(g)gira(m);tic();
}
function evalua(m,b){
  return`<form class="cx ms-ev" id="ms-e"><h2>Tu evaluación</h2><p class="fonte">El alumno la ve recién cuando la guardás.${abierta(m)?" Guardarla también termina la mesa.":""}</p>
  ${m.ups.map(n=>temasDe(m,n).map(g=>`<details ${temasDe(m,n).some(x=>x.i.some(t=>b.temas[n+"|"+t]))&&!g.i.some(t=>b.temas[n+"|"+t])?"":"open"}><summary>${m.ups.length>1?`UP ${n}, `:""}${esc(g.n)}</summary>${g.i.map(t=>{const k=n+"|"+t,v=b.temas[k];return`<div class="ms-t"><span>${esc(t)}</span><span class="ms-br" role="group" aria-label="${esc(t)}"><button type="button" data-ms="tema" data-k="${esc(k)}" data-v="b" aria-pressed="${v==="b"}">Bien</button><button type="button" data-ms="tema" data-k="${esc(k)}" data-v="r" aria-pressed="${v==="r"}">Repasar</button></span></div>`}).join("")}</details>`).join("")||`<p class="vazio">La UP ${n} todavía no tiene temas cargados. Podés poner la nota y la devolución igual.</p>`).join("")}
  <div class="ms-op" role="group" aria-label="Nota"><b>Nota</b><div class="fichas">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<button type="button" class="ficha ms-n" data-ms="nota" data-v="${n}" aria-pressed="${b.nota===n}">${n}</button>`).join("")}</div></div>
  <label class="rot">Devolución<textarea class="campo" id="ms-dev" maxlength="4000" rows="5" placeholder="Qué estuvo bien, qué falta y qué estudiar antes de la próxima">${esc(b.devolucion)}</textarea></label>
  <p class="erro ms-ee" role="alert"></p><button class="btn">${m.evaluada?"Guardar los cambios":"Guardar evaluación"}</button><p class="ms-ok" role="status">${aviso_==="ok"?"Evaluación guardada. El alumno ya puede verla.":""}</p></form>`;
}
function resultado(m,f){
  if(abierta(m))return`<p class="fonte">${m.solo?"":"Tu profesor maneja el reloj. "}Los temas de la unidad aparecen al terminar.</p>`;
  if(f==="evaluada"){const l=v=>Object.entries(m.temas).filter(x=>x[1]===v).map(([k])=>{const i=k.indexOf("|");return(m.ups.length>1?"UP "+k.slice(0,i)+": ":"")+k.slice(i+1)}),b=l("b"),r=l("r");
    return`<section class="cx ms-res"><div class="ms-gran"><small>Nota</small><b>${m.nota||"–"}</b></div><div><h2>Devolución del profesor</h2><p class="ms-dv">${esc(m.devolucion)||"Sin comentario escrito."}</p></div></section>${r.length||b.length?`<div class="g2">${r.length?`<section class="cx"><h2>Para repasar</h2>${pontos(r)}</section>`:""}${b.length?`<section class="cx"><h2>Bien explicado</h2>${pontos(b)}</section>`:""}</div>`:""}`}
  const min=Math.max(1,Math.round((ms(m.termino)-ms(m.empezo))/6e4));
  return`<section class="cx"><h2>${m.solo?"Mesa terminada":"Falta la evaluación del profesor"}</h2><p>${MIRA?"Expuso":"Expusiste"} ${pl(min,"minuto","minutos")}. ${m.solo?"Compará lo que dijiste con los temas de la unidad.":"La nota y la devolución aparecen acá."}</p></section>
  ${m.ups.map(n=>temasDe(m,n).map(g=>`<section class="cx"><h2>${m.ups.length>1?`UP ${n}, `:""}${esc(g.n)}</h2>${pontos(g.i)}</section>`).join("")).join("")}`;
}
/* el reloj sale de las horas guardadas: recargar la página no lo reinicia */
const actual=()=>rota==="mesa"&&lista_?.find(m=>m.id===location.hash.split("/")[1]);
const mmss=s=>String(s/60|0).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
function tic(){
  const n=$("#ms-rn"),m=n&&(actual()||lista_?.find(x=>x.id===location.hash.split("/")[1]));if(!m||!abierta(m))return;
  const ex=!!m.empezo,tot=(ex?m.expo:m.prep)*60,r=Math.ceil((ms(ex?m.empezo:m.creada)+tot*1e3-ahora())/1e3),s=Math.min(r,tot);
  n.textContent=s>=0?mmss(s):ex?"+"+mmss(-s):"00:00";$("#ms-rb").style.width=Math.max(0,s/tot*100)+"%";
  const t=ex?s>0?"Tiempo para exponer":"Se cumplió el tiempo de exposición":s>0?"Tiempo para preparar":"Terminó la preparación",e=$("#ms-rt");if(e.textContent!==t)e.textContent=t;
  $("#ms-r").classList.toggle("fin",s<=0);$("#ms-r").classList.toggle("poco",ex&&s>0&&s<=120);
}
function gira(m){
  const fin=()=>{girando="";$(".girando")?.classList.remove("girando");$$("[data-gira]").forEach((e,i)=>e.textContent="UP "+m.ups[i])};
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return fin();
  let i=0;const paso=()=>{const l=$$("[data-gira]");if(!l.length||girando!==m.id)return fin();if(i++>16)return fin();l.forEach((e,j)=>e.textContent="UP "+m.opciones[(i*3+j)%m.opciones.length]);setTimeout(paso,50+i*7)};paso();
}

window.pantallaMesa=sub=>{
  pintado=firma();if(!lista_)lee();
  const m=sub&&lista_?.find(x=>x.id===sub);if(m)return detalle(m);
  if(sub&&lista_)history.replaceState(history.state,"","#mesa");portada();
};
setInterval(()=>{if(!document.hidden)tic()},250);
let vuelta=0;setInterval(()=>{if(document.hidden)return;if(rota==="mesa"||!PROFE&&!MIRA&&++vuelta%3===0)lee()},5000);
addEventListener("visibilitychange",()=>{if(!document.hidden&&(rota==="mesa"||!PROFE&&!MIRA))lee()});
addEventListener("hashchange",()=>{confirma="";aviso_="";faja();if(location.hash.startsWith("#mesa"))lee()});

/* ---- acciones ---- */
const texto=e=>e?.code==="23505"?PROFE?"Ese alumno ya tiene una mesa abierta. Entrá en ella y terminala antes de sortear otra.":"Ya tenés una práctica abierta.":"No pude guardar. Revisá internet y probá de nuevo.";
async function cambia(m,campos){
  if(ocupado)return;ocupado=true;aviso_="";
  try{pone(await ORAL.cambia(m.id,campos))}catch(e){aviso_=texto(e)}
  ocupado=false;confirma="";mostra(false);
}
$t.addEventListener("click",e=>{
  const b=e.target.closest("[data-ms]");if(!b||MIRA||rota!=="mesa")return;const k=b.dataset.ms,v=b.dataset.v,m=actual(),otra=s=>refaz(s||`[data-ms="${k}"][data-v="${v}"]`);
  if(k==="abre"||k==="cierra"){practica=k==="abre";otra(practica?"[data-ms=area]":"[data-ms=abre]")}
  else if(k==="area"){F.area=v;otra()}
  else if(k==="up"){F.fuera.has(v)?F.fuera.delete(v):F.fuera.add(v);otra()}
  else if(k==="cuantas"||k==="prep"||k==="expo"){F[k]=+v;otra()}
  else if(!m||k!=="tema"&&k!=="nota"&&!maneja(m))return;
  else if(k==="empieza")cambia(m,{empezo:new Date().toISOString()});
  else if(k==="termina"||k==="cancela"){if(confirma===k)cambia(m,{termino:new Date().toISOString()});else{confirma=k;otra(`[data-ms=${k}]`);setTimeout(()=>{if(confirma===k){confirma="";const x=$(`[data-ms=${k}]`);if(x)x.textContent=k==="termina"?"Terminar":"Cancelar mesa"}},5000)}}
  else if(k==="tema"){const t=borrador[m.id].temas,c=b.dataset.k;if(t[c]===v)delete t[c];else t[c]=v;$$("button",b.parentElement).forEach(x=>x.setAttribute("aria-pressed",t[c]===x.dataset.v));limpiaOk()}
  else if(k==="nota"){const d=borrador[m.id];d.nota=d.nota===+v?null:+v;$$("[data-ms=nota]").forEach(x=>x.setAttribute("aria-pressed",d.nota===+x.dataset.v));limpiaOk()}
});
const limpiaOk=()=>{aviso_="";const o=$(".ms-ok");if(o)o.textContent=""};
$t.addEventListener("input",e=>{if(e.target.id==="ms-dev"){const m=actual();if(m){borrador[m.id].devolucion=e.target.value;limpiaOk()}}});
$t.addEventListener("change",e=>{if(e.target.id==="ms-al")F.alumno=e.target.value});
$t.addEventListener("submit",async e=>{
  const id=e.target.id;if(MIRA||ocupado||!/^ms-[fme]$/.test(id))return;const b=$(".btn:not([type=button])",e.target);
  if(id==="ms-f"){
    if(PROFE&&!F.alumno){$(".ms-e").textContent="Elegí quién rinde.";return $("#ms-al").focus()}
    const opciones=UPS.filter(u=>u.a.id===F.area&&!F.fuera.has(u.id)).map(u=>u.n);ocupado=true;b.disabled=true;aviso_="";
    try{const m=await ORAL.crea({alumno:PROFE?F.alumno:CUENTA.id,area:F.area,opciones,cuantas:F.cuantas,prep:F.prep,expo:F.expo,solo:!PROFE});
      pone(m);girando=m.id;ocupado=false;location.hash="mesa/"+m.id}
    catch(x){ocupado=false;aviso_=texto(x);if(x?.code==="23505")await lee();mostra(false)}
  }else if(id==="ms-e"){
    const m=actual(),d=borrador[m.id];if(!d.nota&&!d.devolucion.trim()&&!Object.keys(d.temas).length)return $(".ms-ee").textContent="Marcá un tema, poné la nota o escribí la devolución.";
    ocupado=true;b.disabled=true;
    try{pone(await ORAL.cambia(m.id,{temas:d.temas,nota:d.nota,devolucion:d.devolucion.trim(),evaluada:new Date().toISOString()}));delete borrador[m.id];aviso_="ok";ocupado=false;mostra(false);$(".ms-ok").scrollIntoView({block:"nearest"})}
    catch(x){ocupado=false;b.disabled=false;$(".ms-ee").textContent=texto(x)}
  }else{
    const u=$("#ms-u").value.trim(),r=$(".ms-me");if(u&&!/^https:\/\/meet\.google\.com\/[a-z0-9/-]+$/i.test(u))return r.textContent="Pegá el enlace completo, empieza con https://meet.google.com/";
    r.textContent="";b.disabled=true;try{await ORAL.meet(u);window.MESA={meet:u};b.textContent=u?"Enlace guardado":"Enlace quitado"}catch(x){r.textContent=texto(x)}b.disabled=false;
  }
});
addEventListener("beforeunload",e=>{if(PROFE&&Object.entries(borrador).some(([id,d])=>{const m=lista_.find(x=>x.id===id);return m&&(d.devolucion!==m.devolucion||d.nota!==m.nota||JSON.stringify(Object.entries(d.temas).sort())!==JSON.stringify(Object.entries(m.temas).sort()))}))e.preventDefault()});
if(location.hash.startsWith("#mesa"))mostra(false);else if(!PROFE&&!MIRA)lee();
})();
