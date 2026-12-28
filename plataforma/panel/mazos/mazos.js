"use strict";
/* Flashcards: mazos y submazos, estudio con cuatro respuestas, editor y explorador.
   Se carga antes de app.js y usa sus utilidades (S, guarda, esc...) recién cuando se llama.
   S.mazos  {id:{n nombre, p mazo de arriba, o nuevas por día, c plegado, ex {d,n} nuevas extra de un día, x eliminado}}
            "a-<área>" son los mazos de fábrica: existen sin estar guardados y S.mazos solo anota lo que el alumno cambió.
   S.cartas {id:{q,a,mz,x}} cambios del alumno sobre las tarjetas de SINAPSIS, que vienen de CARTOES.
   S.meus   {id:{q,a,ar,mz}} tarjetas del alumno. Sin mz, van al mazo de su área (así eran todas antes de los mazos).
   S.rev    {id:{b,d,...}} b: 0 si la última vez no la supo; d: día en que vuelve. Lo anterior a los mazos tiene solo esos dos.
            e facilidad, i intervalo en días, l y t paso y hora mientras se aprende, n día en que se vio por primera vez, u último día. */
const MZ=(()=>{
const NUEVAS=20,ADELANTO=20*6e4,TOPE=365,PAG=80;
const E={panel:"",borra:false,crea:null,error:"",actual:null,vira:false,libre:null,antes:null,busca:"",filtro:null,sel:new Set(),ver:PAG,borr:null};
const orden=(a,b)=>a.n.localeCompare(b.n,"es",{sensitivity:"base",numeric:true});
const puro=s=>String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const nombreArea=ar=>AREAS.find(a=>a.id===ar)?.n||(ar==="dic"?"Diccionario médico":"General");

/* ---------- mazos y tarjetas ---------- */
const cartas=()=>[...CARTOES.map(c=>({...c,...S.cartas[c.id],id:c.id,ar:c.ar,sis:true})).filter(c=>!c.x),...Object.entries(S.meus).map(([id,c])=>({...c,id}))];
function arma(){
  const ms=new Map(),pon=(id,m)=>ms.set(id,{id,n:m.n||nombreArea(id.slice(2)),p:m.p||"",o:m.o??NUEVAS,c:!!m.c,ex:m.ex?.d===dia()?m.ex.n:0,h:[],t:[]});
  for(const a of abertas)if(!S.mazos["a-"+a.id]?.x)pon("a-"+a.id,S.mazos["a-"+a.id]||{});
  for(const[id,m]of Object.entries(S.mazos))if(!m.x&&!ms.has(id)&&(m.n||!id.startsWith("a-")))pon(id,m);
  /* una tarjeta sin mazo vuelve al de su área, aunque se haya eliminado: nunca queda escondida */
  for(const c of cartas()){let id=c.mz;if(!ms.has(id)){id="a-"+(c.ar||"gral");if(!ms.has(id))pon(id,S.mazos[id]||{})}c.en=id;ms.get(id).t.push(c)}
  const raices=[];
  for(const m of ms.values()){ // si el de arriba ya no está, o dos quedaron uno dentro del otro, sube a la raíz
    const vistos=new Set([m.id]);let p=ms.get(m.p);while(p&&!vistos.has(p.id)){vistos.add(p.id);p=ms.get(p.p)}
    if(p||!ms.has(m.p))m.p=""}
  for(const m of ms.values())(m.p?ms.get(m.p).h:raices).push(m);
  raices.sort(orden);for(const m of ms.values())m.h.sort(orden);
  return{ms,raices}}
const rama=m=>[m,...m.h.flatMap(rama)],todas=m=>rama(m).flatMap(x=>x.t);
const camino=(A,m)=>{const l=[];for(let x=m;x;x=A.ms.get(x.p))l.unshift(x);return l};
const ruta=(A,m)=>camino(A,m).map(x=>x.n).join(" › ");
const planos=A=>A.raices.flatMap(rama);

/* ---------- qué toca hoy ---------- */
const estado=c=>{const r=S.rev[c.id];return!r?"n":r.l!=null||!r.b&&r.i==null?"a":"r"};
const toca=c=>S.rev[c.id]?.d<=dia();
/* el límite de nuevas vale para el mazo con todo lo que tiene adentro; lo extra de hoy abre también el camino hacia arriba y hacia abajo */
function nuevasDe(A,m){
  const extra=camino(A,m).slice(0,-1).concat(rama(m)).reduce((s,x)=>s+x.ex,0),hechas=todas(m).filter(c=>S.rev[c.id]?.n===dia()).length;
  return[...m.t.filter(c=>estado(c)==="n"),...m.h.flatMap(h=>nuevasDe(A,h))].slice(0,Math.max(0,m.o+extra-hechas))}
function cuenta(A,m){const t=todas(m).filter(toca);return{n:nuevasDe(A,m).length,a:t.filter(c=>estado(c)==="a").length,r:t.filter(c=>estado(c)==="r").length}}
const hoy=()=>{const A=arma();return A.raices.reduce((s,m)=>{const x=cuenta(A,m);return s+x.n+x.a+x.r},0)};
/* primero lo que se está aprendiendo y ya cumplió su espera, después repasos, nuevas y, si no queda otra cosa, lo que todavía espera */
function siguiente(A,m){
  const t=todas(m).filter(toca),H=c=>S.rev[c.id].t||0,ap=t.filter(c=>estado(c)==="a").sort((a,b)=>H(a)-H(b));
  return ap.find(c=>H(c)<=Date.now())||t.filter(c=>estado(c)==="r").sort((a,b)=>S.rev[a.id].d.localeCompare(S.rev[b.id].d))[0]||nuevasDe(A,m)[0]||ap.find(c=>H(c)<=Date.now()+ADELANTO)}

/* v: 1 otra vez, 2 difícil, 3 bien, 4 fácil. Repetición espaciada clásica (intervalo por facilidad), sin tocar r */
function califica(r,v){
  const h=dia(),b=v===1?0:Math.min((r?.b||0)+1,5),x={b,u:h};if(!r)x.n=h;else if(r.n)x.n=r.n;
  const e=r?.e??2.5,min=(l,m)=>{const t=Date.now()+m*6e4;return{...x,e,l,t,d:dia(new Date(t)),...(r?.i!=null?{i:r.i}:{})}},dias=(i,f=e)=>{i=Math.min(TOPE,Math.max(1,Math.round(i)));return{...x,e:Math.round(f*100)/100,i,d:dia(mais(i))}};
  if(!r||r.l!=null||!r.b&&r.i==null){
    const pasos=r?.i!=null?[10]:[1,10],l=Math.min(r?.l||0,pasos.length-1);
    if(v===1)return min(0,pasos[0]);
    if(v===2)return min(l,pasos.length===1?15:l?10:6);
    if(v===3&&l+1<pasos.length)return min(l+1,pasos[l+1]);
    return dias(v===4?(r?.i!=null?r.i+1:4):r?.i??1)}
  const i=r.i??DIAS_REV[r.b]??1;
  if(v===1)return{...min(0,10),i:1,e:Math.max(1.3,Math.round((e-.2)*100)/100)};
  const tarde=Math.max(0,Math.round((new Date(h+"T12:00")-new Date(r.d+"T12:00"))/864e5));
  const dif=Math.max(i+1,Math.round(i*1.2)),bien=Math.max(dif+1,Math.round((i+tarde/2)*e)),facil=Math.max(bien+1,Math.round((i+tarde)*e*1.3));
  return v===2?dias(dif,Math.max(1.3,e-.15)):v===3?dias(bien):dias(facil,e+.15)}
function cuando(r){
  if(r.l!=null)return Math.round((r.t-Date.now())/6e4)+" min";
  return r.i<30?pl(r.i,"día","días"):r.i<360?pl(Math.round(r.i/30),"mes","meses"):"1 año"}

/* ---------- cambios ---------- */
const cambia=(id,o)=>{S.mazos={...S.mazos,[id]:{...S.mazos[id],...o}};guarda("mazos",false)};
const deSinapsis=id=>CARTOES.some(c=>c.id===id);
function pone(id,o){if(deSinapsis(id)){S.cartas={...S.cartas,[id]:{...S.cartas[id],...o}};guarda("cartas",false)}else if(S.meus[id]){S.meus={...S.meus,[id]:{...S.meus[id],...o}};guarda("meus",false)}}
function borraTarjetas(ids){
  const meus={...S.meus},rev={...S.rev},cs={...S.cartas};
  for(const id of ids)if(deSinapsis(id))cs[id]={...cs[id],x:1};else{delete meus[id];delete rev[id]}
  S.meus=meus;S.rev=rev;S.cartas=cs;for(const k of["meus","rev","cartas"])guarda(k,false)}
const CLAVES=["mazos","cartas","meus","rev"];
const foto=()=>{const f=JSON.stringify(CLAVES.map(k=>S[k]));return()=>{JSON.parse(f).forEach((v,i)=>{S[CLAVES[i]]=v;guarda(CLAVES[i],false)});mostra(false)}};
/* "Nutrición::UP 1::Lípidos" crea, de una vez, los mazos que falten */
function creaMazo(txt,p){
  const partes=txt.split("::").map(s=>s.trim().slice(0,60)).filter(Boolean);let id=p,nuevo=false;
  for(const n of partes){
    const A=arma(),ya=(id?A.ms.get(id)?.h||[]:A.raices).find(m=>puro(m.n)===puro(n));
    if(ya)id=ya.id;else{const k=novoId();cambia(k,{n,p:id||""});id=k;nuevo=true}}
  return nuevo?id:null}

/* ---------- piezas de pantalla ---------- */
const TUERCA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/></svg>';
const nav=en=>`<nav class="seg z-nav" aria-label="Flashcards">${[["","Mazos"],["agregar","Agregar"],["explorar","Explorar"],["importar","Importar"]].map(([r,n])=>`<a href="#flashcards${r?"/"+r:""}" ${en===r?'aria-current="page"':""}>${n}</a>`).join("")}</nav>`;
const opciones=(A,sel,fuera=[],raiz="")=>(raiz?`<option value="">${raiz}</option>`:"")+planos(A).filter(m=>!fuera.includes(m)).map(m=>`<option value="${esc(m.id)}" ${m.id===sel?"selected":""}>${esc(ruta(A,m))}</option>`).join("");
const num=(n,k,t)=>`<td class="z-n z-${k}${n?"":" cero"}"><span aria-hidden="true">${n}</span><span class="z-oc">${n} ${t}</span></td>`;
const error=()=>E.error?`<p class="z-err" role="alert">${esc(E.error)}</p>`:"";
function ajustes(A,m){
  const n=todas(m).length,s=rama(m).length-1;
  if(E.borra)return`<div class="z-aj"><p><b>¿Eliminar “${esc(m.n)}”?</b> ${n||s?`También se ${n+s===1?"elimina":"eliminan"} ${[s&&pl(s,"submazo","submazos"),n&&pl(n,"tarjeta","tarjetas")].filter(Boolean).join(" y ")}.`:"El mazo está vacío."}</p><div class="linha"><button class="btn z-mal" data-f="z-elimina" data-v="${esc(m.id)}">Eliminar</button><button class="btn vz" data-f="z-no">Cancelar</button></div></div>`;
  return`<form class="z-aj" data-z="ajustes" data-v="${esc(m.id)}"><label class="rot">Nombre<input class="campo" name="n" id="z-nombre" maxlength="60" required value="${esc(m.n)}"></label><label class="rot">Dentro de<select class="campo" name="p">${opciones(A,m.p,rama(m),"Ninguno, mazo principal")}</select></label><label class="rot">Nuevas por día<input class="campo" name="o" type="number" inputmode="numeric" min="0" max="999" required value="${m.o}"></label>${error()}<div class="linha"><button class="btn">Guardar</button><button class="btn vz" type="button" data-f="z-sub" data-v="${esc(m.id)}">Crear submazo</button><button class="tira" type="button" data-f="z-borra">Eliminar mazo</button></div></form>`}
const formCrea=A=>`<form class="z-aj z-crea" data-z="crea"><label class="rot">Nombre del mazo<input class="campo" name="n" id="z-nuevo" maxlength="200" required placeholder="UP 3" autocomplete="off"></label><label class="rot">Dentro de<select class="campo" name="p">${opciones(A,E.crea,[],"Ninguno, mazo principal")}</select></label>${error()}<div class="linha"><button class="btn">Crear mazo</button><button class="btn vz" type="button" data-f="z-no">Cancelar</button></div></form>`;
function fila(A,m,nivel){
  const x=cuenta(A,m),ab=E.panel===m.id,abre=!m.c||MIRA;
  return`<tr class="z-f${ab?" ab":""}" data-m="${esc(m.id)}" ${MIRA?"":'draggable="true"'}><th scope="row"><div style="--nv:${Math.min(nivel,6)}">${m.h.length&&!MIRA?`<button class="seta" data-f="z-pliega" data-v="${esc(m.id)}" aria-expanded="${abre}" aria-label="Submazos de ${esc(m.n)}"></button>`:'<i class="z-hueco"></i>'}${MIRA?`<span class="z-nom">${esc(m.n)}</span>`:`<a class="z-nom" draggable="false" href="#flashcards/${esc(m.id)}">${esc(m.n)}</a>`}</div></th>${num(x.n,"nu","nuevas")}${num(x.a,"ap","aprendiendo")}${num(x.r,"re","para repasar")}${MIRA?"":`<td class="z-t"><button data-f="z-panel" data-v="${esc(m.id)}" aria-expanded="${ab}" aria-label="Editar ${esc(m.n)}">${TUERCA}</button></td>`}</tr>`+(ab?`<tr class="z-p"><td colspan="5">${ajustes(A,m)}</td></tr>`:"")+(abre?m.h.map(h=>fila(A,h,nivel+1)).join(""):"")}
const tabla=(A,l)=>`<table class="z-tb"><thead><tr data-m=""><th scope="col">Mazo</th><th scope="col">Nuevas</th><th scope="col">Aprender</th><th scope="col">Repasar</th>${MIRA?"":'<th scope="col"><span class="z-oc">Editar</span></th>'}</tr></thead><tbody>${l.map(m=>fila(A,m,0)).join("")}</tbody></table>`;

/* ---------- pantallas ---------- */
function inicial(A){
  const h=cartas().filter(c=>S.rev[c.id]?.u===dia()).length,faltan=Object.values(S.cartas).some(c=>c.x);
  return topo("Flashcards",h?`Hoy estudiaste ${pl(h,"tarjeta","tarjetas")}.`:"Elegí un mazo para empezar.")+nav("")+
  `<section class="cx z-caja">${A.raices.length?tabla(A,A.raices):`<p class="vazio">No tenés ningún mazo. Creá el primero o importá los que ya usás.</p>`}</section>
  <div class="z-pie">${E.crea!==null?`<section class="cx">${formCrea(A)}</section>`:`<button class="btn" data-f="z-crea">Crear mazo</button>`}${faltan?`<button class="mais" data-f="z-recupera">Recuperar las tarjetas de SINAPSIS que eliminé</button>`:""}</div>`}
const migas=(A,m)=>`<nav class="z-mig" aria-label="Ubicación"><a href="#flashcards">Mazos</a>${camino(A,m).slice(0,-1).map(x=>`<a href="#flashcards/${esc(x.id)}">${esc(x.n)}</a>`).join("")}</nav>`;
const trio=(x,en="")=>`<dl class="z-trio">${[["n","nu","Nuevas"],["a","ap","Aprender"],["r","re","Repasar"]].map(([k,c,n])=>`<div class="z-${c}${en===k?" en":""}"><dt>${n}</dt><dd>${x[k]}</dd></div>`).join("")}</dl>`;
function mazo(A,m){
  const x=cuenta(A,m),n=todas(m).length,hay=x.n+x.a+x.r;
  return migas(A,m)+topo(esc(m.n),n?pl(n,"tarjeta","tarjetas")+(m.h.length?" contando los submazos.":"."):"Este mazo todavía no tiene tarjetas.")+
  `<section class="cx z-res">${trio(x)}<div class="linha">${hay?`<a class="btn" href="#flashcards/${esc(m.id)}/estudiar">Estudiar ahora</a>`:n?`<p>Terminaste por hoy.</p>`:""}<a class="btn ${n?"vz":""}" href="#flashcards/agregar/${esc(m.id)}">Agregar tarjetas</a>${n?`<a class="btn vz" href="#flashcards/explorar/${esc(m.id)}">Ver tarjetas</a><a class="btn vz" href="#flashcards/${esc(m.id)}/practicar">Practicar todas</a>`:""}<button class="btn vz" data-f="z-panel" data-v="${esc(m.id)}" aria-expanded="${E.panel===m.id}">Editar mazo</button></div>${E.panel===m.id?ajustes(A,m):""}</section>
  ${m.h.length?`<section class="cx z-caja">${tabla(A,m.h)}</section>`:""}${E.crea!==null?`<section class="cx z-pie">${formCrea(A)}</section>`:""}`}
const NOTAS=[[1,"Otra vez"],[2,"Difícil"],[3,"Bien"],[4,"Fácil"]];
const botones=c=>!E.vira?`<button class="btn" data-f="z-vira">Ver respuesta</button>`:E.libre?`<button class="btn vz" data-f="z-libre" data-v="0">No la sabía</button><button class="btn" data-f="z-libre" data-v="1">La sabía</button>`:NOTAS.map(([v,n])=>`<button class="btn z-v${v}" data-f="z-nota" data-v="${v}">${n}<small>${cuando(califica(S.rev[c.id],v))}</small></button>`).join("");
const dice=c=>E.vira?"Respuesta: "+c.a:"Pregunta: "+c.q+". Tocá para ver la respuesta";
const cartaHtml=(c,donde)=>`<div class="fl"><button class="carta ${E.vira?"vira":""}" data-f="z-vira" aria-label="${esc(dice(c))}"><span aria-hidden="true"><span class="face fr"><small>${esc(donde)}</small><strong>${esc(c.q)}</strong><small>Tocá para dar vuelta</small></span><span class="face ve"><small>${esc(c.q)}</small><em>${esc(c.a)}</em><small>¿La sabías?</small></span></span></button><div class="linha z-bot">${botones(c)}</div></div>`;
function estudio(A,m){
  const ts=todas(m);let c=ts.find(t=>t.id===E.actual);
  if(!c||!E.vira&&estado(c)!=="n"&&!toca(c)){c=siguiente(A,m);E.actual=c?.id??null;E.vira=false}
  const x=cuenta(A,m),atras=E.antes?`<button class="mais" data-f="z-deshace">Deshacer la última</button>`:"";
  if(c)return migas(A,{...m,p:m.id})+`<header class="z-cab"><h1>${esc(m.n)}</h1>${trio(x,estado(c))}</header>`+cartaHtml(c,ruta(A,A.ms.get(c.en)))+`<div class="linha z-extra">${atras}<a class="z-ed" href="#flashcards/editar/${esc(c.id)}">Editar esta tarjeta</a></div>`;
  const mas=ts.filter(t=>estado(t)==="n").length,prox=ts.map(t=>S.rev[t.id]?.d).filter(d=>d>dia()).sort()[0];
  return migas(A,{...m,p:m.id})+topo(esc(m.n))+`<section class="cx z-fin"><h2>${ts.length?"Terminaste este mazo por hoy":"Este mazo no tiene tarjetas"}</h2><p>${ts.length?[prox&&"Las próximas vuelven el "+fecha(prox)+".",mas&&`Quedan ${pl(mas,"nueva","nuevas")} para otro día.`].filter(Boolean).join(" "):"Agregá la primera para empezar a estudiar."}</p><div class="linha">${ts.length?`<a class="btn" href="#flashcards">Volver a los mazos</a>${mas?`<button class="btn vz" data-f="z-mas" data-v="${esc(m.id)}">Estudiar ${Math.min(10,mas)} más hoy</button>`:""}<a class="btn vz" href="#flashcards/${esc(m.id)}/practicar">Practicar todas</a>`:`<a class="btn" href="#flashcards/agregar/${esc(m.id)}">Agregar tarjetas</a>`}${atras}</div></section>`}
const fecha=d=>new Date(d+"T12:00").toLocaleDateString("es-AR",{day:"numeric",month:"long"});
function practica(A,m){
  const ts=todas(m);E.libre??=ts.map(c=>c.id);let c;while(E.libre.length&&!(c=ts.find(t=>t.id===E.libre[0])))E.libre.shift();
  return migas(A,{...m,p:m.id})+(c?`<header class="z-cab"><h1>${esc(m.n)}</h1><p>Práctica libre: no cambia cuándo vuelven. ${pl(E.libre.length,"tarjeta","tarjetas")} en la fila.</p></header>`+cartaHtml(c,ruta(A,A.ms.get(c.en)))
  :topo(esc(m.n))+`<section class="cx z-fin"><h2>${ts.length?"Práctica completa":"Este mazo no tiene tarjetas"}</h2><div class="linha"><a class="btn" href="#flashcards">Volver a los mazos</a>${ts.length?`<button class="btn vz" data-f="z-denuevo">Practicar de nuevo</button>`:""}</div></section>`)}
function editor(A,id,mazoId){
  const c=id?cartas().find(x=>x.id===id):null;if(id&&!c)return explorador(A);
  if(E.borr?.id!==(id||""))E.borr={id:id||"",q:c?.q||"",a:c?.a||"",mz:c?c.en:A.ms.has(mazoId)?mazoId:A.ms.has(E.ultimo)?E.ultimo:A.raices[0]?.id};
  const b=E.borr,cambio=c?.sis&&(S.cartas[id]?.q!=null);
  if(!A.raices.length)return topo("Agregar tarjetas")+nav("agregar")+`<section class="cx z-fin"><h2>Primero creá un mazo</h2><a class="btn" href="#flashcards">Ir a los mazos</a></section>`;
  return topo(c?"Editar tarjeta":"Agregar tarjetas")+nav(c?"":"agregar")+`<form class="cx novo" data-z="tarjeta" data-v="${esc(id||"")}"><label class="rot">Mazo<select class="campo" name="mz">${opciones(A,b.mz)}</select></label><label class="rot">Pregunta<textarea class="campo z-q" id="nq" name="q" maxlength="1500" required>${esc(b.q)}</textarea></label><label class="rot">Respuesta<textarea class="campo" id="na" name="a" maxlength="3000" required>${esc(b.a)}</textarea></label>${c?"":`<label class="chave z-inv"><input type="checkbox" name="inv" ${E.inv?"checked":""}>Crear también la tarjeta inversa</label>`}<div class="linha"><button class="btn">${c?"Guardar cambios":"Agregar tarjeta"}</button>${c?`<button class="btn vz" type="button" data-f="z-vuelve">Cancelar</button>${cambio?`<button class="mais" type="button" data-f="z-original" data-v="${esc(id)}">Volver al texto original</button>`:""}<button class="tira" type="button" data-f="z-tira" data-v="${esc(id)}">Eliminar tarjeta</button>`:""}</div><p class="z-ok" role="status">${esc(E.ok||"")}</p></form>`}
const dentro=(A,id)=>A.ms.has(id)?todas(A.ms.get(id)):planos(A).flatMap(m=>m.t);
function halladas(A){const q=puro(E.busca).trim();return dentro(A,E.filtro).filter(c=>!q||puro(c.q+" "+c.a).includes(q))}
const situacion=c=>{const e=estado(c);return e==="n"?"Nueva":e==="a"?"Aprendiendo":toca(c)?"Para repasar hoy":"Vuelve el "+fecha(S.rev[c.id].d)};
function lista(A){
  const l=halladas(A);
  return`<div class="z-sel"><label class="z-todo"><input type="checkbox" data-zc="todo" ${l.length&&l.every(c=>E.sel.has(c.id))?"checked":""} ${l.length?"":"disabled"}><span>${pl(l.length,"tarjeta","tarjetas")}</span></label>${E.sel.size?`<span class="z-acc"><b>${pl(E.sel.size,"elegida","elegidas")}</b><select class="campo" data-zc="mueve" aria-label="Mover las elegidas a otro mazo"><option value="">Mover a…</option>${opciones(A)}</select><button class="tira" data-f="z-tiravarias">Eliminar</button></span>`:""}</div>
  ${l.length?`<ul class="z-l">${l.slice(0,E.ver).map(c=>`<li><input type="checkbox" data-zc="una" value="${esc(c.id)}" ${E.sel.has(c.id)?"checked":""} aria-label="Elegir: ${esc(c.q)}"><a href="#flashcards/editar/${esc(c.id)}"><b>${esc(c.q)}</b><span>${esc(c.a)}</span><small>${esc(ruta(A,A.ms.get(c.en)))} · ${situacion(c)}</small></a></li>`).join("")}</ul>${l.length>E.ver?`<button class="btn vz" data-f="z-vermas">Mostrar más</button>`:""}`:`<p class="vazio">${E.busca?"Ninguna tarjeta coincide con la búsqueda.":"No hay tarjetas en este mazo."}</p>`}`}
const explorador=A=>topo("Explorar tarjetas","Buscá, corregí, mové o eliminá cualquier tarjeta.")+nav("explorar")+`<div class="z-filtros"><input class="campo" id="z-busca" type="search" placeholder="Buscar en preguntas y respuestas" aria-label="Buscar tarjetas" autocomplete="off" value="${esc(E.busca)}"><select class="campo" id="z-filtro" aria-label="Mazo">${opciones(A,E.filtro,[],"Todos los mazos")}</select></div><section class="cx" id="z-lista">${lista(A)}</section>`;
/* lo que ve el profesor: cómo va el alumno, sin nada para tocar */
function profe(A){
  const cs=cartas(),vistas=cs.filter(c=>S.rev[c.id]),flojas=vistas.filter(c=>!S.rev[c.id].b),suyas=Object.values(S.meus);
  return topo("Flashcards","Las tarjetas que ya repasó, las que no supo y las que creó.")+
  `<section class="ks" aria-label="Resumen"><div class="k"><span>Repasadas</span><b>${vistas.length}</b><small>de ${cs.length} tarjetas</small></div><div class="k"><span>Las supo la última vez</span><b>${vistas.length-flojas.length}</b><small>de ${vistas.length} repasadas</small></div><div class="k"><span>No las supo</span><b>${flojas.length}</b><small>para reforzar</small></div><div class="k"><span>Pendientes hoy</span><b>${hoy()}</b><small>contando las nuevas</small></div></section>
  <section class="cx z-caja">${tabla(A,A.raices)}</section>
  <div class="g2 z-pie"><section class="cx"><h2>Para reforzar</h2>${flojas.length?pontos(flojas.map(c=>c.q)):`<p class="vazio">${vistas.length?"Supo todas las que repasó.":"Todavía no repasó ninguna."}</p>`}</section><section class="cx"><h2>Creadas por el alumno</h2>${suyas.length?pontos(suyas.map(c=>c.q+" → "+c.a)):`<p class="vazio">Todavía no creó ninguna.</p>`}</section></div>`}
const donde=()=>location.hash.slice(1).split("/").slice(1);
function pantalla(){
  const A=arma(),[r,s]=donde(),m=A.ms.get(r);let h;
  if(MIRA)h=profe(A);
  else if(r==="agregar")h=editor(A,"",s);
  else if(r==="editar")h=editor(A,s);
  else if(r==="importar")h=IMPORTA.pantalla(A);
  else if(r==="explorar"){if(E.filtro===null)E.filtro=A.ms.has(s)?s:"";h=explorador(A)}
  else if(m)h=s==="estudiar"?estudio(A,m):s==="practicar"?practica(A,m):mazo(A,m);
  else h=inicial(A);
  $("#tela").innerHTML=h}
/* al cambiar de pantalla */
function limpia(){IMPORTA.limpia();Object.assign(E,{panel:"",borra:false,crea:null,error:"",actual:null,vira:false,libre:null,antes:null,borr:null,ok:"",desde:E.aqui,aqui:location.hash});E.sel.clear();
  if(![E.aqui,E.desde].some(h=>/^#flashcards\/editar/.test(h||"")))Object.assign(E,{busca:"",filtro:null,ver:PAG})} // al volver de editar una tarjeta, la búsqueda sigue ahí
const relista=()=>{const n=$("#z-lista");if(n)n.innerHTML=lista(arma())};
const foco=s=>refaz(s);

const acciones={
  "z-pliega"(v){cambia(v,{c:arma().ms.get(v)?.c?0:1});foco(`[data-f=z-pliega][data-v="${v}"]`)},
  "z-panel"(v){E.panel=E.panel===v?"":v;E.borra=false;E.crea=null;E.error="";foco(E.panel?"#z-nombre":`[data-f=z-panel][data-v="${v}"]`)},
  "z-crea"(){E.crea="";E.panel="";E.error="";foco("#z-nuevo")},
  "z-sub"(v){E.crea=v;E.panel="";E.error="";foco("#z-nuevo");$("#z-nuevo")?.scrollIntoView({block:"center"})},
  "z-no"(){const p=E.panel;E.panel="";E.borra=false;E.crea=null;E.error="";foco(p?`[data-f=z-panel][data-v="${p}"]`:"[data-f=z-crea]")},
  "z-borra"(){E.borra=true;foco("[data-f=z-no]")},
  "z-elimina"(v){
    const m=arma().ms.get(v);if(!m)return;const vuelve=foto(),p=m.p,aca=donde()[0]===v;
    borraTarjetas(todas(m).map(c=>c.id));for(const x of rama(m))cambia(x.id,{x:1});
    E.panel="";E.borra=false;if(aca){history.replaceState(history.state,"","#flashcards"+(p?"/"+p:""))}
    foco("[data-f=z-crea]");avisoCom("Mazo eliminado.",vuelve)},
  "z-recupera"(){
    const cs={};for(const[k,c]of Object.entries(S.cartas)){const{x,...o}=c;if(Object.keys(o).length)cs[k]=o}
    S.cartas=cs;guarda("cartas",false);foco("[data-f=z-crea]")},
  "z-vira"(){
    const c=cartas().find(x=>x.id===(E.libre?E.libre[0]:E.actual)),b=$(".carta");if(!c||!b)return;
    E.vira=!E.vira;b.classList.toggle("vira",E.vira);b.setAttribute("aria-label",dice(c));$(".z-bot").innerHTML=botones(c);
    if(E.vira)$(".z-v3,[data-f=z-libre][data-v='1']")?.focus({preventScroll:true})},
  "z-nota"(v){
    const id=E.actual;if(!id||!E.vira)return;E.antes={id,r:S.rev[id]};
    S.rev={...S.rev,[id]:califica(S.rev[id],+v)};E.actual=null;E.vira=false;guarda("rev");foco(".carta")},
  "z-deshace"(){const{id,r}=E.antes,rev={...S.rev};if(r)rev[id]=r;else delete rev[id];S.rev=rev;E.antes=null;E.actual=id;E.vira=false;guarda("rev",false);foco(".carta")},
  "z-libre"(v){const x=E.libre.shift();if(v==="0")E.libre.push(x);E.vira=false;guarda("dias");foco(".carta")},
  "z-denuevo"(){E.libre=null;E.vira=false;foco(".carta")},
  "z-mas"(v){const m=arma().ms.get(v);cambia(v,{ex:{d:dia(),n:m.ex+10+Math.max(0,todas(m).filter(c=>S.rev[c.id]?.n===dia()).length-m.o-m.ex)}});foco(".carta")},
  "z-vuelve"(){location.hash=/^#flashcards/.test(E.desde||"")&&E.desde!==E.aqui?E.desde:"#flashcards/explorar"},
  "z-original"(v){const{q,a,...o}=S.cartas[v]||{};S.cartas={...S.cartas,[v]:o};guarda("cartas",false);E.borr=null;foco("#nq")},
  "z-tira"(v){const vuelve=foto();borraTarjetas([v]);E.borr=null;history.replaceState(history.state,"","#flashcards/explorar");foco("#z-busca");avisoCom("Tarjeta eliminada.",vuelve)},
  "z-tiravarias"(){const vuelve=foto(),n=E.sel.size;borraTarjetas(E.sel);E.sel.clear();relista();avisoCom(n===1?"Tarjeta eliminada.":n+" tarjetas eliminadas.",vuelve)},
  "z-vermas"(){E.ver+=PAG;relista()}
};
const tela_=document.querySelector("#tela");
tela_.addEventListener("submit",e=>{
  const f=e.target,z=f.dataset.z;if(!z)return;e.preventDefault();if(MIRA)return;const v=k=>f.elements[k]?.value.trim()||"";
  if(z==="crea"){
    if(!v("n").replace(/[:\s]/g,""))return;const id=creaMazo(v("n"),v("p"));
    if(!id){E.crea=v("p");E.error="Ya hay un mazo con ese nombre ahí.";return foco("#z-nuevo")}
    for(let x=arma().ms.get(v("p"));x;x=arma().ms.get(x.p))if(x.c)cambia(x.id,{c:0});
    E.crea=null;E.error="";foco(`[data-f=z-panel][data-v="${id}"]`)}
  if(z==="ajustes"){
    const id=f.dataset.v,A=arma(),p=v("p"),n=v("n");if(!n||!A.ms.has(id))return;
    if((p?A.ms.get(p)?.h||[]:A.raices).some(m=>m.id!==id&&puro(m.n)===puro(n))){E.error="Ya hay un mazo con ese nombre ahí.";$(".z-err",f)?.remove();$(".linha",f).insertAdjacentHTML("beforebegin",error());return}
    cambia(id,{n,p,o:Math.min(999,Math.max(0,Math.round(+v("o"))||0))});E.panel="";E.error="";foco(`[data-f=z-panel][data-v="${id}"]`)}
  if(z==="tarjeta"){
    const q=v("q"),a=v("a"),mz=v("mz"),id=f.dataset.v;if(!q||!a||!mz)return;
    if(id){pone(id,{q,a,mz});E.borr=null;return acciones["z-vuelve"]()}
    const ar=mz.startsWith("a-")?mz.slice(2):"",inv=f.elements.inv.checked;
    S.meus={...S.meus,[novoId()]:{q,a,ar,mz},...(inv?{[novoId()]:{q:a,a:q,ar,mz}}:{})};guarda("meus",false);
    E.ultimo=mz;E.inv=inv;E.borr={id:"",q:"",a:"",mz};E.ok=inv?"Se agregaron 2 tarjetas.":"Tarjeta agregada.";foco("#nq")}});
tela_.addEventListener("input",e=>{
  const x=e.target;
  if(x.id==="z-busca"){E.busca=x.value;E.ver=PAG;E.sel.clear();relista()}
  else if(E.borr&&x.form?.dataset.z==="tarjeta"){if(x.name in E.borr)E.borr[x.name]=x.value;if(x.name==="inv")E.inv=x.checked}});
tela_.addEventListener("change",e=>{
  const x=e.target;if(MIRA)return;
  if(x.id==="z-filtro"){E.filtro=x.value;E.ver=PAG;E.sel.clear();relista()}
  const z=x.dataset.zc;if(!z)return;
  if(z==="una")E.sel[x.checked?"add":"delete"](x.value);
  if(z==="todo"){E.sel.clear();if(x.checked)for(const c of halladas(arma()))E.sel.add(c.id)}
  if(z==="mueve"&&x.value){const vuelve=foto(),n=E.sel.size;for(const id of E.sel)pone(id,{mz:x.value});E.sel.clear();avisoCom(n===1?"Tarjeta movida.":n+" tarjetas movidas.",vuelve)}
  relista();if(z!=="mueve")$(z==="todo"?"[data-zc=todo]":`[data-zc=una][value="${CSS.escape(x.value)}"]`)?.focus({preventScroll:true})});
/* 1 a 4 responden; espacio da vuelta aunque el foco no esté en la tarjeta */
addEventListener("keydown",e=>{
  if(MIRA||e.ctrlKey||e.metaKey||e.altKey||e.repeat||!$(".carta")||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(e.key===" "&&!e.target.closest("button,a")){e.preventDefault();E.vira?$(".z-v3,[data-f=z-libre][data-v='1']")?.click():acciones["z-vira"]()}
  else if(E.vira&&/^[1-4]$/.test(e.key))$(`[data-f=z-nota][data-v="${e.key}"]`)?.click()});
/* arrastrar un mazo sobre otro lo mete adentro; sobre el encabezado, vuelve a ser principal */
let lleva=null;const destino=e=>{const t=lleva&&e.target.closest?.("tr[data-m]");if(!t)return null;const A=arma(),m=A.ms.get(lleva),id=t.dataset.m||(donde()[0]&&A.ms.has(donde()[0])?donde()[0]:"");return m&&m.p!==id&&!rama(m).some(x=>x.id===id)?{t,id}:null};
const apaga=()=>$$(".z-sobre").forEach(x=>x.classList.remove("z-sobre"));
tela_.addEventListener("dragstart",e=>{const t=e.target.closest?.("tr.z-f");if(!t||MIRA)return;lleva=t.dataset.m;e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",t.querySelector(".z-nom").textContent)});
tela_.addEventListener("dragover",e=>{const d=destino(e);apaga();if(d){e.preventDefault();d.t.classList.add("z-sobre")}});
tela_.addEventListener("drop",e=>{const d=destino(e);apaga();if(!d)return;e.preventDefault();const vuelve=foto(),id=lleva;lleva=null;cambia(id,{p:d.id});if(d.id)cambia(d.id,{c:0});mostra(false);avisoCom("Mazo movido.",vuelve)});
tela_.addEventListener("dragend",()=>{lleva=null;apaga()});
return{pantalla,limpia,hoy,cartas,acciones,nav,opciones,foto,cambia,arma,cuenta,califica,creaMazo};
})();
