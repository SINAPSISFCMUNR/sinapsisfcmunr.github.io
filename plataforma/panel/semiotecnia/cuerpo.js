"use strict";
/* Escena 3D de la pestaña Semiotecnia: un paciente articulado y las manos del examinador.
   Las coordenadas de las maniobras son las del cuerpo de pie (metros): x hacia la izquierda del paciente, y hacia arriba, z hacia adelante.
   Un estado describe todo lo que se ve; entre dos pasos se mezclan los estados. Ver maniobras.js. */
window.crearCuerpo=async(host,{three,datos,etiquetas})=>{
const T=three,RAD=Math.PI/180,V=(a)=>new T.Vector3(a[0],a[1],a[2]),mez=(a,b,t)=>a+(b-a)*t,suave=t=>t*t*(3-2*t);
const X=new T.Vector3(1,0,0),Y=new T.Vector3(0,1,0),Z=new T.Vector3(0,0,1),qe=(e,g)=>new T.Quaternion().setFromAxisAngle(e,g*RAD);

/* ---------- datos ---------- */
const crudo=atob(datos.geometria),u8=new Uint8Array(crudo.length);for(let i=0;i<crudo.length;i++)u8[i]=crudo.charCodeAt(i);
const NV=datos.piezas.reduce((n,p)=>n+p[1],0),NI=datos.piezas.reduce((n,p)=>n+p[2],0);
const dq=new Uint16Array(u8.buffer,0,NV*3),di=new Uint16Array(u8.buffer,NV*6,NI),dj=new Uint8Array(u8.buffer,NV*6+NI*2,NV*4),dw=new Uint8Array(u8.buffer,NV*10+NI*2,NV*4);
const J={},NOM=datos.juntas.map((j,i)=>{J[j[0]]={i,padre:j[1],p:V(j[2]),eje:j[3]?V(j[3]).normalize():null};return j[0]});
const G={};{let v=0,k=0;for(const[n,nv,ni,b]of datos.piezas){const p=new Float32Array(nv*3);for(let i=0;i<p.length;i++)p[i]=dq[v*3+i]/65535*(b[3+i%3]-b[i%3])+b[i%3];
  const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(p,3));g.setAttribute("skinIndex",new T.BufferAttribute(dj.slice(v*4,(v+nv)*4),4));g.setAttribute("skinWeight",new T.BufferAttribute(dw.slice(v*4,(v+nv)*4),4,true));g.setIndex(new T.BufferAttribute(di.slice(k,k+ni),1));g.computeVertexNormals();G[n]=g;v+=nv;k+=ni}}

/* ---------- escena ---------- */
const R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"});R.setClearColor(0,0);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const lienzo=R.domElement;lienzo.tabIndex=0;lienzo.setAttribute("role","img");host.prepend(lienzo);
const E=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.02,30),ctl=new T.OrbitControls(cam,lienzo);ctl.enableDamping=true;ctl.dampingFactor=.09;ctl.minDistance=.18;ctl.maxDistance=6;ctl.enablePan=false;
let libre=false;ctl.addEventListener("start",()=>{libre=true});
const pm=new T.PMREMGenerator(R);E.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;E.environmentIntensity=.42;pm.dispose();
E.add(new T.HemisphereLight(0xf4fff8,0x3f6b58,.9));const sol=new T.DirectionalLight(0xfff4e8,2.3);sol.position.set(1.2,3.4,2);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);Object.assign(sol.shadow.camera,{left:-1.3,right:1.3,top:1.3,bottom:-1.3,near:.5,far:7});sol.shadow.bias=-.0006;sol.shadow.normalBias=.012;E.add(sol,sol.target);
const luz2=new T.DirectionalLight(0xd6ffe9,.9);luz2.position.set(-2,1.5,-2);E.add(luz2);

/* ---------- esqueleto del paciente ---------- */
const HU=NOM.map(n=>{const b=new T.Bone();b.name=n;return b}),raiz=new T.Group();E.add(raiz);
NOM.forEach((n,i)=>{const j=J[n],q=j.padre<0?null:J[NOM[j.padre]];HU[i].position.copy(j.p);if(q){HU[i].position.sub(q.p);HU[j.padre].add(HU[i])}else raiz.add(HU[i])});
const INV=NOM.map(n=>new T.Matrix4().makeTranslation(-J[n].p.x,-J[n].p.y,-J[n].p.z)),ESQ=new T.Skeleton(HU,INV);

/* ---------- materiales ---------- */
/* todo se calcula sobre la posición de reposo: respiración, hundimiento de los dedos, ventana para ver adentro, dolor y marcas */
const U={uResp:{value:0},uVer:{value:new T.Vector4(0,0,0,.001)},uVerA:{value:0},uDol:{value:new T.Vector4(0,0,0,.05)},uDolA:{value:0},uPal:{value:new T.Vector4(0,0,0,.05)},uPalA:{value:0},uMar:{value:[new T.Vector4(),new T.Vector4()]},uH:{value:[0,1,2].map(()=>new T.Vector4(0,0,0,.03))},uHd:{value:[0,1,2].map(()=>new T.Vector3())},uPanza:{value:0},uAgua:{value:new T.Vector2(0,0)},uT:{value:0},uAsi:{value:0},uCol:{value:9}};
const DEFORMA=`uniform float uAsi;uniform float uResp,uPanza,uT;uniform vec4 uH[3];uniform vec3 uHd[3];varying vec3 vR;varying vec3 vMu;
vec3 respira(vec3 p,float ad){float m=smoothstep(1.06,1.17,p.y)*(1.-smoothstep(1.34,1.44,p.y))*step(abs(p.x),.155+.0*p.y);float f=smoothstep(-.06,.06,p.z);float q=uResp*(1.-uAsi*smoothstep(.01,-.03,p.x));p.x+=p.x*.075*q*m;p.z+=.013*q*m*f;p.y+=.006*q*m*f;p.z+=.007*uResp*ad*smoothstep(1.12,1.02,p.y)*smoothstep(.93,1.0,p.y)*f;return p;}
vec3 panza(vec3 p){float m=smoothstep(.95,1.04,p.y)*(1.-smoothstep(1.12,1.22,p.y))*step(abs(p.x),.17);p.x+=p.x*.24*uPanza*m;p.z+=.055*uPanza*m*smoothstep(-.03,.07,p.z);return p;}`;
function piel(color,op={}){
  const m=new T.MeshStandardMaterial({color,roughness:op.r??.62,metalness:0,transparent:!!op.ventana,side:T.FrontSide});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);if(op.u)Object.assign(s.uniforms,op.u);
    s.vertexShader=DEFORMA+"\n"+s.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
for(int i=0;i<3;i++){vec3 c=position-uH[i].xyz;float w=uH[i].w*uH[i].w;objectNormal+=dot(uHd[i],normal)*2.*c/w*exp(-dot(c,c)/w);}objectNormal=normalize(objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=position;transformed=panza(respira(transformed,1.));for(int i=0;i<3;i++){float d=distance(position,uH[i].xyz)/uH[i].w;transformed+=uHd[i]*exp(-d*d);}`).replace("#include <project_vertex>","#include <project_vertex>\nvMu=(modelMatrix*vec4(transformed,1.)).xyz;");
    s.fragmentShader=`uniform vec4 uVer,uDol,uPal,uMar[2];uniform vec2 uAgua;uniform float uVerA,uDolA,uPalA,uT;varying vec3 vR;varying vec3 vMu;\n`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${op.cara?"if(vR.y<.938&&vR.y>.768&&abs(vR.x)<.2)discard;":""}${op.ropa?"if(vR.y>.95+.004*sin(vR.x*9.)||vR.y<.753)discard;":""}
${op.cara?`float ch=exp(-pow(distance(vR,vec3(0.,1.535,.085))/.03,2.));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.,.86,.84),ch*.6);`:""}
float dd=distance(vR,uDol.xyz)/uDol.w;float onda=.72+.28*sin(uT*7.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.04,.03),clamp(exp(-dd*dd)*uDolA*onda,0.,.94));
float pp=distance(vR,uPal.xyz)/uPal.w;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.66,.50),clamp(exp(-pp*pp*pp*pp)*uPalA,0.,.8));
${op.cara||op.ropa?`float ag=uAgua.y*smoothstep(.93,.97,vR.y)*(1.-smoothstep(1.16,1.21,vR.y))*step(abs(vR.x),.2)*(1.-smoothstep(uAgua.x-.006,uAgua.x+.006+.003*sin(vR.y*60.+uT*2.),vMu.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.30,.72),ag*.72);`:""}
for(int i=0;i<2;i++)if(uMar[i].w>0.&&distance(vR,uMar[i].xyz)<uMar[i].w)diffuseColor.rgb=vec3(.10,.13,.42);`)
    .replace("#include <opaque_fragment>",`#include <opaque_fragment>
${op.ventana?`float vf=1.-smoothstep(uVer.w*.62,uVer.w,distance(vR,uVer.xyz));float fr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.2);gl_FragColor.a*=mix(1.,.10+.55*fr,vf*uVerA);`:""}`)
    .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\n")};
  m.customProgramCacheKey=()=>"p"+JSON.stringify(op);return m}
/* piezas internas: respiran con el tórax y bajan con el diafragma */
function interno(color,op={}){
  const m=new T.MeshPhysicalMaterial({color,roughness:op.r??.5,clearcoat:op.b??.35,clearcoatRoughness:.4,side:op.dos?T.DoubleSide:T.FrontSide,emissive:color,emissiveIntensity:0});
  m.userData.baja={value:op.baja||0};m.userData.t={value:new T.Vector3()};
  m.onBeforeCompile=s=>{s.uniforms.uResp=U.uResp;s.uniforms.uAsi=U.uAsi;s.uniforms.uCol=U.uCol;s.uniforms.uPanza=U.uPanza;s.uniforms.uT=U.uT;s.uniforms.uH=U.uH;s.uniforms.uHd=U.uHd;s.uniforms.uBaja=m.userData.baja;s.uniforms.uVer=U.uVer;s.uniforms.uVerA=U.uVerA;s.uniforms.uMueve=m.userData.t;
    s.vertexShader=DEFORMA+"uniform float uBaja;uniform vec3 uMueve;\n"+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=position;transformed+=uMueve;transformed.y-=uBaja*uResp;${op.torax?"transformed=respira(transformed,0.);":""}${op.cupula?"transformed.y-=.03*uResp*smoothstep(1.13,1.25,position.y);":""}`);
    /* fuera de la ventana no se dibuja nada: así un hueso no asoma por la piel de otra zona */
    s.fragmentShader="uniform float uCol,uVerA;uniform vec4 uVer;varying vec3 vR;\n"+s.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>\nif(uVerA<.02||distance(vR,uVer.xyz)>uVer.w*1.4)discard;");
    if(op.columna)s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>","#include <color_fragment>\nif(vR.y>uCol){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.66,.74),.85);if(fract((vR.y+vR.x*.3)*140.)<.45)discard;}")};
  m.customProgramCacheKey=()=>"i"+!!op.torax+!!op.cupula+!!op.columna;return m}
const INT={huesos:[0xeadfc3,{r:.7,b:.1,torax:1}],higado:[0x9c4433,{baja:.022}],vesicula:[0x5fa64a,{baja:.022}],bazo:[0x8a3b57,{baja:.02}],rinones:[0xa8513f,{baja:.014}],ureteres:[0xe0b27a,{}],colon:[0xd79a80,{}],apendice:[0xf0785a,{}],intestino:[0xe2a898,{}],diafragma:[0xb65a4a,{dos:1,cupula:1}],corazon:[0xb23a35,{}],bronquios:[0xf0b79c,{torax:1}],venas:[0x3f6fd0,{columna:1}],aorta:[0xd8443a,{}],art_radial:[0xe8382e,{}],art_cubital:[0xe8382e,{}],art_mano:[0xe8382e,{}],art_tibial:[0xe8382e,{}],art_pedia:[0xe8382e,{}],cerebro:[0xe3a9a0,{}],cerebelo:[0xd58f7e,{}],psoas:[0xc04a3e,{}],obturador:[0xc04a3e,{}],cuadriceps:[0xb8463b,{}],isquios:[0xb8463b,{}],gemelos:[0xb8463b,{}],aquiles:[0xefe6cf,{}],supraespinoso:[0xc9463a,{}],gluteo:[0xc04a3e,{}],pulgar:[0xc9563f,{}],retinaculo:[0xf0e9d2,{}],ciatico:[0xffd23f,{}],mediano:[0xffd23f,{}],medula:[0xffd23f,{}],lca:[0xff9d3c,{}],lcp:[0xf3e7bd,{}],lcm:[0xf3e7bd,{}],lcl:[0xf3e7bd,{}],tendon:[0xf0e9d2,{}],meniscos:[0x7fd0e6,{}],tiroides:[0xc4524a,{}]};
const M={},mk=(n,g,m,o)=>{const s=new T.SkinnedMesh(g,m);s.bind(ESQ,new T.Matrix4());s.frustumCulled=false;s.renderOrder=o;E.add(s);M[n]=s;return s};
const UR={};mk("piel",G.piel,piel(0xc48d68,{ventana:1,cara:1}),5).castShadow=true;M.piel.receiveShadow=true;
const mr=piel(0x2f6f86,{ventana:1,r:.85,ropa:1});mk("ropa",G.ropa,mr,6);M.ropa.receiveShadow=true;
mk("pelo",G.pelo,new T.MeshStandardMaterial({color:0x2c1d15,roughness:.85,side:T.DoubleSide,transparent:true}),7);mk("cejas",G.cejas,new T.MeshStandardMaterial({color:0x2c1d15,roughness:.9,side:T.DoubleSide}),7);mk("labio",G.labio,new T.MeshStandardMaterial({color:0xb56b5c,roughness:.55,side:T.DoubleSide}),7);mk("ojos",G.ojos,new T.MeshStandardMaterial({color:0xf3f1ea,roughness:.25}),7);mk("iris",G.iris,new T.MeshStandardMaterial({color:0x3a2a1c,roughness:.2}),7);
for(const k in INT)mk(k,G[k],interno(...INT[k]),1).visible=false;
const CABEZA=["pelo","cejas","labio","ojos","iris"];

/* ---------- pose ---------- */
/* posición del cuerpo: giro de la raíz y altura; la camilla está a .72 m */
const CAM_Y=.72,DEC={pie:[[0,0,0,1],[0,0,0]],supino:[qe(X,-90).toArray(),[0,CAM_Y+.125,.86]],semi:[qe(X,-90).toArray(),[0,CAM_Y+.125,.86]],prono:[qe(X,90).toArray(),[0,CAM_Y+.105,-.86]],
 sentado:[[0,0,0,1],[0,CAM_Y+.085-.897,0]],
 latI:[qe(Z,-90).premultiply(qe(X,-90)).toArray(),[0,0,0]],latD:[qe(Z,90).premultiply(qe(X,-90)).toArray(),[0,0,0]]};
/* de costado: x queda vertical y la cabeza mira a -z */
for(const[k,s]of[["latI",1],["latD",-1]]){const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,-s,0),new T.Vector3(0,0,-1),new T.Vector3(s,0,0)));DEC[k]=[q.toArray(),[0,CAM_Y+.19,.86]]}
/* semisentado: gira alrededor de la pelvis */
{const pv=V([0,.897,-.025]),q0=qe(X,-90),en=pv.clone().applyQuaternion(q0).add(V(DEC.supino[1]));for(const[k,g]of[["semi",35],["semi60",60]]){const q=qe(X,-90+g);DEC[k]=[q.toArray(),en.clone().add(new T.Vector3(0,.0,0)).sub(pv.clone().applyQuaternion(q)).toArray()]}}
const E0=9.5,cero={homD:[0,E0,0],homI:[0,E0,0]};
const LARGO={lum:3,tor:3,cue:3,homD:3,homI:3,cadD:3,cadI:3,rodD:4,rodI:4,munD:2,munI:2,tobD:2,tobI:2};
const pon=(n,...q)=>{const b=HU[J[n].i].quaternion.identity();for(const x of q)b.multiply(x)};
function articula(P){
  const g=(k,n=LARGO[k]||1)=>{const v=P[k]??cero[k];return v===undefined?Array(n).fill(0):Array.isArray(v)?[...v,0,0,0,0]:[v,0,0,0]};
  const ej=(n,r,f)=>pon(n,qe(X,r[0]*f),qe(Z,r[1]*f),qe(Y,r[2]*f));
  const l=g("lum"),t=g("tor"),c=g("cue");ej("lum",l,.34);ej("lum2",l,.33);ej("tor",l,.33);ej("tor2",t,1);ej("cue",c,.36);ej("cue2",c,.3);ej("cab",c,.34);{const p=g("pel",3);ej("pel",p,1)}
  for(const[L,s]of[["D",-1],["I",1]]){
    const h=g("hom"+L),e=g("esc"+L);pon("esc"+L,qe(Z,s*(e[0]||Math.max(0,h[1]-60)*.22)));const el=h[1]-(e[0]||Math.max(0,h[1]-60)*.22);
    pon("hom"+L,qe(Y,-s*h[0]),qe(Z,s*el),qe(Y,-s*h[2]+s*h[0]),qe(Z,-s*E0));pon("cod"+L,qe(X,-g("cod"+L)[0]));pon("pro"+L,qe(J["pro"+L].eje,-s*g("pro"+L)[0]));
    const w=g("mun"+L);pon("mun"+L,qe(J["med1"+L].eje,w[0]),qe(Z,-s*w[1]));dedos(n=>HU[J[n+L].i],L,P["ded"+L]||AGARRE.suave);
    const k=g("cad"+L);pon("cad"+L,qe(X,-k[0]),qe(Z,s*k[1]),qe(Y,s*k[2]));
    /* rodilla: flexión, valgo, rotación externa de la tibia y avance (mm) */
    const r=g("rod"+L),b=HU[J["rod"+L].i];pon("rod"+L,qe(X,r[0]),qe(Z,s*r[1]),qe(Y,s*r[2]));b.position.copy(J["rod"+L].p).sub(J["cad"+L].p);b.position.add(new T.Vector3(0,0,r[3]/1000).applyQuaternion(b.quaternion));
    const ro=HU[J["rot"+L].i];pon("rot"+L,qe(X,r[0]*.62));ro.position.copy(J["rot"+L].p).sub(J["cad"+L].p);const f=g("rotula"+L);ro.position.z+=(f[0]||0)/1000;ro.position.x+=(f[1]||0)/1000;
    const o=g("tob"+L);pon("tob"+L,qe(X,-o[0]),qe(Z,s*o[1]));pon("hal"+L,qe(X,-g("hal"+L)[0]));pon("ded"+L,qe(X,-g("pie"+L)[0]))}}
/* dedos: [índice, medio, anular, meñique] × [MCF, IFP, IFD] y pulgar [base, MCF, IF, hacia la palma] */
const AGARRE={suave:[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0,0]],plano:[[-22,-12,-10],[-24,-14,-12],[-22,-14,-10],[-18,-10,-8],[-14,-4,-4,0]],
 punta:[[-6,8,8],[-8,14,10],[-6,8,8],[-4,2,4],[-10,0,0,0]],gancho:[[-14,34,24],[-14,38,26],[-14,34,24],[-12,28,22],[-10,0,0,0]],garra:[[12,22,14],[10,26,16],[10,26,16],[12,22,14],[16,10,12,18]],
 abraza:[[22,36,24],[20,40,26],[20,40,26],[24,36,24],[22,18,18,26]],puño:[[58,82,56],[58,84,58],[60,82,56],[62,78,54],[30,30,30,34]],indice:[[-10,0,0],[52,80,50],[56,80,50],[58,74,48],[26,30,28,30]],
 percute:[[24,34,30],[34,44,34],[36,40,30],[36,36,28],[4,6,6,4]],plexi:[[-26,-14,-10],[-26,-16,-14],[-20,-12,-10],[-14,-8,-6],[-30,-4,-4,-6]],pinza:[[34,30,16],[44,50,30],[50,56,34],[54,54,34],[30,12,14,34]],mango:[[46,58,30],[52,66,36],[56,66,36],[58,62,34],[26,24,26,30]],pulgares:[[14,30,20],[14,32,22],[14,32,22],[14,28,20],[-8,-8,0,0]]};
function dedos(h,L,A){const a=typeof A==="string"?AGARRE[A]:A;["ind","med","anu","men"].forEach((d,i)=>{for(let k=0;k<3;k++)h(d+(k+1)).quaternion.copy(qe(J[d+(k+1)+L].eje,a[i][k]))});
  const s=L==="D"?-1:1;for(let k=0;k<3;k++)h("pul"+(k+1)).quaternion.copy(qe(J["pul"+(k+1)+L].eje,a[4][k]*.75));if(a[4][3])h("pul1").quaternion.premultiply(qe(Y,-s*a[4][3]))}

/* ---------- manos del examinador ---------- */
const guante=new T.MeshStandardMaterial({color:0x4fa9c4,roughness:.5,transparent:true}),manga=new T.MeshStandardMaterial({color:0xf4f6f3,roughness:.9,side:T.DoubleSide,transparent:true});
const corte=(m,a,b)=>{m.onBeforeCompile=s=>{s.vertexShader="attribute float lar;varying float vT;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvT=lar;");s.fragmentShader="varying float vT;\n"+s.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>\nif(vT<${a}||vT>${b})discard;`)};m.customProgramCacheKey=()=>"c"+a+b;return m};
function mano(L){
  const s=L==="D"?-1:1,g=G.piel,P=g.attributes.position,I=g.index.array,si=g.attributes.skinIndex.array,sw=g.attributes.skinWeight.array,c=J["cod"+L].p,m=J["mun"+L].p,d=m.clone().sub(c),l2=d.lengthSq(),v=new T.Vector3();
  const dedo=new Set(NOM.filter(n=>n.endsWith(L)&&/^(mun|ind|med|anu|men|pul)/.test(n)).map(n=>J[n].i)),ante=new Set([J["pro"+L].i,J["cod"+L].i]);
  const t=new Float32Array(P.count).fill(-9);for(let i=0;i<P.count;i++){let w=0;for(let k=0;k<4;k++)if(dedo.has(si[i*4+k])||ante.has(si[i*4+k]))w+=sw[i*4+k];if(w>200)t[i]=v.fromBufferAttribute(P,i).sub(c).dot(d)/l2}
  const nomb=["pro"+L,...NOM.filter(n=>dedo.has(J[n].i))],hh=nomb.map(()=>new T.Bone()),ix={};nomb.forEach((n,i)=>ix[J[n].i]=i);ix[J["cod"+L].i]=0;
  const G0=new T.Group();nomb.forEach((n,i)=>{const p=i?nomb.indexOf(NOM[J[n].padre]):-1;hh[i].position.copy(J[n].p);if(i){hh[i].position.sub(J[nomb[p]].p);hh[p].add(hh[i])}else G0.add(hh[0])});
  const corta=(a,b)=>{const f=[],mp=new Map(),ps=[],js=[],ws=[],ls=[],N=g.attributes.normal;for(let k=0;k<I.length;k+=3){const q=[I[k],I[k+1],I[k+2]];if(!q.every(i=>t[i]>a&&t[i]<b))continue;for(const i of q){if(!mp.has(i)){mp.set(i,ps.length/3);v.fromBufferAttribute(P,i);v.x+=N.getX(i)*.0006;v.y+=N.getY(i)*.0006;v.z+=N.getZ(i)*.0006;ps.push(v.x,v.y,v.z);ls.push(t[i]);for(let h=0;h<4;h++){const o=ix[si[i*4+h]];js.push(o??0);ws.push(o===undefined&&!ante.has(si[i*4+h])?0:sw[i*4+h]/255)}}f.push(mp.get(i))}}
    const r=new T.BufferGeometry();r.setAttribute("position",new T.Float32BufferAttribute(ps,3));r.setAttribute("skinIndex",new T.Uint8BufferAttribute(js,4));r.setAttribute("skinWeight",new T.Float32BufferAttribute(ws,4));r.setAttribute("lar",new T.Float32BufferAttribute(ls,1));r.setIndex(f);r.computeVertexNormals();return r};
  const sk=new T.Skeleton(hh,nomb.map(n=>new T.Matrix4().makeTranslation(-J[n].p.x,-J[n].p.y,-J[n].p.z))),mg=corte(guante.clone(),"0.6","99."),mm=manga.clone();
  /* manga: un tubo cerrado alrededor del antebrazo */
  const tela=(()=>{const n=16,lados=28,ej=d.clone().normalize(),u=new T.Vector3(1,0,0).addScaledVector(ej,-ej.x).normalize(),w=new T.Vector3().crossVectors(ej,u),ps=[],f=[],cen=x=>{const o=new T.Vector3();let k=0;for(let i=0;i<P.count;i++)if(Math.abs(t[i]-x)<.05){o.add(v.fromBufferAttribute(P,i));k++}return o.divideScalar(k||1)};
    const c0=cen(.35),c1=cen(.66),dir=c1.clone().sub(c0);for(let k=0;k<=n;k++){const x=k<2?0:k>n-2?1:(k-1)/(n-2),r=k===0?0:k===n?.026:mez(.056,.041,x),o=c0.clone().addScaledVector(dir,mez(-1.25,1,x));for(let j=0;j<lados;j++){const g=j/lados*Math.PI*2,q=r*(1+.012*Math.sin(j*3+k*1.7)*(k>1&&k<n-1));o.clone().addScaledVector(u,Math.cos(g)*q).addScaledVector(w,Math.sin(g)*q*.92).toArray(ps,ps.length);if(k){const a=(k-1)*lados+j,b=(k-1)*lados+(j+1)%lados;f.push(a,b,a+lados,b,b+lados,a+lados)}}}
    const r=new T.BufferGeometry(),m=ps.length/3;r.setAttribute("position",new T.Float32BufferAttribute(ps,3));r.setAttribute("skinIndex",new T.Uint8BufferAttribute(new Uint8Array(m*4),4));r.setAttribute("skinWeight",new T.Float32BufferAttribute(Float32Array.from({length:m*4},(_,i)=>i%4?0:1),4));r.setIndex(f);r.computeVertexNormals();return r})();
  const ms=[[corta(.4,99),mg],[tela,mm]].map(([g,m])=>{const x=new T.SkinnedMesh(g,m);x.bind(sk,new T.Matrix4());x.normalizeSkinWeights();x.frustumCulled=false;x.castShadow=true;x.renderOrder=3;E.add(x);return x});E.add(G0);G0.matrixAutoUpdate=false;
  const h=n=>hh[nomb.indexOf(n+L)],med=J["med1"+L].p,lat=J["ind1"+L].p.clone().sub(J["men1"+L].p).normalize(),f=med.clone().sub(m).normalize(),pal=new T.Vector3().crossVectors(f,lat).normalize();if(pal.z<0)pal.negate();
  return{L,s,G0,hh,h,ms,mats:[mg,mm],f,pal,lat,m,med,util:new T.Group()}}
const MA=mano("D"),MB=mano("I");
/* punto de la mano que toca, en coordenadas de reposo de la mano, con los dedos ya puestos */
const _m=new T.Matrix4();
function toque(H,c){
  const L=H.L,yema=(d,k,a,b)=>{const j=J[d+k+L];let di=d==="pul"?J["pul3"+L].p.clone().sub(J["pul2"+L].p).normalize():new T.Vector3().crossVectors(H.pal,j.eje).normalize();const pa=new T.Vector3().crossVectors(j.eje,di).normalize();return[d+k,j.p.clone().addScaledVector(di,a).addScaledVector(pa,b)]};
  let j,p;
  if(c==="palma"){j="mun";p=H.m.clone().lerp(H.med,.62).addScaledVector(H.pal,.021)}
  else if(c==="talon"){j="mun";p=H.m.clone().lerp(H.med,.18).addScaledVector(H.pal,.022)}
  else if(c==="dorso"){j="mun";p=H.m.clone().lerp(H.med,.6).addScaledVector(H.pal,-.014)}
  else if(c==="cubital"){j="mun";p=J["men1"+L].p.clone().lerp(H.m,.35).addScaledVector(H.lat,-.016).addScaledVector(H.pal,.008)}
  else if(c==="radial"){j="ind1";p=J["ind1"+L].p.clone().lerp(J["ind2"+L].p,.5).addScaledVector(H.lat,.010)}
  else if(c==="nudillos"){j="ind1";p=J["med1"+L].p.clone().addScaledVector(H.pal,-.008)}
  else if(c==="pulgar")[j,p]=yema("pul",3,.014,.008);
  else if(c==="indice")[j,p]=yema("ind",3,.014,.006);
  else if(c==="dedos"){[j,p]=yema("med",2,.004,.008)}
  else [j,p]=yema("med",3,.013,.006);
  const b=H.h(j);H.G0.matrix.identity();H.G0.updateMatrixWorld(true);return p.sub(J[j+L].p).applyMatrix4(b.matrixWorld)}

/* ---------- anclas: un punto de la piel que sigue al cuerpo ---------- */
const PP=G.piel.attributes.position,PN=G.piel.attributes.normal,cache=new Map(),HACIA={f:[0,0,1],e:[0,0,-1],d:[-1,0,0],i:[1,0,0],a:[0,1,0],b:[0,-1,0]};
function piso(l,p){ // vértice de la piel más cercano que mira hacia l
  const k=l+p.join();if(cache.has(k))return cache.get(k);const h=HACIA[l],pr=l==="f"||l==="e";let m=-1,md=1e9;
  for(let i=0;i<PP.count;i++){if(h&&PN.getX(i)*h[0]+PN.getY(i)*h[1]+PN.getZ(i)*h[2]<.35)continue;const x=PP.getX(i)-p[0],y=PP.getY(i)-p[1],z=pr&&p.length<3?0:PP.getZ(i)-(p[2]||0),d=x*x+y*y+z*z;if(d<md){md=d;m=i}}
  const r={i:m,p:new T.Vector3().fromBufferAttribute(PP,m),n:new T.Vector3().fromBufferAttribute(PN,m)};if(pr&&p.length<3){r.p.x=p[0];r.p.y=p[1]}cache.set(k,r);return r}
const si0=G.piel.attributes.skinIndex.array,sw0=G.piel.attributes.skinWeight.array,_a=new T.Matrix4();
function matriz(i,o){const e=o.elements.fill(0);for(let k=0;k<4;k++){const w=sw0[i*4+k]/255;if(!w)continue;_a.multiplyMatrices(HU[si0[i*4+k]].matrixWorld,INV[si0[i*4+k]]);for(let h=0;h<16;h++)e[h]+=_a.elements[h]*w}return o}
function deforma(p){const y=p.y,ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},m=ss(1.06,1.17,y)*(1-ss(1.34,1.44,y))*(Math.abs(p.x)<.155?1:0),f=ss(-.06,.06,p.z),r=U.uResp.value,q=p.clone();q.x+=q.x*.075*r*m;q.z+=.013*r*m*f+.007*r*ss(1.12,1.02,y)*ss(.93,1,y)*f;q.y+=.006*r*m*f;
  const k=ss(.95,1.04,y)*(1-ss(1.12,1.22,y))*(Math.abs(p.x)<.17?1:0),a=U.uPanza.value;q.x+=q.x*.24*a*k;q.z+=.055*a*k*ss(-.03,.07,q.z);return q}
/* {l:lado,p:[x,y,z]} sobre la piel, o {j:articulación,p:[x,y,z]} fijo a un hueso */
function ancla(a){
  if(a.j){const m=_a.clone().multiplyMatrices(HU[J[a.j].i].matrixWorld,INV[J[a.j].i]);return{p:V(a.p||[0,0,0]).applyMatrix4(m),n:V(a.n||[0,0,1]),m}}
  const q=piso(a.l,a.p),m=matriz(q.i,new T.Matrix4());return{p:deforma(q.p).applyMatrix4(m),n:(a.n?V(a.n):q.n.clone()).transformDirection(m),m}}

/* estado de una mano -> matriz en el mundo */
const _b=new T.Matrix4();
function coloca(H,h){
  dedos(H.h,H.L,h.g);const w=h.mun||[0,0];H.h("mun").quaternion.copy(qe(J["med1"+H.L].eje,w[0])).multiply(qe(Z,-H.s*w[1]));
  const A=ancla(h),n=A.n.normalize(),d=V(h.d).transformDirection(h.libre?_a.identity():A.m);d.addScaledVector(n,-d.dot(n)).normalize();const inc=(h.inc??0)*RAD,dd=d.clone().multiplyScalar(Math.cos(inc)).addScaledVector(n,-Math.sin(inc)),nn=n.clone().multiplyScalar(Math.cos(inc)).addScaledVector(d,Math.sin(inc));
  /* la palma mira a -nn y los dedos a dd; gir rota la mano alrededor de sus dedos */
  if(h.gir)nn.applyAxisAngle(dd,h.gir*RAD);
  const f=H.f.clone(),pa=H.pal.clone().addScaledVector(f,-H.pal.dot(f)).normalize(),r1=new T.Matrix4().makeBasis(f,pa,new T.Vector3().crossVectors(f,pa)),q=nn.clone().negate(),r2=new T.Matrix4().makeBasis(dd,q,new T.Vector3().crossVectors(dd,q));
  const c=toque(H,h.c),m=r2.multiply(r1.transpose()).multiply(_b.makeRotationFromQuaternion(H.h("mun").quaternion.clone().invert())),o=A.p.clone().addScaledVector(n,h.alto||0).sub(c.applyMatrix4(m));if(h.mov)o.add(V(h.mov).transformDirection(A.m).multiplyScalar(Math.hypot(...h.mov)));return m.setPosition(o)}

/* ---------- camilla, banquito y objetos ---------- */
const mat=(c,r=.7,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}),caja=(x,y,z,c,r)=>{const g=new T.Mesh(new T.BoxGeometry(x,y,z),mat(c,r));g.receiveShadow=true;return g};
const camilla=new T.Group();{const a=caja(.74,.09,1.94,0x1c6b57,.75);a.position.y=CAM_Y-.045;const s=caja(.66,.006,1.90,0xe9f1ec,.95);s.position.y=CAM_Y;camilla.add(a,s);const al=caja(.42,.055,.26,0xf6f8f4,.95);al.position.set(0,CAM_Y+.025,-.78);al.name="almohada";camilla.add(al);for(const x of[-.3,.3])for(const z of[-.82,.82]){const p=new T.Mesh(new T.CylinderGeometry(.018,.018,CAM_Y-.09,12),mat(0xb9c9c1,.35,.7));p.position.set(x,(CAM_Y-.09)/2,z);camilla.add(p)}}E.add(camilla);
const respaldo=new T.Group();{const a=caja(.74,.07,.86,0x1c6b57,.75);a.position.set(0,-.035,-.43);const b=caja(.66,.006,.84,0xe9f1ec,.95);b.position.set(0,.002,-.43);respaldo.add(a,b)}E.add(respaldo);
const piso_=new T.Mesh(new T.CircleGeometry(1.5,64),new T.ShadowMaterial({opacity:.28}));piso_.rotation.x=-Math.PI/2;piso_.receiveShadow=true;E.add(piso_);
const metal=mat(0xd6dedb,.25,.85),goma=mat(0x27312d,.6),UT={};
{const m=UT.martillo=new T.Group(),v=new T.Mesh(new T.CylinderGeometry(.0035,.0045,.2,12),metal);v.position.y=-.07;const c=new T.Mesh(new T.CapsuleGeometry(.011,.045,6,16),goma);c.rotation.x=Math.PI/2;c.position.y=.035;m.add(v,c);
 const d=UT.diapason=new T.Group(),a=new T.Shape();const u=new T.CatmullRomCurve3([[-.011,.12,0],[-.011,.04,0],[-.010,.022,0],[0,.012,0],[.010,.022,0],[.011,.04,0],[.011,.12,0]].map(V));d.add(new T.Mesh(new T.TubeGeometry(u,60,.0035,8),metal));const p=new T.Mesh(new T.CylinderGeometry(.0035,.0035,.06,10),metal);p.position.y=-.018;const b=new T.Mesh(new T.CylinderGeometry(.008,.008,.006,16),metal);b.position.y=-.05;d.add(p,b);
 const l=UT.punzon=new T.Group(),z=new T.Mesh(new T.CylinderGeometry(.0035,.0035,.13,10),mat(0xf0efe6,.5));z.position.y=-.035;const y=new T.Mesh(new T.CylinderGeometry(.0035,.0008,.02,10),mat(0xf0efe6,.5));y.position.y=.04;y.rotation.x=Math.PI;l.add(z,y)}
for(const k in UT){UT[k].visible=false;UT[k].traverse(o=>{if(o.isMesh){o.castShadow=true;o.renderOrder=3}});E.add(UT[k])}
/* cinta métrica sobre la piel */
const cinta=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({color:0xC6F432,side:T.DoubleSide}));cinta.renderOrder=8;cinta.visible=false;cinta.frustumCulled=false;E.add(cinta);
/* nivel de líquido: disco horizontal dentro del abdomen */
/* flechas */
const FL=[0,1,2].map(()=>{const m=new T.MeshBasicMaterial({color:0xC6F432,transparent:true,depthTest:false,toneMapped:false}),g=new T.Group(),t=new T.Mesh(new T.BufferGeometry(),m),c=new T.Mesh(new T.ConeGeometry(1,2.1,20),m);g.add(t,c);g.renderOrder=20;t.renderOrder=c.renderOrder=20;t.frustumCulled=false;g.visible=false;E.add(g);return{g,t,c,m}});
function flecha(F,f,t){
  const A=ancla(f),P=f.c.map(q=>V(q).applyMatrix4(A.m)),cu=new T.CatmullRomCurve3(P),l=cu.getLength(),r=(f.r||.0045),n=28,a=cu.getPointAt(Math.max(.05,1-r*3.6/l));F.t.geometry.dispose();
  const pts=[];for(let i=0;i<=12;i++)pts.push(cu.getPointAt(i/12*Math.max(.05,1-r*3.4/l)));F.t.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(pts),n,r,8);const e=cu.getPointAt(1),d=e.clone().sub(a).normalize();F.c.scale.setScalar(r*2.3);F.c.position.copy(e).addScaledVector(d,-r*2.4);F.c.quaternion.setFromUnitVectors(Y,d);
  F.g.visible=true;F.m.opacity=(f.o??1)*(.62+.38*Math.sin(t*4))}

/* ---------- estados ---------- */
const VACIO={dec:"supino",P:{},A:null,B:null,cam:{l:"f",p:[0,1.1],az:35,el:30,dist:2.2},ver:null,ve:[],resp:0,dol:null,hund:[],tags:[],fle:[],panza:0,brilla:[],pal:null,mar:null,cinta:null,resp0:0,baja:0,cor:1,sube:0,res:0,ocul:[],nivel:null,mueve:{}};
const mn=(a,b,t)=>{if(a===undefined)a=Array.isArray(b)?b.map(()=>0):0;if(b===undefined)b=Array.isArray(a)?a.map(()=>0):0;if(!Array.isArray(a)&&!Array.isArray(b))return mez(a,b,t);a=[].concat(a);b=[].concat(b);const n=Math.max(a.length,b.length),r=[];for(let i=0;i<n;i++)r.push(Array.isArray(a[i])||Array.isArray(b[i])?mn(a[i],b[i],t):mez(a[i]||0,b[i]||0,t));return r};
const agarre=g=>typeof g==="string"?AGARRE[g]:g||AGARRE.suave;
function mezclaP(a,b,t){const r={};for(const k of new Set([...Object.keys(a),...Object.keys(b)])){if(/^ded[DI]$/.test(k)){r[k]=mn(agarre(a[k]),agarre(b[k]),t);continue}r[k]=mn(a[k]??cero[k],b[k]??cero[k],t)}return r}
const desc=m=>{const p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3();m.decompose(p,q,s);return[p,q]};
let ult=null; // lo último que se vio: de ahí sale la mezcla
function guarda(){return ult}
function ponMano(H,h,ant,k){
  const vis=!!(h||(ant&&k<1));H.ms.forEach(m=>m.visible=vis);if(!vis)return null;let M1,op=1;
  if(h){M1=coloca(H,h);if(ant&&k<1){const[p0,q0]=ant.m,[p1,q1]=desc(M1);const g=mn(agarre(ant.g),agarre(h.g),k);dedos(H.h,H.L,g);const arco=Math.sin(k*Math.PI)*Math.min(.06,p0.distanceTo(p1)*.25),A=ancla(h);M1=new T.Matrix4().compose(p0.clone().lerp(p1,k).addScaledVector(A.n,arco),q0.clone().slerp(q1,k),new T.Vector3(1,1,1))}
    else if(!ant&&k<1){const A=ancla(h),e=M1.elements,o=.16*(1-k);e[12]+=A.n.x*o;e[13]+=A.n.y*o;e[14]+=A.n.z*o;op=k}}
  else{const[p,q]=ant.m;M1=new T.Matrix4().compose(p.clone().addScaledVector(ant.n,.16*k),q,new T.Vector3(1,1,1));op=1-k}
  H.mats.forEach(m=>{m.opacity=op*(h?.o??1);m.depthWrite=m.opacity>.5});H.G0.matrix.copy(M1);H.G0.updateMatrixWorld(true);const r=h&&k>=1?{m:desc(M1),g:h.g,n:ancla(h).n,h}:h?{m:desc(M1),g:k<1&&ant?mn(agarre(ant.g),agarre(h.g),k):h.g,n:ancla(h).n,h}:ant;return r}
const ojoPos=c=>{const A=ancla(c),d=c.dist,a=c.az*RAD,e=c.el*RAD;return[A.p,new T.Vector3(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)).multiplyScalar(d)]};
let marco=[1,0]; // ancho/alto y corrimiento
/* pinta un estado; de = estado anterior (guarda()), k = avance de la mezcla 0..1 */
function pinta(s,de,k,t){
  k=suave(Math.min(1,Math.max(0,k)));const a=de&&k<1?de:null;
  const D=DEC[s.dec],q=new T.Quaternion().fromArray(D[0]),p=V(D[1]);p.y+=s.sube;if(s.tilt)q.premultiply(qe(X,s.tilt[0])).premultiply(qe(Z,s.tilt[1]));if(a){q.copy(a.q.clone().slerp(q,k));p.copy(a.p.clone().lerp(p,k))}raiz.quaternion.copy(q);raiz.position.copy(p);
  const P=a?mezclaP(a.P,s.P,k):s.P;articula(P);raiz.updateMatrixWorld(true);
  const nu=(x,d=0)=>a?mez(a.s[x]??d,s[x]??d,k):s[x]??d;U.uT.value=t;U.uResp.value=nu("resp");U.uPanza.value=nu("panza");U.uAsi.value=nu("asi");U.uCol.value=nu("col",9);
  M.ojos.material.color.set(s.ojos===0?0xc48d68:0xf3f1ea);M.iris.visible=s.ojos!==0;
  const bola=(u,A,o,oa)=>{const n=o||oa;if(n){const z=n.l?piso(n.l,n.p).p:V(n.p);u.value.set(z.x,z.y,z.z,n.r)}A.value=o?(a?mez(oa?oa.a??1:0,o.a??1,k):o.a??1):a&&oa?(oa.a??1)*(1-k):0};
  bola(U.uVer,U.uVerA,s.ver,a?.s.ver);bola(U.uDol,U.uDolA,s.dol,a?.s.dol);bola(U.uPal,U.uPalA,s.pal,a?.s.pal);
  if(a&&s.ver&&a.s.ver){const f=o=>o.l?piso(o.l,o.p).p:V(o.p),z=f(a.s.ver).clone().lerp(f(s.ver),k);U.uVer.value.set(z.x,z.y,z.z,mez(a.s.ver.r,s.ver.r,k))}
  for(let i=0;i<3;i++){const h=s.hund[i],o=a?.s.hund[i],n=h||o;if(!n){U.uHd.value[i].set(0,0,0);continue}const z=piso(n.l,n.p);U.uH.value[i].set(z.p.x,z.p.y,z.p.z,n.r);U.uHd.value[i].copy(n.n?V(n.n):z.n).multiplyScalar(-(h?a?mez(o?.h||0,h.h,k):h.h:o.h*(1-k)))}
  for(let i=0;i<2;i++){const m=s.mar?.[i];if(m){const z=piso(m.l,m.p).p;U.uMar.value[i].set(z.x,z.y,z.z,m.r||.005)}else U.uMar.value[i].w=0}
  const ve=new Set([...(s.ve||[]),...(a&&U.uVerA.value>.02?a.s.ve||[]:[])]);for(const n in INT){const m=M[n];m.visible=U.uVerA.value>.01&&ve.has(n);if(!m.visible)continue;const b=s.brilla.includes(n);m.material.emissiveIntensity=b?.22+.2*Math.sin(t*4.5):0;const d=s.mueve[n]||[0,0,0],da=a?.s.mueve?.[n]||(a?[0,0,0]:d);m.material.userData.t.value.set(mez(da[0],d[0],a?k:1),mez(da[1],d[1],a?k:1),mez(da[2],d[2],a?k:1))}
  {const n=s.nivel,o=a?.s.nivel;U.uAgua.value.set(CAM_Y+(n?o?mez(o.h,n.h,k):n.h:o?.h||0),mez(o?.a??0,n?.a??0,a?k:1))}
  if(M.corazon.visible)M.corazon.material.userData.t.value.set(0,0,.0016*Math.max(0,Math.sin(t*7.2)));
  const cab=U.uVerA.value>.3&&U.uVer.value.y>1.45&&U.uVer.value.w>.14&&ve.has("cerebro");M.pelo.material.opacity=cab?.14:1;M.pelo.material.depthWrite=!cab;
  camilla.visible=s.dec!=="pie";camilla.children[2].visible=/supino|lat/.test(s.dec)&&!s.sinAlm;camilla.rotation.y=s.dec==="sentado"?Math.PI/2:0;camilla.position.z=s.dec==="sentado"?-.30:0;
  const rs=nu("res");respaldo.visible=rs>1;if(rs>1){respaldo.position.set(0,CAM_Y+.004,.055);respaldo.rotation.x=rs*RAD;camilla.children[2].visible=false}
  const rA=ponMano(MA,s.A,a?.A,a?k:1),rB=ponMano(MB,s.B,a?.B,a?k:1);
  for(const n in UT)UT[n].visible=false;for(const[H,h]of[[MA,s.A],[MB,s.B]])if(h?.util){const u=UT[h.util];u.visible=true;const b=H.h("ind1"),m=new T.Matrix4().makeTranslation(...J["ind1"+H.L].p.clone().negate().toArray()).premultiply(b.matrixWorld),z=J["ind2"+H.L].p.clone().addScaledVector(H.pal,h.ux??.020),f=h.ud==="f"?H.f.clone():H.lat.clone(),x=h.ud==="f"?H.lat.clone():H.f.clone().negate(),w=new T.Vector3().crossVectors(f,x);const r=new T.Matrix4().makeBasis(w,f,x);r.setPosition(z);if(h.ug)r.multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(...h.ug.map(g=>g*RAD))));u.matrixAutoUpdate=false;u.matrix.multiplyMatrices(m,r);u.matrixWorldNeedsUpdate=true}
  if(s.util){const u=UT[s.util.k],A=ancla(s.util);u.visible=true;u.matrixAutoUpdate=false;const d=s.util.d?V(s.util.d).transformDirection(A.m):A.n.clone(),qq=new T.Quaternion().setFromUnitVectors(Y,d);u.matrix.compose(A.p.clone().addScaledVector(A.n,s.util.alto||0),qq,new T.Vector3(1,1,1).multiplyScalar(s.util.esc||1));u.matrixWorldNeedsUpdate=true}
  cinta.visible=!!s.cinta;if(s.cinta){const[y0,y1]=s.cinta,n=18,v=[],f=[];for(let i=0;i<=n;i++){const A=ancla({l:"e",p:[0,mez(y0,y1,i/n)]}),l=new T.Vector3(1,0,0).transformDirection(A.m).multiplyScalar(.0055),c=A.p.clone().addScaledVector(A.n,.0035);v.push(...c.clone().add(l).toArray(),...c.sub(l).toArray());if(i)f.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)}cinta.geometry.dispose();cinta.geometry=new T.BufferGeometry();cinta.geometry.setAttribute("position",new T.Float32BufferAttribute(v,3));cinta.geometry.setIndex(f)}
  FL.forEach((F,i)=>{const f=s.fle[i];if(f&&(!a||k>.6))flecha(F,f,t);else F.g.visible=false});
  let[o,d]=ojoPos(s.cam);if(a){const x=new T.Spherical().setFromVector3(a.d),y=new T.Spherical().setFromVector3(d);let g=y.theta-x.theta;g=Math.atan2(Math.sin(g),Math.cos(g));d.setFromSpherical(new T.Spherical(mez(x.radius,y.radius,k),mez(x.phi,y.phi,k),x.theta+g*k));o=a.o.clone().lerp(o,k)}
  if(!libre){const z=Math.max(1,(s.cam.asp||1.25)/marco[0]);ctl.target.copy(o);cam.position.copy(o).addScaledVector(d,z)}
  sol.target.position.copy(o);sol.position.copy(o).add(new T.Vector3(.9,2.6,1.6));
  ctl.update();R.render(E,cam);marcas(s,!a||k>.7);
  ult={s,q,p,P,A:rA,B:rB,o,d}}
/* etiquetas: texto sobre la escena, con una línea hasta la estructura */
const _v=new T.Vector3();
function marcas(s,ver){const w=host.clientWidth,h=host.clientHeight,l=ver?s.tags:[];while(etiquetas.children.length<l.length){const e=document.createElement("span");e.innerHTML="<i></i><b></b>";etiquetas.append(e)}
  const pos=[];[...etiquetas.children].forEach((e,i)=>{const g=l[i];e.hidden=!g;if(!g)return;const b=e.lastChild,tx=typeof g.t==="function"?g.t():g.t;if(b.textContent!==tx)b.textContent=tx;e.className=g.k||"";_v.copy(ancla(g).p).project(cam);const x=(_v.x+1)*w/2,y=(1-_v.y)*h/2,bw=b.offsetWidth,bh=b.offsetHeight,lim=(v,a,c)=>Math.max(a,Math.min(c,v));let dx=g.dx??40,dy=g.dy??-40;if(w<520){dx*=.7;dy*=.8}
    let bx=lim(x+dx-(dx<0?bw:0),8,w-bw-8),by=lim(y+dy-bh/2,8,h-bh-8);for(const p of pos)if(bx<p[0]+p[2]+4&&bx+bw+4>p[0]&&by<p[1]+p[3]+4&&by+bh+4>p[1])by=lim(p[1]+p[3]+6,8,h-bh-8);pos.push([bx,by,bw,bh]);
    b.style.transform=`translate(${bx.toFixed(1)}px,${by.toFixed(1)}px)`;const ex=lim(x,bx,bx+bw),ey=lim(y,by,by+bh),L=Math.hypot(ex-x,ey-y),i0=e.firstChild;i0.style.width=L.toFixed(1)+"px";i0.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${Math.atan2(ey-y,ex-x).toFixed(4)}rad)`})}
function mide(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setPixelRatio(Math.min(devicePixelRatio||1,w<700?1.75:2));R.setSize(w,h,false);cam.aspect=w/h;marco=[w/h,0];cam.updateProjectionMatrix()}
const mira=new ResizeObserver(mide);mira.observe(host);mide();
lienzo.addEventListener("keydown",e=>{const g={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key],z={"+":.87,"=":.87,"-":1.15}[e.key];if(!g&&!z)return;e.preventDefault();libre=true;const v=cam.position.clone().sub(ctl.target),s=new T.Spherical().setFromVector3(v);if(g){s.theta+=g[0];s.phi=Math.max(.1,Math.min(3,s.phi+g[1]))}else s.radius*=z;cam.position.copy(ctl.target).add(v.setFromSpherical(s))});
return{pinta,guarda,olvida(){ult=null},centra(){libre=false},get libre(){return libre},set libre(v){libre=v},VACIO,lienzo,cam,ctl,J,HU,piso,ancla,articula,raiz,R,E,M,AGARRE,INT,
  mueveA(host2){host2.prepend(lienzo)},cierra(){mira.disconnect();ctl.dispose();R.dispose();R.forceContextLoss?.();lienzo.remove()}}};
