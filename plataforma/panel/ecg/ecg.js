"use strict";
/* Pestaña "Electrocardiograma". Los textos llegan del banco (ECG); los trazados se calculan en trazos.js. */
window.pantallaEcg=(()=>{
const SERIES=[["Lo básico","Los cinco trazados para empezar",["rsn","bs","ts","fa","ev"]],["Ritmo sinusal y pausas","Arritmia respiratoria, pausas y ritmos auriculares",["asr","ps","bsa","tb","rab","mig"]],["Bloqueos AV","Primer grado, Mobitz I, Mobitz II y completo",["b1","m1","m2","b3"]],["Bloqueos AV difíciles","2:1, avanzado y con fibrilación auricular",["b21","bav","fab"]],["Extrasístoles","Auricular, de la unión, bigeminia y trigeminia",["ea","eab","eu","big","tri"]],["Salvas ventriculares","Polimorfas, dupla y taquicardia no sostenida",["pol","dup","tvns"]],["Taquicardias regulares","Aleteo, reentradas y foco auricular",["aa","aa2","tsv","tav","ta"]],["Ritmos supraventriculares irregulares","Y el ritmo de la unión",["far","fap","tam","uni"]],["Ventriculares y paro","Las que no se pueden pasar por alto",["tv","tdp","fv","asi","riva"]],["Ventriculares poco frecuentes","Aleteo, fibrilación fina, escape y bidireccional",["alv","fvf","riv","tvb"]],["Bloqueos de rama","Ramas y fascículos",["brd","bri","brdi","hai","hpi","bif"]],["Marcapasos y preexcitación","Espigas, captura y onda delta",["mp","mpd","mpc","wpw"]],["Cavidades y miocardio","Hipertrofias, aurículas y miocardiopatías",["hvi","hvd","ad","ai","mch","arv"]],["Infartos por territorio","Inferior, anterior, lateral, posterior y derecho",["ii","ia","il","ip","iv"]],["Isquemia que se escapa","Patrones que también son una urgencia",["hip","wel","dew","isq","tin","sga"]],["Después del infarto y pericardio","Secuelas, pericarditis, derrame y repolarización",["ant","ane","per","der","rp"]],["QT y canalopatías","QT largo, QT corto y Brugada",["qt","qtc","bru","br2"]],["Electrolitos","Potasio y calcio, altos y bajos",["hk","hkg","lk","hca","hoc"]],["Fármacos y otras causas","Digoxina, embolia, hipotermia y más",["dig","tca","tep","hit","hsa","epo"]],["Trampas del trazado","Cables, posición, movimiento y voltaje bajo",["dex","inv","tem","mix"]]];
/* respuestas correctas pero incompletas: se pide más precisión y no cuentan como error */
const GENERAL={tav:["tsv"],aa2:["aa"],far:["fa"],fap:["fa","wpw"],fab:["fa","b3"],fvf:["fv"],hkg:["hk"],mpd:["mp"],mpc:["mp"],bif:["brd","hai"],brdi:["brd"],sga:["bri"],tvns:["tv"],dup:["ev"],pol:["ev"],tvb:["tv"],riv:["riva"],ta:["tsv"],hoc:["qt"],api:["mch"],eab:["ea"],tb:["fa","ps"],bsa:["ps"],br2:["bru"]};let busca="";
const E={modo:"explorar",id:"rsn",cmp:false,ondas:true,son:false,anda:true},caso=id=>ECG.casos.find(c=>c.id===id);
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
const cabeza=()=>topo("Electrocardiograma","Mirá el trazado, medí los intervalos y reconocé cada ritmo.")+`<div class="ec-top"><div class="seg gr" role="group" aria-label="Modo">${bt("modo","explorar","Explorar",E.modo==="explorar")}${bt("modo","practicar","Practicar",E.modo==="practicar")}</div></div>`;
const NOTA=`<p class="cred au-nota">Los trazados están generados por computadora para estudiar la forma y el momento de cada onda. No son registros de pacientes. Velocidad 25 mm por segundo y 10 mm por milivoltio: cada cuadradito vale 0,04 s y 0,1 mV. El diagnóstico real se hace con las 12 derivaciones y el paciente adelante.</p>`;
const papel=()=>`<div class="ec-barra"><button class="ec-b" data-ec="anda">${E.anda?"Pausar":"Reproducir"}</button><button class="ec-b" data-ec="son" aria-pressed="${E.son}">Sonido del latido</button>${E.modo==="explorar"?`<button class="ec-b" data-ec="ondas" aria-pressed="${E.ondas}">Nombres de las ondas</button>${E.id==="rsn"?"":`<button class="ec-b" data-ec="cmp" aria-pressed="${E.cmp}">Comparar con lo normal</button>`}`:""}</div>
  <canvas id="ec-tira" role="img"></canvas>${E.cmp&&E.modo==="explorar"&&E.id!=="rsn"?`<p class="ec-t">Ritmo sinusal normal</p><canvas id="ec-nor" role="img" aria-label="Ritmo sinusal normal en las mismas derivaciones"></canvas>`:""}
  <p id="ec-med" aria-live="polite"></p>`;
const ampl=()=>`<div class="ec-dh"><h2>Detalle</h2><button class="link" data-ec="vivo" id="ec-vivo" hidden>Seguir el trazado</button></div><canvas id="ec-det" role="img" aria-label="Tramo ampliado del trazado"></canvas>`;
const LEC=["Frecuencia","Ritmo","Onda P","PR","QRS","ST, T y QT"];
const lectura=()=>`<h2>Lectura en orden</h2><dl class="ec-lec">${caso(E.id).lec.map((v,i)=>`<div><dt>${LEC[i]}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
const chips=()=>{const q=puro(busca),g=caso(E.id).g,l=ECG.casos.filter(c=>q?[c.n,...c.o].some(n=>(" "+puro(n)).includes(" "+q)):c.g===g);return l.length?l.map(c=>`<button class="ficha" data-ec="id" data-v="${c.id}" aria-pressed="${c.id===E.id}">${esc(c.n)}</button>`).join(""):`<p class="ec-nada">No hay ningún trazado con ese nombre.</p>`};
function lista(){const g=caso(E.id).g;return`<div class="ec-bus"><input id="ec-q" type="search" placeholder="Buscar entre ${ECG.casos.length} trazados" aria-label="Buscar un trazado" autocomplete="off" spellcheck="false" value="${esc(busca)}"></div><div class="au-gr" role="group" aria-label="Grupos">${ECG.grupos.map(([k,n])=>`<button data-ec="grupo" data-v="${k}" aria-pressed="${!busca&&k===g}">${n}</button>`).join("")}</div><div class="fichas" id="ec-chips" role="group" aria-label="Trazados">${chips()}</div>`}
function ficha(){const c=caso(E.id);return`<h2>${esc(c.n)}</h2><p class="au-clave">${esc(c.clave)}</p><dl>${[["Por qué se produce",c.porque],[c.id==="rsn"||c.id==="asr"?"Significado":"Causas frecuentes",c.causas],["Qué hacer",c.hacer],["No lo confundas",c.dif]].map(([n,x])=>`<div><dt>${n}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl>`}
function centra(){$$("#ec-lista [aria-pressed=true]").forEach(b=>{const f=b.parentElement;f.scrollLeft=b.offsetLeft-f.offsetLeft-(f.clientWidth-b.offsetWidth)/2})}
function pinta(){
  A=B=null;if(E.modo==="practicar"&&(!P.c||P.fase==="fin")){$("#tela").innerHTML=cabeza()+(P.fase==="fin"?final():inicioP())+NOTA;return}
  const pr=E.modo==="practicar";
  $("#tela").innerHTML=cabeza()+`<div class="ec${pr?" pr":""}">${pr?"":`<section class="cx au-c ec-ancho" id="ec-lista">${lista()}</section>`}<section class="cx ec-ancho" id="ec-papel">${papel()}</section>${pr?`<section class="cx ec-preg" id="ec-preg">${pregunta()}</section>`:""}<section class="cx" id="ec-ampl">${ampl()}</section>${pr?"":`<section class="cx" id="ec-lect">${lectura()}</section><article class="cx au-d ec-ancho" id="ec-ficha">${ficha()}</article>`}</div>`+NOTA;
  arma(true);if(pr)foco();else centra()}
function medida(){
  const p=$("#ec-med"),v=$("#ec-vivo");if(!p)return;if(v)v.hidden=!fijo||!E.anda;
  if(!med){p.textContent="Tocá un latido para ampliarlo. Arrastrá sobre el trazado para medir.";return}
  const d=Math.abs(med.b-med.a);p.innerHTML=`<b>${num(d)} s</b> (${Math.round(d*1000)} ms), ${num(d/.04,1)} cuadraditos.${d>=.24?` Si es de R a R, son ${Math.round(60/d)} por minuto.`:""}`}
function elige(id){E.id=id;$("#ec-lista").innerHTML=lista();$("#ec-papel").innerHTML=papel();$("#ec-lect").innerHTML=lectura();$("#ec-ficha").innerHTML=ficha();arma(true);centra()}
const vuelve=s=>$(s)?.focus({preventScroll:true});
function hacer(f,v){
  if(f==="modo"){if(E.modo===v)return;E.modo=v;P.c=null;P.fase="";return pinta()}
  if(f==="id"){elige(v);return vuelve(`#ec-lista [data-v="${v}"]`)}
  if(f==="grupo"){busca="";elige(ECG.casos.find(c=>c.g===v).id);return vuelve(`#ec-lista [data-v="${v}"]`)}
  if(f==="anda"){E.anda=!E.anda;$("[data-ec=anda]").textContent=E.anda?"Pausar":"Reproducir";if(E.anda)fijo=null;corre();detalle();return medida()}
  if(f==="son"){E.son=!E.son;if(E.son){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{E.son=false}if(!E.anda)hacer("anda")}return $("[data-ec=son]").setAttribute("aria-pressed",E.son)}
  if(f==="ondas"){E.ondas=!E.ondas;$("[data-ec=ondas]").setAttribute("aria-pressed",E.ondas);return detalle()}
  if(f==="cmp"){E.cmp=!E.cmp;$("#ec-papel").innerHTML=papel();arma();return vuelve("[data-ec=cmp]")}
  if(f==="vivo"){fijo=null;med=null;detalle();medida();return vuelve("[data-ec=anda]")}
  if(f==="serie")return empieza(SERIES[+v][2],SERIES[+v][0]);if(f==="otra")return empieza(P.serie,P.nombre);
  if(f==="series"||f==="sale"){P.c=null;P.fase="";return pinta()}
  if(f==="ver"){busca="";E.modo="explorar";E.id=v;P.c=null;P.fase="";pinta();return scrollTo(0,0)}
  if(f==="sigue")return sigue();if(f==="nose")return nose()}

/* ---------- práctica: copiar, con ayuda, de memoria ---------- */
const P={serie:[],nombre:"",fila:[],i:0,c:null,ronda:0,fase:"",fallos:0,nota:{},repaso:new Set()},RONDAS=["Copiá el nombre","Completá con ayuda","Sin ayuda"];
const mezcla=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const inicioP=()=>`<div class="au-ser">${SERIES.map(([n,d,l],i)=>`<button class="cx" data-ec="serie" data-v="${i}"><b>${n}</b><span>${d}</span><small>${l.length} trazados, 3 rondas</small></button>`).join("")}</div>`;
function empieza(l,n){
  const fila=[];for(const r of[0,1,2]){const m=mezcla(l);/* que no se repita el mismo al cambiar de ronda */if(fila.length&&fila[fila.length-1][0]===m[0])m.push(m.shift());m.forEach(id=>fila.push([id,r]))}
  Object.assign(P,{serie:l,nombre:n,fila,i:0,c:null,nota:Object.fromEntries(l.map(id=>[id,0])),repaso:new Set()});pone()}
function pone(){
  if(P.i>=P.fila.length){P.fase="fin";pinta();return scrollTo(0,0)}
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
T.addEventListener("input",e=>{if(e.target.id==="ec-resp")fantasma();if(e.target.id==="ec-q"){busca=e.target.value;$("#ec-chips").innerHTML=chips();$$("#ec-lista .au-gr button").forEach(b=>b.setAttribute("aria-pressed",!puro(busca)&&b.dataset.v===caso(E.id).g))}});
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
let anc=0;addEventListener("resize",()=>{const w=$("#ec-tira")?.clientWidth;if(w&&w!==anc){anc=w;fijo=med=null;arma()}});
document.fonts?.ready.then(()=>arma());
window.__ec={E,P,SERIES,puro,hacer,get med(){return med},get t(){return t}};
return()=>{if($(".ec-top"))return;/* un dato nuevo del banco no debe borrar lo que se está escribiendo */if(!window.ECG){$("#tela").innerHTML=topo("Electrocardiograma","No pude abrir esta sección. Recargá la página en un momento.");return}pinta()};
})();
/* app.js pinta la primera pantalla antes de que llegue este archivo */
if(location.hash.startsWith("#ecg"))mostra(false);
