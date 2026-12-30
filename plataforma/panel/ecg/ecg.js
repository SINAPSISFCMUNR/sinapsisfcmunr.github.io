"use strict";
/* Pestaña "Electrocardiograma". Los textos llegan del banco (ECG); los trazados se calculan en trazos.js. */
window.pantallaEcg=(()=>{
const SERIES=[["Lo básico","Los cinco trazados para empezar",["rsn","bs","ts","fa","ev"],"Para empezar"],
["Ritmo sinusal y pausas","Arritmia respiratoria, pausas y ritmos auriculares",["asr","ps","bsa","tb","rab","mig"],"Ritmo"],["Extrasístoles","Auricular, de la unión, bigeminia y trigeminia",["ea","eab","eu","big","tri"],"Ritmo"],["Salvas ventriculares","Polimorfas, dupla y taquicardia no sostenida",["pol","dup","tvns"],"Ritmo"],["Taquicardias regulares","Aleteo, reentradas y foco auricular",["aa","aa2","tsv","tav","ta"],"Ritmo"],["Ritmos supraventriculares irregulares","Y el ritmo de la unión",["far","fap","tam","uni"],"Ritmo"],["Ventriculares y paro","Las que no se pueden pasar por alto",["tv","tdp","fv","asi","riva"],"Ritmo"],["Ventriculares poco frecuentes","Aleteo, fibrilación fina, escape y bidireccional",["alv","fvf","riv","tvb"],"Ritmo"],
["Bloqueos AV","Primer grado, Mobitz I, Mobitz II y completo",["b1","m1","m2","b3"],"Conducción"],["Bloqueos AV difíciles","2:1, avanzado y con fibrilación auricular",["b21","bav","fab"],"Conducción"],["Bloqueos de rama","Ramas y fascículos",["brd","bri","brdi","hai","hpi","bif"],"Conducción"],["Marcapasos y preexcitación","Espigas, captura y onda delta",["mp","mpd","mpc","wpw"],"Conducción"],
["Aurículas y ventrículos","Sobrecargas de las cuatro cavidades",["hvi","hvd","ad","ai","bia"],"Músculo e irrigación"],["Miocardiopatías","Hipertrófica, apical, amiloidosis y más",["mch","api","ami","tak","arv"],"Músculo e irrigación"],["Infartos por territorio","Inferior, anterior, lateral, posterior y derecho",["ii","ia","il","ip","iv"],"Músculo e irrigación"],["Evolución del infarto","De la T hiperaguda a la secuela",["hip","evo","ant","ane"],"Músculo e irrigación"],["Isquemia que se escapa","Patrones que también son una urgencia",["wel","dew","isq","tin","sga"],"Músculo e irrigación"],["Pericardio y repolarización","Pericarditis, derrame y repolarización precoz",["per","der","rp"],"Músculo e irrigación"],
["QT y canalopatías","QT largo, QT corto y Brugada",["qt","qtc","bru","br2"],"Repolarización y causas generales"],["Electrolitos","Potasio y calcio, altos y bajos",["hk","hkg","lk","hca","hoc"],"Repolarización y causas generales"],["Fármacos y otras causas","Digoxina, embolia, hipotermia y más",["dig","tca","tep","hit","hsa","epo"],"Repolarización y causas generales"],["Trampas del trazado","Cables, posición, movimiento y voltaje bajo",["dex","inv","tem","mix"],"Repolarización y causas generales"]];
/* respuestas correctas pero incompletas: se pide más precisión y no cuentan como error */
const GENERAL={tav:["tsv"],aa2:["aa"],far:["fa"],fap:["fa","wpw"],fab:["fa","b3"],fvf:["fv"],hkg:["hk"],mpd:["mp"],mpc:["mp"],bif:["brd","hai"],brdi:["brd"],sga:["bri"],tvns:["tv"],dup:["ev"],pol:["ev"],tvb:["tv"],riv:["riva"],ta:["tsv"],hoc:["qt"],api:["mch"],eab:["ea"],tb:["fa","ps"],bsa:["ps"],br2:["bru"],bia:["ad","ai"],evo:["ia"]};let busca="";
const E={modo:"teoria",cap:null,id:"rsn",cmp:false,ondas:true,son:false,anda:true},caso=id=>ECG.casos.find(c=>c.id===id);
const puro=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const CALMO=matchMedia("(prefers-reduced-motion: reduce)").matches;if(CALMO)E.anda=false;
const PAPEL="#F3F7EE",TINTA="#07291F",FINA="#DCEADF",GRUESA="#B5D3C1",MARCA="#1B7A55";
const actual=()=>E.modo==="practicar"?P.c.id:E.id,oculto=()=>E.modo==="practicar"&&P.fase==="escribe";
const num=(x,d=2)=>x.toFixed(d).replace(".",",");

/* ---------- trazado: 25 mm por segundo y 10 mm por milivoltio, siempre en la misma proporción ---------- */
const ALTO=1.95,BAJO=1.7; // milivoltios visibles arriba y abajo de la línea de base
function plano(id,W){
  const l=TRAZOS.der(id),ancho=W>=620,n=ancho?1:Math.max(2,l.length),seg=ancho?8:4,px=W/seg,mv=px*.4,h=(ALTO+BAJO)*mv,dur=8/l.length,q=[];
  if(ancho)l.forEach((d,i)=>q.push({l:d,a:0,b:dur,x:i*dur*px,y:0}));
  else for(let i=0;i<n;i++)q.push(l.length>1?{l:l[i],a:0,b:4,x:0,y:i*(h+8)}:{l:l[0],a:i*4,b:i*4+4,x:0,y:i*(h+8)});
  let t=0;for(const s of q){s.t=t;t+=s.b-s.a}
  return{q,px,mv,h,H:n*h+(n-1)*8,W,T:t}}
function cuadros(x,x0,y0,W,H,px,base){
  const p=px*.04;x.fillStyle=PAPEL;x.fillRect(x0,y0,W,H);x.lineWidth=1;
  for(const g of[0,1]){if(!g&&p<3)continue;x.strokeStyle=g?GRUESA:FINA;x.beginPath();const d=g?p*5:p;for(let X=0;X<=W+.5;X+=d){x.moveTo(x0+X,y0);x.lineTo(x0+X,y0+H)}for(let k=-Math.floor(base/d);base+k*d<=H;k++){x.moveTo(x0,y0+base+k*d);x.lineTo(x0+W,y0+base+k*d)}x.stroke()}}
function linea(x,s,a,b,X,Y,px,mv){const i0=Math.max(0,Math.floor(a*s.sr)),i1=Math.min(s.y.length-1,Math.ceil(b*s.sr));x.beginPath();for(let i=i0;i<=i1;i++)x.lineTo(X+(i/s.sr-a)*px,Y-s.y[i]*mv);x.stroke()}
function capa(W,H){const c=document.createElement("canvas"),r=Math.min(devicePixelRatio||1,2);c.width=Math.round(W*r);c.height=Math.round(H*r);const x=c.getContext("2d");x.scale(r,r);return[c,x]}
/* la tira completa se dibuja una vez, en claro y en oscuro; el barrido solo descubre la oscura */
function tira(cv,id){
  const W=cv.clientWidth,p=plano(id,W);cv.style.height=p.H+"px";const r=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*r);cv.height=Math.round(p.H*r);
  p.capas=["#86A596",TINTA].map(col=>{const[c,x]=capa(W,p.H);x.lineJoin="round";
    for(const s of p.q){const w=(s.b-s.a)*p.px,b=ALTO*p.mv;x.save();x.beginPath();x.rect(s.x,s.y,w,p.h);x.clip();cuadros(x,s.x,s.y,w,p.h,p.px,b);x.strokeStyle=col;x.lineWidth=W<620?1.5:1.9;linea(x,TRAZOS.traza(id,s.l),s.a,s.b,s.x,s.y+b,p.px,p.mv);x.restore();
      if(s.x){x.fillStyle=MARCA;x.fillRect(s.x-.5,s.y+p.h*.2,1.5,p.h*.6)}
      if(s.a===0){x.font="600 15px Inter,sans-serif";const m=x.measureText(s.l).width;x.fillStyle=PAPEL;x.fillRect(s.x+7,s.y+6,m+10,22);x.fillStyle=MARCA;x.fillText(s.l,s.x+12,s.y+22)}}
    return c});
  p.cv=cv;p.id=id;return p}
let A=null,B=null,t=0,ult=0,cuadro=0,fijo=null,med=null,ultR=-1,vent=null;
const segDe=(p,t)=>{let s=p.q[0];for(const q of p.q)if(t>=q.t)s=q;return s};
function dibuja(p,t){
  const x=p.cv.getContext("2d"),r=p.cv.width/p.W;x.setTransform(1,0,0,1,0,0);
  if(t==null)x.drawImage(p.capas[1],0,0);
  else{x.drawImage(p.capas[0],0,0);for(const s of p.q){const d=Math.min(t-s.t,s.b-s.a);if(d<=0)continue;const a=[s.x*r,s.y*r,Math.max(1,d*p.px*r),p.h*r];x.drawImage(p.capas[1],...a,...a)}}
  x.setTransform(r,0,0,r,0,0);
  if(p===A&&vent){const s=vent.s,a=Math.max(vent.a,s.a),b=Math.min(vent.b,s.b);x.fillStyle="rgba(198,244,50,.2)";x.fillRect(s.x+(a-s.a)*p.px,s.y,(b-a)*p.px,p.h);x.fillStyle=MARCA;x.fillRect(s.x+(a-s.a)*p.px,s.y+p.h-3,(b-a)*p.px,3)}
  if(p===A&&med)regla(x,med,q=>med.s.x+(q-med.s.a)*p.px,med.s.y,p.h);
  if(t!=null){const s=segDe(p,t);x.fillStyle=MARCA;const X=s.x+(t-s.t)*p.px,i=Math.round((s.a+t-s.t)*TRAZOS.SR),v=TRAZOS.traza(p.id,s.l).y[Math.min(i,TRAZOS.SR*8-1)];x.beginPath();x.arc(X,s.y+(ALTO-v)*p.mv,4,0,7);x.fill()}}
function regla(x,m,X,y,h){const a=X(Math.min(m.a,m.b)),b=X(Math.max(m.a,m.b));x.fillStyle="rgba(27,122,85,.13)";x.fillRect(a,y,b-a,h);x.fillStyle=MARCA;x.fillRect(a-1,y,2,h);x.fillRect(b-1,y,2,h);x.fillRect(a,y+h*.12,b-a,2)}
/* detalle: un tramo ampliado, con el nombre de cada onda */
function detalle(){
  const cv=$("#ec-det");if(!cv||!A)return;const W=cv.clientWidth,H=cv.clientHeight,r=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(W*r)||cv.height!==Math.round(H*r)){cv.width=Math.round(W*r);cv.height=Math.round(H*r)}
  const s=fijo?fijo.s:segDe(A,t),tr=TRAZOS.traza(A.id,s.l),L=s.b-s.a;
  /* misma escala para todo el tramo, así no salta al avanzar */
  let mx=.3,mn=-.3;for(let i=Math.floor(s.a*tr.sr);i<s.b*tr.sr;i++){mx=Math.max(mx,tr.y[i]);mn=Math.min(mn,tr.y[i])}
  const pie=oculto()||!E.ondas?14:40,px=Math.max(W/L,Math.min(W/1.3,(H-pie-34)/((mx-mn)*.4))),mv=px*.4,w=W/px;
  let a=fijo?fijo.c-w/2:s.a+Math.floor(Math.min(t-s.t,L-.001)/w)*w;a=Math.max(s.a,Math.min(a,s.b-w));
  const base=(H-pie-34-(mx-mn)*mv)/2+34+mx*mv,x=cv.getContext("2d");x.setTransform(r,0,0,r,0,0);cuadros(x,0,0,W,H,px,base);x.strokeStyle=TINTA;x.lineWidth=2.4;x.lineJoin="round";linea(x,tr,a,Math.min(a+w,s.b),0,base,px,mv);
  x.font="600 15px Inter,sans-serif";x.fillStyle=MARCA;x.fillText(s.l,12,23);
  if(pie>14){x.textAlign="center";x.font="600 13px Inter,sans-serif";let fin=-9;for(const[i,f,n]of tr.marcas){const X0=(Math.max(i,a)-a)*px,X1=(Math.min(f,a+w)-a)*px;if(X1-X0<2||f<a||i>a+w)continue;x.fillStyle=MARCA;x.fillRect(X0,H-27,X1-X0,4);const m=x.measureText(n).width,c=Math.max(m/2+3,Math.min(W-m/2-3,(X0+X1)/2));if(c-m/2>fin+3){x.fillStyle=TINTA;x.fillText(n,c,H-8);fin=c+m/2}}x.textAlign="left"}
  if(med&&med.s.l===s.l)regla(x,med,q=>(q-a)*px,0,H-(pie>14?32:0));
  const v=vent;vent={s,a,b:a+w,px};if(!v||v.a!==a||v.s!==s)dibuja(A,E.anda?t:null)}

/* ---------- movimiento y sonido ---------- */
let ac;
function pip(){if(!E.son||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.frequency.value=780;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.16,n+.004);g.gain.exponentialRampToValueAtTime(.001,n+.085);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+.1)}
function anima(h){
  if(!A||!A.cv.isConnected){cuadro=0;return}cuadro=E.anda?requestAnimationFrame(anima):0;if(!cuadro)return;
  const antes=t;t+=Math.min(.1,Math.max(0,(h-ult)/1000));ult=h;if(t>=A.T)t=0;
  const s=segDe(A,t),q=s.a+t-s.t;if(t>antes){const d=t-antes;if(TRAZOS.traza(A.id,s.l).R.some(r=>r<=q&&r>q-d))pip()}
  dibuja(A,t);if(B)dibuja(B,t*B.T/A.T);if(!fijo)detalle()}
function corre(){cancelAnimationFrame(cuadro);cuadro=0;ult=performance.now();if(E.anda)cuadro=requestAnimationFrame(anima);else if(A){dibuja(A,null);if(B)dibuja(B,null)}}
/* rearma los trazados; desde: vuelve a empezar */
function arma(desde){
  const cv=$("#ec-tira");if(!cv)return;const id=actual();if(desde){t=0;fijo=null;med=null}vent=null;A=tira(cv,id);if(t>=A.T)t=0;
  const n=$("#ec-nor");B=null;if(n){/* lo normal, en las mismas derivaciones */B=tira(n,"rsn@"+id)}
  cv.setAttribute("aria-label",oculto()?`Trazado para reconocer, en ${TRAZOS.der(id).join(", ")}`:`${caso(id).n}, en ${TRAZOS.der(id).join(", ")}`);
  detalle();corre();medida()}

/* ---------- pantalla ---------- */
const bt=(f,v,n,on)=>`<button data-ec="${f}" data-v="${v}" aria-pressed="${on}">${n}</button>`;
const BAJADA={teoria:"Empezá por lo básico, seguí los 9 pasos y después pasá a las enfermedades.",sim:"",trazados:"Elegí un trazado para verlo en movimiento, medirlo y leer su teoría.",explorar:"",practicar:"Reconocé cada trazado y escribí su nombre."};
const HAYSIM=()=>!!(ECG.sim&&window.SIMULADOR);
const cabeza=()=>topo("Electrocardiograma",E.cap?"":BAJADA[E.modo])+`<div class="ec-top"><div class="seg gr" role="group" aria-label="Sección">${[["teoria","Teoría"],...(HAYSIM()?[["sim","Simulador 3D"]]:[]),["trazados","Trazados"],["practicar","Practicar"]].map(([v,n])=>bt("ir",v,n,(E.modo==="explorar"?"trazados":E.modo)===v)).join("")}</div></div>`;
const NOTA=`<p class="cred au-nota">Los trazados están generados por computadora para estudiar la forma y el momento de cada onda. No son registros de pacientes. Velocidad 25 mm por segundo y 10 mm por milivoltio: cada cuadradito vale 0,04 s y 0,1 mV. El diagnóstico real se hace con las 12 derivaciones y el paciente adelante.</p>`;
const papel=()=>`<div class="ec-barra"><button class="ec-b" data-ec="anda">${E.anda?"Pausar":"Reproducir"}</button><button class="ec-b" data-ec="son" aria-pressed="${E.son}">Sonido del latido</button>${E.modo==="explorar"?`<button class="ec-b" data-ec="ondas" aria-pressed="${E.ondas}">Nombres de las ondas</button>${E.id==="rsn"?"":`<button class="ec-b" data-ec="cmp" aria-pressed="${E.cmp}">Comparar con lo normal</button>`}`:""}</div>
  <canvas id="ec-tira" role="img"></canvas>${E.cmp&&E.modo==="explorar"&&E.id!=="rsn"?`<p class="ec-t">Ritmo sinusal normal</p><canvas id="ec-nor" role="img" aria-label="Ritmo sinusal normal en las mismas derivaciones"></canvas>`:""}
  <p id="ec-med" aria-live="polite"></p>`;
const ampl=()=>`<div class="ec-dh"><h2>Detalle</h2><button class="link" data-ec="vivo" id="ec-vivo" hidden>Seguir el trazado</button></div><canvas id="ec-det" role="img" aria-label="Tramo ampliado del trazado"></canvas>`;
const LEC=["Frecuencia","Ritmo","Onda P","PR","QRS","ST, T y QT"];
const PASO=["p1","p1","p5","p5","p7","p8"];
const lectura=()=>`<h2>Lectura en orden</h2><dl class="ec-lec">${caso(E.id).lec.map((v,i)=>`<div><dt><a href="#ecg/t-${PASO[i]}">${LEC[i]}</a></dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
/* ---------- índices, ficha y capítulos ---------- */
const grupo=k=>ECG.grupos.find(g=>g[0]===k),deGrupo=k=>ECG.casos.filter(c=>c.g===k),capi=id=>ECG.teoria.find(c=>c.id===id);
function catalogo(){
  const q=puro(busca);if(q){const l=ECG.casos.filter(c=>[c.n,...c.o].some(n=>(" "+puro(n)).includes(" "+q)));return l.length?`<div class="ec-tars">${l.map(c=>ECGTEORIA.tarjeta(c.id)).join("")}</div>`:`<p class="ec-nada">No hay ningún trazado con ese nombre.</p>`}
  return ECG.bloques.map(([n,l])=>`<section class="ec-blo"><h2>${n}</h2><div class="ec-fams">${l.map(k=>{const g=grupo(k),cs=deGrupo(k);return`<article class="cx ec-fam"><canvas class="ec-mini" data-id="${cs[k==="sin"||k==="inf"?0:Math.min(1,cs.length-1)].id}" aria-hidden="true"></canvas><div class="ec-fn"><h3>${g[1]}</h3><p>${g[2]}</p></div><ul class="r${cs.length%3}">${cs.map(c=>`<li><a href="#ecg/c-${c.id}">${esc(c.n)}</a></li>`).join("")}</ul></article>`}).join("")}</div></section>`).join("")}
const indice=()=>`<div class="ec-bus"><input id="ec-q" type="search" placeholder="Buscar entre ${ECG.casos.length} trazados" aria-label="Buscar un trazado" autocomplete="off" spellcheck="false" value="${esc(busca)}"></div><div id="ec-cat">${catalogo()}</div>`;
/* entrada al simulador desde la primera pantalla */
const puerta=()=>HAYSIM()?`<a class="cx ec-sim" href="#ecg/sim"><span><small>Nuevo</small><b>Simulador 3D de ECG</b>Mirá el impulso recorrer el corazón mientras se dibuja el trazado, y ocluí una coronaria para ver cómo cambian las 12 derivaciones.</span><i aria-hidden="true">Abrir</i></a>`:"";
const temas=()=>puerta()+ECG.partes.map(([p,t,d])=>`<section class="ec-blo"><h2>${t}</h2><p class="ec-baj">${d}</p><div class="ec-caps">${ECG.teoria.filter(c=>c.p===p).map(c=>`<a class="cx" href="#ecg/t-${c.id}">${c.paso?`<i>${c.paso}</i>`:""}<span><b>${esc(c.corto||c.t)}</b>${esc(c.d)}</span></a>`).join("")}</div></section>`).join("")+`<details class="ec-fue"><summary>Fuentes de la teoría</summary><ul>${ECG.fuentes.map(([t,d])=>`<li>${esc(t)}${d?` <a href="https://doi.org/${d}" target="_blank" rel="noopener">Ver fuente</a>`:""}</li>`).join("")}</ul></details>`;
/* anterior y siguiente, iguales en trazados y capítulos */
function vecinos(l,id,pre,nom){const i=l.findIndex(c=>c.id===id),b=(c,t,k)=>c?`<a class="${k}" href="#ecg/${pre}${c.id}"><small>${t}</small>${esc(nom(c))}</a>`:"<span></span>";return`<nav class="ec-vec" aria-label="Anterior y siguiente">${b(l[i-1],"Anterior","a")}${b(l[i+1],"Siguiente","s")}</nav>`}
function capitulo(){
  const c=capi(E.cap);
  return`<p class="ec-miga"><a href="#ecg">Teoría</a><span>${esc(ECG.partes.find(p=>p[0]===c.p)[1])}</span></p><div class="ec-lee"><article class="cx"><h2 class="ec-tit">${esc(c.t)}</h2><p class="ec-baj">${esc(c.d)}</p>${c.s.map(([h,b],i)=>`<section id="ec-s${i}"><h3>${esc(h)}</h3>${b.map(ECGTEORIA.bloque).join("")}</section>`).join("")}</article>
  <aside class="cx"><h2>En este capítulo</h2><ol>${c.s.map(([h],i)=>`<li><button data-ec="baja" data-v="${i}">${esc(h)}</button></li>`).join("")}</ol></aside></div>${vecinos(ECG.teoria,c.id,"t-",x=>x.t)}`}
/* si "No lo confundas" empieza con el nombre de otro trazado, se puede abrir */
const parecido=c=>{const n=puro(c.dif.split(":")[0]);return ECG.casos.find(x=>x!==c&&[x.n,...x.o].some(o=>puro(o)===n))};
const familia=()=>{const c=caso(E.id),g=grupo(c.g);return`<div class="ec-cab"><p class="ec-miga"><a href="#ecg/trazados">Trazados</a><span>${g[1]}</span></p><a class="ec-irt" href="#ecg/t-${g[3]}">Teoría: ${esc(capi(g[3]).t)}</a></div><div class="fichas" id="ec-chips" role="group" aria-label="${g[1]}">${deGrupo(c.g).map(x=>bt("ir","c-"+x.id,esc(x.n),x===c).replace("<button","<button class=\"ficha\"")).join("")}</div>`};
const titulo=()=>{const c=caso(E.id);return`<h2 class="ec-tit">${esc(c.n)}</h2><p class="au-clave">${esc(c.clave)}</p>${HAYSIM()&&ECG.sim.ritmos[c.id]?`<p class="ec-ver3"><a class="btn" href="#ecg/sim-${c.id}">Ver en el corazón 3D</a></p>`:""}`};
function ficha(){const c=caso(E.id),v=parecido(c),d=(n,x,m="")=>`<div><dt>${n}</dt><dd>${esc(x)}${m}</dd></div>`;
  return`<h2>Teoría</h2><dl class="ec-teo"><div><dt>Criterios</dt><dd><ul>${c.crit.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></dd></div>${d("Por qué se produce",c.porque)}${d(c.id==="rsn"||c.id==="asr"?"Significado":"Causas frecuentes",c.causas)}${d("En el paciente",c.clin)}${d("Qué hacer",c.hacer)}${d("No lo confundas",c.dif,v?` <a href="#ecg/c-${v.id}">Ver ese trazado</a>`:"")}</dl>`}
function centra(){const b=$("#ec-chips [aria-pressed=true]");if(b){const f=b.parentElement;f.scrollLeft=b.offsetLeft-f.offsetLeft-(f.clientWidth-b.offsetWidth)/2}}
/* derivación que mejor muestra el hallazgo; si no está acá, la primera del trazado */
const MUESTRA={hai:"DIII",iv:"V4R",sga:"V6",br2:"V2",wpw:"DII"};
/* muestras quietas: tarjetas (4 s) y latidos sueltos de la teoría */
function lienzoDe(cv){const r=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;cv.width=Math.round(W*r);cv.height=Math.round(H*r);const x=cv.getContext("2d");x.scale(r,r);x.lineJoin="round";x.strokeStyle=TINTA;return[x,W,H]}
function muestras(){
  $$(".ec-mini").forEach(cv=>{const[x,W,H]=lienzoDe(cv);if(!W)return;const id=cv.dataset.id,s=TRAZOS.traza(id,MUESTRA[id]||TRAZOS.der(id)[0]),px=W/3.6;let a=.3,b=.3;for(let i=0;i<3.6*s.sr;i++){a=Math.max(a,s.y[i]);b=Math.max(b,-s.y[i])}const mv=Math.min(px*.4,(H-14)/(a+b)),base=(H-(a+b)*mv)/2+a*mv;cuadros(x,0,0,W,H,px,base);x.strokeStyle=TINTA;x.lineWidth=1.6;linea(x,s,0,3.6,0,base,px,mv)});
  $$(".ec-lat").forEach(cv=>{const[x,W,H]=lienzoDe(cv);if(!W)return;const s=TRAZOS.forma(JSON.parse(cv.dataset.o)),px=W/.95,mv=px*.4,base=H*.67;cuadros(x,0,0,W,H,px,base);x.strokeStyle=TINTA;x.lineWidth=2;linea(x,s,.1,1.05,0,base,px,mv)})}
function pinta(){
  A=B=null;const tela=h=>{$("#tela").innerHTML=cabeza()+h};
  if(E.modo==="sim"){tela(`<div class="es" id="es"></div>`);return SIMULADOR.abre($("#es"),puesta,s=>{puesta=s})}
  if(E.modo==="teoria"){tela(E.cap?capitulo():temas());return muestras()}
  if(E.modo==="trazados"){tela(indice()+NOTA);return muestras()}
  if(E.modo==="practicar"&&(!P.c||P.fase==="fin"))return tela((P.fase==="fin"?final():inicioP())+NOTA);
  const pr=E.modo==="practicar";
  tela((pr?"":familia())+`<div class="ec${pr?" pr":""}"><section class="cx ec-ancho">${pr?"":titulo()}<div id="ec-papel">${papel()}</div></section>${pr?`<section class="cx ec-preg" id="ec-preg">${pregunta()}</section>`:`<section class="cx" id="ec-lect">${lectura()}</section>`}<section class="cx" id="ec-ampl">${ampl()}</section>${pr?"":`<article class="cx ec-ancho" id="ec-ficha">${ficha()}</article>`}</div>`+(pr?"":vecinos(ECG.casos,E.id,"c-",c=>c.n))+NOTA);
  arma(true);if(pr)foco();else centra()}
function medida(){
  const p=$("#ec-med"),v=$("#ec-vivo");if(!p)return;if(v)v.hidden=!fijo||!E.anda;
  if(!med){p.textContent="Tocá un latido para ampliarlo. Arrastrá sobre el trazado para medir.";return}
  const d=Math.abs(med.b-med.a);p.innerHTML=`<b>${num(d)} s</b> (${Math.round(d*1000)} ms), ${num(d/.04,1)} cuadraditos.${d>=.24?` Si es de R a R, son ${Math.round(60/d)} por minuto.`:""}`}
const vuelve=s=>$(s)?.focus({preventScroll:true});
function hacer(f,v){
  if(f==="ir"){const h=v==="teoria"?"ecg":"ecg/"+v;if(location.hash==="#"+h){if(v==="practicar"&&P.fase){P.c=null;P.fase="";pinta()}return}location.hash=h;return}
  if(f==="baja"){const s=$("#ec-s"+v);s.scrollIntoView({behavior:CALMO?"auto":"smooth",block:"start"});s.tabIndex=-1;return s.focus({preventScroll:true})}
  if(f==="anda"){E.anda=!E.anda;$("[data-ec=anda]").textContent=E.anda?"Pausar":"Reproducir";if(E.anda)fijo=null;corre();detalle();return medida()}
  if(f==="son"){E.son=!E.son;if(E.son){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{E.son=false}if(!E.anda)hacer("anda")}return $("[data-ec=son]").setAttribute("aria-pressed",E.son)}
  if(f==="ondas"){E.ondas=!E.ondas;$("[data-ec=ondas]").setAttribute("aria-pressed",E.ondas);return detalle()}
  if(f==="cmp"){E.cmp=!E.cmp;$("#ec-papel").innerHTML=papel();arma();return vuelve("[data-ec=cmp]")}
  if(f==="vivo"){fijo=null;med=null;detalle();medida();return vuelve("[data-ec=anda]")}
  if(f==="serie")return empieza(SERIES[+v][2],SERIES[+v][0]);if(f==="otra")return empieza(P.serie,P.nombre);
  if(f==="series"||f==="sale"){P.c=null;P.fase="";return pinta()}
  if(f==="ver")return void(location.hash="ecg/c-"+v);
  if(f==="sigue")return sigue();if(f==="nose")return nose()}

/* ---------- práctica: copiar, con ayuda, de memoria ---------- */
const P={serie:[],nombre:"",fila:[],i:0,c:null,ronda:0,fase:"",fallos:0,nota:{},repaso:new Set()},RONDAS=["Copiá el nombre","Completá con ayuda","Sin ayuda"];
const mezcla=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const inicioP=()=>[...new Set(SERIES.map(s=>s[3]))].map(b=>`<section class="ec-blo"><h2>${b}</h2><div class="au-ser">${SERIES.map(([n,d,l,g],i)=>g===b?`<button class="cx" data-ec="serie" data-v="${i}"><b>${n}</b><span>${d}</span><small>${l.length} trazados, 3 rondas</small></button>`:"").join("")}</div></section>`).join("");
function empieza(l,n){
  const fila=[];for(const r of[0,1,2]){const m=mezcla(l);/* que no se repita el mismo al cambiar de ronda */if(fila.length&&fila[fila.length-1][0]===m[0])m.push(m.shift());m.forEach(id=>fila.push([id,r]))}
  Object.assign(P,{serie:l,nombre:n,fila,i:0,c:null,nota:Object.fromEntries(l.map(id=>[id,0])),repaso:new Set()});pone()}
function pone(){
  if(P.i>=P.fila.length){P.fase="fin";pinta();return RUEDA().scrollTop=0}
  const[id,r]=P.fila[P.i],antes=!!$("#ec-preg");P.c=caso(id);P.ronda=r;P.fase="escribe";P.fallos=0;
  if(antes){$("#ec-preg").innerHTML=pregunta();arma(true);foco()}else pinta()}
const pista=n=>[...n].map((c,i)=>/[a-záéíóúñü0-9]/i.test(c)&&i&&n[i-1]!==" "&&i%3?"·":c).join("");
const fantasmaDe=()=>P.ronda===0?P.c.n:P.ronda===1||P.fallos>1?pista(P.c.n):"";
const TECLAS=["qwertyuiop","asdfghjklñ","zxcvbnm-"].map(f=>`<div>${[...f].map(c=>`<i data-k="${c}">${c}</i>`).join("")}</div>`).join("");
function pregunta(){
  const n=P.c.n,r=P.ronda,bien=P.fase!=="escribe",pct=(P.i+(bien?1:0))/P.fila.length*100;
  return`<div class="au-barra" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100" aria-label="Avance"><i style="width:${pct}%"></i></div><p class="au-paso"><span>${esc(P.nombre)}</span><span>${P.i+1} de ${P.fila.length}</span></p>
  ${bien?`<div class="au-res ${P.fase}" role="status"><small>${P.fase==="bien"?"¡Correcto!":"Era este trazado"}</small><h2>${esc(n)}</h2><p>${esc(P.c.clave)}</p><p class="au-por">${esc(P.c.porque)}</p></div><button class="btn" data-ec="sigue">${P.i+1<P.fila.length?"Siguiente":"Ver resultado"}</button>`:
  `<form id="ec-form" autocomplete="off"><label for="ec-resp">${RONDAS[r]}</label><div class="au-campo"><span aria-hidden="true" id="ec-fant">${esc(fantasmaDe())}</span><input id="ec-resp" type="text" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="done" ${fantasmaDe()?"":'placeholder="Escribí tu respuesta"'}></div><p id="ec-aviso" role="status"></p><button class="btn">Responder</button>${r?`<button type="button" class="btn vz" data-ec="nose">No lo sé</button>`:""}</form><div class="ec-tec" aria-hidden="true">${TECLAS}</div>`}
  <button class="link au-sale" data-ec="sale">Salir de la práctica</button>`}
const foco=()=>vuelve("#ec-resp");
function responde(){
  const e=$("#ec-resp"),v=puro(e.value);if(!v)return foco();
  if([P.c.n,...P.c.o].some(n=>puro(n)===v)){P.fase="bien";if(P.ronda&&!P.fallos)P.nota[P.c.id]++;else if(P.fallos)P.repaso.add(P.c.id);return revela()}
  const otro=ECG.casos.find(c=>[c.n,...c.o].some(n=>puro(n)===v)),val=e.value;
  if(otro&&GENERAL[P.c.id]?.includes(otro.id)){const a=$("#ec-aviso");a.className="";a.textContent=`Vas bien, tiene que ver con ${otro.n.charAt(0).toLowerCase()+otro.n.slice(1)}. Falta ser más preciso.`;return foco()}
  P.fallos++;P.repaso.add(P.c.id);$("#ec-preg").innerHTML=pregunta();const x=$("#ec-resp"),a=$("#ec-aviso");
  a.className="mal";a.textContent=otro?`No es ${otro.n}. Se reconoce así: ${otro.clave.charAt(0).toLowerCase()+otro.clave.slice(1)}`:P.fallos>1?"Todavía no. Te dejo algunas letras.":"Todavía no. Mirá el ritmo, la P, el ancho del QRS y después el ST y la T.";
  x.value=P.fallos>1||P.ronda<2?"":val;x.select();fantasma();$(".au-campo").classList.add("no");foco()}
function revela(){$("#ec-preg").innerHTML=pregunta();A.cv.setAttribute("aria-label",P.c.n);detalle();vuelve("[data-ec=sigue]")}
function nose(){P.repaso.add(P.c.id);P.fase="nose";P.fallos++;revela()}
function sigue(){if(P.fase==="escribe")return;P.i++;pone()}
function fantasma(){const f=$("#ec-fant"),x=$("#ec-resp");if(!f||!x)return;const n=fantasmaDe();f.innerHTML=n?`<i>${esc(x.value)}</i>${esc([...n].slice([...x.value].length).join(""))}`:""}
function final(){
  const n=P.serie.length,ok=P.serie.filter(id=>P.nota[id]===2&&!P.repaso.has(id)).length;
  return`<div class="cx au-fin"><h2>${ok===n?"Reconociste todos los trazados":`Reconociste ${ok} de ${n} trazados sin errores`}</h2><ul>${P.serie.map(id=>{const c=caso(id),r=P.repaso.has(id)||P.nota[id]<2;return`<li><span><b>${esc(c.n)}</b>${esc(c.clave)}</span>${r?`<button class="btn vz" data-ec="ver" data-v="${id}">Repasar</button>`:`<small>Bien las dos veces</small>`}</li>`}).join("")}</ul><div class="au-acc"><button class="btn" data-ec="otra">Repetir esta serie</button><button class="btn vz" data-ec="series">Elegir otra serie</button></div></div>`}

/* ---------- eventos ---------- */
const T=$("#tela");
T.addEventListener("click",e=>{const b=e.target.closest("[data-ec]");if(b)hacer(b.dataset.ec,b.dataset.v)});
T.addEventListener("submit",e=>{if(e.target.id==="ec-form"){e.preventDefault();responde()}});
T.addEventListener("input",e=>{if(e.target.id==="ec-resp")fantasma();if(e.target.id==="ec-q"){busca=e.target.value;$("#ec-cat").innerHTML=catalogo();muestras()}});
/* el teclado dibujado muestra la tecla que se aprieta */
T.addEventListener("keydown",e=>{if(e.target.id!=="ec-resp"||e.key.length>1)return;const k=$(`.ec-tec [data-k="${CSS.escape(puro(e.key)&&e.key.toLowerCase()!=="ñ"?puro(e.key):e.key.toLowerCase())}"]`);if(!k)return;k.classList.add("on");setTimeout(()=>k.classList.remove("on"),160)});
/* tocar amplía, arrastrar mide */
let arr=null;
function donde(cv,e,s){const r=cv.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;if(cv.id==="ec-det")return{s:vent.s,q:Math.max(vent.a,Math.min(vent.b,vent.a+X/vent.px))};
  s=s||A.q.find(q=>X>=q.x&&X<q.x+(q.b-q.a)*A.px&&Y>=q.y&&Y<=q.y+A.h+8)||A.q[0];return{s,q:Math.max(s.a,Math.min(s.b,s.a+(X-s.x)/A.px))}}
T.addEventListener("pointerdown",e=>{if(e.button||!/^ec-(tira|det)$/.test(e.target.id)||!A||!vent)return;const d=donde(e.target,e);if(e.target.id==="ec-det"&&!fijo)fijo={s:vent.s,c:(vent.a+vent.b)/2};arr={cv:e.target,s:d.s,a:d.q,x:e.clientX,mov:false}});
addEventListener("pointermove",e=>{if(!arr||(!arr.mov&&Math.abs(e.clientX-arr.x)<6))return;arr.mov=true;const d=donde(arr.cv,e,arr.s);med={s:arr.s,a:arr.a,b:d.q};if(arr.cv.id==="ec-tira")fijo={s:arr.s,c:(med.a+med.b)/2};detalle();if(!E.anda)dibuja(A,null);medida()});
addEventListener("pointerup",()=>{if(!arr)return;if(!arr.mov){med=null;fijo={s:arr.s,c:arr.a};detalle();if(!E.anda)dibuja(A,null);medida()}arr=null});
addEventListener("pointercancel",()=>{arr=null});
let anc=0,ancV=0;addEventListener("resize",()=>{if(innerWidth!==ancV){ancV=innerWidth;muestras()}const w=$("#ec-tira")?.clientWidth;if(w&&w!==anc){anc=w;fijo=med=null;arma()}});
document.fonts?.ready.then(()=>arma());
window.__ec={E,P,SERIES,GENERAL,puro,hacer,get med(){return med},get t(){return t}};
/* la dirección manda: #ecg (teoría), #ecg/t-capítulo, #ecg/trazados, #ecg/c-trazado, #ecg/practicar y el simulador (#ecg/sim, #ecg/arterias, #ecg/electrodos) */
let puesta=null;
return()=>{
  if(!window.ECG?.teoria){$("#tela").innerHTML=topo("Electrocardiograma","No pude abrir esta sección. Recargá la página en un momento.");return}
  const s=location.hash.split("/")[1]||"";
  /* un dato nuevo del banco no debe borrar lo que se está escribiendo */if(s===puesta&&$(".ec-top"))return;
  puesta=s;P.c=null;P.fase="";E.cap=null;fijo=med=null;
  if(s.startsWith("c-")&&caso(s.slice(2))){E.modo="explorar";E.id=s.slice(2)}else if(HAYSIM()&&SIMULADOR.es(s))E.modo="sim";else if(s==="trazados"||s==="practicar")E.modo=s;else{E.modo="teoria";if(s.startsWith("t-")&&capi(s.slice(2)))E.cap=s.slice(2)}
  pinta()};
})();
/* app.js pinta la primera pantalla antes de que llegue este archivo */
if(location.hash.startsWith("#ecg"))mostra(false);
