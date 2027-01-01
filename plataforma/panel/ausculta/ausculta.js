"use strict";
/* Pestaña "Auscultación virtual". Los textos llegan del banco (AUSCULTA); los sonidos se calculan en sonidos.js. */
window.pantallaAusculta=(()=>{
/* puntos sobre la lámina, en metros del modelo: x hacia la izquierda del paciente, y hacia arriba */
const ALTO=.41,ANCHO=ALTO*1400/1063,Y1=1.5;
const PC={ao:["A","Foco aórtico","2.º espacio intercostal derecho, junto al esternón",-.034,1.343],pu:["P","Foco pulmonar","2.º espacio intercostal izquierdo, junto al esternón",.036,1.343],er:["E","Foco aórtico accesorio (Erb)","3.º espacio intercostal izquierdo, junto al esternón",.034,1.314],tr:["T","Foco tricuspídeo","4.º y 5.º espacio intercostal izquierdo, junto al esternón",.03,1.276],mi:["M","Foco mitral","5.º espacio intercostal izquierdo, línea medioclavicular",.08,1.264],ax:["Ax","Axila izquierda","Línea axilar media, 5.º espacio. Es un sitio de irradiación",.132,1.272],cu:["C","Carótida derecha","Cuello, por delante del esternocleidomastoideo. Es un sitio de irradiación",-.034,1.437]};
const PP={tq:["Tq","Tráquea","Sobre la tráquea, arriba del esternón",0,1.435],ad:["1","Vértice derecho","Debajo de la clavícula derecha",-.07,1.372],ai:["2","Vértice izquierdo","Debajo de la clavícula izquierda",.07,1.372],md:["3","Campo medio derecho","4.º espacio intercostal derecho, línea medioclavicular",-.078,1.302],mi2:["4","Campo medio izquierdo","3.er espacio intercostal izquierdo, línea medioclavicular",.085,1.325],bd:["5","Base derecha, adelante","6.º espacio intercostal derecho, línea axilar anterior",-.112,1.235],bi:["6","Base izquierda, adelante","6.º espacio intercostal izquierdo, línea axilar anterior",.114,1.235]};
const PE={esi:["1","Vértice izquierdo, atrás","Por encima de la espina de la escápula izquierda",.055,1.408],esd:["2","Vértice derecho, atrás","Por encima de la espina de la escápula derecha",-.055,1.408],emi:["3","Región interescapular izquierda","Entre la columna y la escápula izquierda",.042,1.33],emd:["4","Región interescapular derecha","Entre la columna y la escápula derecha",-.042,1.33],ebi:["5","Base izquierda, atrás","Debajo de la escápula izquierda",.078,1.228],ebd:["6","Base derecha, atrás","Debajo de la escápula derecha",-.078,1.228]};
const LAM={cor:["frente-corazon",PC,1],frente:["frente-pulmon",PP,1],espalda:["espalda-pulmon",PE,-1]};
const pos=(l,p)=>{const q=LAM[l][1][p];return[50+q[3]*LAM[l][2]/ANCHO*100,(Y1-q[4])/ALTO*100]};
const SERIES=[["Valvulopatías","Normal, estenosis e insuficiencia aórtica y mitral",["normal","ea","ia","em","im"]],["Ruidos agregados y ritmo","R3, R4, desdoblamiento, fibrilación y roce",["r3","r4","desdob","fa","roceper"]],["Otros soplos","Prolapso, válvulas derechas y miocardiopatía",["pvm","ep","it","mch"]],["Cardiopatías congénitas","CIV, CIA y conducto arterioso",["civ","cia","dap"]],["Pulmón: lo básico","Murmullo, crepitantes, sibilancias y roncus",["mv","cf","cg","sib","ron"]],["Pulmón: lo que no se puede pasar por alto","Soplo tubario, estridor, roce y silencio",["rlt","tub","est","rpl","abo"]]];
const E={modo:"explorar",sis:"c",id:"normal",lam:"cor",p:"mi",memb:"d",fc:72,vol:.8,parl:true,cmp:false};
const caso=id=>AUSCULTA.casos.find(c=>c.id===id),lam=p=>p in PC?"cor":p in PE?"espalda":"frente";
const puro=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const CALMO=matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- audio ---------- */
let ac,ent,gan,seco,rico,ana,src=null,son=null,t0=0,cuadro=0,mira=0,fallo=false;
function motor(){
  if(ac)return;/* en iPad y iPhone, el modo silencio apaga el audio calculado si no se pide como reproducción */try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch{}
  const yo=ac=new(window.AudioContext||window.webkitAudioContext)();yo.onstatechange=()=>{if(ac===yo&&yo.state!=="running"&&yo.state!=="suspended"&&suena())corto()};ent=ac.createGain();seco=ac.createGain();rico=ac.createGain();gan=ac.createGain();
  /* los parlantes chicos no llegan a los graves: se suman armónicos para que el oído los reconozca */
  const f=ac.createBiquadFilter(),w=ac.createWaveShaper(),h=ac.createBiquadFilter(),c=new Float32Array(2049);for(let i=0;i<2049;i++){const x=(i-1024)/1024;c[i]=Math.tanh(4.5*x+1.1)-Math.tanh(1.1)}
  f.type="lowpass";f.frequency.value=260;w.curve=c;w.oversample="2x";h.type="highpass";h.frequency.value=170;
  const l=ac.createDynamicsCompressor();l.threshold.value=-3;l.ratio.value=14;l.attack.value=.003;l.release.value=.1;
  ent.connect(seco);ent.connect(f);f.connect(w);w.connect(h);h.connect(rico);seco.connect(gan);rico.connect(gan);gan.connect(l);l.connect(ac.destination);volumen()}
function volumen(){if(!ac)return;const t=ac.currentTime;gan.gain.setTargetAtTime(E.vol*E.vol*1.05,t,.03);rico.gain.setTargetAtTime(E.parl?.55:0,t,.03);seco.gain.setTargetAtTime(E.parl?1.25:1,t,.03)}
const actual=()=>{const id=E.modo==="practicar"?P.c?.id:E.cmp?(E.sis==="c"?"normal":"mv"):E.id;return id?SONIDOS.suena(id,E.p,{fc:SONIDOS.esCor(id)?E.fc:0,memb:E.memb}):null};
function pon(){
  const s=actual();if(!s)return;if(son===s&&src)return onda();
  /* el sonido nuevo entra en el mismo punto del ciclo */
  const fr=src&&son?((ac.currentTime-t0)%son.dur)/son.dur:0;son=s;if(!src)return onda();quita();
  const b=ac.createBuffer(1,s.y.length,s.sr);b.copyToChannel?b.copyToChannel(s.y,0):b.getChannelData(0).set(s.y);
  const g=ac.createGain(),n=ac.createBufferSource(),t=ac.currentTime;n.buffer=b;n.loop=true;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.04);n.connect(g).connect(ent);n.start(t,fr*s.dur);src={n,g};t0=t-fr*s.dur;onda()}
function quita(){if(!src?.n)return;const{n,g}=src,t=ac.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.04);n.stop(t+.06);src=null}
/* el sistema puede cortar el audio (llamada, pantalla bloqueada, otra app): ahí el botón vuelve a "Escuchar" y el próximo toque abre un audio nuevo */
function suelta(){clearTimeout(mira);if(ac){const v=ac;ac=null;try{v.close()?.catch?.(()=>{})}catch{}}src=null;son=null;fallo=false}
function corto(){para();fallo=true}
const viva=()=>!!src&&ac?.state==="running";
function toca(){if(ac&&(fallo||ac.state==="closed"))suelta();try{motor();ac.resume()?.catch?.(()=>{})}catch{return}clearTimeout(mira);mira=setTimeout(()=>{if(suena()&&!viva())corto()},1200);if(!src)src={};volumen();son=null;pon();boton();cancelAnimationFrame(cuadro);cuadro=requestAnimationFrame(anima)}
function para(){quita();src=null;boton();cancelAnimationFrame(cuadro);dibuja(-1)}
const suena=()=>!!src;
function boton(){const b=$("#au-play");if(!b)return;b.setAttribute("aria-label",suena()?"Pausar":"Escuchar");b.classList.toggle("on",suena());$(".au-lam")?.classList.toggle("on",suena())}
addEventListener("visibilitychange",()=>{if(document.hidden&&ac){para();suelta()}});

/* ---------- onda ---------- */
let picos=null,hoja=0;
/* el corazón se muestra de a dos latidos para que se lean los tiempos */
const hojas=()=>son&&son.dur<6?2:1;
function onda(){
  const s=actual(),cv=$("#au-onda");if(!s||!cv)return;if(!src)son=s;son=son||s;const nh=hojas();hoja=suena()&&ac?Math.floor(((ac.currentTime-t0)%s.dur)/s.dur*nh)||0:0;const w=Math.max(60,Math.round(cv.clientWidth/4)),largo=s.y.length/nh,ini=hoja*largo,paso=largo/w,D=s.dur/nh,O=hoja*D;picos=new Float32Array(w);
  for(let i=0;i<w;i++){let m=0;for(let k=Math.floor(ini+i*paso),q=ini+(i+1)*paso;k<q;k++){const v=Math.abs(s.y[k]);if(v>m)m=v}picos[i]=m}
  const oculto=E.modo==="practicar"&&P.fase!=="bien",pct=t=>(t/D*100).toFixed(2)+"%";
  /* en la práctica solo se nombran R1, R2 y las fases: lo demás sería dar la respuesta */
  $("#au-marcas").innerHTML=s.zonas.map(z=>[Math.max(z[0]-O,0),Math.min(z[1]-O,D),z[2]]).filter(z=>z[1]-z[0]>.01&&(!oculto||/ción$/.test(z[2]))).map(([a,b,n])=>`<i class="${/ción$/.test(n)?"fase":"zona"}" style="left:${pct(a)};width:${pct(b-a)}">${(b-a)/D*cv.clientWidth>(n.length*7+8)?n:/ción$/.test(n)?n.slice(0,4)+".":""}</i>`).join("")+s.marcas.map(m=>[m[0]-O,m[1]]).filter(m=>m[0]>=0&&m[0]<D&&(!oculto||/^R[12]$/.test(m[1]))).map(([t,n])=>`<b class="${/^R[12]$/.test(n)?"":"x"}" style="left:${pct(t)}">${n}</b>`).join("");
  dibuja(suena()&&ac?((ac.currentTime-t0)%s.dur)/s.dur*nh-hoja:-1)}
function dibuja(f){
  const cv=$("#au-onda");if(!cv||!picos)return;const r=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;if(cv.width!==Math.round(W*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}
  const x=cv.getContext("2d");x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,H);const n=picos.length,p=W/n;for(let i=0;i<n;i++){const h=Math.max(1.5,Math.pow(picos[i],.8)*(H-6));x.fillStyle=f<0?"#D5E3D9":i/n<=f?"#C6F432":"rgba(213,227,217,.5)";x.fillRect(i*p+p*.2,(H-h)/2,p*.6,h)}
  if(f>=0){x.fillStyle="#F3F7EE";x.fillRect(f*W-1,0,2,H)}}
function anima(){
  if(!suena())return;if(!$("#au-onda")){para();return}cuadro=requestAnimationFrame(anima);const s=son;if(!s)return;const g=((ac.currentTime-t0)%s.dur)/s.dur*hojas();if(Math.floor(g)!==hoja&&g>=0)onda();const f=Math.max(0,g-hoja);dibuja(f);
  const v=picos?.[Math.floor(f*picos.length)]||0,a=$("#au-aro");if(a&&!CALMO.matches)a.style.transform=`scale(${(1+v*1.5).toFixed(3)})`}

/* ---------- estetoscopio ---------- */
let camp={x:50,y:60},meta=null,mueve=0;
function campana(ya){const[x,y]=pos(E.lam,E.p);meta={x,y};if(ya||CALMO.matches){camp={x,y};traza();return}cancelAnimationFrame(mueve);const paso=()=>{camp.x+=(meta.x-camp.x)*.2;camp.y+=(meta.y-camp.y)*.2;if(Math.abs(meta.x-camp.x)+Math.abs(meta.y-camp.y)<.1)camp={...meta};traza();if(camp.x!==meta.x||camp.y!==meta.y)mueve=requestAnimationFrame(paso)};mueve=requestAnimationFrame(paso)}
function traza(){const c=$("#au-camp");if(!c)return;c.style.left=camp.x+"%";c.style.top=camp.y+"%";const X=camp.x*14,Y=camp.y*10.63,s=X<700?-1:1,ax=700+s*430;const d=`M${ax} -20C${ax-s*10} ${Y*.45},${X+s*190} ${Y-150},${X} ${Y}`;$("#au-tubo").setAttribute("d",d);$("#au-brillo").setAttribute("d",d)}

/* ---------- pantalla ---------- */
const boton2=(f,v,t,on)=>`<button data-au="${f}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
function lamina(){
  const[img,pts]=LAM[E.lam],pr=E.modo==="practicar",id=E.cmp?(E.sis==="c"?"normal":"mv"):E.id;
  return`<div class="au-lam${suena()?" on":""}"><img src="ausculta/${img}.webp" alt="Tórax visto de ${E.lam==="espalda"?"atrás":"frente"}" width="1400" height="1063" draggable="false"><svg viewBox="0 0 1400 1063" aria-hidden="true"><path id="au-tubo"/><path id="au-brillo"/></svg>
  ${Object.entries(pts).map(([k,q])=>{const[x,y]=pos(E.lam,k),f=pr?0:SONIDOS.fuerza(id,k);return`<button class="au-pt" data-au="p" data-v="${k}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;--f:${f.toFixed(2)}" aria-pressed="${k===E.p}" aria-label="${q[1]}" title="${q[1]}">${q[0]}</button>`}).join("")}
  <span id="au-camp" aria-hidden="true"><i id="au-aro"></i><b></b></span>
  ${E.sis==="p"&&(!pr||P.c)?`<div class="seg au-lado" role="group" aria-label="Vista">${boton2("lam","frente","Frente",E.lam==="frente")}${boton2("lam","espalda","Espalda",E.lam==="espalda")}</div>`:""}
  <p class="au-lat" aria-hidden="true"><span>${E.lam==="espalda"?"Izquierda":"Derecha"}</span><span>${E.lam==="espalda"?"Derecha":"Izquierda"}</span></p></div>
  <p class="au-foco" aria-live="polite"><b>${pts[E.p][1]}</b> ${pts[E.p][2]}.</p>`}
function aparato(){
  const pr=E.modo==="practicar",cor=SONIDOS.esCor(pr?P.c.id:E.id),
  sal=`<div class="seg" role="group" aria-label="Salida de sonido">${boton2("parl","1","Parlantes",E.parl)}${boton2("parl","0","Auriculares",!E.parl)}</div>`,
  ctl=`<div class="au-ctl">${cor?`<label class="au-r">Frecuencia: <span id="au-fc">${E.fc}</span> por minuto<input type="range" id="au-rfc" min="50" max="120" step="2" value="${E.fc}"></label>`:""}<label class="au-r">Volumen<input type="range" id="au-vol" min="0" max="1" step=".02" value="${E.vol}"></label></div>`;
  return`<div class="au-vis"><canvas id="au-onda" role="img" aria-label="Forma del sonido"></canvas><div id="au-marcas" class="${cor&&!pr?"":"pul"}" aria-hidden="true"></div></div>
  <div class="au-rep"><button id="au-play" data-au="play" class="${suena()?"on":""}" aria-label="${suena()?"Pausar":"Escuchar"}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-t" d="M8 5.500v13l11-6.500z"/><path class="i-p" d="M7 5.500h3.500v13H7zM13.500 5.500H17v13h-3.500z"/></svg></button><div class="au-segs">${cor?`<div class="seg" role="group" aria-label="Parte del estetoscopio">${boton2("memb","d","Diafragma",E.memb==="d")}${boton2("memb","c","Campana",E.memb==="c")}</div>`:""}${pr&&cor?"":sal}</div></div>
  <details class="au-aj au-ay"><summary>¿No se escucha?</summary><ol><li>Subí el volumen con los botones del aparato mientras suena.</li><li>Si usás auriculares por Bluetooth, fijate que estén conectados, o apagá el Bluetooth para escuchar por el parlante.</li><li>En el iPad o el iPhone, sacá el modo silencio.</li><li>Elegí Parlantes si no usás auriculares. Los ruidos del corazón son muy graves y los parlantes chicos casi no los reproducen.</li><li>Cerrá las otras aplicaciones con sonido y recargá la página.</li></ol></details>
  ${pr?`<details class="au-aj" id="au-mas"><summary>Ajustes de sonido</summary>${cor?sal:""}${ctl}</details>`:ctl}`}
const cabeza=()=>topo("Auscultación virtual","Apoyá el estetoscopio, escuchá y reconocé los ruidos normales y patológicos.")+
  `<div class="au-top"><div class="seg gr" role="group" aria-label="Modo">${boton2("modo","explorar","Explorar",E.modo==="explorar")}${boton2("modo","practicar","Practicar",E.modo==="practicar")}</div>${E.modo==="explorar"?`<div class="seg gr" role="group" aria-label="Sistema">${boton2("sis","c","Corazón",E.sis==="c")}${boton2("sis","p","Pulmón",E.sis==="p")}</div>`:""}</div>`;
const NOTA=`<p class="cred au-nota">Los sonidos están generados por computadora para estudiar el momento, el tono y la forma de cada ruido. No son grabaciones de pacientes. Con auriculares se escuchan mejor los graves. En el iPhone, sacá el modo silencio. Lámina: BodyParts3D, © The Database Center for Life Science, CC BY 4.0.</p>`;
/* en el celular las filas se deslizan: deja a la vista lo elegido */
function centra(){$$("#au-lista [aria-pressed=true]").forEach(b=>{const f=b.parentElement;f.scrollLeft=b.offsetLeft-f.offsetLeft-(f.clientWidth-b.offsetWidth)/2})}
function pinta(){
  if(E.modo==="practicar"&&(!P.c||P.fase==="fin")){$("#tela").innerHTML=cabeza()+(P.fase==="fin"?final():inicioP())+NOTA;return}
  const pr=E.modo==="practicar";
  $("#tela").innerHTML=cabeza()+`<div class="au${pr?" pr":""}">${pr?"":`<section class="cx au-c" id="au-lista">${lista()}</section>`}<section class="cx au-a" id="au-lamina">${lamina()}</section><section class="cx au-b" id="au-aparato">${aparato()}</section>${pr?`<section class="cx au-e"><div id="au-preg">${pregunta()}</div></section>`:""}${pr?"":`<article class="cx au-d" id="au-ficha">${ficha()}</article>`}</div>`+NOTA;
  campana(true);onda();if(pr)foco();else centra()}
function lista(){const g=caso(E.id).g;return`<div class="au-gr" role="group" aria-label="Grupos">${AUSCULTA.grupos.filter(x=>x[1]===E.sis).map(([k,,n])=>`<button data-au="grupo" data-v="${k}" aria-pressed="${k===g}">${n}</button>`).join("")}</div><div class="fichas" role="group" aria-label="Hallazgos">${AUSCULTA.casos.filter(c=>c.g===g).map(c=>`<button class="ficha" data-au="id" data-v="${c.id}" aria-pressed="${c.id===E.id}">${esc(c.n)}</button>`).join("")}</div>`}
function ficha(){
  const c=caso(E.id),nor=c.id==="normal"||c.id==="mv",pt={...PC,...PP,...PE}[c.foco];
  return`<h2>${esc(c.n)}</h2><p class="au-clave">${esc(c.clave)}</p>
  <div class="au-acc">${E.p!==c.foco||E.memb!==c.memb?`<button class="btn" data-au="mejor">Ir al mejor punto</button>`:""}${nor?"":`<button class="btn vz" data-au="cmp" aria-pressed="${E.cmp}">${E.cmp?"Volver a "+esc(c.n.toLowerCase()):"Comparar con lo normal"}</button>`}</div>
  <dl>${[["Cómo suena",c.oye],["Dónde escuchar",c.donde],["Posición y estetoscopio",`${pt[1]}. ${c.pos}. ${SONIDOS.esCor(c.id)?c.memb==="c"?"Usá la campana, apoyada suave":"Usá el diafragma, bien apoyado":"Usá el diafragma"}.`],["Por qué se produce",c.porque],[nor||/nor$/.test(c.g)?"Significado":"Causas frecuentes",c.causas],["En el examen",c.man],["No lo confundas",c.dif]].map(([t,x])=>`<div><dt>${t}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl>`}
/* cambia solo lo necesario, para no cortar el sonido ni mover la página */
function parte(...q){if(q.includes("lam")){$("#au-lamina").innerHTML=lamina();traza();campana()}if(q.includes("apa")){const o=$("#au-mas")?.open,y=$(".au-ay")?.open;$("#au-aparato").innerHTML=aparato();if(o)$("#au-mas").open=true;if(y)$(".au-ay").open=true}if(q.includes("lis")){$("#au-lista").innerHTML=lista();centra()}if(q.includes("fic"))$("#au-ficha").innerHTML=ficha();pon()}
function elige(id){const c=caso(id);E.id=id;E.cmp=false;E.p=c.foco;E.lam=lam(c.foco);E.memb=c.memb;if(SONIDOS.esCor(id))E.fc=SONIDOS.FC(id)}
function hacer(f,v){
  if(f==="play")return suena()?para():toca();
  if(f==="modo"){if(E.modo===v)return;para();E.modo=v;E.cmp=false;P.c=null;P.fase="";if(v==="explorar"){elige(E.id);E.sis=caso(E.id).s}return pinta()}
  if(f==="sis"){if(E.sis===v)return;para();E.sis=v;elige(v==="c"?"normal":"mv");return pinta()}
  if(f==="id"){elige(v);if(!viva())toca();parte("lam","apa","lis","fic");$(`#au-lista [data-v="${v}"]`)?.focus({preventScroll:true});return}
  if(f==="grupo"){hacer("id",AUSCULTA.casos.find(c=>c.g===v).id);$(`#au-lista [data-v="${v}"]`)?.focus({preventScroll:true});return}
  if(f==="p"){E.p=v;if(!viva())toca();$$("#au-lamina .au-pt").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v));const q=LAM[E.lam][1][v];$(".au-foco").innerHTML=`<b>${q[1]}</b> ${q[2]}.`;campana();pon();if(E.modo==="explorar")$("#au-ficha .au-acc").outerHTML=ficha().match(/<div class="au-acc">[\s\S]*?<\/div>/)[0];return}
  if(f==="lam"){if(E.lam===v)return;E.lam=v;const par={ad:"esd",ai:"esi",md:"emd",mi2:"emi",bd:"ebd",bi:"ebi",tq:"emd"};E.p=v==="espalda"?par[E.p]||"ebd":Object.keys(par).find(k=>par[k]===E.p)||"bd";return parte("lam",...(E.modo==="explorar"?["fic"]:[]))}
  if(f==="mejor"){const c=caso(E.id);E.p=c.foco;E.lam=lam(c.foco);E.memb=c.memb;if(!viva())toca();return parte("lam","apa","fic")}
  if(f==="memb"){E.memb=v;parte("apa",...(E.modo==="explorar"?["fic"]:[]));return}
  if(f==="parl"){E.parl=v==="1";volumen();return parte("apa")}
  if(f==="cmp"){E.cmp=!E.cmp;if(!viva())toca();parte("lam","fic");$("[data-au=cmp]")?.focus({preventScroll:true});return}
  if(f==="serie")return empieza(SERIES[+v][2],SERIES[+v][0]);
  if(f==="otra")return empieza(P.serie,P.nombre);
  if(f==="series"){P.c=null;P.fase="";return pinta()}
  if(f==="ver"){para();E.modo="explorar";elige(v);E.sis=caso(v).s;P.c=null;P.fase="";pinta();return RUEDA().scrollTop=0}
  if(f==="sigue")return sigue();if(f==="nose")return nose();if(f==="sale"){para();P.c=null;P.fase="";return pinta()}}

/* ---------- práctica: copiar, con ayuda, de memoria ---------- */
const P={serie:[],nombre:"",fila:[],i:0,c:null,ronda:0,fase:"",fallos:0,nota:{}},RONDAS=["Copiá el nombre","Completá con ayuda","Sin ayuda"];
const mezcla=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const inicioP=()=>`<div class="au-ser">${SERIES.map(([n,d,l],i)=>`<button class="cx" data-au="serie" data-v="${i}"><b>${n}</b><span>${d}</span><small>${l.length} hallazgos, 3 rondas</small></button>`).join("")}</div>`;
function empieza(l,n){Object.assign(P,{serie:l,nombre:n,fila:[0,1,2].flatMap(r=>{const m=mezcla(l);return m.map(id=>[id,r])}),i:0,nota:Object.fromEntries(l.map(id=>[id,0])),repaso:new Set()});/* que no se repita el mismo al cambiar de ronda */for(let i=1;i<P.fila.length-1;i++)if(P.fila[i][0]===P.fila[i-1][0])[P.fila[i],P.fila[i+1]]=[P.fila[i+1],P.fila[i]];pone()}
function pone(){
  if(P.i>=P.fila.length){P.fase="fin";para();return pinta()}
  const[id,r]=P.fila[P.i],antes=!!$("#au-preg")&&P.c&&SONIDOS.esCor(P.c.id)===SONIDOS.esCor(id);P.c=caso(id);P.ronda=r;P.fase="escribe";P.fallos=0;elige(id);E.sis=P.c.s;E.cmp=false;
  if(!viva())toca();if(antes){$("#au-preg").innerHTML=pregunta();parte("lam","apa");foco()}else pinta();pon()}
const pista=n=>[...n].map((c,i)=>/[a-záéíóúñü0-9]/i.test(c)&&i&&n[i-1]!==" "&&i%3?"·":c).join("");
function pregunta(){
  const n=P.c.n,r=P.ronda,bien=P.fase!=="escribe",pct=(P.i+(bien?1:0))/P.fila.length*100;
  return`<div class="au-barra" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance"><i style="width:${pct}%"></i></div><p class="au-paso"><span>${esc(P.nombre)}</span><span>${P.i+1} de ${P.fila.length}</span></p>
  ${bien?`<div class="au-res ${P.fase}" role="status"><small>${P.fase==="bien"?"¡Correcto!":"Era este hallazgo"}</small><h2>${esc(n)}</h2><p>${esc(P.c.clave)}</p><p class="au-por">${esc(P.c.oye)}</p></div><button class="btn" data-au="sigue">${P.i+1<P.fila.length?"Siguiente":"Ver resultado"}</button>`:
  `<form id="au-form" autocomplete="off"><label for="au-resp">${RONDAS[r]}</label><div class="au-campo"><span aria-hidden="true" id="au-fant">${r===0?esc(n):r===1||P.fallos>1?esc(pista(n)):""}</span><input id="au-resp" type="text" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="done" ${r===2&&P.fallos<2?'placeholder="Escribí tu respuesta"':""}></div><p id="au-aviso" role="status">${P.c.s==="c"?"Está en "+esc(PC[P.c.foco][1].toLowerCase())+". Podés mover el estetoscopio.":"Podés recorrer los puntos y comparar los dos lados."}</p><button class="btn">Responder</button>${r?`<button type="button" class="btn vz" data-au="nose">No lo sé</button>`:""}</form>`}
  <button class="link au-sale" data-au="sale">Salir de la práctica</button>`}
const foco=()=>$("#au-resp")?.focus({preventScroll:true});
function responde(){
  const e=$("#au-resp"),v=puro(e.value);if(!v)return foco();
  if([P.c.n,...P.c.o].some(n=>puro(n)===v)){P.fase="bien";if(P.ronda&&!P.fallos)P.nota[P.c.id]++;else if(P.fallos)P.repaso.add(P.c.id);return revela()}
  P.fallos++;P.repaso.add(P.c.id);const otro=AUSCULTA.casos.find(c=>[c.n,...c.o].some(n=>puro(n)===v)),val=e.value;$("#au-preg").innerHTML=pregunta();const x=$("#au-resp"),a=$("#au-aviso");
  a.className="mal";a.textContent=otro?`No es ${otro.n}. En ${otro.n}: ${otro.clave.charAt(0).toLowerCase()+otro.clave.slice(1)}`:P.fallos>1?"Todavía no. Te dejo algunas letras.":"Todavía no. Fijate en qué momento aparece el ruido y qué tono tiene.";
  x.value=P.fallos>1||P.ronda<2?"":val;x.select();fantasma();$(".au-campo").classList.add("no");x.focus({preventScroll:true})}
function revela(){$("#au-preg").innerHTML=pregunta();onda();$("[data-au=sigue]").focus({preventScroll:true})}
function nose(){P.repaso.add(P.c.id);P.fase="nose";P.fallos++;revela()}
function sigue(){if(P.fase==="escribe")return;P.i++;pone()}
function fantasma(){const f=$("#au-fant"),x=$("#au-resp");if(!f||!x)return;const n=P.ronda===0?P.c.n:P.ronda===1||P.fallos>1?pista(P.c.n):"";f.innerHTML=n?`<i>${esc(x.value)}</i>${esc([...n].slice([...x.value].length).join(""))}`:""}
function final(){
  const n=P.serie.length,ok=P.serie.filter(id=>P.nota[id]===2&&!P.repaso.has(id)).length;
  return`<div class="cx au-fin"><h2>${ok===n?"Reconociste todos los hallazgos":`Reconociste ${ok} de ${n} hallazgos sin errores`}</h2><ul>${P.serie.map(id=>{const c=caso(id),r=P.repaso.has(id)||P.nota[id]<2;return`<li><span><b>${esc(c.n)}</b>${esc(c.clave)}</span>${r?`<button class="btn vz" data-au="ver" data-v="${id}">Repasar</button>`:`<small>Bien las dos veces</small>`}</li>`}).join("")}</ul><div class="au-acc"><button class="btn" data-au="otra">Repetir esta serie</button><button class="btn vz" data-au="series">Elegir otra serie</button></div></div>`}

/* ---------- eventos ---------- */
const T=$("#tela");
T.addEventListener("click",e=>{const b=e.target.closest("[data-au]");if(b)hacer(b.dataset.au,b.dataset.v)});
T.addEventListener("submit",e=>{if(e.target.id==="au-form"){e.preventDefault();responde()}});
let espera;T.addEventListener("input",e=>{const i=e.target.id;if(i==="au-resp")return fantasma();if(i==="au-vol"){E.vol=+e.target.value;volumen()}if(i==="au-rfc"){E.fc=+e.target.value;$("#au-fc").textContent=E.fc;clearTimeout(espera);espera=setTimeout(pon,120)}});
/* arrastrar la campana: salta al punto más cercano */
let arr=false,mov=false;
T.addEventListener("pointerdown",e=>{const l=e.target.closest(".au-lam");if(!l||e.target.closest(".au-lado"))return;arr=l;mov=false;arr.x=e.clientX;arr.y=e.clientY});
addEventListener("pointermove",e=>{if(!arr||(!mov&&Math.hypot(e.clientX-arr.x,e.clientY-arr.y)<8))return;mov=true;const r=arr.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;let m=null;for(const k in LAM[E.lam][1]){const[a,b]=pos(E.lam,k),d=Math.hypot(a-x,(b-y)*.76);if(!m||d<m.d)m={k,d}}if(m.k!==E.p&&m.d<9)hacer("p",m.k)});
/* con el dedo, el navegador recién deja sonar al soltar */
addEventListener("pointerup",()=>{if(arr&&mov&&!viva())toca();arr=false});addEventListener("pointercancel",()=>{arr=false});
addEventListener("resize",()=>{if($("#au-onda"))onda()});
addEventListener("hashchange",()=>{if(!location.hash.startsWith("#auscultacion")&&suena())para()});
window.__au={E,P,SERIES,suena,hacer,puro,get ac(){return ac}};
return()=>{if($(".au-top"))return;/* un dato nuevo del banco no debe borrar lo que se está escribiendo */if(!window.AUSCULTA){$("#tela").innerHTML=topo("Auscultación virtual","No pude abrir esta sección. Recargá la página en un momento.");return}pinta()};
})();
/* app.js pinta la primera pantalla antes de que llegue este archivo */
if(location.hash.startsWith("#auscultacion"))mostra(false);
