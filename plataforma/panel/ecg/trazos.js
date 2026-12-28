"use strict";
/* Trazados de ECG calculados (no son registros de pacientes). Tiempo en segundos, voltaje en milivoltios.
   Cada caso arma una lista de latidos; cada onda es una curva sumada sobre 8 segundos de señal. */
window.TRAZOS=(()=>{
const SR=500,DUR=8,N=SR*DUR;
/* forma normal por derivación: p, q, r, s, t en mV */
const NOR={
  DI:{p:.09,q:-.05,r:.75,s:-.08,t:.2},DII:{p:.14,q:-.06,r:1.05,s:-.16,t:.28},DIII:{p:.07,q:-.04,r:.5,s:-.1,t:.1},
  aVR:{p:-.11,q:0,r:-.85,s:.1,t:-.23},aVL:{p:.03,q:-.05,r:.35,s:-.06,t:.09},aVF:{p:.1,q:-.05,r:.75,s:-.12,t:.18},
  V1:{p:.06,q:0,r:.22,s:-.85,t:-.08},V2:{p:.08,q:0,r:.4,s:-1.15,t:.4},V3:{p:.08,q:0,r:.7,s:-.75,t:.42},V4:{p:.09,q:-.04,r:1.25,s:-.4,t:.4},V5:{p:.09,q:-.07,r:1.2,s:-.18,t:.32},V6:{p:.09,q:-.08,r:.95,s:-.06,t:.24},V8:{p:.05,q:-.06,r:.4,s:-.05,t:.12},V4R:{p:.05,q:0,r:.15,s:-.35,t:-.05}};
/* azar con semilla: el mismo caso da siempre el mismo trazado */
const azar=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const lis=x=>1/(1+Math.exp(-x));
function lienzo(){
  const y=new Float32Array(N),marcas=[],R=[];
  const g=(c,w,a,w2=w)=>{const i0=Math.max(0,Math.ceil((c-4*w)*SR)),i1=Math.min(N-1,Math.floor((c+4*w2)*SR));for(let i=i0;i<=i1;i++){const d=(i/SR-c)/(i/SR<c?w:w2);y[i]+=a*Math.exp(-d*d/2)}};
  /* meseta: sube en a, baja en b */
  const mes=(a,b,h,sa=.008,sb=.035)=>{const i0=Math.max(0,Math.floor((a-.1)*SR)),i1=Math.min(N-1,Math.ceil((b+.25)*SR));for(let i=i0;i<=i1;i++){const t=i/SR;y[i]+=h*lis((t-a)/sa)*lis((b-t)/sb)}};
  const m=(ini,fin,n)=>{if(fin>0&&ini<DUR)marcas.push([ini,fin,n])};
  return{y,marcas,R,g,mes,m}}
/* onda P: ini es donde empieza; dura unos 90 ms */
function P(L,ini,a,forma=""){
  if(forma==="bif"){L.g(ini+.03,.013,a);L.g(ini+.07,.013,a*.9)}else if(forma==="dif"){L.g(ini+.03,.013,a);L.g(ini+.068,.014,-a*.8)}
  else if(forma==="mit"){L.g(ini+.035,.017,a);L.g(ini+.095,.018,a*1.05);return L.m(ini,ini+.13,"P")}
  else if(forma==="mitv"){L.g(ini+.03,.013,a);L.g(ini+.09,.02,-a*1.7);return L.m(ini,ini+.13,"P")}
  else L.g(ini+.045,.018,a);
  L.m(ini,ini+.09,"P")}
/* QRS angosto y T. r0 es el pico de la R; el QRS empieza 35 ms antes */
function V(L,r0,d,o={}){
  const qt=o.qt||.38,q0=r0-.035,fin=q0+qt,an=o.an||1;
  if(d.q)L.g(r0-.024*an,.006*an,d.q);L.g(r0,.0095*an,d.r);if(d.s)L.g(r0+(Math.abs(d.s)>.5?.026:.023)*an,(Math.abs(d.s)>.5?.0105:.0075)*an,d.s);
  if(d.st)L.mes(r0+.04,fin-.1,d.st,.007,.04);
  const w=o.tw||.042;if(d.t)L.g(fin-2.1*w*.8,w*1.15,d.t,w*.8);
  if(d.x)for(const[c,w,a]of d.x)L.g(r0+c,w,a);
  L.R.push(r0);L.m(q0,q0+(o.dq||.08),"QRS");if(o.marcaT!==false)L.m(fin-4.3*w*.8,fin,"T")}
/* QRS que nace en el ventrículo: ancho, con la T al revés */
function W(L,r0,a=1.5,o={}){
  const w=o.w||.034;a*=.74;L.g(r0-.02,w*.8,a*.55);L.g(r0+.022,w,a);L.g(r0+.1,.026,-a*.3);
  if(o.t!==0)L.g(r0+.3,.062,-(o.t??a*.34),.05);
  L.R.push(r0);L.m(r0-.075,r0+.095,"QRS");if(o.t!==0)L.m(r0+.17,r0+.4,"T")}
const qtDe=rr=>Math.min(.44,.395*Math.sqrt(rr));
/* latido sinusal completo */
const lat=(L,d,r,rr,o={})=>{const pr=o.pr||.16;P(L,r-.035-pr,d.p*(o.p??1),o.forma||d.pf);V(L,r,d,{qt:qtDe(rr),...o})};
const regular=(L,d,fc,o)=>{const rr=60/fc;for(let r=.42;r<DUR+rr;r+=rr)lat(L,d,r,rr,o)};
const con=(id,l)=>({...NOR[l],...(id?.[l]||{})});

const F={
  rsn:(L,d)=>regular(L,d,72),
  asr:(L,d)=>{let r=.4;while(r<DUR+1){const rr=.88-.2*Math.cos(2*Math.PI*r/4);lat(L,d,r,rr);r+=rr}},
  bs:(L,d)=>regular(L,d,44),
  ts:(L,d)=>regular(L,d,128,{pr:.13,qt:.29,tw:.034}),
  ps:(L,d)=>{for(const r of[.42,1.24,2.06,2.88,5.86,6.68,7.5])lat(L,d,r,.82);L.m(3.25,5.62,"Sin P ni QRS")},
  ea:(L,d)=>{let r=.42;for(let k=0;r<DUR+1;k++){if(k%5===3){P(L,r-.17,d.p*1.15,"dif");L.marcas[L.marcas.length-1][2]="P′";V(L,r,d,{qt:.35});r+=.96}else{lat(L,d,r,.84);r+=k%5===2?.54:.84}}},
  ev:(L,d)=>{for(let k=0,r=.42;r<DUR+1;k++,r+=.84){if(k%4===2){P(L,r-.195,d.p);L.marcas.pop();W(L,r-.34,1.5)}else lat(L,d,r,.84)}},
  big:(L,d)=>{for(let r=.42;r<DUR+1;r+=1.6){lat(L,d,r,.8);W(L,r+.5,1.45)}},
  tri:(L,d)=>{for(let r=.42;r<DUR+1;r+=2.4){lat(L,d,r,.8);lat(L,d,r+.8,.8);W(L,r+1.3,1.45)}},
  fa:(L,d)=>{const z=azar(41);onditas(L,.042,z);let r=.3;const rr=[.52,.78,.61,.94,.49,.7,.56,1.02,.6,.83,.51,.74,.66,.9];for(let k=0;r<DUR+1;k++){V(L,r,{...d,r:d.r*(.92+z()*.16)},{qt:.33,marcaT:false});r+=rr[k%rr.length]}},
  aa:(L,d)=>{sierra(L,.2,.24);for(let r=.45;r<DUR+1;r+=.8)V(L,r,{...d,t:.07},{qt:.36,marcaT:false})},
  tsv:(L,d)=>{for(let r=.2;r<DUR+1;r+=1/3)V(L,r,{...d,r:.95,s:-.26,t:.2,st:-.05},{qt:.255,tw:.03})},
  tam:(L,d)=>{const rr=[.5,.62,.44,.55,.68,.47,.58,.42,.64],pf=[[1.2,"",.15],[1.3,"dif",.12],[-1,"",.13],[1.1,"bif",.19]];let r=.4;for(let k=0;r<DUR+1;k++){const[a,f,pr]=pf[(k*3+(k>>2))%4];P(L,r-.035-pr,.13*a,f);V(L,r,{...d,t:.16},{qt:.29,tw:.03});r+=rr[k%rr.length]}},
  uni:(L,d)=>{for(let r=.6;r<DUR+1;r+=1.25)V(L,r,d,{qt:.41})},
  b1:(L,d)=>regular(L,d,68,{pr:.3}),
  m1:(L,d)=>{const pp=.8,pr=[.18,.29,.35,0];for(let k=0,t=.2;t<DUR+1;k++,t+=pp){P(L,t,d.p);if(pr[k%4])V(L,t+pr[k%4]+.035,d,{qt:.36});else L.marcas[L.marcas.length-1][2]="P sola"}},
  m2:(L,d)=>{for(let k=0,t=.2;t<DUR+1;k++,t+=.76){P(L,t,d.p);if([1,1,0,1,1,1,0][k%7])V(L,t+.16+.045,{...d,q:0,r:.9,s:-.42,t:.22},{qt:.4,an:1.55,dq:.13});else L.marcas[L.marcas.length-1][2]="P sola"}},
  b3:(L,d)=>{for(let t=.1;t<DUR+1;t+=.68)P(L,t,d.p);for(let r=.72;r<DUR+1;r+=1.66)W(L,r,1.1,{w:.03})},
  tv:(L,d)=>{for(let r=.15;r<DUR+1;r+=.345){L.g(r,.052,1.1);L.g(r+.155,.058,-.62);L.R.push(r);L.m(r-.085,r+.085,"QRS")}for(let t=.3;t<DUR;t+=.83)L.g(t,.018,.09)},
  tdp:(L,d)=>{for(const r of[.42,1.4]){P(L,r-.195,d.p);V(L,r,{...d,t:.3},{qt:.56,tw:.062})}W(L,1.98,1.4,{t:0});L.m(2.2,DUR,"Torsión de puntas");
    let f=0;for(let i=Math.round(2.12*SR);i<N;i++){const t=i/SR-2.12;f+=(3.75+.25*Math.sin(t*2.1))/SR;const e=Math.sin(2*Math.PI*t/3.1+.5);L.y[i]+=(1.05*e+.12)*Math.sin(2*Math.PI*f+.45*Math.sin(2*Math.PI*f))*lis((t-.1)/.04)}for(let t=2.35;t<DUR;t+=.267)L.R.push(t)},
  fv:(L)=>{const z=azar(7),c=[...Array(9)].map(()=>[3.2+z()*4.2,z()*6.3,.05+z()*.12,.12+z()*.35,z()*6.3]);for(let i=0;i<N;i++){const t=i/SR;let v=0;for(const[f,p,a,m,q]of c)v+=a*(.55+.6*Math.sin(2*Math.PI*m*t+q))*Math.sin(2*Math.PI*f*t+p+1.2*Math.sin(2*Math.PI*m*t*.8+q));L.y[i]+=v*1.15}},
  asi:(L)=>{for(let i=0;i<N;i++){const t=i/SR;L.y[i]+=.035*Math.sin(2*Math.PI*.21*t+1)+.02*Math.sin(2*Math.PI*.47*t)}},
  riva:(L)=>{for(let r=.35;r<DUR+1;r+=.78)W(L,r,1.2,{w:.036})},
  brd:(L,d,l)=>{for(let r=.42;r<DUR+1;r+=.84){P(L,r-.195,d.p);
    if(l==="V1"){L.g(r-.006,.0095,.3);L.g(r+.022,.0095,-.45);L.g(r+.066,.0165,.95);L.g(r+.255,.055,-.28,.04)}
    else{const c=NOR[l];if(c.q)L.g(r-.024,.006,c.q);L.g(r,.011,c.r);L.g(r+.058,.021,-.4);L.g(r+.265,.05,c.t,.037)}
    L.R.push(r);L.m(r-.035,r+.105,"QRS");L.m(r+.14,r+.35,"T")}},
  bri:(L,d,l)=>{for(let r=.42;r<DUR+1;r+=.84){P(L,r-.195,d.p);
    if(l==="V1"){L.g(r-.022,.007,.1);L.g(r+.03,.03,-1.3);L.mes(r+.1,r+.24,.2,.014);L.g(r+.265,.055,.42,.042)}
    else{L.g(r-.002,.02,.85);L.g(r+.055,.022,.92);L.mes(r+.11,r+.24,-.12,.014);L.g(r+.28,.05,-.34,.036)}
    L.R.push(r+.02);L.m(r-.045,r+.105,"QRS");L.m(r+.16,r+.37,"T")}},
  wpw:(L,d,l)=>{for(let r=.42;r<DUR+1;r+=.82){P(L,r-.055-.1,d.p);const a=l==="V1"?.75:1.05;L.g(r-.014,.0215,a*.46);L.g(r+.016,.0125,a*.95);L.g(r+.045,.01,-.14);L.g(r+.265,.052,l==="V1"?-.24:-.12,.04);L.R.push(r+.014);L.m(r-.065,r-.01,"Delta");L.m(r-.01,r+.065,"QRS");L.m(r+.13,r+.36,"T")}},
  mp:(L)=>{for(let r=.45;r<DUR+1;r+=.857)marca(L,r)},
  ii:(L,d)=>regular(L,d,76,{tw:.052}),ia:(L,d)=>regular(L,d,84,{tw:.052}),isq:(L,d)=>regular(L,d,88),
  per:(L,d)=>{regular(L,d,92,{tw:.045});/* el PR se desplaza al revés que el ST */for(let r=.42;r<DUR+1;r+=60/92)L.mes(r-.105,r-.035,d.pd||0,.006,.004)},
  hk:(L,d)=>regular(L,d,70,{p:.4,pr:.21,an:1.35,dq:.12,tw:.032,qt:.37}),
  lk:(L,d,l)=>{const u={DII:.16,V3:.24}[l];for(let r=.42;r<DUR+1;r+=.86){lat(L,d,r,.86,{qt:.38});L.g(r+.455,.045,u);L.m(r+.37,r+.55,"U")}},
  qt:(L,d)=>regular(L,d,62,{qt:.56,tw:.052}),
  /* ritmo */
  bsa:(L,d)=>{for(let k=0;k<11;k++)if(k!==3&&k!==8)lat(L,d,.42+k*.84,.84);for(const k of[3,8])L.m(k*.84+.24,k*.84+.6,"Falta P-QRS")},
  tb:(L,d)=>{const z=azar(9);onditas(L,.042,z,3.1);for(const r of[.2,.63,.98,1.47,1.82,2.3,2.62,3.02])V(L,r,d,{qt:.3,marcaT:false});L.m(3.45,5.7,"Pausa");for(const r of[5.95,7.25])lat(L,d,r,1.2)},
  rab:(L,d)=>regular(L,{...d,p:-.12},66,{pr:.13}),
  mig:(L,d)=>{const f=[[1,"",.16],[.6,"",.15],[.5,"bif",.14],[-.8,"",.12],[-.8,"",.12],[.5,"bif",.14]];for(let k=0,r=.42;r<DUR+1;k++,r+=.8+.03*(k%3)){const[a,o,pr]=f[k%6];P(L,r-.035-pr,d.p*a,o);V(L,r,d,{qt:.36})}},
  eab:(L,d)=>{for(let k=0,r=.42;r<DUR+1;k++){lat(L,d,r,.86);if(k%4===2){P(L,r+.31,d.p*1.2,"dif");L.marcas[L.marcas.length-1][2]="P′ sola";r+=1.36}else r+=.86}},
  eu:(L,d)=>{for(let k=0,r=.42;r<DUR+1;k++){if(k%5===3){V(L,r,{...d,x:[[.1,.014,-.12]]},{qt:.35});r+=1.1}else{lat(L,d,r,.84);r+=k%5===2?.52:.84}}},
  pol:(L,d)=>{for(let k=0,r=.42;r<DUR+1;k++,r+=.84){if(k%3===2)W(L,r-.33,k%2?-1.35:1.5,{w:k%2?.04:.034});else lat(L,d,r,.84)}},
  dup:(L,d)=>{for(let r=.42;r<DUR+1;r+=3.36){lat(L,d,r,.84);lat(L,d,r+.84,.84);W(L,r+1.32,1.45);W(L,r+1.74,1.35);lat(L,d,r+2.52,.84)}},
  tvns:(L,d)=>{for(const r of[.42,1.24])lat(L,d,r,.82);for(let k=0;k<6;k++)W(L,1.72+k*.36,1.4+.1*(k%2));for(const r of[4.4,5.22,6.04,6.86,7.68])lat(L,d,r,.82);L.m(1.62,3.62,"TV de 6 latidos")},
  far:(L,d)=>{const z=azar(23),rr=[.38,.46,.33,.52,.36,.41,.31,.49,.43,.35,.55];onditas(L,.035,z);for(let k=0,r=.2;r<DUR+1;r+=rr[k++%11])V(L,r,{...d,r:d.r*(.92+z()*.16),t:.16},{qt:.27,tw:.032,marcaT:false})},
  aa2:(L,d)=>{sierra(L,.2,.22);for(let r=.25;r<DUR+1;r+=.4)V(L,r,{...d,t:.05},{qt:.28,marcaT:false})},
  ta:(L,d)=>regular(L,{...d,p:-.13,t:.18},150,{pr:.13,qt:.27,tw:.03}),
  tav:(L,d)=>{for(let r=.2;r<DUR+1;r+=60/190){V(L,r,{...d,r:.95,t:.2,st:-.05},{qt:.26,tw:.028,marcaT:false});L.g(r+.115,.013,-.17);L.m(r+.08,r+.15,"P′")}},
  fap:(L)=>{const rr=[.25,.38,.22,.46,.27,.33,.21,.41,.24,.52,.29,.23,.36];for(let k=0,r=.25;r<DUR+1;r+=rr[k++%13]){const n=k%7===4,a=[1.25,1.1,1.35][k%3];if(n){L.g(r,.0095,1);L.g(r+.023,.008,-.2)}else{L.g(r-.03,.024,a*.5);L.g(r+.012,.021,a);L.g(r+.115,.035,-.35)}L.R.push(r);L.m(r-(n?.03:.08),r+(n?.04:.06),"QRS")}},
  b21:(L,d)=>{for(let k=0,t=.15;t<DUR+1;k++,t+=.71){P(L,t,d.p);if(k%2)L.marcas[L.marcas.length-1][2]="P sola";else V(L,t+.215,d,{qt:.41})}},
  bav:(L,d)=>{for(let k=0,t=.15;t<DUR+1;k++,t+=.65){P(L,t,d.p);if(k%3)L.marcas[L.marcas.length-1][2]="P sola";else V(L,t+.215,{...d,q:0,r:.9,s:-.4,t:.22},{qt:.44,an:1.5,dq:.13})}},
  fab:(L,d)=>{onditas(L,.042,azar(77));for(let r=.6;r<DUR+1;r+=1.43)V(L,r,d,{qt:.42,marcaT:false})},
  alv:(L)=>{for(let i=0;i<N;i++)L.y[i]+=1.15*Math.sin(2*Math.PI*4.6*i/SR);for(let t=.054;t<DUR;t+=1/4.6)L.R.push(t)},
  fvf:(L)=>{const z=azar(31),c=[...Array(7)].map(()=>[3.6+z()*4,z()*6.3,z()*6.3]);for(let i=0;i<N;i++){const t=i/SR;for(const[f,p,q]of c)L.y[i]+=.042*(.6+.6*Math.sin(t*1.3+q))*Math.sin(2*Math.PI*f*t+p)}},
  riv:(L)=>{for(let r=.7;r<DUR+1;r+=60/34)W(L,r,1.35,{w:.042})},
  tvb:(L)=>{for(let k=0,r=.2;r<DUR+1;k++,r+=.4)W(L,r,k%2?-1.35:1.35,{w:.03,t:k%2?-.22:.22})},
  /* conducción */
  hai:(L,d)=>regular(L,d,72),hpi:(L,d)=>regular(L,d,72),brdi:(L,d)=>regular(L,d,72,{dq:.11}),bif:(L,d)=>regular(L,d,72,{dq:.14}),
  mpd:(L,d)=>{for(let r=.5;r<DUR+1;r+=.857){espiga(L,r-.275);P(L,r-.265,d.p);marca(L,r)}},
  mpc:(L)=>{for(let k=0,r=.45;r<DUR+1;k++,r+=.857){if([0,0,1,0,1,1,0][k%7]){espiga(L,r-.085);L.marcas[L.marcas.length-1][2]="Sin captura"}else marca(L,r)}},
  /* cavidades y miocardio */
  hvi:(L,d)=>regular(L,d,74,{an:1.12,dq:.1}),hvd:(L,d)=>regular(L,d,82),ad:(L,d)=>regular(L,d,86),ai:(L,d)=>regular(L,d,70,{pr:.19}),bia:(L,d)=>regular(L,d,72,{pr:.18}),mch:(L,d)=>regular(L,d,70),api:(L,d)=>regular(L,d,66,{tw:.056}),ami:(L,d)=>regular(L,d,78),tak:(L,d)=>regular(L,d,76,{qt:.47,tw:.06}),arv:(L,d)=>regular(L,d,68,{dq:.12}),
  /* isquemia */
  evo:(L,d)=>regular(L,d,80,{tw:.05,dq:.09}),
  hip:(L,d)=>regular(L,d,80,{tw:.058}),il:(L,d)=>regular(L,d,82,{tw:.05}),ip:(L,d)=>regular(L,d,78),iv:(L,d)=>regular(L,d,64,{tw:.05}),wel:(L,d)=>regular(L,d,68,{tw:.046}),dew:(L,d)=>regular(L,d,86,{tw:.056}),ant:(L,d)=>regular(L,d,70,{dq:.1}),ane:(L,d)=>regular(L,d,74,{dq:.1}),tin:(L,d)=>regular(L,d,76,{tw:.045}),
  sga:(L,d,l)=>{for(let r=.42;r<DUR+1;r+=.8){P(L,r-.195,d.p);if(l==="V2"){L.g(r-.022,.007,.1);L.g(r+.03,.03,-1.2);L.mes(r+.1,r+.24,-.2,.014);L.g(r+.27,.05,.1,.04)}else{L.g(r-.002,.02,.8);L.g(r+.055,.022,.8);L.mes(r+.1,r+.25,.26,.014);L.g(r+.275,.05,.3,.04)}L.R.push(r+.02);L.m(r-.045,r+.105,"QRS");L.m(r+.16,r+.37,"T")}},
  der:(L,d)=>{for(let k=0,r=.4;r<DUR+1;k++,r+=60/112){const f=k%2?.42:1;lat(L,{...d,q:d.q*f,r:d.r*f,s:d.s*f,t:d.t*(k%2?.7:1)},r,60/112,{pr:.13,qt:.29,tw:.033})}},
  rp:(L,d)=>regular(L,d,60,{tw:.048}),
  /* canales y electrolitos */
  bru:(L,d)=>regular(L,d,72),br2:(L,d)=>regular(L,d,72),qtc:(L,d)=>regular(L,d,64,{qt:.29,tw:.031}),
  hkg:(L)=>{const f=1.15;for(let i=0;i<N;i++){const a=2*Math.PI*f*i/SR;L.y[i]+=.85*Math.sin(a+.55*Math.sin(a))}for(let t=.16;t<DUR;t+=1/f)L.R.push(t)},
  hca:(L,d)=>regular(L,d,70,{qt:.3,tw:.034}),hoc:(L,d)=>regular(L,d,68,{qt:.51,tw:.035}),
  /* fármacos y otras */
  dig:(L,d)=>regular(L,d,62,{pr:.21,qt:.35,tw:.032}),tca:(L,d)=>regular(L,d,118,{pr:.18,qt:.34,an:1.35,dq:.13,tw:.034}),tep:(L,d)=>regular(L,d,112,{pr:.14,qt:.31,tw:.036}),
  hit:(L,d)=>{regular(L,d,42,{pr:.2,qt:.54,tw:.05,dq:.12});temblor(L,.018,9)},hsa:(L,d)=>regular(L,d,58,{qt:.58,tw:.072}),epo:(L,d)=>regular(L,d,94,{qt:.32,tw:.036}),mix:(L,d)=>regular(L,d,48),dex:(L,d)=>regular(L,d,72),inv:(L,d)=>regular(L,d,72),
  tem:(L,d)=>{regular(L,d,76);temblor(L,.085,5.2)}};
function espiga(L,t){const i=Math.round(t*SR);for(let k=0;k<3;k++)if(i+k>=0&&i+k<N)L.y[i+k]+=[.9,.9,.3][k];L.m(t-.012,t+.013,"Espiga")}
function marca(L,r){espiga(L,r-.085);L.g(r-.03,.022,-.35);L.g(r+.02,.032,-.85);L.g(r+.28,.06,.5,.048);L.R.push(r);L.m(r-.07,r+.09,"QRS");L.m(r+.14,r+.38,"T")}
function sierra(L,c,a){for(let i=0;i<N;i++){const f=((i/SR+.06)%c)/c;L.y[i]+=a*(f<.7?.5-f/.7:-.5+(f-.7)/.3)}suave(L.y,9);for(let t=.14;t<DUR;t+=c)L.m(t-.04,t+.04,"F")}
function temblor(L,a,f){const z=azar(5),p=z()*6;for(let i=0;i<N;i++){const t=i/SR;L.y[i]+=a*(1+.4*Math.sin(t*1.7))*Math.sin(2*Math.PI*f*t+p+.9*Math.sin(t*3.1))+a*.35*Math.sin(2*Math.PI*f*2.3*t)}}
/* lo que cambia respecto de lo normal, por derivación */
const D={
  ii:{DII:{r:.8,s:-.04,st:.24,t:.36},DIII:{q:-.14,r:.6,s:0,st:.34,t:.42},aVL:{r:.4,st:-.17,t:-.2}},
  ia:{V2:{r:.2,s:-.55,st:.36,t:.62},V4:{q:-.12,r:.75,s:-.1,st:.32,t:.55},DIII:{st:-.1,t:-.04}},
  isq:{V4:{st:-.22,t:.12},V5:{st:-.24,t:.08},aVR:{st:.16,t:-.05}},
  per:{DII:{st:.14,t:.3,pd:-.08},V5:{st:.15,t:.36,pd:-.07},aVR:{st:-.12,t:-.24,pd:.08}},
  hk:{DII:{t:.6,s:-.28,r:.85},V3:{t:1.15,s:-.8}},lk:{DII:{t:.06,st:-.06},V3:{t:.1,st:-.09}},
  qt:{DII:{t:.27},V5:{t:.32}},
  hai:{DI:{q:-.11,r:.85,s:0},DII:{q:0,r:.28,s:-.62,t:.22},DIII:{q:0,r:.2,s:-.95,t:.14}},
  hpi:{DI:{q:0,r:.25,s:-.7,t:.15},DII:{q:-.08,r:.75,s:-.05},DIII:{q:-.13,r:1.2,s:0,t:.14}},
  brdi:{V1:{r:.24,s:-.5,x:[[.058,.0095,.38]],t:-.12},V6:{x:[[.048,.012,-.2]]}},
  bif:{V1:{r:.28,s:-.45,x:[[.068,.0165,.9]],t:-.26},DI:{q:-.1,r:.8,s:0,x:[[.06,.02,-.3]]},DII:{q:0,r:.25,s:-.65,x:[[.065,.018,-.18]]}},
  hvi:{V1:{r:.12,s:-1.62,st:.09,t:.3},V5:{q:-.1,r:1.92,s:-.05,st:-.12,t:-.3}},
  hvd:{V1:{q:-.03,r:1.05,s:-.2,st:-.06,t:-.25},V6:{r:.45,s:-.62,t:.15}},
  ad:{DII:{p:.31},V1:{p:.2}},ai:{DII:{p:.12,pf:"mit"},V1:{p:.07,pf:"mitv"}},
  bia:{DII:{p:.27,pf:"mit"},V1:{p:.17,pf:"mitv"}},
  evo:{V2:{q:0,r:0,s:0,x:[[0,.017,-.95]],st:.16,t:-.4},V3:{q:0,r:0,s:0,x:[[0,.017,-.8]],st:.17,t:-.46},V4:{q:0,r:.55,s:0,x:[[-.026,.0125,-.42]],st:.1,t:-.36}},
  mch:{DI:{q:-.32,r:1,s:0,t:-.15},V5:{q:-.36,r:1.8,st:-.07,t:-.3}},
  api:{V4:{r:1.75,s:-.2,st:-.08,t:-1.1},V5:{r:1.6,s:-.05,st:-.07,t:-.85}},
  ami:{DII:{p:.09,q:-.03,r:.26,s:-.07,t:.06},V2:{q:0,r:0,s:0,x:[[0,.016,-.8]],t:.14}},
  tak:{V3:{r:.6,s:-.4,st:.05,t:-.65},V4:{r:.95,s:-.2,st:.04,t:-.75}},
  arv:{V1:{r:.2,s:-.6,t:-.24,x:[[.088,.006,.085],[.102,.005,-.05]]},V2:{r:.3,s:-.75,t:-.36,x:[[.09,.006,.09],[.104,.005,-.05]]}},
  hip:{V2:{s:-.85,st:.06,t:1.15},V3:{s:-.5,st:.07,t:1.3}},
  il:{DI:{st:.17,t:.32,s:0},aVL:{q:-.09,r:.4,s:0,st:.22,t:.34},DIII:{r:.45,st:-.18,t:-.14}},
  ip:{V2:{r:.95,s:-.4,st:-.2,t:.42},V8:{q:-.12,st:.11,t:.18}},
  iv:{V1:{st:.15,t:.14},V4R:{s:-.25,st:.17,t:.2},DIII:{q:-.13,r:.6,s:0,st:.34,t:.42}},
  wel:{V2:{r:.35,s:-1,t:0,x:[[.2,.038,.24],[.305,.036,-.3]]},V3:{r:.65,s:-.7,t:-.62}},
  dew:{V3:{r:.65,s:-.35,st:-.26,t:1.15},aVR:{st:.08}},
  ant:{DIII:{p:.08,q:0,r:.4,s:0,x:[[-.026,.0125,-.42]],t:-.12},aVF:{q:0,r:.5,s:0,x:[[-.026,.0125,-.4]],t:.06}},
  ane:{V2:{q:0,r:0,s:0,x:[[0,.018,-.95]],st:.2,t:.12},V3:{q:0,r:0,s:0,x:[[0,.019,-.85]],st:.22,t:.12}},
  tin:{V4:{st:-.03,t:-.42},V5:{st:-.03,t:-.36}},
  der:{DII:{p:.09,r:.6,s:-.1,t:.14},V3:{p:.06,r:.55,s:-.6,t:.22}},
  rp:{DII:{s:0,x:[[.046,.007,.12]],st:.09,t:.4},V4:{s:-.1,x:[[.05,.007,.17]],st:.17,t:.75}},
  bru:{V1:{r:.18,s:-.3,t:0,x:[[.062,.02,.3],[.13,.045,.15],[.27,.045,-.2]]},V2:{r:.25,s:-.35,t:0,x:[[.062,.021,.42],[.135,.05,.24],[.28,.046,-.3]]}},
  br2:{V1:{r:.18,s:-.45,t:.05,x:[[.066,.013,.16]]},V2:{r:.28,s:-.6,x:[[.068,.015,.34]],st:.15,t:.32}},
  qtc:{DII:{t:.55},V3:{t:.95}},hca:{DII:{t:.28},V3:{t:.4}},hoc:{DII:{t:.24},V3:{t:.36}},
  dig:{DII:{t:.1,x:[[.13,.05,-.17]]},V5:{t:.1,x:[[.13,.05,-.25]]}},
  tca:{DI:{r:.6,s:0,x:[[.062,.018,-.4]],t:.15},aVR:{q:0,r:-.6,s:0,x:[[.062,.017,.48]],t:-.15}},
  tep:{DI:{s:-.38,t:.12},DIII:{q:-.24,r:.5,s:0,t:-.17},V2:{s:-.8,t:-.34}},
  hit:{DII:{x:[[.064,.014,.36]],t:.2},V4:{s:-.15,x:[[.064,.015,.62]],t:.25}},
  hsa:{DII:{t:-.45},V4:{s:-.2,t:-1.05}},
  epo:{DII:{p:.27,r:.45,s:-.2,t:.1},DI:{p:.02,q:0,r:.17,s:-.12,t:.04},V6:{r:.35,s:-.42,t:.1}},
  mix:{DII:{p:.05,q:-.02,r:.3,s:-.05,t:.03},V5:{p:.04,q:-.03,r:.45,s:-.08,t:-.04}},
  dex:{DI:{p:-.09,q:.05,r:-.75,s:.08,t:-.2},V1:{r:.45,s:-.5},V6:{p:.03,q:0,r:.1,s:-.2,t:.03}},
  inv:{DI:{p:-.09,q:.05,r:-.75,s:.08,t:-.2},aVR:{p:.03,q:-.05,r:.35,s:-.06,t:.09}}};
/* derivaciones que se muestran; las demás llevan solo DII */
const DER={brd:["V1","V6"],bri:["V1","V6"],wpw:["DII","V1"],ii:["DII","DIII","aVL"],ia:["V2","V4","DIII"],isq:["V4","V5","aVR"],per:["DII","V5","aVR"],hk:["DII","V3"],lk:["DII","V3"],qt:["DII","V5"],
  hai:["DI","DII","DIII"],hpi:["DI","DII","DIII"],brdi:["V1","V6"],bif:["V1","DI","DII"],hvi:["V1","V5"],hvd:["V1","V6"],ad:["DII","V1"],ai:["DII","V1"],bia:["DII","V1"],evo:["V2","V3","V4"],mch:["DI","V5"],api:["V4","V5"],ami:["DII","V2"],tak:["V3","V4"],arv:["V1","V2"],
  hip:["V2","V3"],il:["DI","aVL","DIII"],ip:["V2","V8"],iv:["V1","V4R","DIII"],wel:["V2","V3"],dew:["V3","aVR"],ant:["DIII","aVF"],ane:["V2","V3"],tin:["V4","V5"],sga:["V2","V6"],der:["DII","V3"],rp:["DII","V4"],
  bru:["V1","V2"],br2:["V1","V2"],qtc:["DII","V3"],hca:["DII","V3"],hoc:["DII","V3"],dig:["DII","V5"],tca:["DI","aVR"],tep:["DI","DIII","V2"],hit:["DII","V4"],hsa:["DII","V4"],epo:["DII","DI","V6"],mix:["DII","V5"],dex:["DI","V1","V6"],inv:["DI","aVR","V6"]};
function onditas(L,a,z,fin=99){const c=[[5.6,1],[6.7,.8],[7.9,.6]].map(([f,k])=>[f,k,z()*6]);for(let i=0;i<N;i++){const t=i/SR;let v=0;for(const[f,k,p]of c)v+=k*Math.sin(2*Math.PI*f*t+p+Math.sin(t*2.3+p));L.y[i]+=a*v*lis((fin-t)/.05)}}
function suave(y,n){const c=y.slice(),h=n>>1;for(let i=0;i<N;i++){let s=0,k=0;for(let j=-h;j<=h;j++)if(i+j>=0&&i+j<N){s+=c[i+j];k++}y[i]=s/k}}
const caja=new Map();
/* id del caso + derivación → {y, sr, dur, marcas:[ini,fin,nombre], R:[picos]} */
function traza(id,l){
  const k=id+l;if(caja.has(k))return caja.get(k);
  const L=lienzo();F[id](L,con(D[id],l),l);const z=azar(k.length*77+k.charCodeAt(0));
  let b=0;for(let i=0;i<N;i++){b=b*.9+(z()-.5)*.012;L.y[i]+=b+.012*Math.sin(2*Math.PI*.25*i/SR)}
  const o={y:L.y,sr:SR,dur:DUR,marcas:L.marcas.sort((a,b)=>a[0]-b[0]),R:L.R.filter(r=>r>=0&&r<DUR).sort((a,b)=>a-b)};caja.set(k,o);return o}
/* un latido suelto de DII con los cambios pedidos, para los dibujos de la teoría */
function forma(o={}){
  const L=lienzo(),r=.5,d={...NOR.DII,...o,x:[]},op={};for(const k of["pr","qt","tw","an"])if(o[k]!=null)op[k]=o[k];
  if(o.wpw){P(L,r-.155,d.p);L.g(r-.014,.0215,.48);L.g(r+.016,.0125,1);L.g(r+.045,.01,-.14);L.g(r+.265,.052,-.14,.04)}
  else{
    if(o.aq){d.x.push([-.026,.0125,d.q]);d.q=0}if(o.qs)d.x.push([0,.019,o.qs]);if(o.j)d.x.push([.046,.007,o.j]);if(o.cub)d.x.push([.13,.05,o.cub]);
    lat(L,d,r,.85,op);if(o.pd)L.mes(r-.105,r-.035,o.pd,.006,.004);if(o.u)L.g(r+.45,.04,o.u)}
  return{y:L.y,sr:SR}}
return{forma,traza:(id,l)=>traza(id.split("@")[0],l),der:id=>DER[id.split("@").pop()]||["DII"],CASOS:Object.keys(F),SR,DUR}})();
