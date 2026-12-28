/* Atlas de anatomía SINAPSIS: interfaz. Parte del visor del modelo Z-Anatomy, CC BY-SA 4.0 (ver LICENCIA.txt). */
"use strict";
(async()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],VER=new URL(document.currentScript.src).search;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const llano=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const cel=matchMedia("(max-width:820px)");
const IC={flecha:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',ojo:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="3"/></svg>',x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>'};

/* ---------- aviso de carga ---------- */
const caja=$("#carga");
function cargando(t,f,abajo){caja.className="si"+(abajo?" abajo":"");$("span",caja).textContent=t;$("b",caja).style.width=Math.round((f||0)*100)+"%";$(".lleno",caja)?.remove()}
function falla(t,otra){caja.className="si mal";$("span",caja).textContent=t;$(".lleno",caja)?.remove();if(otra){const b=document.createElement("button");b.className="lleno";b.textContent="Reintentar";b.onclick=()=>{caja.className="";otra()};caja.append(b)}}
const listo=()=>caja.className="";

if(!window.DecompressionStream)return falla("Este navegador es muy viejo para mostrar el atlas. Actualizalo y volvé a entrar.");
cargando("Preparando el atlas",.05);
let D,X;
try{const r=await fetch("datos/atlas.json"+VER);if(!r.ok)throw Error(r.status);D=await r.json()}catch(e){console.error(e);return falla("No se pudo cargar el atlas. Revisá tu conexión.",()=>location.reload())}
D.version=VER;
const N=D.nodos,P=D.piezas,S=Object.fromEntries(D.sistemas.map(([id],i)=>[id,i])),NSIS=D.sistemas.length,A=D.arbol;
const hijos=i=>A[i]||[],pzSis=P.map(p=>D.geo[p[2]][0]);
const memo=new Map(),todas=i=>{if(!memo.has(i))memo.set(i,[...N[i][4],...hijos(i).flatMap(todas)]);return memo.get(i)};
const deSis=D.sistemas.map((_,s)=>P.flatMap((p,i)=>pzSis[i]===s&&p[0]>=0?[i]:[]));
const linaje=i=>{const r=[];for(let q=N[i][3];q>=0;q=N[q][3])r.unshift(q);return r};
/* piezas que repiten o tapan a otras: solo se ven si se piden */
const higado=N.findIndex(n=>n[0]==="Hígado"),tapan=new Set();
P.forEach((p,i)=>{if(p[0]<0)return;const n=N[p[0]];if(n[3]===higado&&/^Segmento/.test(n[0])||n[0]==="Pleura"||/^Omento mayor/.test(n[0]))tapan.add(i)});
const REG=[["Cabeza",1],["Cuello",2],["Tórax",4],["Abdomen",8],["Pelvis",16],["Miembro superior",32],["Miembro inferior",64]];

/* ---------- estado ---------- */
let ver=new Set(),velo=new Set(),sel=null,lamina=null,region=0,sep=0,hist=[],nombres=false,color=false,pest="laminas",marca=-1,extra=null,abiertos=new Set();
const enReg=i=>!region||(P[i][4]&region);
try{X=montaEscena($("#vista3d"),D,{libre,alTocar:toca,alMover(){$("#nombres").hidden=true;$("#lineas").setAttribute("hidden","")},alQuieto:rotula})}
catch(e){console.error(e);return falla("Este navegador no pudo abrir la vista en 3D. Probá con otro navegador actualizado o con otra computadora.")}
X.lienzo.addEventListener("webglcontextlost",e=>{e.preventDefault();falla("La vista en 3D se detuvo.",()=>location.reload())});
window.ATLAS={X,D,estado:()=>({ver,velo,sel,lamina,region})};

function libre(){const sp=$("#separar").hidden?0:88,h=$("#escena"),W=h.clientWidth,H=h.clientHeight,f=$("#ficha"),c=cel.matches,ab=!f.hidden;
  const lado=nombres&&!c?170:0;
  return c?{e:nombres?60:4,d:W-(nombres?60:4),t:86,b:H-(ab?f.offsetHeight+82:72+sp)}:{e:16+lado,d:W-(ab?f.offsetWidth+28:16)-lado,t:92,b:H-84-sp}}
const guarda=()=>{hist.push({ver:new Set(ver),velo:new Set(velo),lamina,region});if(hist.length>40)hist.shift();$("#b-atras").disabled=false};
function pinta(){
  const s=new Set(sel?sel.pz:[]),v=new Set([...ver].filter(enReg)),g=new Set([...velo].filter(enReg));
  if(extra){for(const i of extra.ver)v.add(i);for(const i of extra.velo){g.add(i);v.delete(i);s.delete(i)}}
  X.aplica({ver:v,velo:g,sel:s,sep,med:new Set(extra?extra.velo:[])});
  $("#titulo").textContent=lamina?lamina[1]:"";estados()}
/* trae los sistemas que faltan */
let turno=0;
async function trae(pzs,quePasa){
  const f=[...new Set(pzs.map(i=>pzSis[i]))].filter(s=>!X.listo(s));if(!f.length)return true;
  const mio=++turno,av=f.map(()=>0),tot=f.reduce((a,s)=>a+D.sistemas[s][2],0);
  const muestra=()=>mio===turno&&cargando(quePasa||(f.length>1?"Cargando la lámina":"Cargando "+D.sistemas[f[0]][1].toLowerCase()),f.reduce((a,s,k)=>a+D.sistemas[s][2]*av[k],0)/tot,true);muestra();
  try{await Promise.all(f.map((s,k)=>X.carga(s,q=>{av[k]=q;muestra()})));if(mio===turno)listo();return true}
  catch(e){console.error(e);if(mio===turno)falla("No se pudo cargar esta parte. Revisá tu conexión.",()=>trae(pzs,quePasa));return false}}

/* ---------- láminas ---------- */
function abreLamina(l,ya){guarda();lamina=l;ver=new Set(l[3]);velo=new Set(l[4]);region=0;sel=null;extra=null;color=!!l[6];X.colores(color);ponSep(0);ficha();cierraLado();pinta();X.encuadra(marco(l),l[5],ya);trae([...l[3],...l[4]])}
const marco=l=>l[7]&&l[7].length?l[7]:l[3];
const vistaZona=()=>{const l=[...ver].filter(enReg);return lamina&&!region?marco(lamina):l.length?l:[...velo]};

/* ---------- elegir ---------- */
function toca(i){if(i<0)return elige(null);const n=P[i][0];
  if(n<0){const q=D.inserciones.find(q=>q[0]===i);return q&&q[2]>=0?elige(q[2],P[i][1]):0}
  elige(n,P[i][1])}
function elige(n,lado,sinMover){
  if(n==null){if(!sel)return;sel=null;extra=null}
  else{let pz=N[n][4].length?N[n][4]:todas(n);if(lado){const q=pz.filter(i=>P[i][1]===lado);if(q.length)pz=q}
    if(sel&&sel.n===n&&sel.lado===lado&&!extra)return;sel={n,lado:pz.every(i=>P[i][1]===P[pz[0]][1])?P[pz[0]][1]:0,pz};extra=null;$("#aviso").textContent=N[n][0]}
  marca=-1;ficha();pinta();if(!sinMover){X.ventana();X.ensucia()}}
/* llega a una estructura desde la búsqueda o el árbol */
async function va(n,lado,mk=-1){
  const pz=N[n][4].length?N[n][4]:todas(n);if(!lado&&pz.some(i=>P[i][1]===1))lado=N[n][4].length||/^Músculo /.test(N[n][0])?1:0;
  const mio=lado?pz.filter(i=>P[i][1]===lado||!P[i][1]):pz;cierraLado();
  const ya=mio.every(i=>ver.has(i)&&enReg(i)&&X.listo(pzSis[i]))&&visibles(mio);
  if(!ya)aisla(mio);
  elige(n,lado,true);marca=mk;if(mk>=0)ficha();X.encuadra(mio,ya?null:mejor(mio));await trae([...ver,...velo])}
const visibles=pz=>{const q=new Set(pz);return X.aLaVista().lista.some(o=>q.has(o.i)&&o.n>60)};
function mejor(pz){let z=0;for(const i of pz)z+=X.caja[i].min.z+X.caja[i].max.z;const n=N[P[pz[0]][0]];return /posterior|dorsal|glúte|gastrocnemio|sóleo|trapecio|dorsal ancho|erector|occipital|escápula|sacro/i.test(n[0])?"costas":"tres"}
/* deja las piezas solas, con el esqueleto cercano transparente */
function aisla(pz){guarda();lamina=null;region=0;const m=pz.reduce((a,i)=>a|P[i][4],0),q=new Set(pz);ver=q;velo=new Set(deSis[S.huesos].filter(i=>!q.has(i)&&P[i][4]&m))}

/* ---------- ficha ---------- */
const LADO=["","derecho","izquierdo"];
const ramasDe=n=>hijos(n).filter(h=>todas(h).length);
/* origen e inserción: parches cuyo músculo es este nodo, una de sus partes o el que lo contiene */
function parches(n,lado){const s=new Set([n,...linaje(n)]);const den=x=>{for(let q=x;q>=0;q=N[q][3])if(q===n)return true;return false};
  return D.inserciones.filter(q=>!q[5]&&q[3].some(m=>den(m)||s.has(m)&&N[m][4].length)&&(!lado||!P[q[0]][1]||P[q[0]][1]===lado))}
const unicos=(l,f)=>{const v=new Set();return l.filter(x=>{const k=f(x);return !v.has(k)&&v.add(k)})};
function ficha(){
  const f=$("#ficha"),antes=f.hidden;if(!sel){f.hidden=true;f.innerHTML="";return}
  const {n,lado,pz}=sel,[es,la,s]=N[n],li=linaje(n),mk=D.marcas[n]||[],esM=s===S.musculos,esH=s===S.huesos,pq=esM?parches(n,lado):[],ra=ramasDe(n);
  let h=`<button class="ico" data-a="cierra" aria-label="Cerrar la ficha">${IC.x}</button><h2>${esc(es)}</h2>${la?`<p class="la" lang="la">${esc(la)}</p>`:""}
   <p class="mg">${lado?`Lado ${LADO[lado]}. `:""}${li.slice(-2).map(i=>`<button data-n="${i}">${esc(N[i][0])}</button>`).join(" / ")||esc(D.sistemas[s][1])}</p>
   <div class="ac">${pq.length?`<button class="lima" data-a="ins" aria-pressed="${!!extra}">${extra?"Volver al músculo":"Ver origen e inserción"}</button>`:""}<button data-a="aisla">Aislar</button><button data-a="oculta">Ocultar</button><button data-a="velo">${pz.every(i=>velo.has(i))?"Volver sólida":"Transparentar"}</button><button data-a="acerca">Acercar</button></div>`;
  const tx=esM&&MUSCULOS[es];if(tx)h+=[["Origen","o"],["Inserción","f"],["Inervación"],["Acción"]].map(([k,c],j)=>`<h3>${c&&pq.some(q=>q[1]===j)?`<i class="${c}"></i>`:""}${k}</h3><p class="tx">${esc(tx[j])}.</p>`).join("");
  if(mk.length)h+=`<h3>Accidentes óseos</h3><ul class="li">${mk.map((m,k)=>`<li><button data-m="${k}"${k===marca?' class="el" aria-current="true"':""}><b>${k+1}</b><span>${esc(m[0])}</span></button></li>`).join("")}</ul>`;
  if(esH){const l=[...new Set(D.inserciones.filter(q=>q[2]===n&&!q[5]).flatMap(q=>q[3]))];if(l.length)h+=`<h3>Músculos marcados en este hueso</h3><ul class="li">${l.map(m=>`<li><button data-n="${m}" data-l="${lado}">${esc(N[m][0])}</button></li>`).join("")}</ul><p class="nota">El modelo no marca todos los músculos que llegan a cada hueso.</p>`}
  if(ra.length)h+=`<h3>${s===S.arterias||s===S.nervios?"Ramas":s===S.venas?"Afluentes":"Partes"}</h3><ul class="li">${ra.map(i=>`<li><button data-n="${i}" data-l="${lado}">${esc(N[i][0])}</button></li>`).join("")}</ul>`;
  const y=f.scrollTop,mismo=f.dataset.n===String(n);f.innerHTML=h;f.hidden=false;f.dataset.n=n;f.scrollTop=mismo?y:0;if(antes)X.ventana()}
$("#ficha").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.a;
  if(b.dataset.m!=null){const k=+b.dataset.m;marca=marca===k?-1:k;ficha();if(marca>=0)miraMarca();rotulaYa();return}
  if(b.dataset.n!=null)return va(+b.dataset.n,+b.dataset.l||0);
  const pz=sel.pz;
  if(a==="cierra")elige(null);
  else if(a==="aisla"){aisla(pz);extra=null;pinta();X.encuadra(pz);trae([...velo])}
  else if(a==="oculta"){guarda();for(const i of pz){ver.delete(i);velo.delete(i)}elige(null)}
  else if(a==="velo"){guarda();const v=pz.every(i=>velo.has(i));for(const i of pz){(v?velo:ver).delete(i);(v?ver:velo).add(i)}sel=null;ficha();pinta()}
  else if(a==="acerca")X.encuadra(pz);
  else if(a==="ins"){if(extra){extra=null;ficha();pinta();return}
    const q=parches(sel.n,sel.lado).map(q=>q[0]),hu=[...new Set(parches(sel.n,sel.lado).flatMap(q=>q[2]>=0?N[q[2]][4].filter(i=>!sel.lado||!P[i][1]||P[i][1]===sel.lado):[]))];
    aisla(pz);ver=new Set(hu);for(const i of hu)velo.delete(i);extra={ver:q,velo:pz};ficha();pinta();X.encuadra([...pz,...q]);trae([...q,...hu,...velo])}});
/* gira para que el accidente quede de frente */
function miraMarca(){const m=D.marcas[sel.n][marca],i=sel.pz[0],c=X.caja[i].getCenter(new THREE.Vector3()),p=new THREE.Vector3(P[i][1]===2?-m[2]:m[2],m[3],m[4]);if(X.tapa(i,p.x,p.y,p.z))X.gira(p.sub(c))}

/* ---------- nombres sobre el cuerpo ---------- */
const corto=t=>{const c=t.replace(/ del músculo /g," del ").replace(/^(Músculo|Diente) /,"").replace(/ \((inconstante|parte .*?)\)$/,"");return c[0].toUpperCase()+c.slice(1)};
const capa=$("#nombres"),lin=$("#lineas");
function rotulaYa(){X.ensucia()}
function rotula(){
  capa.hidden=false;lin.removeAttribute("hidden");capa.innerHTML="";lin.innerHTML="";const r=libre(),mk=sel&&!extra&&D.marcas[sel.n];
  if(mk){const i=sel.pz[0],es=P[i][1]===2?-1:1,f=document.createDocumentFragment();
    mk.forEach((m,k)=>{const x=m[2]*es;if(k!==marca&&X.tapa(i,x,m[3],m[4]))return;const p=X.proyecta(x,m[3],m[4],i),b=document.createElement("button");b.className="pin"+(k===marca?" el":"");b.textContent=k===marca?m[0]:k+1;b.title=m[0];b.setAttribute("aria-label",m[0]);b.style.cssText=`left:${p.x}px;top:${p.y}px;transform:translate(-50%,-50%)`;b.onclick=()=>{marca=marca===k?-1:k;ficha();$("#ficha .el")?.scrollIntoView({block:"nearest"});rotulaYa()};f.append(b)});capa.append(f);return}
  if(!nombres)return;
  const c=cel.matches,alto=c?34:26,m=new Map();for(const o of X.aLaVista().lista){const n=P[o.i][0];if(n<0||o.n<(c?20:45)||o.y<r.t-10||o.y>r.b+10)continue;const q=m.get(n);if(!q||q.n<o.n)m.set(n,o)}
  const cab=Math.min(c?10:16,Math.floor((r.b-r.t)/alto)),lados=[[],[]],l=[...m].map(([n,o])=>({...o,k:n})).sort((a,b)=>b.n-a.n).slice(0,cab*2),ox=l.map(o=>o.x),cx=l.length?(Math.min(...ox)+Math.max(...ox))/2:0;
  for(const o of l){let k=o.x<cx?0:1;if(lados[k].length>=cab)k=1-k;if(lados[k].length<cab)lados[k].push(o)}
  let xs=1e9,xd=-1e9;for(const o of l){xs=Math.min(xs,o.x);xd=Math.max(xd,o.x)}
  const f=document.createDocumentFragment();let g="";
  lados.forEach((v,k)=>{v.sort((a,b)=>a.y-b.y);const h=v.length*alto,y=v.map(o=>o.y-alto/2);for(let i=0;i<y.length;i++)y[i]=Math.max(y[i],i?y[i-1]+alto:r.t);let tope=r.b;for(let i=y.length-1;i>=0;i--){y[i]=Math.min(y[i],tope-alto);tope=y[i]}
    const W=$("#escena").clientWidth,der=c?W-4:r.d+170,izq=c?4:Math.max(8,r.e-170),borde=k?Math.max(Math.min(der-(c?104:215),xd+30),cx+40):Math.min(Math.max(izq+(c?104:215),xs-30),cx-40);
    v.forEach((o,i)=>{const b=document.createElement("button");b.textContent=corto(N[o.k][0]);b.title=N[o.k][0];if(sel&&sel.n===o.k)b.className="el";b.onclick=()=>toca(o.i);b.style.cssText=k?`left:${borde}px;top:${y[i]}px;max-width:${Math.min(c?112:230,der-borde)}px`:`right:${W-borde}px;top:${y[i]}px;max-width:${Math.min(c?112:230,borde-izq)}px`;f.append(b);const yy=y[i]+alto/2-2;g+=`<path d="M${borde} ${yy}L${o.x} ${o.y}"/><circle cx="${o.x}" cy="${o.y}" r="2.600"/>`})});
  capa.append(f);lin.innerHTML=g}

/* ---------- panel: láminas, sistemas, regiones ---------- */
const lista=$("#lista"),q=$("#q");
function dibujaLista(){
  lista.setAttribute("aria-labelledby","t-"+pest);for(const b of $$("#pest button")){const s=b.id==="t-"+pest;b.setAttribute("aria-selected",s);b.tabIndex=s?0:-1}
  const t=llano(q.value.trim());if(t)return resultados(t);
  if(pest==="laminas"){const c=[...new Set(D.laminas.map(l=>l[2]))];lista.innerHTML=c.map(k=>`<h2>${esc(k)}</h2><div class="lam">${D.laminas.filter(l=>l[2]===k).map(l=>`<button data-lam="${l[0]}"><img src="laminas/${l[0]}.webp${VER}" alt="" width="320" height="240" loading="lazy"><span>${esc(l[1])}</span></button>`).join("")}</div>`).join("")}
  else if(pest==="sistemas")lista.innerHTML=D.sistemas.map(([id,n],s)=>id==="inser"?"":`<div class="sis"><div class="fila"><button class="fl" data-ab="s${s}" aria-expanded="${abiertos.has("s"+s)}" aria-label="Partes de ${esc(n)}">${IC.flecha}</button><button class="n" data-ab="s${s}">${esc(n)}</button><button class="ll" data-sis="${s}" aria-label="Mostrar ${esc(n)}"></button></div>${abiertos.has("s"+s)?rama("s"+s):""}</div>`).join("");
  else lista.innerHTML=`<p>Dejá a la vista solo una parte del cuerpo, con los sistemas que tengas prendidos.</p><div class="reg"><button data-reg="0">Cuerpo entero</button>${REG.map(([n,b])=>`<button data-reg="${b}">${n}</button>`).join("")}</div>`;
  estados()}
const rama=k=>`<div class="hijos">${(A[k]||[]).map(i=>{const h=hijos(i).length,ab=abiertos.has(i);return `<div><div class="fila"><button class="fl${h?"":" no"}" data-ab="${i}" aria-expanded="${ab}" aria-label="Partes de ${esc(N[i][0])}">${IC.flecha}</button><button class="n" data-n="${i}">${esc(N[i][0])}</button><button class="ojo" data-ojo="${i}" aria-label="Mostrar ${esc(N[i][0])}">${IC.ojo}</button></div>${ab?rama(i):""}</div>`}).join("")}</div>`;
const parte=l=>{let v=0;for(const i of l)if(ver.has(i)||velo.has(i))v++;return v===0?"false":v>=l.length?"true":"mixed"};
const basicas=s=>{const l=deSis[s].filter(i=>!tapan.has(i));return l};
function estados(){
  for(const b of $$("[data-sis]",lista))b.setAttribute("aria-pressed",parte(basicas(+b.dataset.sis)));
  for(const b of $$("[data-ojo]",lista))b.setAttribute("aria-pressed",parte(todas(+b.dataset.ojo)));
  for(const b of $$(".n[data-n]",lista))b.classList.toggle("el",!!sel&&sel.n===+b.dataset.n);
  for(const b of $$("[data-lam]",lista))b.setAttribute("aria-current",!!lamina&&lamina[0]===b.dataset.lam);
  for(const b of $$("[data-reg]",lista))b.setAttribute("aria-pressed",region===+b.dataset.reg);
  $("#b-nombres").setAttribute("aria-pressed",nombres);$("#b-color").setAttribute("aria-pressed",color);$("#b-separar").setAttribute("aria-pressed",!$("#separar").hidden)}
/* las piezas de la piel entran transparentes, para no tapar el resto */
function prende(l,si){guarda();lamina=null;extra=null;for(const i of l){ver.delete(i);velo.delete(i);if(si)(pzSis[i]===S.piel&&l.length>40?velo:ver).add(i)}
  if(!si&&sel&&!sel.pz.some(i=>ver.has(i)||velo.has(i))){sel=null;ficha()}pinta()}
lista.addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.lam)abreLamina(D.laminas.find(l=>l[0]===d.lam));
  else if(d.sis!=null){const s=+d.sis,l=basicas(s),si=parte(l)==="false",vacio=!ver.size&&!velo.size;if(!si){prende(deSis[s],false)}else{prende(l,true);if(vacio)X.encuadra(vistaZona(),"tres");await trae(l)}}
  else if(d.ojo!=null){const l=todas(+d.ojo),si=parte(l)!=="true";prende(l,si);if(si)await trae(l)}
  else if(d.ab!=null){const k=d.ab[0]==="s"?d.ab:+d.ab;abiertos.has(k)?abiertos.delete(k):abiertos.add(k);const y=lista.scrollTop;dibujaLista();lista.scrollTop=y;$(`.fl[data-ab="${d.ab}"]`,lista)?.focus({preventScroll:true})}
  else if(d.reg!=null){guarda();region=+d.reg;if(lamina&&lamina[2]!=="Cuerpo entero")lamina=null;sel=null;extra=null;ficha();pinta();const l=[...ver].filter(enReg);X.encuadra(l.length?l:[...velo].filter(enReg));cierraLado()}
  else if(d.n!=null)va(+d.n,+d.l||0,d.k!=null?+d.k:-1)});

/* ---------- búsqueda ---------- */
const SIN=[["peroneo","fibular"],["perone","fibula"],["cubital","ulnar"],["cubito","ulna"],["rotul","patel"],["omoplat","escapul"],["omoplato","escapula"],["astragal","tal"],["calcaneo","calcane"],["gemelo","gastrocnemi"],["dedo gordo","hallux"],["menique","dedo minimo"],["trompa de eustaquio","auditiva"],["nuez","tiroides"],["yugular","yugular"],["supinador largo","braquiorradial"],["auricula","atrio"],["escafoides del pie","navicular"],["hueso grande","capitado"],["sacroespinal","erector"],["paratiroid","paratiroid"],["suprarrenal","suprarrenal"],["mitral","atrioventricular izquierda"],["tricuspide","atrioventricular derecha"],["poligono de willis","circulo arterial"],["willis","circulo arterial"],["bulbo raquideo","bulbo"],["protuberancia","puente"],["cola de caballo","cauda equina"],["ciatico","isquiatico"],["ciatico","ciatic"],["popliteo","poplite"],["columna","vertebr"],["tendon de aquiles","calcane"],["aquiles","calcane"],["canilla","tibia"],["paletas","incisiv"],["muela","molar"],["ganglio","nodo"],["corvas","poplite"]];
let indice;
function arma(){indice=[];N.forEach((n,i)=>{if(todas(i).length)indice.push({t:llano(n[0]),l:llano(n[1]),n:i,k:-1,p:(N[i][4].length||/^Músculo /.test(n[0])?0:.3)-(n[2]===S.musculos?.1:0)})});for(const k in D.marcas)D.marcas[k].forEach((m,j)=>indice.push({t:llano(m[0]),l:llano(m[1]||""),n:+k,k:j,p:1}))}
function busca(t){if(!indice)arma();const op=[t,...SIN.filter(([a])=>t.includes(a)).map(([a,b])=>t.replace(a,b))],r=[];
  for(const o of indice){let m=1e9;op.forEach((x,k)=>{const w=x.split(/\s+/).filter(p=>p.length>2||x.length<3||/^\w$|\d/.test(p));const en=w.every(p=>o.t.includes(p)),la=!en&&w.every(p=>o.l.includes(p));if(!en&&!la)return;const s=o.t.replace(/^(musculo|hueso|arteria|vena|nervio|ligamento|glandula|articulacion) /,"");m=Math.min(m,(la?6:o.t===x||s===x?0:s.startsWith(x)?1:o.t.startsWith(x)?2:new RegExp("\\b"+x.replace(/[^\w ]/g,".")).test(o.t)?3:5)+(k?.3:0)+o.p+o.t.length/200)});if(m<1e9)r.push([m,o])}
  return r.sort((a,b)=>a[0]-b[0]).slice(0,40).map(x=>x[1])}
function resultados(t){const r=busca(t);lista.innerHTML=r.length?`<div class="res">${r.map(o=>`<button data-n="${o.n}"${o.k>=0?` data-k="${o.k}"`:""}>${esc(o.k>=0?D.marcas[o.n][o.k][0]:N[o.n][0])}<small>${o.k>=0?"Accidente óseo de: "+esc(N[o.n][0]):esc(N[N[o.n][3]]?.[0]||D.sistemas[N[o.n][2]][1])}</small></button>`).join("")}</div>`:`<p>No hay resultados para «${esc(q.value.trim())}». Probá con otra palabra o con el nombre en latín.</p>`}
let esp;q.addEventListener("input",()=>{clearTimeout(esp);esp=setTimeout(()=>{dibujaLista();lista.scrollTop=0},90)});
q.addEventListener("keydown",e=>{if(e.key==="Enter"){clearTimeout(esp);dibujaLista();$(".res button",lista)?.click();q.blur()}else if(e.key==="Escape"){q.value="";dibujaLista();q.blur();e.stopPropagation()}});
$("#pest").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;pest=b.id.slice(2);q.value="";dibujaLista();lista.scrollTop=0});
$("#pest").addEventListener("keydown",e=>{const l=["laminas","sistemas","regiones"],d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?2:0;if(!d)return;pest=l[(l.indexOf(pest)+d)%3];q.value="";dibujaLista();$("#t-"+pest).focus()});

/* ---------- herramientas ---------- */
const lado=$("#lado");function abreLado(){lado.classList.add("abierto");$("#cierra-lado").focus({preventScroll:true})}function cierraLado(){if(lado.classList.contains("abierto")){lado.classList.remove("abierto");$("#b-lado").focus({preventScroll:true})}}
$("#b-lado").onclick=e=>{e.stopPropagation();abreLado()};$("#cierra-lado").onclick=cierraLado;
document.addEventListener("pointerdown",e=>{if(lado.classList.contains("abierto")&&!lado.contains(e.target)){e.preventDefault();e.stopPropagation();cierraLado()}},true);
$("#vistas").addEventListener("click",e=>{const v=e.target.dataset?.v;if(v)X.encuadra(sel&&!ver.has(sel.pz[0])?sel.pz:vistaZona(),v)});
$("#b-nombres").onclick=()=>{nombres=!nombres;estados();X.encuadra(sel&&X.estado().ver.size<3?sel.pz:vistaZona());if(nombres&&sel&&D.marcas[sel.n])elige(null)};
$("#b-color").onclick=()=>{color=!color;X.colores(color);estados()};
function ponSep(v){sep=v;$("#rsep").value=v*100;if(!v)$("#separar").hidden=true}
$("#b-separar").onclick=()=>{const c=$("#separar");if(c.hidden){c.hidden=false;sep=.35;$("#rsep").value=35}else ponSep(0);pinta();X.encuadra(vistaZona())};
$("#rsep").addEventListener("input",e=>{sep=e.target.value/100;pinta()});$("#rsep").addEventListener("change",()=>X.encuadra(vistaZona()));
$("#b-atras").onclick=()=>{const h=hist.pop();if(!h)return;({ver,velo,lamina,region}=h);sel=null;extra=null;$("#b-atras").disabled=!hist.length;ficha();pinta();trae([...ver,...velo])};
$("#b-inicio").onclick=()=>{nombres=false;abreLamina(lamina||D.laminas[1]);if(cel.matches)lista.scrollTop=0};
const dinf=$("#dinf");$("#inf").onclick=()=>dinf.showModal();$("#cinf").onclick=()=>dinf.close();
addEventListener("keydown",e=>{if(dinf.open||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==="/"&&document.activeElement!==q){e.preventDefault();if(cel.matches)abreLado();q.focus()}else if(e.key==="Escape"){if(lado.classList.contains("abierto"))cierraLado();else elige(null)}});

if(window.top!==window)$("#entero").hidden=false;
/* ---------- arranque: #lamina en la dirección abre esa lámina ---------- */
const pide=()=>D.laminas.find(l=>l[0]===decodeURIComponent(location.hash.slice(1)));
addEventListener("hashchange",()=>{const l=pide();if(l)abreLamina(l)});
dibujaLista();abreLamina(pide()||D.laminas[1],true);hist=[];$("#b-atras").disabled=true;
})();
