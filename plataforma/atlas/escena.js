/* Escena 3D del atlas. Forma parte del visor del modelo Z-Anatomy: se comparte con licencia CC BY-SA 4.0 (ver LICENCIA.txt). */
"use strict";
(()=>{
const T=THREE;
/* ---------- tintes: [natural, didáctico] por material del modelo ---------- */
const VIVOS=["#e9dcc0","#e8a33d","#5fa8d3","#d9705f","#7dbb6a","#b98bd0","#e5cf5a","#4fb8a6","#e38fb0","#9aa7e0"];
const FUNCION=[[/^Flexion$|Flexion hand/,"#c8553d"],[/^Extension$|Extension hand|Extensor/,"#3f7fb5"],[/Abduct/,"#d99a2b"],[/Adduct/,"#7a5fb0"],[/Internal rot/,"#3f9e7d"],[/External rot/,"#9bb53c"],[/Flexion fingers/,"#e08a6a"],[/Biarticular/,"#b8486f"],[/Mastic/,"#d06a2e"],[/Orbicularis/,"#c96a9a"],[/Levator/,"#5a9fd0"],[/Depressor/,"#8a6fc4"],[/Ingestion/,"#4fa88f"],[/Phonation/,"#d4b13c"],[/Trapezius|Superficial|Diaphragm/,"#c27a4a"]];
const NATURAL=[[/^_Rinon/,"#8f4034"],[/^_Vejiga/,"#c99584"],[/^_Bazo/,"#6f3040"],[/^_Higado|^Organ/,"#81372a"],[/^_Miocardio/,"#a5443a"],[/^_Valva/,"#e8d6bd"],
 [/^Bone|^Suture|^None/,"#ece4cf"],[/^Cartilage/,"#bfd0d2"],[/^Teeth$/,"#f4efe2"],[/^Teeth-roots|Dentine/,"#dfcfa8"],[/^Tendon/,"#e6dccb"],[/^Ligament/,"#ddd6c4"],[/capsule/,"#c9beb0"],[/^Fascia/,"#cfd6d4"],[/^Bursa/,"#7ab4c6"],[/^Fat/,"#dfbd66"],
 [/^Artery/,"#c5352b"],[/^Vein/,"#3d5fae"],[/^Pulmonary artery/,"#4f6fc0"],[/^Pulmonary vein/,"#cc4a44"],[/^Nerve/,"#ecca4b"],
 [/ lobe$|^Insula|^Interlobar|^Brain$/,"#d8aa9b"],[/^Brain-Inner/,"#c58f80"],[/^Cerebellum/,"#c39080"],[/afferent/,"#4f8fc4"],[/efferent/,"#c5524a"],[/^Nucleus/,"#b5705f"],[/^White matter/,"#ece5d8"],[/^LCR/,"#6cc3cf"],
 [/^Eye/,"#eeebe4"],[/^Iris/,"#4b7391"],[/^Cornea/,"#b9d2d8"],[/^Lung/,"#d49a92"],[/^Bronchi/,"#dcc9b3"],[/^Ductus/,"#dcbd8c"],[/^Gland/,"#d2a273"],[/^Intestine/,"#d5917f"],[/^Mucosa/,"#c9685f"],[/^Peritoneum/,"#e2be74"],[/^Gallbladder|^Biliary/,"#5f8a3c"],
 [/^Skin-in/,"#c97f6c"],[/^Skin/,"#dcae90"],[/^Nail/,"#e8c3b2"],[/^Black/,"#2e2420"],[/^Lymph/,"#7fb56a"],[/^(Origin|Muscular origin)/,"#e0503f"],[/^(End|Muscular ending)/,"#3f8fe0"]];
const DIDACTICO=[[/ lobe$|^Insula|^Interlobar/,n=>({F:"#5fa8d3",P:"#e8a33d",T:"#7dbb6a",O:"#d9705f",L:"#b98bd0"}[n[0]]||(n==="Insula"?"#e5cf5a":"#8f8a84"))],[/-(\d)$/,n=>VIVOS[+n.slice(-1)]]];
const natural=n=>(NATURAL.find(([r])=>r.test(n))||[0,"#a8433a"])[1];
const didactico=n=>{if(/^(Origin|End|Skin|Nerve|Lymph)/.test(n))return natural(n);for(const [r,f] of DIDACTICO)if(r.test(n))return f(n);const f=FUNCION.find(([r])=>r.test(n));return f?f[1]:natural(n)};
window.colorMaterial=natural;

window.montaEscena=function(host,D,{libre,alTocar,alMover,alQuieto}){
  const R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"});
  R.setClearColor(0,0);R.autoClear=false;R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.38;
  const lienzo=R.domElement;lienzo.tabIndex=0;lienzo.setAttribute("role","img");lienzo.setAttribute("aria-label","Cuerpo humano en 3D. Arrastrá para girar, usá la rueda o pellizcá para acercar y tocá una estructura para ver su nombre.");host.append(lienzo);
  const cam=new T.PerspectiveCamera(28,1,.01,50),ctl=new T.OrbitControls(cam,lienzo);
  ctl.enableDamping=true;ctl.dampingFactor=.09;ctl.minDistance=.03;ctl.maxDistance=12;ctl.zoomToCursor=true;ctl.zoomSpeed=1.1;
  const solida=new T.Scene(),velo=new T.Scene(),suelo=new T.Scene();
  const pm=new T.PMREMGenerator(R);solida.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;solida.environmentIntensity=.5;pm.dispose();
  const luz=new T.DirectionalLight(0xfff4e6,2.5),luz2=new T.DirectionalLight(0xcfe8ff,.75),hemi=new T.HemisphereLight(0xffffff,0x4a3a30,.55);solida.add(luz,luz.target,luz2,luz2.target,hemi);

  /* ---------- estado por pieza en una textura: desplazamiento + realce ---------- */
  const NP=D.piezas.length,LG=T.MathUtils.ceilPowerOfTwo(Math.ceil(Math.sqrt(NP+1))),est=new Float32Array(LG*LG*4),texE=new T.DataTexture(est,LG,LG,T.RGBAFormat,T.FloatType);
  const pal=new Uint8Array(256*2*4);D.materiales.forEach((n,i)=>[natural(n),didactico(n)].forEach((h,f)=>{const c=new T.Color(h).convertLinearToSRGB(),k=(f*256+i)*4;const s=new T.Color(h);pal[k]=parseInt(h.slice(1,3),16);pal[k+1]=parseInt(h.slice(3,5),16);pal[k+2]=parseInt(h.slice(5,7),16);
    pal[k+3]=/^(Artery|Vein|Pulmonary|_|Organ|Intestine|Mucosa|Eye|Cornea|Gall|Lung|Teeth$)/.test(n)?95:/^(Bone|Suture|None|Skin)/.test(n)?165:/Tendon|Ligament/.test(n)?120:140}));
  const ganglio=D.materiales.map(n=>/^Lymph/.test(n)); /* ganglios engrosados 2,5 mm para que se distingan */
  const texP=new T.DataTexture(pal,256,2,T.RGBAFormat,T.UnsignedByteType);texP.needsUpdate=true;
  const U={uE:{value:texE},uP:{value:texP},uL:{value:LG},uD:{value:0},uSep:{value:0},uFib:{value:1}};
  const VCAB=`attribute vec2 aQ;attribute vec2 aC;uniform sampler2D uE,uP;uniform float uL,uD,uSep;varying vec3 vCol;varying float vR,vK,vCav;
   vec4 estado(){float i=aQ.x;return texture2D(uE,(vec2(mod(i,uL),floor(i/uL))+.5)/uL);}`;
  const mat=new T.MeshStandardMaterial({color:0xffffff,metalness:0,roughness:.6,side:T.DoubleSide});
  mat.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
    s.vertexShader=VCAB+"\n"+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
     vec4 eE=estado();transformed+=eE.xyz*uSep;vK=eE.w;vec4 pp=texture2D(uP,vec2((aC.y+.5)/256.,(uD+.5)/2.));vCol=pow(pp.rgb,vec3(2.2));vR=pp.a;vCav=aC.x;`);
    s.fragmentShader="varying vec3 vCol;varying float vR,vK,vCav;\n"+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
     float cv=(vCav-.502)*2.;float so=clamp(1.-max(cv,0.)*1.55,.32,1.)+clamp(-cv,0.,.3)*.45;diffuseColor.rgb=vCol*mix(vec3(so),pow(vec3(so),vec3(.75,1.1,1.2)),.5);
     if(vK>.5&&vK<1.5)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.47,.86,.05),.24);`)
     .replace("#include <roughnessmap_fragment>","float roughnessFactor=vR;")
     .replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\nif(vK>.5&&vK<1.5)totalEmissiveRadiance+=vec3(.035,.06,.0);")};
  /* fantasma: contorno suave, para ver a través */
  const matV=new T.ShaderMaterial({uniforms:{...U,uO:{value:.5}},transparent:true,depthWrite:false,side:T.FrontSide,
    vertexShader:VCAB+"varying vec3 vN,vP;void main(){vec4 e=estado();vec4 m=modelViewMatrix*vec4(position+e.xyz*uSep,1.);vP=m.xyz;vN=normalMatrix*normal;vK=e.w;vCol=pow(texture2D(uP,vec2((aC.y+.5)/256.,(uD+.5)/2.)).rgb,vec3(2.2));gl_Position=projectionMatrix*m;}",
    fragmentShader:"varying vec3 vCol,vN,vP;varying float vK;uniform float uO;void main(){float f=1.-abs(dot(normalize(vN),normalize(vP)));float md=step(1.5,vK),a=(.045+.62*pow(f,2.4))*uO+md*.16;gl_FragColor=vec4(mix(vCol,vec3(.75,.9,.82),.45*(1.-md)),a);\n#include <colorspace_fragment>\n}"});
  /* identidad: qué pieza hay en cada punto (toque, nombres, contorno) */
  const matI=new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,blending:T.NoBlending,
    vertexShader:"attribute vec2 aQ;uniform sampler2D uE;uniform float uL,uSep;flat varying vec4 vI;varying float vZ;void main(){float i=aQ.x;vec4 e=texture2D(uE,(vec2(mod(i,uL),floor(i/uL))+.5)/uL);float j=i+1.;vI=vec4(mod(j,256.)/255.,floor(j/256.)/255.,e.w,1.);vec4 m=modelViewMatrix*vec4(position+e.xyz*uSep,1.);gl_Position=projectionMatrix*m;}",
    fragmentShader:"flat varying vec4 vI;void main(){gl_FragColor=vec4(vI.rg,vI.b>.5&&vI.b<1.5?1.:0.,1.);}"});
  const pant=new T.OrthographicCamera(-1,1,1,-1,0,1),cuad=(m)=>{const s=new T.Scene();const q=new T.Mesh(new T.PlaneGeometry(2,2),m);q.frustumCulled=false;s.add(q);return s};
  const VQ="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";
  const rtI=new T.WebGLRenderTarget(4,4,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)}),rtA=new T.WebGLRenderTarget(4,4,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false}),rtN=new T.WebGLRenderTarget(4,4,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)});
  const mAO=new T.ShaderMaterial({depthTest:false,depthWrite:false,blending:T.NoBlending,uniforms:{tD:{value:rtI.depthTexture},px:{value:new T.Vector2()},pj:{value:new T.Matrix4()},ipj:{value:new T.Matrix4()},r:{value:.02}},vertexShader:VQ.replaceAll("u;","u0;").replace("u=uv","u0=uv"),fragmentShader:`
   varying vec2 u0;uniform sampler2D tD;uniform vec2 px;uniform mat4 pj,ipj;uniform float r;
   vec3 P(vec2 c){float d=texture2D(tD,c).x;vec4 q=ipj*vec4(vec3(c,d)*2.-1.,1.);return q.xyz/q.w;}
   void main(){vec2 u=u0+px*.5;float d=texture2D(tD,u).x;if(d>=1.){gl_FragColor=vec4(1.);return;}
    vec3 p=P(u),a=P(u+vec2(px.x,0.))-p,b=p-P(u-vec2(px.x,0.)),c=P(u+vec2(0.,px.y))-p,e=p-P(u-vec2(0.,px.y));
    vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e));
    float an=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))),oc=0.;float R=r*pj[1][1]/-p.z*.5;R=min(R,.16);
    for(int i=0;i<14;i++){float t=(float(i)+.5)/14.,g=an+float(i)*2.39996;vec2 o=vec2(cos(g),sin(g))*R*t*vec2(px.x/px.y,1.);vec3 v=P(u+o)-p;float l=length(v);oc+=max(0.,dot(n,v)/max(l,1e-6)-.12)*smoothstep(1.,.35,l/(r*1.6));}
    gl_FragColor=vec4(vec3(clamp(1.-oc/14.*2.1,0.,1.)),1.);}`});
  const mMez=new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,uniforms:{tA:{value:rtA.texture},px:{value:new T.Vector2()}},vertexShader:VQ,fragmentShader:`
   varying vec2 u;uniform sampler2D tA;uniform vec2 px;void main(){float s=0.;for(int x=0;x<4;x++)for(int y=0;y<4;y++)s+=texture2D(tA,u+(vec2(float(x),float(y))-1.5)*px).r;s/=16.;gl_FragColor=vec4(mix(vec3(.16,.09,.08),vec3(1.),pow(s,1.25)),1.);}`});
  const mCon=new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,uniforms:{tI:{value:rtI.texture},px:{value:new T.Vector2()}},vertexShader:VQ,fragmentShader:`
   varying vec2 u;uniform sampler2D tI;uniform vec2 px;void main(){float c=texture2D(tI,u).b,m=0.;for(int i=0;i<8;i++){float a=float(i)*.7854;m=max(m,texture2D(tI,u+vec2(cos(a),sin(a))*px*2.).b);}float k=step(.5,m)*(1.-step(.5,c));if(k<.5)discard;gl_FragColor=vec4(.78,.96,.2,.95);}`});
  const qAO=cuad(mAO),qMez=cuad(mMez),qCon=cuad(mCon);

  /* ---------- carga de un sistema ---------- */
  const clara=D.piezas.map(p=>p[0]>=0&&/^(cornea|camera anterior|segmentum|corpus vitreum)/i.test(D.nodos[p[0]][1])),caja=D.piezas.map(()=>null),datos=[],pzSis=D.piezas.map(p=>D.geo[p[2]][0]),listas=D.sistemas.map(()=>[]);
  D.piezas.forEach((p,i)=>{listas[pzSis[i]].push(i);const g=D.geo[p[2]];let a=g.slice(4,7),b=g.slice(7,10);if(p[3]){const x=a[0];a=[-b[0],a[1],a[2]];b=[-x,b[1],b[2]]}caja[i]=new T.Box3(new T.Vector3(...a),new T.Vector3(...b))});
  async function infla(b64){const s=atob(b64),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);return new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}
  const pedidos=[];
  function carga(s,avisa){return pedidos[s]||=baja3d(s,avisa).catch(e=>{pedidos[s]=null;throw e})}
  async function baja3d(s,avisa){
    const r=await fetch(`datos/${D.sistemas[s][0]}.json${D.version||""}`);if(!r.ok)throw Error(D.sistemas[s][0]);let t;
    if(r.body){const u=[],le=r.body.getReader();let n=0;for(;;){const{done,value}=await le.read();if(done)break;u.push(value);n+=value.length;avisa?.(Math.min(1,n/D.sistemas[s][2]))}t=await new Blob(u).text()}else t=await r.text();
    const O=await infla(JSON.parse(t).g),mis=listas[s];let V=0,I=0;for(const i of mis){const g=D.geo[D.piezas[i][2]];V+=g[2];I+=g[3]*3}
    const pos=new Float32Array(V*3),nor=new Int8Array(V*4),aq=new Uint16Array(V*2),ac=new Uint8Array(V*2),ind=new Uint32Array(I),ini=new Map();let v0=0,i0=0,k=0;
    for(const i of mis){if(++k%60===0)await new Promise(r=>setTimeout(r));
      const p=D.piezas[i],g=D.geo[p[2]],n=g[2],m=g[3]*3,o=g[1],sg=p[3]?-1:1,e=[0,1,2].map(a=>(g[7+a]-g[4+a])/16383);
      for(let a=0;a<3;a++){let q=0;const lo=o+n*a,hi=o+n*(3+a),s2=a?1:sg;for(let j=0;j<n;j++){const z=O[lo+j]|O[hi+j]<<8;q+=(z>>>1)^-(z&1);pos[(v0+j)*3+a]=(g[4+a]+q*e[a])*s2}}
      let x=0,y=0,c=0;const ox=o+n*6,oy=o+n*7,oc=o+n*8,om=o+n*9;
      for(let j=0;j<n;j++){x=(x+O[ox+j])<<24>>24;y=(y+O[oy+j])<<24>>24;c=(c+O[oc+j])&255;let a=x/127,b=y/127,z=1-Math.abs(a)-Math.abs(b);if(z<0){const a2=(1-Math.abs(b))*(a<0?-1:1);b=(1-Math.abs(a))*(b<0?-1:1);a=a2}const l=127/Math.hypot(a,b,z),w=(v0+j)*4;nor[w]=a*l*sg;nor[w+1]=b*l;nor[w+2]=z*l;aq[(v0+j)*2]=i;ac[(v0+j)*2]=c;if(ganglio[O[om+j]])for(let q=0;q<3;q++)pos[(v0+j)*3+q]+=nor[w+q]*2e-5;ac[(v0+j)*2+1]=O[om+j]}
      const il=o+n*10,ih=il+m;let alto=-1;for(let j=0;j<m;j++){const q=alto+1-(O[il+j]|O[ih+j]<<8);if(q>alto)alto=q;ind[i0+j]=q+v0}
      if(p[3])for(let j=0;j<m;j+=3){const t=ind[i0+j];ind[i0+j]=ind[i0+j+1];ind[i0+j+1]=t}
      ini.set(i,[i0,m]);v0+=n;i0+=m}
    const at={position:new T.BufferAttribute(pos,3),normal:new T.BufferAttribute(nor,4,true),aQ:new T.BufferAttribute(aq,2),aC:new T.BufferAttribute(ac,2)};
    const nor3=new T.BufferAttribute(nor,4,true);at.normal=nor3;
    const hace=(m,e)=>{const g=new T.BufferGeometry();for(const a in at)g.setAttribute(a,at[a]);g.setIndex(new T.BufferAttribute(new Uint32Array(0),1));const q=new T.Mesh(g,m);q.frustumCulled=false;q.matrixAutoUpdate=false;e.add(q);return q};
    datos[s]={ind,ini,pos,m:hace(mat,solida),v:hace(matV,velo),firma:""};
    aplica();
  }

  /* ---------- qué se ve ---------- */
  let E={ver:new Set(),velo:new Set(),sel:new Set(),sep:0},sucio=true,quieto=0,avisado=false;
  const junta=(d,l)=>{let n=0;for(const i of l)n+=d.ini.get(i)[1];const o=new Uint32Array(n);n=0;for(const i of l){const [a,m]=d.ini.get(i);o.set(d.ind.subarray(a,a+m),n);n+=m}return o};
  function aplica(n){
    if(n)E={...E,...n};
    datos.forEach((d,s)=>{if(!d)return;const a=[],b=[];for(const i of listas[s]){if(E.sel.has(i)||E.ver.has(i)&&!clara[i])a.push(i);else if(E.velo.has(i)||E.ver.has(i))b.push(i)}
      const f=a.join()+"|"+b.join();if(f===d.firma)return;d.firma=f;for(const [m,l] of [[d.m,a],[d.v,b]]){m.geometry.index.array.length&&m.geometry.dispose();m.geometry.setIndex(new T.BufferAttribute(junta(d,l),1));m.visible=l.length>0}});
    const c=new T.Vector3(),q=new T.Vector3();let k=0;
    if(E.sep){for(const i of E.ver)caja[i].getCenter(q),c.add(q),k++;c.divideScalar(k||1)}
    est.fill(0);for(let i=0;i<NP;i++){if(E.sep){caja[i].getCenter(q).sub(c);est[i*4]=q.x;est[i*4+1]=q.y*.55;est[i*4+2]=q.z}est[i*4+3]=E.sel.has(i)?1:E.med?.has(i)?2:0}
    texE.needsUpdate=true;U.uSep.value=E.sep*1.6;ensucia()}
  const ensucia=()=>{sucio=true;quieto=0;if(avisado){avisado=false;alMover()}};
  ctl.addEventListener("change",ensucia);

  /* ---------- cámara ---------- */
  const DIR={tres:[-.55,.12,1],frente:[0,.03,1],costas:[0,.03,-1],ladod:[-1,.03,.02],ladoi:[1,.03,.02],arriba:[0,1,.02],abajo:[0,-1,.12]};
  let W=1,H=1,viaje=null;const obj=()=>{const b=new T.Box3();return b};
  function ventana(){const r=libre();cam.setViewOffset(W,H,W/2-(r.e+r.d)/2,H/2-(r.t+r.b)/2,W,H);return r}
  function encuadra(piezas,vista,ya){
    const b=obj();for(const i of piezas)b.union(caja[i]);if(b.isEmpty())b.set(new T.Vector3(-.35,0,-.15),new T.Vector3(.35,1.74,.15));
    if(E.sep){const c=b.getCenter(new T.Vector3());b.min.sub(c).multiplyScalar(1+E.sep*1.6).add(c);b.max.sub(c).multiplyScalar(1+E.sep*1.6).add(c)}
    const r=ventana(),d=vista?new T.Vector3(...DIR[vista]).normalize():cam.position.clone().sub(ctl.target).normalize(),c=b.getCenter(new T.Vector3());
    const ar=new T.Vector3(0,1,0),dx=new T.Vector3().crossVectors(ar,d).normalize(),dy=new T.Vector3().crossVectors(d,dx);let mx=0,my=0,mz=0;const q=new T.Vector3();
    for(let k=0;k<8;k++){q.set(k&1?b.max.x:b.min.x,k&2?b.max.y:b.min.y,k&4?b.max.z:b.min.z).sub(c);mx=Math.max(mx,Math.abs(q.dot(dx)));my=Math.max(my,Math.abs(q.dot(dy)));mz=Math.max(mz,Math.abs(q.dot(d)))}
    const t=Math.tan(T.MathUtils.degToRad(cam.fov/2)),fw=Math.max(80,r.d-r.e)/H,fh=Math.max(80,r.b-r.t)/H,dist=Math.max(.05,Math.max(mx/fw,my/fh)/t*1.1+mz*.75);
    const p=c.clone().addScaledVector(d,dist);if(ya||matchMedia("(prefers-reduced-motion:reduce)").matches){ctl.target.copy(c);cam.position.copy(p);viaje=null;ctl.update()}
    else viaje={t:0,a:ctl.target.clone(),b:c,da:cam.position.clone().sub(ctl.target),db:p.clone().sub(c)};ensucia()}
  /* gira alrededor del centro para mirar desde esa dirección */
  function gira(d){const l=cam.position.distanceTo(ctl.target);d=d.clone();d.y*=.6;if(d.lengthSq()<1e-8)return;viaje={t:0,a:ctl.target.clone(),b:ctl.target.clone(),da:cam.position.clone().sub(ctl.target),db:d.normalize().multiplyScalar(l)};ensucia()}
  const mide=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;W=w;H=h;const pr=Math.min(devicePixelRatio,w<760?1.75:2);R.setPixelRatio(pr);R.setSize(w,h);cam.aspect=w/h;const a=Math.round(w*pr),b=Math.round(h*pr);rtI.setSize(a,b);rtA.setSize(a>>1,b>>1);rtN.setSize(Math.round(w/2),Math.round(h/2));mAO.uniforms.px.value.set(1/a,1/b);mMez.uniforms.px.value.set(2/a,2/b);mCon.uniforms.px.value.set(1/a,1/b);ventana();ensucia()};
  new ResizeObserver(mide).observe(host);mide();

  /* ---------- dibujo ---------- */
  function identidad(rt){solida.overrideMaterial=matI;const bg=solida.environment;solida.environment=null;R.setRenderTarget(rt);R.clear();R.render(solida,cam);solida.overrideMaterial=null;solida.environment=bg;R.setRenderTarget(null)}
  let idFresca=false,oclusion=true;
  function dibuja(fino){
    const dist=cam.position.distanceTo(ctl.target);cam.near=Math.max(.004,dist*.05);cam.far=dist+6;cam.updateProjectionMatrix();cam.updateMatrixWorld();
    const d=new T.Vector3(-.75,.95,1.05).applyQuaternion(cam.quaternion);luz.position.copy(d);luz2.position.copy(new T.Vector3(1,.1,.25).applyQuaternion(cam.quaternion));
    const ao=oclusion||fino;R.info.autoReset=true;
    if(ao||E.sel.size){identidad(rtI);idFresca=true}
    if(ao){mAO.uniforms.pj.value.copy(cam.projectionMatrix);mAO.uniforms.ipj.value.copy(cam.projectionMatrixInverse);mAO.uniforms.r.value=Math.min(.03,dist*.03);R.setRenderTarget(rtA);R.render(qAO,pant);R.setRenderTarget(null)}
    R.clear();R.render(solida,cam);if(ao)R.render(qMez,pant);if(datos.some(d=>d&&d.v.visible))R.render(velo,cam);if(E.sel.size)R.render(qCon,pant)}
  let ant=0,lentos=0;
  function paso(t){requestAnimationFrame(paso);const dt=Math.min(100,t-ant);ant=t;
    if(viaje){viaje.t=Math.min(1,viaje.t+dt/650);const k=1-(1-viaje.t)**3,l=viaje.da.length()+(viaje.db.length()-viaje.da.length())*k,v=viaje.da.clone().normalize().lerp(viaje.db.clone().normalize(),k);if(v.lengthSq()<1e-3)v.set(1,0,0);ctl.target.lerpVectors(viaje.a,viaje.b,k);cam.position.copy(ctl.target).addScaledVector(v.normalize(),l);if(viaje.t===1)viaje=null;ensucia()}
    ctl.update();
    if(sucio){sucio=false;quieto=0;dibuja(false);if(dt>55&&++lentos>12)oclusion=false}
    else if(++quieto===9){dibuja(true);avisado=true;alQuieto()}}
  if(!window.PRUEBA)requestAnimationFrame(paso);

  /* ---------- toque ---------- */
  let baja=null,dedos=0;lienzo.addEventListener("pointerdown",e=>{dedos++;viaje=null;baja=dedos===1?[e.clientX,e.clientY]:null});
  const suelta=e=>{dedos=Math.max(0,dedos-1);if(e.type!=="pointerup"||!baja)return;const g=e.pointerType==="touch"?12:5;if(Math.hypot(e.clientX-baja[0],e.clientY-baja[1])<=g){const q=lienzo.getBoundingClientRect();alTocar(pieza(e.clientX-q.left,e.clientY-q.top,e.pointerType==="touch"?12:4))}baja=null};
  addEventListener("pointerup",suelta);addEventListener("pointercancel",suelta);
  function pieza(x,y,rad=4){identidad(rtN);const w=rtN.width,h=rtN.height,cx=Math.round(x/W*w),cy=Math.round(h-1-y/H*h),r=Math.ceil(rad/2),n=2*r+1,b=new Uint8Array(n*n*4);const x0=Math.max(0,Math.min(w-n,cx-r)),y0=Math.max(0,Math.min(h-n,cy-r));R.readRenderTargetPixels(rtN,x0,y0,n,n,b);let m=-1,md=1e9;
    for(let j=0;j<n*n;j++){const id=b[j*4]+b[j*4+1]*256;if(!id)continue;const d=Math.hypot(x0+j%n-cx,y0+(j/n|0)-cy);if(d<md){md=d;m=id-1}}return m}
  /* piezas a la vista con un punto donde apoyar su nombre */
  function aLaVista(){identidad(rtN);const w=rtN.width,h=rtN.height,b=new Uint8Array(w*h*4);R.readRenderTargetPixels(rtN,0,0,w,h,b);const m=new Map();
    for(let j=0;j<w*h;j++){const id=b[j*4]+b[j*4+1]*256;if(!id)continue;let q=m.get(id);if(!q)m.set(id,q=[0,0,0,0,0,1e9]);q[0]++;q[1]+=j%w;q[2]+=j/w|0}
    for(let j=0;j<w*h;j++){const id=b[j*4]+b[j*4+1]*256;if(!id)continue;const q=m.get(id),d=(j%w-q[1]/q[0])**2+((j/w|0)-q[2]/q[0])**2;if(d<q[5]){q[5]=d;q[3]=j%w;q[4]=j/w|0}}
    return{lista:[...m].map(([i,q])=>({i:i-1,n:q[0],x:q[3]/w*W,y:(1-q[4]/h)*H})),en(x,y){const j=(Math.round((1-y/H)*h)*w+Math.round(x/W*w));return b[j*4]+b[j*4+1]*256-1}}}
  /* ¿la propia pieza tapa ese punto de su superficie, visto desde la cámara? */
  function tapa(i,x,y,z){const d=datos[pzSis[i]];if(!d)return true;const [a,m]=d.ini.get(i),o=i*4,k=U.uSep.value,p=new T.Vector3(x,y,z),c=cam.position.clone().sub(new T.Vector3(est[o]*k,est[o+1]*k,est[o+2]*k)),l=p.distanceTo(c)-.0015,r=new T.Ray(c,p.sub(c).normalize()),q=[0,0,0].map(()=>new T.Vector3()),h=new T.Vector3();
    for(let j=a;j<a+m;j+=3){for(let v=0;v<3;v++)q[v].fromArray(d.pos,d.ind[j+v]*3);if(r.intersectTriangle(q[0],q[1],q[2],false,h)&&h.distanceTo(c)<l)return true}return false}
  const rayo=new T.Vector3();
  function proyecta(x,y,z,i){const o=i*4;rayo.set(x+est[o]*U.uSep.value,y+est[o+1]*U.uSep.value,z+est[o+2]*U.uSep.value);const d=rayo.distanceTo(cam.position);rayo.project(cam);return{x:(rayo.x+1)/2*W,y:(1-rayo.y)/2*H,d}}
  return{gira,carga,aplica,tapa,encuadra,ventana,ensucia,aLaVista,proyecta,pieza,caja,cam,ctl,dibuja,lienzo,colores(d){U.uD.value=d?1:0;ensucia()},estado:()=>E,listo:s=>!!datos[s],pzSis,triangulos:()=>R.info.render.triangles,salta(){viaje=null}};
};
})();
