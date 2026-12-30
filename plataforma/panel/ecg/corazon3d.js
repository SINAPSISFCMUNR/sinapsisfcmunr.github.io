"use strict";
/* Corazón del simulador de ECG. Los puntos y tiempos vienen de corazon3d.json (herramientas-ecg/arma.py).
   x hacia la izquierda del paciente, y hacia arriba, z hacia adelante; 1 unidad = 10 cm.
   Tres vistas: impulso (la activación recorre la pared), arterias (flujo y zona en riesgo) y electrodos (qué mira cada derivación). */
window.crearCorazonEcg=(host,{three:T,datos,calmo})=>{
const PARED=["vd","vi","tabique","ad","ai"],AUR=new Set(["ad","ai"]),COR=["cor_i","da","diag","sept","vent_da","cx","cor_d","marg_d","ivp","cono","vent_d"],V3=a=>new T.Vector3(a[0],a[1],a[2]);
const R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"});R.setClearColor(0,0);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;
const lienzo=R.domElement;lienzo.tabIndex=0;lienzo.setAttribute("role","img");lienzo.setAttribute("aria-label","Corazón en 3D. Arrastrá para girarlo; con el teclado, usá las flechas.");host.prepend(lienzo);
const E=new T.Scene(),cam=new T.PerspectiveCamera(27,1,.1,30),ctl=new T.OrbitControls(cam,lienzo);ctl.enableDamping=true;ctl.dampingFactor=.1;ctl.enablePan=false;ctl.enableZoom=false;
{const pm=new T.PMREMGenerator(R);E.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;E.environmentIntensity=.5;pm.dispose()}
E.add(new T.HemisphereLight(0xf6fff9,0x2c5a48,.7));{const a=new T.DirectionalLight(0xfff4e6,2.1),b=new T.DirectionalLight(0xc9ffe2,1);a.position.set(-1.6,3,4);b.position.set(3,.5,-3);E.add(a,b)}
const CEN=V3([.05,.0,.06]);

/* ---------- mallas ---------- */
const s=atob(datos.geometria),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
const of=datos.trozos.reduce((a,n)=>(a.push(a[a.length-1]+n),a),[0]),NV=datos.modosV.length,NA=datos.modosA.length,NO=datos.ocl.length;
const qp=new Uint16Array(u.buffer,of[0],datos.trozos[0]/2),qc=new Uint16Array(u.buffer,of[1],datos.trozos[1]/2),qi=new Uint16Array(u.buffer,of[2],datos.trozos[2]/2),qn=new Int8Array(u.buffer,of[3],datos.trozos[3]),qa=u.subarray(of[4],of[5]),qb=u.subarray(of[5],of[6]);
const G={};{let v=0,k=0,a=0,b=0,c=0;for(const[n,nv,ni,bb]of datos.piezas){const p=new Float32Array(nv*3);for(let j=0;j<p.length;j++)p[j]=qp[v*3+j]/65535*(bb[3+j%3]-bb[j%3])+bb[j%3];
  const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(p,3));g.setAttribute("normal",new T.BufferAttribute(qn.slice(v*3,(v+nv)*3),3,true));g.setIndex(new T.BufferAttribute(qi.slice(k,k+ni),1));const o=G[n]={g,nv,t:{},r:{}};
  if(PARED.includes(n)){(AUR.has(n)?datos.modosA:datos.modosV).forEach(m=>{o.t[m]=new T.BufferAttribute(qa.slice(a,a+nv),1,true);a+=nv})}
  if(PARED.includes(n)&&!AUR.has(n))datos.ocl.forEach(m=>{o.r[m]=new T.BufferAttribute(qb.slice(b,b+nv),1,true);b+=nv});
  if(COR.includes(n)){o.bits=qc.slice(c,c+nv);c+=nv}
  v+=nv;k+=ni}}
const cero=n=>new T.BufferAttribute(new Uint8Array(n),1,true);

/* ---------- pared: el color cuenta en qué momento del latido está cada punto ---------- */
const COM={uVista:{value:0},uSeg:{value:0},uDir:{value:new T.Vector3(1,0,0)},uMapa:{value:0},uLate:{value:1}};
function pared(k){
  const aur=AUR.has(k),un={uT:{value:9999},uAPD:{value:300},uCic:{value:0},uCaos:{value:0},uCen:{value:aur?V3([-.05,-.02,-.05]):V3([.12,-.2,.1])},uAmp:{value:aur?.05:.06},...COM};
  const m=new T.MeshPhysicalMaterial({color:aur?0xb0605a:0xa94b41,roughness:.5,clearcoat:.4,clearcoatRoughness:.4,transparent:true,opacity:.86,side:T.FrontSide});m.userData=un;
  m.onBeforeCompile=h=>{Object.assign(h.uniforms,un);
    h.vertexShader="attribute float tA,tR,m1,m2,m3;varying float vT,vR;varying vec3 vO,vN,vM;uniform float uT,uAPD,uCic,uCaos,uAmp,uVista,uLate;uniform vec3 uCen;\n"+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vT=tA*200.;vR=tR;vM=vec3(m1,m2,m3);vO=position;vN=normal;
      if(uVista<.5&&uCaos<.5&&uCic<.5){float e=uT-vT*.6;float c=smoothstep(15.,130.,e)*(1.-smoothstep(uAPD*.8,uAPD*1.25,e));transformed+=(uCen-position)*uAmp*c*uLate;}`);
    h.fragmentShader=`varying float vT,vR;varying vec3 vO,vN,vM;uniform float uT,uAPD,uCic,uCaos,uVista,uSeg,uMapa;uniform vec3 uDir;
      float fr=0.,de=0.,re=0.;\n`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      if(uVista<.5){
        if(uCaos>.5){float w=uSeg*7.5;float n=sin(vO.x*17.+w*1.3+2.2*sin(vO.y*11.-w))+sin(vO.y*19.-w*1.7+2.*sin(vO.z*13.+w*.8))+sin(vO.z*15.+w*1.1+1.7*sin(vO.x*9.+w*.6));n=n/3.;fr=smoothstep(.34,.62,n);de=smoothstep(-.25,.3,n)*(1.-fr);re=smoothstep(.35,.7,-n)*.8;}
        else{float e=uT-vT;if(uCic>.5)e=mod(uT-vT+uCic,uCic);
          float ap=uCic>.5?uCic*.55:uAPD-.38*vT;
          fr=smoothstep(-5.,0.,e)*(1.-smoothstep(8.,uCic>.5?34.:26.,e));de=smoothstep(4.,24.,e)*(1.-smoothstep(ap-45.,ap,e));re=smoothstep(ap-50.,ap-10.,e)*(1.-smoothstep(ap+20.,ap+75.,e));}
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.3,.02),de*.88);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.52,.62),re*.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.8,.0),fr);
      }else if(uVista<1.5){
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.42,.36),.6);
        if(uMapa>.5){vec3 q=smoothstep(.35,.65,vM);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.62,.05),q.x*.62);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.36,.95),q.y*.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06,.62,.36),q.z*.62);}
        else diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.03,.05),smoothstep(.3,.62,vR)*.92);
      }else{float d=dot(normalize(vN*.45+normalize(vO-vec3(.12,-.2,.1))*.75),uDir);fr=smoothstep(.45,.82,d);diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.8,.75,.75),vec3(.72,1.,.06),fr*.85);}`)
     .replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      totalEmissiveRadiance+=vec3(.32,.55,.0)*fr*(uVista<.5?.55:.2)+vec3(.4,.08,.0)*de*.12+vec3(.0,.14,.18)*re*.3;`)};
  return m}
const cuerpo=new T.Group();E.add(cuerpo);const W={};
for(const k of PARED){const o=G[k];o.g.setAttribute("tA",o.t[AUR.has(k)?"s":"n"]);o.g.setAttribute("tR",cero(o.nv));["da_p","cx_p","cd_p"].forEach((m,i)=>o.g.setAttribute("m"+(i+1),o.r[m]||cero(o.nv)));const m=W[k]=new T.Mesh(o.g,pared(k));m.renderOrder=AUR.has(k)?2:1;m.frustumCulled=false;cuerpo.add(m)}
const vaso=(k,c)=>{const m=new T.Mesh(G[k].g,new T.MeshPhysicalMaterial({color:c,roughness:.5,clearcoat:.35,side:T.DoubleSide}));cuerpo.add(m);return m};
for(const k of["ao_asc","arco","tbc","tci","sci"])vaso(k,0xd9795f);/* tapa la junta entre los dos tramos de la aorta */for(const c of cuerpo.children)if(c.geometry===G.ao_asc.g)c.position.y=.014;for(const k of["tp","api","apd"])vaso(k,0x5f93ae);for(const k of["vcs","vci"])vaso(k,0x6f9fb8);for(const k of["vpsi","vpii","vpsd","vpid"])vaso(k,0xc98b7c);

/* ---------- coronarias ---------- */
const cors=new T.Group();E.add(cors);const TER={cor_i:"da",da:"da",diag:"da",sept:"da",vent_da:"da",cx:"cx"},ORO=new T.Color(0xffc021),VIO=new T.Color(0xa58bff),VER=new T.Color(0x3fe08f),SIN=new T.Color(0x3a1512),CLA=new T.Color(0xffe9e2),ROJ=new T.Color(0xc01a1a);
for(const k of COR){const g=G[k].g;g.setAttribute("color",new T.BufferAttribute(new Float32Array(G[k].nv*3),3));/* un poco más gruesas, para que se lean */const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+n.getX(i)*.0045,p.getY(i)+n.getY(i)*.0045,p.getZ(i)+n.getZ(i)*.0045);cors.add(new T.Mesh(g,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.4,clearcoat:.5})))}
function pintaCor(oc){const b=oc?1<<datos.ocl.indexOf(oc):0;for(const k of COR){const o=G[k],c=o.g.attributes.color,p=o.g.attributes.position,base=TER[k]==="da"?ORO:TER[k]==="cx"?VIO:VER;for(let i=0;i<o.nv;i++){let x=base;if(b&&o.bits[i]&b)x=(((p.getX(i)*1.1+p.getY(i)+p.getZ(i)*.9)*17)%1+1)%1<.5?CLA:ROJ;c.setXYZ(i,x.r,x.g,x.b)}c.needsUpdate=true}}

/* ---------- sistema de conducción ---------- */
const cond=new T.Group();E.add(cond);const uL={uA:{value:9999},uH:{value:9999},uV:{value:9999},uCorte:{value:0},uEsc:{value:0}};
{const pos=[],nor=[],tt=[],tag=[],ix=[],TG={a:0,h:1,i:2,d:3},d=new T.Vector3(),e1=new T.Vector3(),e2=new T.Vector3(),q=new T.Vector3();
 for(const[g,p,t]of datos.lineas){const n=t.length,gr=g==="a"?.0042:g==="h"?.009:.0052,b0=pos.length/3;for(let i=0;i<n;i++){const a=Math.max(0,i-1)*3,z=Math.min(n-1,i+1)*3;d.set(p[z]-p[a],p[z+1]-p[a+1],p[z+2]-p[a+2]).normalize();e1.set(.3,.9,.2).cross(d).normalize();e2.crossVectors(d,e1);const f=g==="a"||g==="h"?1:1-.45*i/n;
   for(let j=0;j<5;j++){const w=j/5*Math.PI*2;q.copy(e1).multiplyScalar(Math.cos(w)).addScaledVector(e2,Math.sin(w));pos.push(p[i*3]+q.x*gr*f,p[i*3+1]+q.y*gr*f,p[i*3+2]+q.z*gr*f);nor.push(q.x,q.y,q.z);tt.push(t[i]);tag.push(TG[g])}
   if(i)for(let j=0;j<5;j++){const a0=b0+(i-1)*5+j,a1=b0+(i-1)*5+(j+1)%5;ix.push(a0,a1,a0+5,a1,a1+5,a0+5)}}}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("normal",new T.Float32BufferAttribute(nor,3));g.setAttribute("t",new T.Float32BufferAttribute(tt,1));g.setAttribute("g",new T.Float32BufferAttribute(tag,1));g.setIndex(ix);
 const m=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:uL,vertexShader:"attribute float t,g;varying float vt,vg,vf;void main(){vt=t;vg=g;vec4 p=modelViewMatrix*vec4(position,1.);vf=clamp((-p.z-3.3)/1.6,0.,1.);gl_Position=projectionMatrix*p;}",
  fragmentShader:`varying float vt,vg,vf;uniform float uA,uH,uV,uCorte,uEsc;void main(){float e=vg<.5?uA-vt:vg<1.5?uH-vt:uV-vt;bool corte=(uCorte==3.&&vg>2.5)||(uCorte==2.&&vg>1.5&&vg<2.5);if(corte)e=-999.;
   float p=smoothstep(-3.,0.,e)*(1.-smoothstep(10.,60.,e));vec3 c=mix(vec3(1.,.8,.32),vec3(.95,1.,.55),p);if(corte)c=vec3(.95,.25,.2);gl_FragColor=vec4(c,mix(.62,.3,vf)*(corte?.8:1.)+p*.7);
   #include <colorspace_fragment>
   }`});
 const x=new T.Mesh(g,m);x.renderOrder=8;x.frustumCulled=false;cond.add(x)}
const nodo=(p,r)=>{const m=new T.Mesh(new T.SphereGeometry(r,18,12),new T.MeshBasicMaterial({color:0xffd35c,transparent:true,depthTest:false,toneMapped:false}));m.position.copy(p);m.renderOrder=9;cond.add(m);return m},nS=nodo(V3(datos.puntos.ns),.022),nAV=nodo(V3(datos.puntos.nav),.02);

/* ---------- vector y ejes ---------- */
const flecha=new T.Group();{const m=new T.MeshBasicMaterial({color:0xffffff,depthTest:false,transparent:true,toneMapped:false}),a=new T.Mesh(new T.CylinderGeometry(.011,.011,1,12),m),c=new T.Mesh(new T.ConeGeometry(.036,.09,18),m);a.renderOrder=c.renderOrder=11;flecha.add(a,c);flecha.position.set(.1,-.18,.1);E.add(flecha)}
const ejes=new T.Group();E.add(ejes);const O=V3([.06,-.08,.06]),RA=.88,ang=g=>g*Math.PI/180;
const DIR={DI:0,DII:60,aVF:90,DIII:120,aVL:-30,aVR:-150},DV={V1:112,V2:92,V3:74,V4:54,V5:26,V6:2,V3R:138,V4R:158,V7:-24,V8:-46,V9:-66},dir=l=>l in DIR?V3([Math.cos(ang(DIR[l])),-Math.sin(ang(DIR[l])),0]):V3([Math.cos(ang(DV[l]))*.98,-.2,Math.sin(ang(DV[l]))*.98]).normalize();
const lin=(p,c,o)=>{const l=new T.Line(new T.BufferGeometry().setFromPoints(p),new T.LineBasicMaterial({color:c,transparent:true,opacity:o,toneMapped:false}));ejes.add(l);return l};
const aro=f=>[...Array(97)].map((_,i)=>f(i/96*2*Math.PI));lin(aro(a=>O.clone().add(V3([Math.cos(a)*RA,Math.sin(a)*RA,0]))),0xa9c7b9,.35).userData.g="m";lin(aro(a=>O.clone().add(V3([Math.cos(a)*RA*.98,-.2*RA,Math.sin(a)*RA*.98]))),0xa9c7b9,.35).userData.g="p";
const EJ={};for(const l of[...Object.keys(DIR),...Object.keys(DV)]){const d=dir(l),m=l in DIR,p=O.clone().addScaledVector(d,RA),e=lin(m?[O.clone().addScaledVector(d,-RA),p]:[O.clone().add(V3([0,-.2*RA*.0,0])),p],m?0xc6f432:0x8fd6ff,.4);e.userData.g=m?"m":/^V[1-6]$/.test(l)?"p":"x";const b=document.createElement("button");b.type="button";b.className="es-ej "+(m?"m":"p");b.dataset.es="lead";b.dataset.v=l;b.tabIndex=-1;b.textContent=l;EJ[l]={d,p:O.clone().addScaledVector(d,RA*1.08).add(V3([0,l==="V5"?.07:l==="V6"?-.06:0,0])),e,b,g:e.userData.g}}
const capa=document.createElement("div");capa.className="es-capa";host.append(capa);for(const l in EJ)capa.append(EJ[l].b);
const MAR={};const marca=(id,p,txt,cls,f)=>{const b=document.createElement(f?"button":"span");b.className="es-mar "+cls;b.textContent=txt;if(f){b.type="button";b.dataset.es=f;b.dataset.v=id}capa.append(b);MAR[id]={b,p:V3(p),v:cls.split(" ")[0]};return b};
marca("ns",datos.puntos.ns,"SA","imp");marca("nav",datos.puntos.nav,"AV","imp");marca("ad",[-.44,.02,.12],"AD","imp c");marca("ai",[.1,.08,-.42],"AI","imp c");marca("vd",[-.02,-.28,.5],"VD","imp c");marca("vi",[.47,-.28,.18],"VI","imp c");
for(const k of datos.ocl)marca(k,datos.puntos[k],k==="tci"?"T":{p:"1",m:"2",d:"3"}[k.split("_")[1]],"ocl ar-"+k.split("_")[0],"ocl").setAttribute("aria-label","Ocluir en este punto");

/* ---------- estado ---------- */
const S={vista:0,ejes:"todos",ocl:null,art:null,lead:null,niv:null},SG=window.SENAL;let sucio=true,ancho=1,alto=1,zoom=1,DB=4.35;
const pone=(k,m)=>{const g=G[k].g,a=G[k].t[m];if(g.getAttribute("tA")!==a)g.setAttribute("tA",a)};
function vista(o){Object.assign(S,o);const v=S.vista;COM.uVista.value=v;COM.uMapa.value=v===1&&!S.ocl?1:0;cond.visible=v===0;flecha.visible=v===0;cors.visible=v===1;
  for(const k of PARED){const m=W[k].material,a=v===1?(AUR.has(k)?.5:1):v===2?1:.86;if(m.opacity!==a){m.opacity=a;m.depthWrite=a>.7}}
  for(const k of["vd","vi","tabique"])G[k].g.setAttribute("tR",S.ocl?G[k].r[S.ocl]:G[k].r.da_p);if(v===1)pintaCor(S.ocl);
  for(const l in EJ){const e=EJ[l],on=v===2?l===S.lead||e.g!=="x":S.ejes==="todos"?e.g!=="x":S.ejes==="miembros"?e.g==="m":S.ejes==="torax"?e.g==="p":false;e.on=on;e.e.visible=on;const n=v===1&&S.ocl?SG.signo(S.ocl,l):"";e.b.dataset.st=n;e.b.setAttribute("aria-pressed",S.lead===l);e.e.material.opacity=v===2?(l===S.lead?1:.12):n?.75:.32;e.e.material.color.set(n==="sup"?0xff8a75:n==="inf"?0x8fb8ff:e.g==="m"?0xc6f432:0x8fd6ff)}
  ejes.children.forEach(c=>{if(c.geometry.attributes.position.count>90)c.visible=v===2||S.ejes==="todos"||S.ejes===(c.userData.g==="m"?"miembros":"torax")});
  if(v===2&&S.lead)COM.uDir.value.copy(EJ[S.lead].d);
  for(const k in MAR){const m=MAR[k];m.on=m.v==="imp"?v===0:v===1&&(S.ocl?S.art===k.split("_")[0]:k!=="tci"||S.art==="tci");m.b.classList.toggle("tapada",k===S.ocl)}
  sucio=true}
/* el momento t del ritmo id */
let ult={};
function momento(id,t){
  const r=SG.ritmo(id),v=SG.ultimo(id,"V",t),p=SG.ultimo(id,"P",t);
  for(const k of["vd","vi","tabique"]){const un=W[k].material.userData;un.uCaos.value=r.fv?1:0;if(v){pone(k,v.e.m);un.uT.value=v.dt*1000;un.uAPD.value=Math.max(190,v.e.qt*1000-40)}else un.uT.value=9999}
  for(const k of["ad","ai"]){const un=W[k].material.userData;un.uCaos.value=r.aur==="fa"?1:0;un.uCic.value=r.aur==="aa"?200:0;if(r.aur==="aa"){pone(k,"a");un.uT.value=t*1000%200}else if(p&&!r.aur){pone(k,p.e.m);un.uT.value=p.dt*1000;un.uAPD.value=230}else un.uT.value=9999}
  COM.uSeg.value=t;
  /* conducción: por la aurícula desde la P; por el His solo si ese impulso pasa */
  const sinus=p&&p.e.m==="s"&&!r.aur;uL.uA.value=sinus?p.dt*1000:9999;
  let h=9999;for(const e of r.ev)if(e.k==="V"&&["n","brd","bri","wpw"].includes(e.m)){let d=t-e.t;if(d<-.06)d+=r.D;if(d>r.D-.06)d-=r.D;const x=d*1000-(e.m==="wpw"?46:0);if(x>-60&&x<h)h=x}
  uL.uH.value=h;uL.uV.value=h;uL.uCorte.value=v&&(v.e.m==="brd")?3:v&&v.e.m==="bri"?2:0;
  const br=(x,a,b)=>x>a&&x<b?1:0,da=sinus?p.dt*1000:9999;nS.scale.setScalar(1+.7*br(da,0,60));const es=sinus&&p.e.pasa&&p.e.pr?p.e.pr*1000-40:60,av=br(da,44,Math.max(60,es));nAV.scale.setScalar(1+.9*av);const blo=sinus&&!p.e.pasa&&!p.e.dis&&da<650&&da>44;nAV.material.color.set(blo?0xff5a48:av?0xf0ff9a:0xffd35c);if(blo)nAV.scale.setScalar(2);
  MAR.nav.b.classList.toggle("blo",!!blo);
  const q=SG.vector(id,t),m=Math.hypot(...q);if(m>.045){const d=V3(q).normalize(),L=Math.min(.62,.1+m*.42);flecha.visible=S.vista===0;flecha.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);flecha.children[0].scale.y=L;flecha.children[0].position.y=L/2;flecha.children[1].position.y=L+.03}else flecha.visible=false;
  sucio=true}

/* ---------- cámara ---------- */
let viaje=null;
function camara(az,el,ya){const d=DB/zoom,p=V3([Math.sin(ang(az))*Math.cos(ang(el)),Math.sin(ang(el)),Math.cos(ang(az))*Math.cos(ang(el))]).multiplyScalar(d).add(CEN);ctl.target.copy(CEN);if(ya||calmo){cam.position.copy(p);ctl.update();sucio=true}else viaje={a:cam.position.clone(),b:p,t:0}}
const VISTAS={frente:[4,4],da_p:[14,14],da_m:[20,8],da_d:[24,2],cx_p:[96,16],cx_m:[104,6],cx_d:[128,2],cd_p:[-28,10],cd_m:[-46,-4],cd_d:[-150,-26],tci:[30,18],cx:[100,10],cd:[-30,2],da:[18,10]};
const mira=(k,ya)=>camara(...(VISTAS[k]||VISTAS.frente),ya);
const miraLead=l=>{const d=EJ[l].d;camara(Math.atan2(d.x,d.z)*180/Math.PI*.72,Math.asin(d.y)*180/Math.PI*.55)};
function acerca(z){zoom=Math.max(.8,Math.min(2.2,z));const d=cam.position.clone().sub(CEN).normalize().multiplyScalar(DB/zoom);if(viaje)viaje.b.sub(CEN).normalize().multiplyScalar(DB/zoom).add(CEN);else cam.position.copy(CEN).add(d);sucio=true;return zoom}
ctl.addEventListener("start",()=>{viaje=null});ctl.addEventListener("change",()=>{sucio=true});
lienzo.addEventListener("keydown",e=>{const k={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key];if(!k)return;e.preventDefault();const sp=new T.Spherical().setFromVector3(cam.position.clone().sub(CEN));sp.theta+=k[0];sp.phi=Math.max(.2,Math.min(2.9,sp.phi+k[1]));cam.position.setFromSpherical(sp).add(CEN);sucio=true});
/* en pantalla táctil, deslizar hacia arriba o abajo sigue moviendo la página */
lienzo.style.touchAction="pan-y";
function mide(){ancho=host.clientWidth||1;alto=host.clientHeight||1;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(ancho,alto,false);cam.aspect=ancho/alto;const v=DB;DB=4.35*Math.max(1,1.06/cam.aspect);cam.updateProjectionMatrix();cam.position.sub(CEN).multiplyScalar(DB/v).add(CEN);sucio=true}
const ob=new ResizeObserver(mide);ob.observe(host);

const q=new T.Vector3(),fr=new T.Vector3();
function etiquetas(){
  fr.copy(cam.position).sub(CEN).normalize();
  const pon=(b,p,on,atras)=>{b.hidden=!on;if(!on)return;q.copy(p).project(cam);b.style.transform=`translate(-50%,-50%) translate(${((q.x+1)/2*ancho).toFixed(1)}px,${((1-q.y)/2*alto).toFixed(1)}px)`;b.style.opacity=atras?.42:1};
  for(const l in EJ){const e=EJ[l];pon(e.b,e.p,e.on,q.copy(e.p).sub(O).dot(fr)<-.35)}
  for(const k in MAR){const m=MAR[k];const at=q.copy(m.p).sub(CEN).dot(fr)<-.06;pon(m.b,m.p,m.on&&!(m.v==="ocl"&&at&&k!==S.ocl),at)}}
/* dibuja solo si algo cambió */
function cuadro(){
  if(viaje){viaje.t=Math.min(1,viaje.t+.035);const e=1-(1-viaje.t)**3,r=DB/zoom;cam.position.lerpVectors(viaje.a,viaje.b,e).sub(CEN).normalize().multiplyScalar(r).add(CEN);if(viaje.t>=1)viaje=null;sucio=true}
  ctl.update();if(!sucio)return;sucio=false;R.render(E,cam);etiquetas()}
mide();mira("frente",true);vista({});
return{host,vista,momento,mira,miraLead,acerca,cuadro,late:v=>{COM.uLate.value=v?1:0;sucio=true},get zoom(){return zoom},S,ver:()=>{sucio=true},camara}};
