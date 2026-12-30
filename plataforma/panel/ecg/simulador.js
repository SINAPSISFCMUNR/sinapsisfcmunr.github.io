"use strict";
/* Simulador 3D de ECG: el mismo latido en el corazón y en el papel. Tres partes: impulso eléctrico, arterias y territorios, electrodos.
   Señal en senal.js, corazón en corazon3d.js, textos en ECG.sim (banco). Direcciones: #ecg/sim-RITMO, #ecg/arterias-OCLUSION, #ecg/electrodos-DERIVACION. */
window.SIMULADOR=(()=>{
const SG=SENAL,CALMO=matchMedia("(prefers-reduced-motion: reduce)").matches,PAPEL="#FBF6E9",FINA="#F1DFCB",GRUESA="#E3BFA6",TINTA="#12261f",COLOR={P:"#1668d6",QRS:"#6a35d9",T:"#0d7f74"},MAL="#c3202e",AZUL="#2a5fd0";
const S={parte:"impulso",id:"rsn",ref:"rsn",ver:"cmp",l:"DII",t:.1,anda:!CALMO,vel:.25,ejes:"todos",late:true,art:null,ocl:null,la:"V3",como:"cmp",el:"V3"};
const caso=id=>ECG.casos.find(c=>c.id===id),dec=(x,d=1)=>x.toFixed(d).replace(".",","),ART={da:["DA","Descendente anterior"],cx:["Cx","Circunfleja"],cd:["CD","Coronaria derecha"],tci:["TCI","Tronco izquierdo"]},SEG={da:["Proximal","Media","Distal"],cx:["Proximal","Marginal","Distal"],cd:["Proximal","Media","Distal"]};
const min=s=>s.charAt(0).toLowerCase()+s.slice(1),b=(f,v,n,on,c="")=>`<button type="button" class="${c}" data-es="${f}" data-v="${v}" aria-pressed="${!!on}">${n}</button>`;
let raiz=null,C=null,caja=null,cargando=null,fallo=false,fija=()=>{},ult=0,cua=0;

/* ---------- papel ---------- */
const lienzo=(cv,h)=>{const r=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=h||cv.clientHeight;if(h)cv.style.height=h+"px";cv.width=Math.round(W*r);cv.height=Math.round(H*r);const x=cv.getContext("2d");x.setTransform(r,0,0,r,0,0);x.lineJoin="round";return[x,W,H]};
function cuadros(x,W,y0,H,px,base,x0=0){const p=px*.04;x.fillStyle=PAPEL;x.fillRect(0,y0,W,H);x.lineWidth=1;for(const g of[0,1]){if(!g&&p<3)continue;x.strokeStyle=g?GRUESA:FINA;const d=g?p*5:p;x.beginPath();for(let X=-(x0*px)%d;X<=W;X+=d){x.moveTo(X,y0);x.lineTo(X,y0+H)}for(let k=-Math.floor((base-y0)/d);base+k*d<=y0+H;k++){x.moveTo(0,base+k*d);x.lineTo(W,base+k*d)}x.stroke()}}
/* n repite la señal si la ventana es más larga que la vuelta */
function linea(x,s,a,L,px,mv,base,col,w=1.8,dash){x.strokeStyle=col;x.lineWidth=w;x.setLineDash(dash||[]);x.beginPath();const n=Math.round(L*SG.SR),y=s.y,N=y.length,i0=Math.round(a*SG.SR);for(let i=0;i<=n;i++)x.lineTo(i/SG.SR*px,base-y[(i0+i)%N]*mv);x.stroke();x.setLineDash([])}
function pildora(x,t,cx,y,col,W,ocup){x.font="600 12.5px Inter,sans-serif";const w=x.measureText(t).width+14;const libre=X=>X>=2&&X+w<=W-2&&!ocup.some(([a,z,f])=>Math.abs(f-y)<20&&X<z+4&&X+w>a-4),X0=Math.max(3,Math.min(W-w-3,cx-w/2)),X=[X0,...ocup.flatMap(([a,z])=>[z+5,a-w-5])].filter(libre).sort((p,q)=>Math.abs(p-X0)-Math.abs(q-X0))[0];if(X===undefined||Math.abs(X-X0)>120)return null;ocup.push([X,X+w,y]);x.fillStyle=col;x.beginPath();x.roundRect(X,y,w,20,6);x.fill();x.fillStyle="#fff";x.fillText(t,X+7,y+14.5);return X+w/2}
/* una tira con nombres: a es el comienzo de la ventana y L su largo */
function tira(x,W,y0,H,id,l,a,L,tit,col){
  const px=W/L,s=SG.traza(id,l);let mx=.5,mn=-.35;for(const v of s.y){mx=Math.max(mx,v);mn=Math.min(mn,v)}
  const arr=62,ab=30,mv=Math.min(px*.4,(H-arr-ab)/(mx-mn)),base=y0+arr+(H-arr-ab-(mx-mn)*mv)/2+mx*mv;
  x.save();x.beginPath();x.rect(0,y0,W,H);x.clip();cuadros(x,W,y0,H,px,base,a);const D=SG.ritmo(id).D,R=SG.ritmo(id),X=t=>(t-a)*px;
  const T0=SG.tramos(id),TR=D<a+L-.01?[...T0,...T0.map(([i,f,k,n,e])=>[i+D,f+D,k,n,e])]:T0;
  for(const[i,,,n,e]of TR)if(e&&n==="P bloqueada"){x.fillStyle="rgba(195,32,46,.13)";x.fillRect(X(i+.15),y0+arr-6,.2*px,H-arr-ab+16)}
  linea(x,s,a,L,px,mv,base,TINTA);
  for(const[i,f,k]of TR){if(f<a||i>a+L)continue;x.save();x.beginPath();x.rect(X(i),y0,X(f)-X(i),H);x.clip();linea(x,s,a,L,px,mv,base,COLOR[k],2.4);x.restore()}
  /* banderas: primero lo particular de este ritmo y después una P, un QRS y una T */
  const oc=[],usa={},NORMAL=["Onda P","QRS","Onda T"],vis=TR.filter(([i,f])=>i>=a&&f<=a+L);let n=0;
  const band=([i,f,k,nom])=>{const c=(i+f)/2,row=y0+34;let m=-9;for(let t=i;t<f;t+=.004)m=Math.max(m,s.y[Math.round(t*SG.SR)%s.y.length]);const xx=pildora(x,nom,X(c),row,nom==="P bloqueada"?MAL:COLOR[k],W,oc);if(xx===null)return;x.strokeStyle=nom==="P bloqueada"?MAL:COLOR[k];x.lineWidth=1.2;x.beginPath();x.moveTo(xx,row+20);x.lineTo(X(c),Math.max(row+22,base-m*mv-4));x.stroke()};
  vis.filter(t=>!NORMAL.includes(t[3])).forEach(t=>{const lim=/bloqueada|Extra|P′/.test(t[3])?3:2;if((usa[t[3]]=(usa[t[3]]||0)+1)<=lim)band(t)});
  /* de un mismo latido, para que las líneas no se crucen */
  const med=a+L*.3,qr=vis.filter(t=>t[3]==="QRS"),q0=qr.find(t=>t[0]>med)||qr[0],ult3=vis.filter(t=>t[3]==="Onda P"&&(!q0||t[0]<q0[0])).pop()||vis.find(t=>t[3]==="Onda P");for(const t of[ult3,q0,vis.find(t=>t[3]==="Onda T"&&(!q0||t[0]>q0[0]))])if(t)band(t)
  for(const[i,,,nn]of vis)if(nn==="P bloqueada"&&n++<3)pildora(x,"Sin QRS",X(i+.25),y0+H-24,MAL,W,oc);
  if(["b1","m1","wpw","b21"].includes(id)){for(const e of R.ev)if(e.k==="P"&&e.pasa&&e.pr&&e.t>=a&&e.t+e.pr<=a+L){const A=X(e.t),B=X(e.t+e.pr),Y=base+Math.min(16,.22*mv+6);x.strokeStyle=MAL;x.lineWidth=2;x.beginPath();x.moveTo(A,Y-4);x.lineTo(A,Y+4);x.moveTo(A,Y);x.lineTo(B,Y);x.moveTo(B,Y-4);x.lineTo(B,Y+4);x.stroke();if(px>75||id!=="b1"){x.font="600 12px Inter,sans-serif";x.fillStyle=MAL;const tx=dec(e.pr,2)+" s",w=x.measureText(tx).width;x.fillText(tx,Math.min(W-w-2,(A+B)/2-w/2),Y+17)}}}
  x.font="600 13px Inter,sans-serif";const tw=x.measureText(tit).width+18;x.fillStyle=col;x.beginPath();x.roundRect(6,y0+6,Math.min(tw,W-12),22,7);x.fill();x.fillStyle="#fff";x.fillText(tit,15,y0+21.5,W-30);
  x.restore();return{px,mv,base,s}}
/* tiras de la comparación: se dibujan una vez y el cursor va encima */
let fondo=null;
const ventana=W=>{const D=SG.ritmo(S.id).D,L=W<470?Math.min(D,2.6):W<720?Math.min(D,3.6):Math.min(D,5.3);let a=0;if(D-L>.05){const n=Math.ceil(D/L),k=Math.min(n-1,Math.floor(S.t/L));a=Math.min(k*L,D-L)}return[a,L]};
function papel(){
  const cv=$("#es-cmp",raiz);if(!cv||!cv.clientWidth)return;const W=cv.clientWidth,dos=S.ver==="cmp"&&S.id!==S.ref,h=dos?(W<470?160:212):S.ver==="doce"?170:W<470?210:250,H=dos?h*2+10:h,[a,L]=ventana(W),k=[W,H,S.id,S.ref,S.l,S.ver,a].join();
  if(fondo?.k!==k){const c=document.createElement("canvas"),r=Math.min(devicePixelRatio||1,2);c.width=Math.round(W*r);c.height=Math.round(H*r);cv.width=c.width;cv.height=c.height;cv.style.height=H+"px";const x=c.getContext("2d");x.setTransform(r,0,0,r,0,0);x.lineJoin="round";const l=S.ver==="doce"?"DII":S.l;fondo={k,c,a,L,H,W,z:[]};let y=0;if(dos){x.fillStyle="#e9dccb";x.fillRect(0,0,W,H);tira(x,W,0,h,S.ref,l,0,L,`${l}  ${caso(S.ref).n}`,"#1b7a55");y=h+10}fondo.z.push({y,h,...tira(x,W,y,h,S.id,l,a,L,`${l}  ${caso(S.id).n}`,S.id==="rsn"?"#1b7a55":"#a4440f")})}
  const x=cv.getContext("2d");x.setTransform(1,0,0,1,0,0);x.drawImage(fondo.c,0,0);const r=cv.width/W;x.setTransform(r,0,0,r,0,0);const z=fondo.z[0],X=(S.t-a)*z.px;x.strokeStyle=MAL;x.lineWidth=1.4;x.setLineDash([5,4]);x.beginPath();x.moveTo(X,z.y+32);x.lineTo(X,z.y+z.h);x.stroke();x.setLineDash([]);x.fillStyle="#fff";x.beginPath();x.arc(X,z.base-SG.en(z.s,S.t)*z.mv,5,0,7);x.fill();x.lineWidth=2.4;x.stroke()}
/* las 12 derivaciones */
const celda=(l,oc)=>{const st=oc?SG.stDe(oc,l):0,c=oc?SG.signo(oc,l):"";return`<button type="button" class="es-c ${c}" data-es="${oc?"la":"zoom"}" data-v="${l}" aria-pressed="${oc?S.la===l:false}" aria-label="Ampliar ${l}${c?`, ST ${st>0?"elevado":"descendido"} ${dec(Math.abs(st))} mm`:""}"><b>${l}</b>${c?`<small>${st>0?"↑ +":"↓ −"}${dec(Math.abs(st))}<u> mm</u></small>`:""}<canvas></canvas></button>`};
const doce=(oc,l=SG.DOCE)=>`<div class="es-12${l.length<12?" es-ext":""}">${l.map(d=>celda(d,oc)).join("")}</div>`;
function minis(){
  $$(".es-c canvas",raiz).forEach((cv,i)=>{const l=cv.parentElement.dataset.v,[x,W,H]=lienzo(cv);if(!W)return;const ar=S.parte==="arterias",id=ar?"rsn":S.id,oc=ar&&S.como!=="antes"?S.ocl:null,D=SG.ritmo(id).D,L=ar?1.6:Math.min(2.4,D),px=W/L,mv=Math.min(px*.4,H/3.3),base=H*.56,s=SG.traza(id,l,oc),c=cv.parentElement.className;cuadros(x,W,0,H,px,base);if(oc&&/sup|inf/.test(c)){x.fillStyle=/sup/.test(c)?"rgba(214,40,50,.13)":"rgba(42,95,208,.13)";x.fillRect(0,0,W,H)}
    if(oc&&S.como==="cmp")linea(x,SG.traza(id,l),0,L,px,mv,base,"#8b7fb8",1.1,[3,3]);if(oc)sombra(x,s,0,L,px,mv,base,SG.stDe(oc,l));linea(x,s,0,L,px,mv,base,TINTA,1.5)})}
/* tramo ST pintado entre el punto J y la T */
function sombra(x,s,a,L,px,mv,base,st){if(Math.abs(st)<.5)return;x.fillStyle=st>0?"rgba(195,32,46,.3)":"rgba(42,95,208,.3)";for(const e of SG.ritmo("rsn").ev)if(e.k==="V"&&e.t+.2<a+L){const i=e.t+.094,f=e.t+.2;x.beginPath();x.moveTo((i-a)*px,base);for(let t=i;t<=f;t+=.004)x.lineTo((t-a)*px,base-SG.en(s,t)*mv);x.lineTo((f-a)*px,base);x.fill()}}
function grande(){
  const cv=$("#es-st",raiz);if(!cv)return;const[x,W,H]=lienzo(cv),L=W<470?1.75:2.5,px=W/L,l=S.la,oc=S.como==="antes"?null:S.ocl,s=SG.traza("rsn",l,oc),n=SG.traza("rsn",l),st=SG.stDe(S.ocl,l);let mx=.5,mn=-.35;for(const q of[s,n])for(const v of q.y){mx=Math.max(mx,v);mn=Math.min(mn,v)}
  const mv=Math.min(px*.4,(H-74)/(mx-mn)),base=44+(H-60-(mx-mn)*mv)/2+mx*mv;cuadros(x,W,0,H,px,base);x.strokeStyle="#7d8f86";x.lineWidth=1;x.setLineDash([2,4]);x.beginPath();x.moveTo(0,base);x.lineTo(W,base);x.stroke();x.setLineDash([]);
  if(S.como==="cmp")linea(x,n,0,L,px,mv,base,"#7a68c4",1.8,[6,5]);if(oc)sombra(x,s,0,L,px,mv,base,st);linea(x,s,0,L,px,mv,base,TINTA,2.4);
  if(oc&&Math.abs(st)>=.5){const c=st>0?MAL:AZUL,evs=SG.ritmo("rsn").ev.filter(e=>e.k==="V"&&e.t+.2<L);evs.forEach((e,i)=>{const X=(e.t+.094)*px,Y=base-SG.en(s,e.t+.094)*mv;x.strokeStyle=c;x.lineWidth=3;x.beginPath();for(let t=.094;t<=.2;t+=.004)x.lineTo((e.t+t)*px,base-SG.en(s,e.t+t)*mv);x.stroke();x.fillStyle=c;x.beginPath();x.arc(X,Y,4,0,7);x.fill();if(i===1||evs.length===1){x.lineWidth=1.3;const xx=pildora(x,`J ${st>0?"+":"−"}${dec(Math.abs(st))} mm`,X+26,12,c,W,[]);if(xx!==null){x.beginPath();x.moveTo(X,Y-4);x.lineTo(xx,32);x.stroke()}}})}
  x.font="600 15px Inter,sans-serif";x.fillStyle=TINTA;x.fillText(l,12,24)}
function unaDer(){const cv=$("#es-der",raiz);if(!cv)return;const[x,W,H]=lienzo(cv),L=W<470?1.7:2.4,px=W/L,s=SG.traza("rsn",S.el);let mx=.5,mn=-.35;for(const v of s.y){mx=Math.max(mx,v);mn=Math.min(mn,v)}const mv=Math.min(px*.4,(H-50)/(mx-mn)),base=30+(H-44-(mx-mn)*mv)/2+mx*mv;cuadros(x,W,0,H,px,base);linea(x,s,0,L,px,mv,base,TINTA,2.4);for(const[i,f,k]of SG.tramos("rsn")){if(i>L)continue;x.save();x.beginPath();x.rect(i*px,0,(f-i)*px,H);x.clip();linea(x,s,0,L,px,mv,base,COLOR[k],2.8);x.restore()}x.font="600 15px Inter,sans-serif";x.fillStyle=TINTA;x.fillText(S.el,12,24)}

/* ---------- textos ---------- */
function frecuencia(id){const R=SG.ritmo(id),n=k=>Math.round(R.ev.filter(e=>e.k===k).length/R.D*60);if(R.fv)return"Sin frecuencia que se pueda medir";if(R.asi)return"Sin latidos";if(id==="tdp")return"Ventrículos a unos 225 por minuto en la torsión";if(R.aur==="fa")return`Aurículas sin orden, ventrículos ${n("V")} por minuto`;if(R.aur==="aa")return`Aurículas 300, ventrículos ${n("V")} por minuto`;if(id==="mp")return`Ventrículos ${n("V")} por minuto`;const a=n("P"),v=n("V");return a===v?`${v} por minuto`:`Aurículas ${a}, ventrículos ${v} por minuto`}
/* en qué etapa está el corazón ahora */
function etapa(){
  const R=SG.ritmo(S.id),v=SG.ultimo(S.id,"V",S.t),p=SG.ultimo(S.id,"P",S.t);
  if(R.fv)return["","Fibrilación: muchos frentes a la vez"];if(R.asi)return["","Sin actividad eléctrica"];
  if(v){const q=SG.QRS[v.e.m].dur/1000,d=v.dt,T=v.e.qt;if(d<q)return["QRS",v.e.lab==="Extrasístole"?"QRS adelantado: nace en el ventrículo":v.e.esp?"QRS: el marcapasos activa los ventrículos":v.e.m==="v"||v.e.m==="mp"?"QRS: nace en el ventrículo":v.e.m==="wpw"&&d<.045?"Onda delta: activación por la vía accesoria":v.e.m==="brd"&&d>.075?"QRS: el ventrículo derecho llega tarde":v.e.m==="bri"&&d>.05?"QRS: el ventrículo izquierdo llega tarde":"QRS: se activan los ventrículos"];
    if(!(p&&p.dt<d&&!p.e.esc&&!R.aur)){if(d<T-.16)return["ST","Segmento ST: ventrículos activados"];if(d<T+.02)return["T","Onda T: los ventrículos se recuperan"]}}
  if(R.aur==="aa")return["","Aleteo: el frente gira en la aurícula derecha"];if(R.aur==="fa")return["","Fibrilación auricular: sin un frente único"];
  if(p&&!p.e.esc){if(p.dt<.1)return["P",p.e.lab?"P′: la aurícula se activa desde otro foco":"Onda P: se activan las aurículas"];if(p.e.pasa&&p.dt<p.e.pr)return["PR","PR: el impulso espera en el nodo AV"];if(!p.e.pasa&&p.dt<.6&&!p.e.dis)return["","El impulso no pasó del nodo AV"]}
  return["","Reposo: esperando el próximo impulso"]}
const ETAPAS=[["P","Onda P"],["PR","PR"],["QRS","QRS"],["ST","ST"],["T","Onda T"]];
/* momentos a los que saltan los botones de etapa: el próximo después de ahora */
function salta(k){const R=SG.ritmo(S.id),l=[];for(const e of R.ev){if(e.k==="P"&&!e.esc){if(k==="P")l.push(e.t+.04);if(k==="PR"&&e.pasa&&e.pr>.11)l.push(e.t+Math.min(.1+(e.pr-.1)*.4,e.pr-.012))}if(e.k==="V"&&!e.oculta){const q=SG.QRS[e.m].dur/1000;if(k==="QRS")l.push(e.t+q*.42);if(k==="ST")l.push(e.t+q+(e.qt-.16-q)*.5);if(k==="T")l.push(e.t+e.qt-.09)}}
  l.sort((a,b)=>a-b);const hay=l.filter(t=>t<R.D);if(!hay.length)return null;return hay.find(t=>t>S.t+.012)??hay[0]}

/* ---------- pantalla ---------- */
const PARTES=[["impulso","Impulso eléctrico"],["arterias","Arterias y territorios"],["electrodos","Electrodos"]];
const escena=pie=>`<div class="es-esc${pie?" pie":""}" id="es-esc"><p class="es-car" role="status">${fallo?"Este navegador no pudo mostrar el corazón en 3D. El trazado funciona igual.":"Cargando el corazón"}</p><div class="es-zo"><button type="button" data-es="z" data-v="-" aria-label="Alejar">−</button><output id="es-z">100%</output><button type="button" data-es="z" data-v="+" aria-label="Acercar">+</button></div>${S.parte==="impulso"?`<select class="es-ex" data-es="ejes" aria-label="Ejes de las derivaciones">${[["todos","12 ejes"],["miembros","Miembros"],["torax","Tórax"],["no","Sin ejes"]].map(([v,n])=>`<option value="${v}"${v===S.ejes?" selected":""}>${n}</option>`).join("")}</select>`:""}<button type="button" class="es-am" data-es="ampliar" aria-pressed="false">Ampliar</button>${pie}</div>`;
const impulso=()=>{const c=caso(S.id),x=ECG.sim.ritmos[S.id];return`<div class="es-2 junto"><section class="cx es-iz">
  <div class="es-ctl"><button type="button" class="es-play" data-es="anda">${S.anda?"Pausar":"Animar"}</button><label class="es-ti"><span>Explorar <output id="es-t"></output></span><input type="range" id="es-r" min="0" max="1000" step="1" aria-label="Momento del trazado"></label>
  <label class="es-se"><span>Velocidad</span><select data-es="vel">${[.1,.25,.5,1].map(v=>`<option value="${v}"${v===S.vel?" selected":""}>${String(v).replace(".",",")}×</option>`).join("")}</select></label></div>
  ${escena(`<p class="es-et" id="es-et" aria-live="off"></p>`)}
  <ul class="es-ley"><li class="a">Se activa</li><li class="d">Activado</li><li class="r">Se recupera</li><li class="q">En reposo</li><li class="v">Vector</li></ul>
  <div class="es-eta" role="group" aria-label="Ir a una etapa del latido">${ETAPAS.map(([k,n])=>`<button type="button" data-es="etapa" data-v="${k}"${salta(k)===null?" disabled":""}>${n}</button>`).join("")}</div>
  <div class="es-tx"><small>${frecuencia(S.id)}</small><h2>${esc(c.n)}</h2><p>${esc(x.que)}</p><a class="btn" href="#ecg/c-${S.id}">Ver la ficha completa</a></div></section>
  <section class="cx es-de"><div class="es-fi"><div class="seg" role="group" aria-label="Qué ver">${b("ver","cmp",S.id===S.ref?"Una derivación":"Comparar",S.ver==="cmp")}${b("ver","doce","12 derivaciones",S.ver==="doce")}</div></div>
  <div class="es-cri"><b>Cómo se reconoce</b><p>${esc(c.clave)}</p></div>
  ${S.ver==="cmp"?`<div class="es-su"><div class="fichas" role="group" aria-label="Derivación sugerida">${[...new Set([...x.der,...(x.der.includes(S.l)?[]:[S.l])])].map((l,i)=>b("l",l,(i<3?`<i>${i+1}</i>`:"")+l,l===S.l,"ficha")).join("")}</div><label class="es-se"><span>Derivación</span><select data-es="l">${["DI","DII","DIII","aVR","aVL","aVF","V1","V2","V3","V4","V5","V6"].map(l=>`<option${l===S.l?" selected":""}>${l}</option>`).join("")}</select></label>${S.id==="rsn"?"":`<label class="es-se"><span>Comparar con</span><select data-es="ref">${SG.RITMOS.filter(r=>r!==S.id).map(r=>`<option value="${r}"${r===S.ref?" selected":""}>${esc(caso(r).n)}</option>`).join("")}</select></label>`}</div><p class="es-mi">${esc(x.mira)}</p>`:`<p class="es-mi">Tocá una derivación para ampliarla.</p>${doce()}`}
  <canvas id="es-cmp" role="img" aria-label="${esc(c.n)} en ${S.ver==="doce"?"DII":S.l}${S.ver==="cmp"&&S.id!==S.ref?`, comparado con ${esc(min(caso(S.ref).n))}`:""}"></canvas><p class="es-esca">25 mm por segundo. Tocá el trazado para llevar el corazón a ese momento.</p>
  <div class="es-dif"><b>No lo confundas</b><p>${esc(c.dif)}</p></div></section></div>`};
const TERR=[["da","V1 a V4","Pared anterior, tabique y ápex"],["cx","DI, aVL, V5 y V6","Pared lateral y posterior"],["cd","DII, DIII y aVF","Cara inferior y ventrículo derecho"]];
const arterias=()=>{const o=S.ocl,x=o&&ECG.sim.ocl[o];return`<div class="es-2 junto"><section class="cx es-iz">
  <div class="es-art"><div class="es-ah"><h2>${o?"Simular oclusión":"Elegí una arteria"}</h2>${S.art?`<button type="button" class="ec-b" data-es="mapa">Volver al mapa</button>`:""}</div>
  <div class="es-as" role="group" aria-label="Arteria">${Object.entries(ART).map(([k,[c,n]])=>b("art",k,`<b>${c}</b>${n}`,S.art===k,"es-a ar-"+k)).join("")}</div>
  ${S.art&&SEG[S.art]?`<div class="es-as tr" role="group" aria-label="Lugar de la oclusión">${SEG[S.art].map((n,i)=>{const k=S.art+"_"+"pmd"[i];return b("ocl",k,`<i>${i+1}</i>${n}`,o===k,"es-s")}).join("")}</div>`:""}<p class="es-mi">${x?esc(x.donde)+".":"Cada color es el territorio de una arteria. Al elegir una, se tapa y ves qué pared queda en riesgo."}</p></div>
  ${escena("")}
  <ul class="es-ley">${o?`<li class="f">Con flujo</li><li class="o">${o==="tci"?"Casi cerrada":"Oclusión"}</li><li class="s">${o==="tci"?"Con poco flujo":"Sin flujo directo"}</li><li class="z">Área en riesgo</li>`:`<li class="f">Descendente anterior</li><li class="es-l2">Circunfleja</li><li class="es-l3">Coronaria derecha</li>`}</ul>
  ${x?`<div class="es-tx"><small>${esc(x.pared)}</small><h2>${esc(x.n)}</h2><p>${esc(x.que)}</p></div>`:""}</section>
  <section class="cx es-de">${x?`<div class="es-fi"><div><h2>${esc(x.n)}</h2><p class="ec-baj">${esc(x.pared)}</p></div><div class="seg" role="group" aria-label="Qué trazado ver">${b("como","antes","Antes",S.como==="antes")}${b("como","oclusion","Oclusión",S.como==="oclusion")}${b("como","cmp","Comparar",S.como==="cmp")}</div></div>
  <canvas id="es-st" role="img" aria-label="${S.la} con la oclusión"></canvas><p class="es-jt">${textoJ()}</p>
  <div class="es-h3"><h3>12 derivaciones</h3><span class="es-si"><i class="su">↑ ST elevado</i><i class="in">↓ ST descendido</i></span></div>${doce(o)}<div class="es-h3"><h3>Derechas y posteriores</h3></div>${doce(o,SG.EXTRA)}
  <div class="es-cri"><b>Qué cambia en el ECG</b><p>${esc(x.ecg)}</p></div>`:
  `<h2>Qué mira cada grupo de derivaciones</h2><div class="es-ter">${TERR.map(([k,d,p])=>`<button type="button" data-es="art" data-v="${k}" class="ar-${k}"><b>${ART[k][1]}</b><span>${d}</span><small>${p}</small></button>`).join("")}</div><div class="es-h3"><h3>ECG normal</h3></div>${doce()}`}
  <p class="es-esca">Modelo de estudio con dominancia derecha, la más frecuente. La altura del ST es un ejemplo: en el paciente cambia con la anatomía, el tiempo y las colaterales. Un ECG normal no descarta una oclusión.</p>
  <details class="ec-fue"><summary>Fuentes</summary><ul>${ECG.sim.fuentes.map(([t,d])=>`<li>${esc(t)} <a href="https://doi.org/${d}" target="_blank" rel="noopener">Ver fuente</a></li>`).join("")}</ul></details></section></div>`};
function textoJ(){const st=SG.stDe(S.ocl,S.la),v=n=>(n>0?"+":n<0?"−":"")+dec(Math.abs(n))+" mm";return`<b>Punto J en ${S.la}</b> <span>Con la oclusión ${v(st)}</span> <span class="no">Antes 0 mm</span> ${S.como==="antes"?"Así es el latido normal.":st>=.5?"El tramo rojo es el ST por encima de la línea de base.":st<=-.5?"El tramo azul es el ST por debajo de la línea de base.":"En esta derivación el ST casi no cambia."}`}
const electrodos=()=>{const x=ECG.sim.der[S.el];return`<div class="es-2"><section class="cx es-iz"><div class="es-ld" role="group" aria-label="Derivación">${["DI","DII","DIII","aVR","aVL","aVF","V1","V2","V3","V4","V5","V6"].map(l=>b("lead",l,l,l===S.el,"ficha")).join("")}</div>${escena("")}<ul class="es-ley"><li class="a">Zona que mira ${S.el}</li></ul></section>
  <section class="cx es-de"><h2 class="ec-tit">${S.el}</h2><p class="ec-baj">${esc(x.mira)}</p><canvas id="es-der" role="img" aria-label="Latido normal en ${S.el}"></canvas><ul class="es-ley pa"><li class="es-lp">Onda P</li><li class="es-lq">QRS</li><li class="es-lt">Onda T</li></ul><dl class="ec-lec"><div><dt>Dónde va</dt><dd>${esc(x.pos)}</dd></div><div><dt>Qué mira</dt><dd>${esc(x.mira)}</dd></div><div><dt>Arteria</dt><dd>${esc(x.art)}</dd></div></dl><p class="es-mi">Si el impulso viene hacia el electrodo, la onda sube. Si se aleja, baja.</p></section></div>`};
const selector=()=>`<dialog class="es-dia" id="es-dia" aria-label="Ritmos y patrones"><div class="es-dh"><h2>Ritmos y patrones</h2><button type="button" class="ec-b" data-es="cierra">Cerrar</button></div><input id="es-q" type="search" placeholder="Buscar un ritmo" aria-label="Buscar un ritmo" autocomplete="off" spellcheck="false"><div id="es-li"></div></dialog>`;
const puro=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const GRU=[["Ritmo normal y sus variantes",["rsn","bs","ts"]],["Latidos adelantados",["ea","ev"]],["Arritmias de las aurículas y la unión",["fa","aa","tsv","uni"]],["Bloqueos AV",["b1","m1","m2","b21","b3"]],["Ramas, vía accesoria y marcapasos",["brd","bri","wpw","mp"]],["Ventriculares y paro",["tv","tdp","fv","asi"]]];
function lista(q=""){q=puro(q);const l=GRU.map(([g,r])=>[g,r.filter(id=>!q||[caso(id).n,...caso(id).o].some(n=>(" "+puro(n)).includes(" "+q)))]).filter(g=>g[1].length);$("#es-li",raiz).innerHTML=l.length?l.map(([g,r])=>`<h3>${g}</h3><div class="es-ri">${r.map(id=>`<button type="button" data-es="ritmo" data-v="${id}" aria-pressed="${id===S.id}"><canvas></canvas><span>${esc(caso(id).n)}</span></button>`).join("")}</div>`).join(""):`<p class="ec-nada">No hay ningún ritmo con ese nombre.</p>`;
  $$(".es-ri canvas",raiz).forEach(cv=>{const[x,W,H]=lienzo(cv);if(!W)return;const id=cv.parentElement.dataset.v,l=ECG.sim.ritmos[id].der[0],L=Math.min(2.8,SG.ritmo(id).D),px=W/L;let mx=.3,mn=-.3;const s=SG.traza(id,l);for(const v of s.y){mx=Math.max(mx,v);mn=Math.min(mn,v)}const mv=Math.min(px*.4,(H-12)/(mx-mn));cuadros(x,W,0,H,px,(H-(mx-mn)*mv)/2+mx*mv);linea(x,s,id==="ev"?.9:id==="ea"?1.5:0,L,px,mv,(H-(mx-mn)*mv)/2+mx*mv,TINTA,1.5)})}
function pinta(){
  if(!raiz)return;fondo=null;const c=caso(S.id);
  raiz.innerHTML=`<div class="es-top"><div class="seg es-pa" role="group" aria-label="Parte del simulador">${PARTES.map(([v,n])=>b("parte",v,n,S.parte===v)).join("")}</div>${S.parte==="impulso"?`<button type="button" class="es-rit" data-es="abre" aria-haspopup="dialog"><small>Ritmos y patrones</small><b>${esc(c.n)}</b></button>`:""}</div>${{impulso,arterias,electrodos}[S.parte]()}<p class="cred au-nota">Simulación para estudiar, con trazados calculados: no son registros de pacientes. El recorrido del impulso y las áreas en riesgo son aproximados. Modelo 3D: BodyParts3D, The Database Center for Life Science, CC BY 4.0, adaptado.</p>${S.parte==="impulso"?selector():""}`;
  monta();dibuja();document.fonts?.status==="loading"&&document.fonts.ready.then(()=>{fondo=null;dibuja()})}
function dibuja(){if(!raiz?.isConnected)return;if(S.parte==="impulso"){reloj();if(S.ver==="doce")minis();papel()}else if(S.parte==="arterias"){grande();minis()}else unaDer()}
/* cambia solo la parte que hace falta sin perder el foco */
function re(sel){const y=RUEDA().scrollTop;pinta();RUEDA().scrollTop=y;if(sel)$(sel,raiz)?.focus({preventScroll:true})}
const dire=()=>{const s=S.parte==="impulso"?"sim-"+S.id:S.parte==="arterias"?"arterias"+(S.ocl?"-"+S.ocl:""):"electrodos-"+S.el;if(location.hash!=="#ecg/"+s)history.replaceState(history.state,"","#ecg/"+s);fija(s)};

/* ---------- corazón ---------- */
function aplica(viaja){if(!C)return;const p=S.parte;C.vista({vista:p==="impulso"?0:p==="arterias"?1:2,ejes:p==="impulso"?S.ejes:"todos",ocl:p==="arterias"?S.ocl:null,art:p==="arterias"?S.art:null,lead:p==="electrodos"?S.el:p==="impulso"?S.l:S.ocl?S.la:null});C.late(S.late&&!CALMO);if(p==="impulso")C.momento(S.id,S.t);if(viaja)p==="electrodos"?C.miraLead(S.el):C.mira(p==="arterias"?S.ocl||"frente":"frente")}
function monta(){
  const e=$("#es-esc",raiz);if(!e)return;
  if(caja){$(".es-car",e)?.remove();e.prepend(caja);$("#es-z",raiz).textContent=Math.round(C.zoom*100)+"%";aplica();corre();return}
  if(fallo)return;
  cargando??=(async()=>{const V=typeof VERSION==="string"?VERSION:"";const previo=window.THREE;if(!previo?.OrbitControls)await new Promise((ok,mal)=>{const s=document.createElement("script");s.src="../three.min.js"+V;s.onload=ok;s.onerror=mal;document.head.append(s)});const three=window.THREE,r=await fetch("ecg/corazon3d.json"+V);if(!r.ok)throw Error("corazon3d.json");const datos=await r.json(),h=document.createElement("div");h.className="es-3d";
    $("#es-esc",raiz)?.prepend(h);C=crearCorazonEcg(h,{three,datos,calmo:CALMO});caja=h})();
  cargando.then(()=>{if(raiz?.isConnected){const e2=$("#es-esc",raiz);if(e2&&caja.parentElement!==e2)e2.prepend(caja);$(".es-car",raiz)?.remove();aplica(true);corre()}},x=>{console.warn(x);cargando=null;fallo=true;const p=$(".es-car",raiz);if(p)p.textContent="Este navegador no pudo mostrar el corazón en 3D. El trazado funciona igual."});
  corre()}
function reloj(){const D=SG.ritmo(S.id).D,r=$("#es-r",raiz);if(!r)return;if(document.activeElement!==r||S.anda)r.value=Math.round(S.t/D*1000);r.style.setProperty("--p",S.t/D*100+"%");$("#es-t",raiz).textContent=`${dec(S.t,2)} / ${dec(D,2)} s`;const[k,n]=etapa(),e=$("#es-et",raiz);if(e.textContent!==n){e.textContent=n;r.setAttribute("aria-valuetext",n);$$("[data-es=etapa]",raiz).forEach(b=>b.classList.toggle("on",b.dataset.v===k))}}
function corre(){cancelAnimationFrame(cua);ult=performance.now();cua=requestAnimationFrame(vuelta)}
function vuelta(h){
  if(!raiz?.isConnected){cua=0;return}cua=requestAnimationFrame(vuelta);const d=Math.min(.1,Math.max(0,(h-ult)/1000));ult=h;
  if(S.parte==="impulso"&&S.anda&&!$("#es-dia",raiz)?.open){S.t=(S.t+d*S.vel)%SG.ritmo(S.id).D;reloj();papel();C?.momento(S.id,S.t)}C?.cuadro()}
function va(t){const D=SG.ritmo(S.id).D;S.t=Math.max(0,Math.min(D-.002,t));reloj();papel();C?.momento(S.id,S.t)}
const pausa=()=>{if(!S.anda)return;S.anda=false;const x=$("[data-es=anda]",raiz);if(x)x.textContent="Animar"};

/* ---------- acciones ---------- */
function hacer(f,v){
  const foco=`[data-es="${f}"][data-v="${v}"]`;
  if(f==="parte"){if(S.parte===v)return;S.parte=v;dire();re(foco);return aplica(true)}
  if(f==="anda"){S.anda=!S.anda;ult=performance.now();return void($("[data-es=anda]",raiz).textContent=S.anda?"Pausar":"Animar")}
  if(f==="etapa"){const t=salta(v);if(t===null)return;pausa();return va(t)}
  if(f==="z"){if(!C)return;return void($("#es-z",raiz).textContent=Math.round(C.acerca(C.zoom+(v==="+"?.2:-.2))*100)+"%")}
  if(f==="ampliar"){const e=$("#es-esc",raiz),g=e.classList.toggle("gr"),x=$("[data-es=ampliar]",raiz);x.textContent=g?"Reducir":"Ampliar";x.setAttribute("aria-pressed",g);return}
  if(f==="ver"){S.ver=v;return re(foco)}if(f==="zoom"){if(S.parte==="arterias"){S.parte="electrodos";S.el=v;dire();re(`[data-es=lead][data-v=${v}]`);return aplica(true)}S.ver="cmp";S.l=v;re(`[data-es=l][data-v=${v}]`);return aplica()}
  if(f==="l"){S.l=v;re(`button[data-es=l][data-v=${v}]`);return aplica()}
  if(f==="ref"){S.ref=v;return re("[data-es=ref]")}if(f==="vel"){S.vel=+v;return}if(f==="ejes"){S.ejes=v;return aplica()}
  if(f==="abre"){const d=$("#es-dia",raiz);d.showModal();lista();return $("#es-q",raiz).focus()}if(f==="cierra")return $("#es-dia",raiz).close();
  if(f==="ritmo"){$("#es-dia",raiz).close();S.id=v;S.t=.05;S.l=ECG.sim.ritmos[v].der[0];S.ref="rsn";dire();re("[data-es=abre]");return aplica()}
  if(f==="mapa"){S.art=S.ocl=null;dire();re("[data-es=art]");return aplica(true)}
  if(f==="art"||f==="ocl"){const o=f==="ocl"?v:v==="tci"?"tci":v+"_p";S.art=o.split("_")[0];S.ocl=o;S.la=ECG.sim.ocl[o].der;if(S.como==="antes")S.como="cmp";dire();re(foco);return aplica(true)}
  if(f==="la"){S.la=v;re(foco);return aplica()}if(f==="como"){S.como=v;return re(foco)}
  if(f==="lead"){if(S.parte==="electrodos"){S.el=v;dire();re(foco);return aplica(true)}if(S.parte==="arterias"){if(!S.ocl)return hacer("zoom",v);S.la=v;re();return aplica()}S.l=v;S.ver="cmp";re();return aplica()}}
document.addEventListener("click",e=>{const x=e.target.closest("[data-es]");if(x&&raiz?.contains(x)&&x.tagName!=="SELECT")hacer(x.dataset.es,x.dataset.v);else if(e.target.id==="es-dia")e.target.close()});
document.addEventListener("change",e=>{if(e.target.matches("select[data-es]")&&raiz?.contains(e.target)){const f=e.target.dataset.es;hacer(f,e.target.value);$(`select[data-es=${f}]`,raiz)?.focus({preventScroll:true})}});
document.addEventListener("input",e=>{if(!raiz?.contains(e.target))return;if(e.target.id==="es-r"){pausa();va(e.target.value/1000*SG.ritmo(S.id).D)}if(e.target.id==="es-q")lista(e.target.value)});
/* arrastrar sobre el papel mueve el tiempo; la ventana no cambia mientras se arrastra */
let arr=null;const lleva=e=>{const r=arr.getBoundingClientRect(),{a,L}=fondo;va(Math.max(a,Math.min(a+L-.004,a+(e.clientX-r.left)/r.width*L)))};
document.addEventListener("pointerdown",e=>{if(e.target.id!=="es-cmp"||e.button||!fondo)return;arr=e.target;pausa();lleva(e)});
addEventListener("pointermove",e=>{if(arr)lleva(e)});for(const n of["pointerup","pointercancel"])addEventListener(n,()=>{arr=null});
let anc=innerWidth;addEventListener("resize",()=>{if(innerWidth===anc)return;anc=innerWidth;fondo=null;dibuja()});
window.__es={S,hacer,va,salta,etapa,get C(){return C}};
const ES=s=>/^(sim|arterias|electrodos)(-|$)/.test(s);
return{es:ES,abre(host,s,f){
  raiz=host;fija=f;const i=s.indexOf("-"),p=i<0?s:s.slice(0,i),v=i<0?"":s.slice(i+1);S.parte={sim:"impulso",arterias:"arterias",electrodos:"electrodos"}[p];
  if(p==="sim"&&SG.RITMOS.includes(v)&&v!==S.id){S.id=v;S.t=.05;S.l=ECG.sim.ritmos[v].der[0];S.ref="rsn"}
  if(p==="arterias"){S.ocl=SG.OCL[v]?v:null;S.art=S.ocl?v.split("_")[0]:null;if(S.ocl)S.la=ECG.sim.ocl[v].der}
  if(p==="electrodos"&&ECG.sim.der[v])S.el=v;
  pinta();aplica(true)}}})();
