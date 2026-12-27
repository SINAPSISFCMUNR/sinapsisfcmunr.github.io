"use strict";
/* Sonidos de la auscultación. No son grabaciones: se calculan acá, con los tiempos, los tonos y las formas que describe la semiología.
   suena(id, punto, {fc, memb}) devuelve {y, sr, dur, marcas, zonas}. y es un bucle: el final empalma con el principio. */
const SONIDOS=(()=>{
const SR=22050,PI2=Math.PI*2;
const dado=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lim=(x,a,b)=>x<a?a:x>b?b:x,esc01=(x,a,b)=>{x=lim((x-a)/(b-a),0,1);return x*x*(3-2*x)};
/* filtro de segundo orden */
function filtro(y,tipo,f,q=.707){
  const w=PI2*f/SR,c=Math.cos(w),al=Math.sin(w)/(2*q),a0=1+al;let b0,b1,b2;
  if(tipo==="bajo"){b0=(1-c)/2;b1=1-c;b2=b0}else if(tipo==="alto"){b0=(1+c)/2;b1=-1-c;b2=b0}else{b0=al;b1=0;b2=-al}
  b0/=a0;b1/=a0;b2/=a0;const a1=-2*c/a0,a2=(1-al)/a0;let x1=0,x2=0,y1=0,y2=0;
  /* dos vueltas: la primera deja el filtro como si el bucle ya viniera sonando */
  const n=y.length,s=new Float32Array(n);for(let v=0;v<2;v++)for(let i=0;i<n;i++){const x=y[i],o=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=o;if(v)s[i]=o}return s}
const banda=(y,lo,hi)=>filtro(filtro(filtro(y,"alto",lo),"bajo",hi),"bajo",hi);
function ruido(n,semilla){const r=dado(semilla),y=new Float32Array(n);for(let i=0;i<n;i++)y[i]=r()*2-1;return y}
function parejo(y){let e=0;for(const v of y)e+=v*v;e=Math.sqrt(e/y.length)||1;for(let i=0;i<y.length;i++)y[i]/=e;return y}
/* golpe: suma de tonos que se apagan */
function golpe(y,t,tonos,cae,amp,sube=.004){
  const n=y.length,i0=Math.round(t*SR),m=Math.round((cae*6+sube)*SR);
  for(let i=0;i<m;i++){const s=i/SR;let v=0;for(const[f,a]of tonos)v+=a*Math.sin(PI2*f*s*(1-.12*s/cae*.2));y[((i0+i)%n+n)%n]+=v*amp*Math.min(1,s/sube)*Math.exp(-s/cae)}}
const T1=[[48,.55],[78,.8],[118,.55],[165,.28],[230,.1]],T2=[[72,.55],[112,.8],[168,.55],[235,.3],[310,.12]],TG=[[34,.6],[52,1],[82,.38],[120,.12]];

/* ---------- corazón ---------- */
/* cuánto se oyen R1 y R2 en cada foco */
const F12={ao:[.55,1],pu:[.6,1],er:[.75,.95],tr:[.9,.75],mi:[1,.7],ax:[.5,.32],cu:[.25,.5]},P2F={pu:1,er:.45,ao:.15,tr:.3,mi:.08,ax:0,cu:.05};
/* soplo: [desde, hasta] en fracción de la sístole (0 a 1) o de la diástole (1 a 2) */
const rombo=p=>u=>u<p?Math.pow(u/p,1.1):Math.pow((1-u)/(1-p),1.1),plana=u=>Math.min(1,u/.05,(1-u)/.05),cae=u=>Math.min(1,u/.03)*Math.pow(1-u,1.35),crece=u=>Math.pow(u,1.2)*Math.min(1,(1-u)/.06);
const COR={
 normal:{},desdob:{split:[.052,.012],p2:1.15},
 r3:{r3:.5,w:{mi:1,tr:.45,er:.3,ax:.4}},r4:{r4:.46,w:{mi:1,tr:.45,er:.3,ax:.35}},fa:{irr:1,fc:96},
 ea:{r2:.55,w:{ao:1,cu:.75,er:.6,pu:.5,mi:.45,tr:.3,ax:.12},sop:[{t:[.08,.93],f:rombo(.5),b:[110,420],a:.52,rudo:.5}]},
 im:{r1:.65,w:{mi:1,ax:.8,tr:.35,er:.3,ao:.12,pu:.12,cu:.03},sop:[{t:[.03,1.02],f:plana,b:[190,560],a:.44}]},
 pvm:{clic:.5,w:{mi:1,ax:.45,tr:.35,er:.35,ao:.12,pu:.12,cu:.03},sop:[{t:[.55,1],f:crece,b:[210,600],a:.42}]},
 ep:{split:[.075,.045],p2:.4,w:{pu:1,er:.5,ao:.3,tr:.3,mi:.15,cu:.2,ax:.05},sop:[{t:[.06,1],f:rombo(.62),b:[110,430],a:.5,rudo:.5,ins:1.35}]},
 it:{w:{tr:1,er:.45,mi:.3,pu:.2,ao:.1,ax:.06,cu:.03},sop:[{t:[.03,1.01],f:plana,b:[150,460],a:.36,ins:1.75}]},
 civ:{w:{tr:1,er:.95,mi:.5,pu:.45,ao:.3,ax:.1,cu:.05},sop:[{t:[.02,1.01],f:u=>plana(u)*(.85+.15*Math.sin(Math.PI*u)),b:[130,520],a:.6,rudo:.6}]},
 cia:{split:[.055,.055],p2:1.05,w:{pu:1,er:.45,ao:.2,tr:.3,mi:.12,ax:.03,cu:.05},sop:[{t:[.1,.75],f:rombo(.42),b:[110,330],a:.24}]},
 mch:{r4:.2,w:{er:1,mi:.8,tr:.75,ao:.35,pu:.35,ax:.25,cu:.08},sop:[{t:[.16,.97],f:rombo(.52),b:[120,430],a:.48,rudo:.4}]},
 ia:{w:{er:1,ao:.75,tr:.55,mi:.45,pu:.4,ax:.12,cu:.1},sop:[{t:[1.01,1.82],f:cae,b:[260,800],a:.44}]},
 em:{r1:1.45,chas:.4,w:{mi:1,ax:.3,tr:.3,er:.2,ao:.05,pu:.05,cu:0},sop:[{t:[1.24,1.74],f:u=>Math.min(1,u/.12)*(1-.55*u)*Math.min(1,(1-u)/.2),b:[42,135],a:.42,retumbo:1},{t:[1.76,1.995],f:crece,b:[48,170],a:.52,retumbo:1}]},
 dap:{w:{pu:1,er:.6,ao:.45,cu:.3,tr:.3,mi:.25,ax:.12},sop:[{t:[.08,1.92],f:null,b:[130,520],a:.52,rudo:.6}]},
 roceper:{w:{er:1,tr:.85,mi:.7,pu:.55,ao:.35,ax:.2,cu:.03},roce:1}};
function corazon(id,p,{fc,memb}){
  const c=COR[id],w=c.w?.[p]??1,[k1,k2]=F12[p],R=60/fc,az=dado(77),irr=[.78,1.24,.92,1.38,.7,1.1,.84,1.04],lat=[];let t=0;
  if(c.irr)for(const k of irr){lat.push([t,R*k]);t+=R*k}else for(let i=0;i<4;i++){lat.push([t,R]);t+=R}
  const n=Math.round(t*SR),y=new Float32Array(n),marcas=[],zonas=[],env=(c.sop||[]).map(()=>new Float32Array(n)),er=c.roce?new Float32Array(n):null;
  lat.forEach(([t0,r],i)=>{
    const insp=!c.irr&&i%4<2,ts=lim(.335*Math.sqrt(r),.2,.36),t1=t0+.13*Math.min(1,r),t2=t1+ts,dia=r-ts,previo=lat[(i+lat.length-1)%lat.length][1];
    /* con llenado corto R1 suena más: por eso cambia en la fibrilación auricular */
    const v1=(c.r1??1)*k1*(c.irr?lim(1.5-.62*previo,.55,1.25):1),v2=(c.r2??1)*k2;
    golpe(y,t1,T1,.026,1.0*v1);golpe(y,t1+.022,T1,.02,.45*v1);
    const sp=c.split?c.split[insp?0:1]:insp?.026:.006;golpe(y,t2,T2,.019,1.05*v2,.002);golpe(y,t2+sp,T2,.019,.95*P2F[p]*(c.p2??.8),.002);
    marcas.push([t1,"R1"],[t2,"R2"]);
    if(c.r3){golpe(y,t2+.145,TG,.032,c.r3*w,.01);marcas.push([t2+.145,"R3"])}
    if(c.r4){golpe(y,t1-.115,TG,.03,c.r4*w,.01);marcas.push([t1-.115,"R4"])}
    if(c.clic){golpe(y,t1+ts*.5,[[340,.8],[520,.6],[760,.3]],.007,c.clic*w,.001);marcas.push([t1+ts*.5,"Clic"])}
    if(c.chas){golpe(y,t2+.078,[[210,.7],[330,.8],[470,.4]],.009,c.chas*lim(w*1.4,0,1),.001);marcas.push([t2+.078,"Chasquido"])}
    const seg=u=>u<=1?t1+u*ts:t2+(u-1)*dia;
    (c.sop||[]).forEach((s,j)=>{const a=seg(s.t[0]),b=seg(s.t[1]),f=s.f||(u=>{const pico=(t2-a)/(b-a);return u<pico?.35+.65*Math.pow(u/pico,1.4):Math.pow((1-u)/(1-pico),1.1)*.95+.05*(1-u)}),g=s.a*w*(insp?s.ins||1:1);
      for(let k=Math.round(a*SR),q=Math.round(b*SR),k0=k;k<q;k++)env[j][(k%n+n)%n]=g*lim(f((k-k0)/(q-k0)),0,1);zonas.push([a,b,"Soplo"])});
    if(er)for(const[a,b,g]of[[t1+.03,t1+ts*.85,1],[t2+.06,t2+.06+Math.min(.17,dia*.3),.75],[t1-.13,t1-.03,.6]]){for(let k=Math.round(a*SR),q=Math.round(b*SR),k0=k;k<q;k++)er[(k%n+n)%n]=g*Math.sin(Math.PI*(k-k0)/(q-k0));zonas.push([a,b,"Roce"])}
  });
  (c.sop||[]).forEach((s,j)=>{const x=parejo(banda(ruido(n,311+j),...s.b)),tr=s.rudo||s.retumbo?parejo(filtro(ruido(n,97+j),"bajo",s.retumbo?24:46)):null,e=env[j];
    for(let i=0;i<n;i++)y[i]+=x[i]*e[i]*.36*(tr?1+(s.rudo||.45)*lim(tr[i],-1.4,1.6):1)});
  if(er){const x=parejo(banda(ruido(n,55),170,760)),g=raspa(n,38,az);for(let i=0;i<n;i++)y[i]+=x[i]*er[i]*g[i]*.42*w}
  const f=parejo(filtro(ruido(n,5),"bajo",160));for(let i=0;i<n;i++)y[i]+=f[i]*.0035;
  return{y:membrana(y,memb),marcas,zonas,dur:n/SR}}
/* frote: tironeos irregulares */
function raspa(n,ritmo,az){const g=new Float32Array(n);let i=0;while(i<n){const l=Math.round(SR/ritmo*(.5+az()*1.1)),a=.35+az()*1.5;for(let k=0;k<l&&i+k<n;k++)g[i+k]=a*Math.exp(-k/l*3.2);i+=l}return g}
function membrana(y,memb){if(memb==="c"){const s=filtro(filtro(y,"bajo",170),"bajo",260);for(let i=0;i<s.length;i++)s[i]*=1.5;return s}const s=filtro(y,"alto",70,.6);return filtro(s,"bajo",1900)}

/* ---------- pulmón ---------- */
const CICLO=4.4,I0=.15,I1=1.65; /* inspiración de I0 a I1 */
const todos=(b,x={})=>({"*":b,tq:{traq:1},...x}),BASE={ves:1};
const der=["ad","md","bd","esd","emd","ebd"],pon=(l,v)=>Object.fromEntries(l.map(k=>[k,v]));
const PUL={
 mv:todos(BASE),rlt:todos(BASE),
 tub:todos(BASE,{ebd:{bron:1},bd:{bron:.7,ves:.2},emd:{ves:.7,bron:.2}}),
 cf:todos({ves:.8},{ebd:{ves:.45,cf:1.7},ebi:{ves:.45,cf:1.5},bd:{ves:.7,cf:.6},bi:{ves:.7,cf:.5},emd:{ves:.8,cf:.3},emi:{ves:.8,cf:.25}}),
 cg:todos({ves:.9},{ebi:{ves:.5,cg:1.7},bi:{ves:.5,cg:1.2},emi:{ves:.8,cg:.4},tq:{traq:1,cg:.25}}),
 sib:todos({ves:.55,sib:1},{tq:{traq:.8,sib:.55}}),
 ron:todos({ves:.7,ron:.55},{md:{ves:.6,ron:1},mi2:{ves:.6,ron:.95},emd:{ves:.6,ron:.9},emi:{ves:.6,ron:.85},tq:{traq:.8,ron:.8}}),
 est:todos({ves:.6,est:.28},{tq:{traq:.5,est:1},ad:{ves:.6,est:.5},ai:{ves:.6,est:.5}}),
 rpl:todos(BASE,{bd:{ves:.7,rpl:1},ebd:{ves:.7,rpl:.7},md:{ves:.9,rpl:.2}}),
 abo:todos(BASE,pon(der,{ves:.05})),
 neu:todos(BASE,{ebd:{bron:1,cf:.7},bd:{bron:.65,cf:.5,ves:.15},emd:{ves:.7,bron:.2,cf:.15}}),
 der:todos(BASE,{ebd:{ves:.03},bd:{ves:.05},emd:{bron:.38,ves:.25},md:{ves:.6}}),
 nmt:todos(BASE,pon(der,{ves:.03})),
 asm:todos({ves:.45,sib:1},{tq:{traq:.8,sib:.5}}),
 epo:todos({ves:.35,sib:.45},{md:{ves:.35,ron:.8,sib:.3},mi2:{ves:.35,ron:.8,sib:.3},emd:{ves:.35,ron:.7},emi:{ves:.35,ron:.65},bd:{ves:.22,sib:.3},bi:{ves:.22,sib:.3},ebd:{ves:.22},ebi:{ves:.22},tq:{traq:.9,ron:.4}}),
 eap:todos({ves:.7,cf:.3},{ebd:{ves:.5,cf:1,cg:.7},ebi:{ves:.5,cf:1,cg:.65},bd:{ves:.5,cf:.8,cg:.5},bi:{ves:.5,cf:.8,cg:.5},emd:{ves:.6,cf:.7,cg:.3},emi:{ves:.6,cf:.7,cg:.3}})};
const capa=(id,p)=>PUL[id][p]||PUL[id]["*"];
function pulmon(id,p,{memb}){
  const s=capa(id,p),N=Math.round(CICLO*2*SR),y=new Float32Array(N),az=dado(901+p.charCodeAt(0)*7+p.charCodeAt(1)),marcas=[],zonas=[],larga=s.sib||s.ron,E0=I1+(s.bron||s.traq?.2:.08),E1=s.traq?3.35:s.bron?3.75:larga?3.9:2.75;
  for(let c=0;c<2;c++){const o=c*CICLO;zonas.push([o+I0,o+I1,"Inspiración"],[o+E0,o+E1,"Espiración"])}
  const sopla=(b,sem,amp,ei,ee,te1)=>{const x=parejo(banda(ruido(N,sem),...b));for(let i=0;i<N;i++){const t=(i/SR)%CICLO,g=t>I0&&t<I1?ei*Math.pow(Math.sin(Math.PI*(t-I0)/(I1-I0)),.75):t>E0&&t<te1?ee*Math.pow(Math.sin(Math.PI*Math.pow((t-E0)/(te1-E0),.65)),.9):0;if(g)y[i]+=x[i]*g*amp}};
  if(s.ves){sopla([90,360],21,.15*s.ves,1,0,E1);sopla([80,230],22,.13*s.ves,0,larga?.8:.55,E1)}
  if(s.traq){sopla([170,1250],31,.2*s.traq,1,1.1,E1);sopla([600,1500],33,.05*s.traq,1,1,E1)}
  if(s.bron){sopla([260,950],41,.17*s.bron,.8,1.1,E1);const x=parejo(filtro(filtro(ruido(N,43),"banda",520,7),"banda",520,4));for(let i=0;i<N;i++){const t=(i/SR)%CICLO,g=t>I0&&t<I1?.7*Math.sin(Math.PI*(t-I0)/(I1-I0)):t>E0&&t<E1?Math.sin(Math.PI*(t-E0)/(E1-E0)):0;y[i]+=x[i]*g*.07*s.bron}}
  const chas=(t,f,ta,a)=>{const i0=Math.round(t*SR),m=Math.round(ta*7*SR);for(let i=0;i<m;i++){const q=i/SR;y[(i0+i)%N]+=a*Math.sin(PI2*f*q*(1-.25*q/(ta*7)))*Math.exp(-q/ta)*Math.min(1,q*5000)}};
  for(let c=0;c<2;c++){const o=c*CICLO,dI=I1-I0;
    if(s.cf)for(let i=0,n=Math.round(15+13*s.cf);i<n;i++)chas(o+I0+dI*(.42+.56*(i+az())/n),560+az()*420,.0016+az()*.0009,(.16+az()*.34)*Math.sqrt(s.cf));
    if(s.cg){for(let i=0;i<8;i++)chas(o+I0+dI*(.04+.62*(i+az())/8),230+az()*170,.0045+az()*.003,(.22+az()*.3)*Math.sqrt(s.cg));for(let i=0;i<5;i++)chas(o+E0+.1+1.3*(i+az())/5,210+az()*150,.005+az()*.003,(.16+az()*.24)*Math.sqrt(s.cg))}}
  const tono=(f0,a,ta,tb,arm,vib,ron)=>{for(let c=0;c<2;c++){const i0=Math.round((c*CICLO+ta)*SR),m=Math.round((tb-ta)*SR);let fi=0,fr=0;for(let i=0;i<m;i++){const u=i/m,q=i/SR;const f=f0*(1+vib*Math.sin(PI2*2.3*q+f0)+.05*Math.sin(Math.PI*u)-.04*u);fi+=PI2*f/SR;let v=0;for(let h=0;h<arm.length;h++)v+=arm[h]*Math.sin(fi*(h+1));
    const e=Math.min(1,u/.12,(1-u)/.22);if(ron){fr+=PI2*(27+7*Math.sin(q*9))/SR;v*=.55+.45*Math.sin(fr)}y[(i0+i)%N]+=v*a*e}}};
  if(s.sib){const a=.085*s.sib;tono(410,a,E0,E1-.1,[1,.12],.008);tono(545,a*.8,E0+.15,E1-.5,[1,.1],.012);tono(690,a*.6,E0+.35,E1-.9,[1,.06],.01);tono(470,a*.35,I0+.5,I1,[1,.1],.01)}
  if(s.ron){const a=.15*s.ron;tono(112,a,E0,E1-.3,[.8,1,.6,.42,.25,.14],.03,1);tono(128,a*.55,I0+.25,I1-.05,[.8,1,.6,.4,.2],.03,1)}
  if(s.est){const a=.14*s.est;tono(445,a,I0,I1+.05,[1,.62,.4,.2,.08],.018);const x=parejo(banda(ruido(N,71),500,1600));for(let i=0;i<N;i++){const t=(i/SR)%CICLO;if(t>I0&&t<I1)y[i]+=x[i]*.05*s.est*Math.sin(Math.PI*(t-I0)/(I1-I0))}}
  if(s.rpl){const x=parejo(banda(ruido(N,61),180,720)),g=raspa(N,13,az),h=raspa(N,70,az);for(let i=0;i<N;i++){const t=(i/SR)%CICLO,e=t>I0+.25&&t<I1?Math.sin(Math.PI*(t-I0-.25)/(I1-I0-.25)):t>E0+.05&&t<E0+1.25?.85*Math.sin(Math.PI*(t-E0-.05)/1.2):0;y[i]+=x[i]*e*Math.pow(g[i],1.3)*(.4+.6*h[i])*.36*s.rpl}}
  const f=parejo(filtro(ruido(N,5),"bajo",200));for(let i=0;i<N;i++)y[i]+=f[i]*.0025;
  return{y:membrana(y,memb),marcas,zonas,dur:N/SR}}

const memoria=new Map();
return{SR,CASOS:[...Object.keys(COR),...Object.keys(PUL)],esCor:id=>id in COR,FC:id=>COR[id]?.fc||72,
  /* fuerza del hallazgo en un punto, de 0 a 1 */
  fuerza:(id,p)=>id in COR?(COR[id].w?COR[id].w[p]??0:id==="desdob"?P2F[p]:id==="fa"?.8:F12[p][0]*.5+F12[p][1]*.5):(()=>{const s=capa(id,p);if(id==="mv")return s.ves?.9:.1;if(id==="rlt")return s.traq?1:0;if(/^(abo|nmt|der)$/.test(id))return s.ves<.1?1:s.bron?.5:0;return Math.min(1,Math.max(s.bron||0,s.cf||0,s.cg||0,s.sib||0,s.ron||0,s.est||0,s.rpl||0))})(),
  suena(id,p,o){const k=[id,p,o.fc,o.memb].join();let r=memoria.get(k);if(!r){r=(id in COR?corazon:pulmon)(id,p,o);r.sr=SR;const y=r.y;for(let i=0;i<y.length;i++)y[i]=Math.tanh(y[i]*1.15);if(memoria.size>24)memoria.delete(memoria.keys().next().value);memoria.set(k,r)}return r}};
})();
