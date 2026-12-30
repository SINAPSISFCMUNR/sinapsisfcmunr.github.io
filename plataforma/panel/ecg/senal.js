"use strict";
/* Señal del simulador 3D: cada ritmo es una lista de latidos (aurícula y ventrículo) que manda a la vez sobre el corazón y
   sobre las 12 derivaciones. Se calculan DI, DII y las del tórax; DIII, aVR, aVL y aVF salen de DI y DII (Einthoven).
   Tiempo en segundos, voltaje en milivoltios. No son registros de pacientes. */
window.SENAL=(()=>{
const SR=500,BASE=["DI","DII","V1","V2","V3","V4","V5","V6","V3R","V4R","V7","V8","V9"],DOCE=["DI","aVR","V1","V4","DII","aVL","V2","V5","DIII","aVF","V3","V6"],EXTRA=["V3R","V4R","V7","V8","V9"];
/* onda P por origen: s nodo sinusal, r hacia atrás desde el nodo AV, f foco auricular izquierdo */
const ONDAP={s:[.08,.13,.06,.08,.08,.08,.08,.08,.05,.04,.06,.05,.04],r:[.02,-.13,.09,.05,.02,-.02,-.04,-.05,.06,.05,-.04,-.04,-.03],f:[-.05,.1,.11,.09,.07,.05,.02,-.02,.09,.07,-.02,-.02,-.02]};
/* QRS por forma: curvas [momento, ancho, altura por derivación en el orden de BASE], en ms desde el comienzo del QRS; T: altura */
const QRS={
 n:{dur:84,g:[[14,6,[-.05,-.06,.0,.0,.0,-.04,-.07,-.09,0,0,-.08,-.07,-.05]],[38,9.5,[.74,1.02,.24,.42,.72,1.22,1.2,.95,.16,.13,.7,.5,.38]],[62,9,[-.09,-.13,-.86,-1.12,-.74,-.4,-.17,-.06,-.5,-.36,-.05,-.05,-.04]]],t:[.2,.28,-.06,.38,.42,.4,.32,.24,-.05,-.05,.18,.14,.1]},
 brd:{dur:136,g:[[14,6,[-.05,-.06,0,0,0,-.04,-.07,-.09,0,0,-.08,-.07,-.05]],[38,10,[.72,.95,.28,.4,.66,1.1,1.1,.9,.2,.18,.66,.48,.36]],[58,9,[0,-.05,-.5,-.75,-.6,-.35,-.1,0,-.3,-.2,0,0,0]],[98,19,[-.32,-.22,.92,.5,.1,-.2,-.32,-.36,.8,.68,-.3,-.24,-.18]]],t:[.2,.24,-.26,-.12,.2,.32,.3,.24,-.24,-.2,.18,.14,.1]},
 bri:{dur:146,g:[[18,8,[.04,.02,.1,.12,.12,.06,.02,.02,.08,.06,.02,.02,.02]],[46,20,[.72,.4,-.62,-.85,-.75,-.2,.6,.8,-.4,-.3,.6,.44,.34]],[95,24,[.78,.34,-1.02,-1.3,-1.05,-.2,.72,.88,-.62,-.45,.68,.5,.38]]],st:[-.1,-.04,.2,.24,.18,.04,-.1,-.12,.1,.08,-.09,-.07,-.05],t:[-.26,-.1,.4,.55,.45,.15,-.22,-.3,.24,.18,-.22,-.16,-.12]},
 v:{dur:158,g:[[40,22,[.1,.62,-.2,-.35,.05,.4,.55,.5,-.12,-.1,.4,.3,.22]],[88,28,[.16,1.22,-.95,-1.15,-.35,.72,1.02,.92,-.6,-.46,.7,.5,.38]]],t:[-.06,-.42,.36,.45,.2,-.24,-.38,-.34,.24,.2,-.26,-.2,-.14]},
 mp:{dur:158,g:[[40,22,[.45,-.4,-.35,-.5,-.5,-.45,-.3,-.12,-.2,-.16,.02,.03,.03]],[90,28,[.82,-.92,-.86,-1.15,-1.12,-.95,-.62,-.26,-.55,-.42,.05,.08,.08]]],t:[-.24,.34,.32,.46,.44,.36,.24,.1,.2,.16,-.03,-.03,-.03]},
 wpw:{dur:122,g:[[26,15,[-.12,.26,.3,.42,.45,.46,.38,.14,.2,.16,.05,-.04,-.05]],[62,14,[.34,1,.72,1,1.12,1.25,1.05,.72,.45,.34,.5,.34,.26]],[92,10,[-.03,-.1,-.12,-.25,-.25,-.2,-.12,-.05,-.08,-.06,-.03,-.02,-.02]]],t:[.16,-.12,-.22,-.16,-.06,.05,.1,.12,-.14,-.1,.1,.08,.06]}};
const nada=BASE.map(()=>0);
/* desnivel del ST por arteria ocluida, en milímetros sobre el punto J (DI, DII, V1 a V6, V3R, V4R, V7, V8, V9) */
const OCL={
 da_p:[.7,-1.7,3,4,4.2,2.2,-.6,-.8,1,.6,-.6,-.6,-.5],da_m:[.1,.3,.5,2.5,3.4,3,1.6,.6,.1,0,.2,0,0],da_d:[.2,1.2,0,.8,2,2.6,2.2,1.4,0,0,.7,.4,.2],
 cx_p:[1.4,.7,-.8,-1.4,-1,0,1.3,1.9,-.5,-.4,1.4,1.2,.9],cx_m:[1.1,.2,-.1,-.4,-.3,.1,1,1.1,0,0,.7,.4,.2],cx_d:[.2,1.3,-.6,-1.2,-1,-.2,.6,1.2,-.4,-.3,1.3,1.3,1],
 cd_p:[-1,1.6,1,.3,-.4,-.4,-.2,0,1.6,2,.1,.1,0],cd_m:[-1,1.4,-.3,-.9,-.7,-.2,0,.2,0,0,.4,.5,.4],cd_d:[-.3,1.1,-.1,-.3,-.2,0,.1,.2,0,0,.2,.2,.1],
 tci:[-1.2,-1.6,1,-.5,-1.6,-2.5,-2.6,-2,.6,.4,-1,-.6,-.4]};
const deriva=(f,l)=>{const i=BASE.indexOf(l);if(i>=0)return f(i);const a=f(0),b=f(1);return l==="DIII"?b-a:l==="aVR"?-(a+b)/2:l==="aVL"?a-b/2:b-a/2};
const stDe=(o,l)=>Math.round(deriva(i=>OCL[o][i],l)*100)/100;

/* desde cuánto se señala: 1 mm hacia arriba (0,5 en aVR, derechas y posteriores) y 0,5 mm hacia abajo */
const signo=(o,l)=>{const s=stDe(o,l);return s>=(l==="aVR"||EXTRA.includes(l)?.5:1)?"sup":s<=-.5?"inf":""};

/* ---------- ritmos ---------- */
const lis=x=>1/(1+Math.exp(-x));
const P=(t,o={})=>({k:"P",t,m:"s",pasa:true,...o}),V=(t,o={})=>({k:"V",t,m:"n",qt:.38,...o});
const sin=(rr,n,o={})=>{const e=[],pr=o.pr||.16;for(let i=0;i<n;i++){const t=.12+i*rr;e.push(P(t,{pr}),V(t+pr,{qt:Math.min(.43,.39*Math.sqrt(rr)),...o.v}))}return{D:rr*n,ev:e}};
const RIT={
 rsn:()=>sin(.8,6),bs:()=>sin(1.36,4),ts:()=>sin(.47,10,{pr:.13,v:{qt:.27}}),
 uni:()=>{const e=[];for(let i=0;i<4;i++){const t=.3+i*1.25;e.push(V(t,{qt:.41}),P(t+.05,{m:"r",esc:1}))}return{D:5,ev:e}},
 ea:()=>{const e=[];for(const t of[.12,.96,1.8,3.25,4.09])e.push(P(t,{pr:.16}),V(t+.16));e.push(P(2.36,{m:"f",pr:.14,lab:"P′"}),V(2.5,{qt:.35}));return{D:4.93,ev:e.sort((a,b)=>a.t-b.t)}},
 ev:()=>{const e=[];for(const t of[.12,.96,2.64,3.48,4.32])e.push(P(t,{pr:.16}),V(t+.16));e.push(V(1.6,{m:"v",lab:"Extrasístole"}));return{D:5.16,ev:e.sort((a,b)=>a.t-b.t)}},
 fa:()=>{const e=[];let t=.25;for(const r of[.52,.78,.61,.94,.49,.7,.56])e.push(V(t,{qt:.33,sinT:0})),t+=r;return{D:t-.25,ev:e,aur:"fa"}},
 aa:()=>{const e=[];for(let i=0;i<6;i++)e.push(V(.3+i*.8,{qt:.36}));return{D:4.8,ev:e,aur:"aa"}},
 tsv:()=>{const e=[];for(let i=0;i<14;i++){const t=.1+i/3;e.push(V(t,{qt:.255}),P(t+.05,{m:"r",esc:1}))}return{D:14/3,ev:e}},
 b1:()=>sin(.88,5,{pr:.3}),
 m1:()=>{const e=[],pr=[.18,.29,.36,0];for(let k=0;k<8;k++){const t=.12+k*.8,p=pr[k%4];e.push(P(t,{pr:p,pasa:!!p}));if(p)e.push(V(t+p,{qt:.36}))}return{D:6.4,ev:e}},
 m2:()=>{const e=[];for(let k=0;k<6;k++){const t=.12+k*.76,p=k%3<2;e.push(P(t,{pr:.16,pasa:p}));if(p)e.push(V(t+.16,{m:"brd",qt:.4}))}return{D:4.56,ev:e}},
 b21:()=>{const e=[];for(let k=0;k<8;k++){const t=.12+k*.71,p=!(k%2);e.push(P(t,{pr:.18,pasa:p}));if(p)e.push(V(t+.18,{qt:.41}))}return{D:5.68,ev:e}},
 b3:()=>{const e=[];for(let k=0;k<7;k++)e.push(P(.1+k*.7114,{pasa:false}));for(let k=0;k<3;k++)e.push(V(.62+k*1.66,{m:"mp",qt:.44,a:.8}));return{D:4.98,ev:e.sort((a,b)=>a.t-b.t)}},
 brd:()=>sin(.84,6,{v:{m:"brd",qt:.4}}),bri:()=>sin(.84,6,{v:{m:"bri",qt:.42}}),wpw:()=>sin(.82,6,{pr:.1,v:{m:"wpw",qt:.4}}),
 mp:()=>{const e=[];for(let i=0;i<6;i++)e.push(V(.25+i*.857,{m:"mp",qt:.42,esp:1}));return{D:5.142,ev:e}},
 tv:()=>{const e=[];for(let i=0;i<14;i++)e.push(V(.05+i*.345,{m:"v",qt:.33,tv:1}));for(let k=0;k<6;k++)e.push(P(.2+k*.805,{pasa:false,dis:1}));return{D:4.83,ev:e.sort((a,b)=>a.t-b.t)}},
 tdp:()=>{const e=[P(.12,{pr:.16}),V(.28,{qt:.56,qtl:1})];for(let t=1.05;t<5.2;t+=.267)e.push(V(t,{m:Math.sin((t-1.05)*2.1+.5)>0?"v":"mp",qt:.24,oculta:1}));return{D:5.3,ev:e,tdp:1.05}},
 fv:()=>({D:5,ev:[],aur:"quieta",fv:1}),asi:()=>({D:5,ev:[],aur:"quieta",asi:1})};
const cache={};
function ritmo(id){return cache[id]??={id,...RIT[id]()}}
function calcula(id,oc){
  const R=ritmo(id),N=Math.round(R.D*SR),y=BASE.map(()=>new Float32Array(N));
  /* las curvas dan la vuelta: el final de la tira empalma con el comienzo */
  const g=(c,w,am,w2=w)=>{const i0=Math.ceil((c-4*w)*SR),i1=Math.floor((c+4*w2)*SR);for(let i=i0;i<=i1;i++){const u=i/SR-c,s=u<0?w:w2,v=Math.exp(-u*u/(2*s*s)),j=((i%N)+N)%N;for(let l=0;l<y.length;l++)y[l][j]+=v*am[l]}};
  const mes=(a,b,am,sa=.007,sb=.035)=>{for(let i=Math.floor((a-.06)*SR);i<(b+.2)*SR;i++){const u=i/SR,v=lis((u-a)/sa)*lis((b-u)/sb),j=((i%N)+N)%N;for(let l=0;l<y.length;l++)y[l][j]+=v*am[l]}};
  const por=(a,k)=>a.map(x=>x*k);
  for(const e of R.ev){
    if(e.k==="P"){if(!e.oculta)g(e.t+.045,.018,por(ONDAP[e.m],e.esc?.55:1));continue}
    if(e.oculta)continue;
    const q=QRS[e.m],a=e.a||1;for(const[c,w,am]of q.g)g(e.t+c/1000,w/1000,por(am,a));if(e.esp)g(e.t-.008,.0018,BASE.map((_,i)=>i===0?.5:i===1?-.8:-.6));
    if(q.st)mes(e.t+q.dur/1000,e.t+e.qt-.1,por(q.st,a),.014);
    const fin=e.t+e.qt,w=e.qtl?.06:Math.max(.028,.042*Math.min(1,e.qt/.36));g(fin-1.75*w,w*1.15,por(q.t,(e.qtl?1.25:1)*a),w*.8);
    if(oc){const s=OCL[oc].map(x=>x/10);mes(e.t+.08,fin-.09,s,.006,.034);g(fin-1.9*w,w*1.3,s.map(x=>x*.5),w)}
  }
  if(R.aur==="aa"){/* ondas F: bajada lenta y subida rápida, negativas en la cara inferior */const am=[.03,-.23,.13,.08,.03,-.02,-.04,-.05,.1,.08,-.04,-.04,-.03];for(let i=0;i<N;i++){const f=(i/SR/.2)%1,v=(f<.68?f/.68:1-(f-.68)/.32)-.5;for(let l=0;l<y.length;l++)y[l][i]+=v*am[l]*1.05}}
  if(R.aur==="fa"){const am=[.018,.03,.06,.04,.025,.02,.015,.015,.05,.04,.012,.01,.01];for(let i=0;i<N;i++){const u=2*Math.PI*i/N;for(let l=0;l<y.length;l++)y[l][i]+=am[l]*(Math.sin(u*26+l)+.7*Math.sin(u*31+2*l+1.3*Math.sin(u*3))+.45*Math.sin(u*37+.6*l))*.62}}
  if(R.tdp!==undefined){let f=0;const fase=[1.9,.5,3.4,3,2.4,1.5,1,.8,3.4,3.5,.8,.8,.8],am=[.7,1.05,.8,1.1,1.15,1.2,1.05,.85,.5,.4,.6,.45,.35];for(let i=Math.round(R.tdp*SR)-20;i<N;i++){const t=i/SR-R.tdp;f+=(3.75+.25*Math.sin(t*2.1))/SR;const s=Math.sin(2*Math.PI*f+.45*Math.sin(2*Math.PI*f))*lis((t-.03)/.02)*lis((R.D-R.tdp-.14-t)/.04);for(let l=0;l<y.length;l++)y[l][i]+=am[l]*(Math.sin(t*2.02+fase[l])+.1)*s}}
  if(R.fv){const c=[[17,.13,.4,0],[21,.16,2.1,1],[26,.12,4,2],[29,.1,1.2,0],[14,.1,5,1],[33,.07,3,2]],pr=[[1,0,0],[.5,.9,0],[-.6,.1,.8],[-.2,.2,1.1],[.2,.3,1],[.7,.4,.7],[.95,.4,.3],[1,.35,0],[-.7,0,.5],[-.7,0,.3],[.8,.3,-.3],[.6,.2,-.5],[.5,.2,-.5]];for(let i=0;i<N;i++){const u=2*Math.PI*i/N;for(const[k,a,p,e]of c){const v=2.9*a*(.6+.6*Math.sin(u*(1+e)+p))*Math.sin(u*k+p+1.2*Math.sin(u*(2+e)+p));for(let l=0;l<y.length;l++)y[l][i]+=v*pr[l][e]}}}
  if(R.asi)for(let i=0;i<N;i++){const u=2*Math.PI*i/N,v=.03*Math.sin(u+1)+.012*Math.sin(2*u);for(let l=0;l<y.length;l++)y[l][i]+=v*(1-.05*l)}
  return y}
const sen={};
function base(id,oc){return sen[id+"|"+(oc||"")]??=calcula(id,oc)}
const der={};
/* traza de una derivación: {y, D} */
function traza(id,l,oc){const k=id+"|"+l+"|"+(oc||"");if(der[k])return der[k];const b=base(id,oc),i=BASE.indexOf(l),n=b[0].length;let y;if(i>=0)y=b[i];else{y=new Float32Array(n);for(let j=0;j<n;j++)y[j]=deriva(q=>b[q][j],l)}return der[k]={y,D:n/SR,sr:SR}}
const en=(s,t)=>{const n=s.y.length;return s.y[((Math.round(t*SR)%n)+n)%n]};
/* vector medio del momento, en los ejes del corazón 3D: x a la izquierda, y arriba, z adelante */
function vector(id,t,oc){const v=l=>en(traza(id,l,oc),t);return[v("DI"),-v("aVF"),v("V2")*.45+v("V1")*.25]}
/* último latido de cada cámara antes del momento t */
function ultimo(id,k,t){const R=ritmo(id);let m=null;for(const e of R.ev)if(e.k===k&&e.t<=t)m=e;if(m)return{e:m,dt:t-m.t};for(const e of R.ev)if(e.k===k)m=e;return m?{e:m,dt:t+R.D-m.t}:null}
/* tramos con nombre, para pintar el trazado y las banderas */
function tramos(id){
  const R=ritmo(id),l=[];if(R.tdp!==undefined)l.push([R.tdp,R.D-.1,"QRS","Torsión de puntas"]);
  for(const e of R.ev){if(e.oculta)continue;
    if(e.k==="P"){if(!e.esc)l.push([e.t,e.t+.095,"P",e.lab||(e.dis?"P disociada":e.pasa?"Onda P":R.id==="b3"?"P sin relación":"P bloqueada"),e])}
    else{const q=e.t+QRS[e.m].dur/1000;l.push([e.t,q,"QRS",e.lab||(e.esp?"Espiga y QRS":"QRS"),e]);if(!e.tv&&!["fa","aa","tsv"].includes(R.id))l.push([e.t+e.qt-.17*Math.min(1,e.qt/.36)-(e.qtl?.08:0),e.t+e.qt+.02,"T","Onda T",e])}}
  return l.sort((a,b)=>a[0]-b[0])}
return{SR,DOCE,EXTRA,OCL,QRS,ritmo,traza,en,vector,ultimo,tramos,stDe,signo,RITMOS:Object.keys(RIT)}})();
