"use strict";{
const $=i=>document.getElementById(i),T=THREE,CALMO=matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const lee=(k,d)=>{try{return JSON.parse(localStorage.getItem("corazon."+k))??d}catch{return d}},graba=(k,v)=>{try{localStorage.setItem("corazon."+k,JSON.stringify(v))}catch{}};
const puro=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z]/g,"");
const mezcla=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- sonido ---------- */
let son=lee("son",true),ac;
const bip=(f,d=.05,v=.04,t="sine",q=0)=>{if(!son)return;try{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+q;o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch{}};
const sTecla=()=>bip(340+Math.random()*60,.04,.05,"triangle"),sBien=()=>[523,659,784].forEach((f,i)=>bip(f,.22,.05,"sine",i*.07)),sMal=()=>bip(150,.14,.07,"triangle"),sAbre=a=>(a?[260,390,520]:[520,390,260]).forEach((f,i)=>bip(f,.12,.03,"sine",i*.05));

/* ---------- materiales ---------- */
const COL={ad:0x9c3b3a,ai:0xa84440,vd:0xb5342f,vi:0xa92a28,tabique:0x8f2323,val:0xf0dcb8,pap:0xc4544a,art:0xd9473a,pul:0x4f74c4,ven:0x4867b0,vpu:0xd0574c,cor:0xff7a3d,vca:0x5d86d6};
const color=k=>COL[k]??(/^(tri|mit|ao_[dip]$|pu_)/.test(k)?COL.val:/^pap/.test(k)?COL.pap:/^(ao_|arco|tbc|tci|sci)/.test(k)?COL.art:/^(tp|ap[id])/.test(k)?COL.pul:/^vc/.test(k)?COL.ven:/^vp/.test(k)?COL.vpu:/^(seno|v_)/.test(k)?COL.vca:COL.cor);
const CARNE=/^(ad|ai|vd|vi|tabique|pap)/,PARED=new Set(["ad","ai","vd","vi"]);
const plano=new T.Plane(new T.Vector3(0,0,-1),99),uT={value:0};
const RUIDO=`float hh(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float nn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return nn(p)*.55+nn(p*2.3+3.)*.3+nn(p*5.1)*.15;}`;
function material(k){
  const c=new T.Color(color(k)),u={uF:{value:0},uH:{value:0},uB:{value:0},uD:{value:0},uG:{value:PARED.has(k)?1:0},uM:{value:CARNE.test(k)?1:0},uT};
  const m=new T.MeshPhysicalMaterial({color:c,roughness:.46,metalness:0,clearcoat:.55,clearcoatRoughness:.32,side:T.DoubleSide,transparent:true,clippingPlanes:[plano],forceSinglePass:true});
  m.userData=u;
  m.onBeforeCompile=h=>{Object.assign(h.uniforms,u);
    h.vertexShader="attribute float grasa;varying float vG;varying vec3 vO;\n"+h.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvG=grasa;vO=position;");
    h.fragmentShader="uniform float uD,uF,uH,uB,uG,uM,uT;varying float vG;varying vec3 vO;uniform mat3 normalMatrix;\n"+RUIDO+"\n"+h.fragmentShader
     .replace("#include <color_fragment>",`#include <color_fragment>
      float r1=fb(vO*vec3(16.,11.,16.)),r2=fb(vO*34.+7.);
      diffuseColor.rgb*=mix(1.,.72+.56*r1,uM);
      float gr=uG*smoothstep(.34,.62,vG*1.05+(r2-.5)*.55);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.56,.2)*(.8+.4*r2),gr*.92);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.66,.0),uH*.97);`)
     .replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      if(uM>.5&&uF<.9){vec3 q=vO*vec3(20.,13.,20.),w=vO*46.;float e=.35,n0=nn(q),n1=nn(w);
       vec3 g=vec3(nn(q+vec3(e,0,0)),nn(q+vec3(0,e,0)),nn(q+vec3(0,0,e)))-n0,k=vec3(nn(w+vec3(e,0,0)),nn(w+vec3(0,e,0)),nn(w+vec3(0,0,e)))-n1;
       vec3 d=normalMatrix*(g*(.55-.3*gr)+k*(.12+.75*gr))*(1.-.7*uH);d-=normal*dot(d,normal);normal=normalize(normal-d*faceDirection);}`)
     .replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      totalEmissiveRadiance+=vec3(.30,.52,.0)*uH*(.3+.12*sin(uT*4.))+vec3(.9,1.,.6)*uB;`)
     .replace("#include <opaque_fragment>",`#include <opaque_fragment>
      if(!gl_FrontFacing){if(uF>.5)discard;gl_FragColor.rgb=mix(diffuseColor.rgb*vec3(.62,.5,.5),vec3(.5,.8,.05),uH*.6);}
      float bo=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.2);gl_FragColor.a=mix(1.,.035+.42*bo,uF);`)
     .replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
      {float nv=abs(dot(normal,normalize(vViewPosition)));gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(vec3(dot(gl_FragColor.rgb,vec3(.3,.6,.1))),gl_FragColor.rgb,.55)*.62,uD);
      gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.78,.98,.16)*(.42+.62*nv)+uB*.3+.05*sin(uT*4.),uH*(gl_FrontFacing?.94:.6));}`)};
  return m;
}

/* ---------- escena ---------- */
const caja=$("escena");let render;
try{render=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"})}catch{}
const HAY=!!render;if(!HAY)$("carga").textContent="Este navegador no puede mostrar gráficos 3D. Probá con otro o actualizalo.";if(HAY){
render.setClearColor(0,0);render.localClippingEnabled=true;render.toneMapping=T.ACESFilmicToneMapping;render.toneMappingExposure=1.18;render.sortObjects=true;
const lienzo=render.domElement;lienzo.tabIndex=0;lienzo.setAttribute("role","img");lienzo.setAttribute("aria-label","Corazón en 3D. Con las flechas del teclado gira.");caja.prepend(lienzo);
const cena=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.05,60),raiz=new T.Group();cena.add(raiz);
{const pm=new T.PMREMGenerator(render);cena.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;cena.environmentIntensity=.55;pm.dispose()}
const l1=new T.DirectionalLight(0xfff4e8,2.6),l2=new T.DirectionalLight(0xc9ffe2,1.5),l3=new T.DirectionalLight(0xffffff,.7);l1.position.set(-2.5,3.5,4);l2.position.set(3.5,1,-3);l3.position.set(2,-3,3);cena.add(l1,l2,l3);
let W=1,H=1,sucio=true,Z=1;const piezas={};
let est=null; // estructuras del nivel: {e, grupo, centro, tam, k:avance de la separación, ...}
const NIV={esencial:ESENCIAL,completo:COMPLETO};let nivel=lee("nivel","esencial");if(!NIV[nivel])nivel="esencial";
const S={modo:"explorar",abierto:0,abre:false,dentro:false,corte:false,nombres:true,gira:false,sel:null,aisla:false};
const giro={y:0,x:0},meta={y:0,x:0};const PI=Math.PI,gr=a=>a*PI/180;const FRENTE={y:gr(-4),x:gr(4)};Object.assign(giro,FRENTE);Object.assign(meta,FRENTE);
const zoom={v:1,m:1,x:0,y:0,mx:0,my:0};

async function carga(){
  const r=await fetch("corazon.json"+VERSION);if(!r.ok)throw Error("corazon.json");
  const d=await r.json(),s=atob(d.geometria),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
  const V=d.piezas.reduce((n,p)=>n+p[1],0),I=d.piezas.reduce((n,p)=>n+p[2],0),q=new Uint16Array(u.buffer,0,V*3),ix=new Uint16Array(u.buffer,V*6,I),no=new Int8Array(u.buffer,V*6+I*2,V*3),gs=new Uint8Array(u.buffer,V*9+I*2,V);let v=0,i=0;
  for(const[k,nv,ni,b]of d.piezas){const p=new Float32Array(nv*3);for(let j=0;j<nv*3;j++)p[j]=q[v*3+j]/65535*(b[3+j%3]-b[j%3])+b[j%3];
    const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(p,3));g.setAttribute("normal",new T.BufferAttribute(no.slice(v*3,(v+nv)*3),3,true));g.setAttribute("grasa",new T.BufferAttribute(gs.slice(v,v+nv),1,true));g.setIndex(new T.BufferAttribute(ix.slice(i,i+ni),1));g.boundingBox=new T.Box3(new T.Vector3(b[0],b[1],b[2]),new T.Vector3(b[3],b[4],b[5]));g.computeBoundingSphere();
    const m=new T.Mesh(g,material(k));m.frustumCulled=false;m.userData.k=k;m.userData.id=new T.MeshBasicMaterial({side:T.DoubleSide,clippingPlanes:[plano],toneMapped:false});piezas[k]=m;v+=nv;i+=ni}
}
/* cada estructura del nivel es un grupo que gira alrededor de su propio centro */
function agrupa(){
  raiz.clear();const c=new T.Vector3();
  est=NIV[nivel].map((e,i)=>{const bx=new T.Box3();e.m.forEach(k=>bx.union(piezas[k].geometry.boundingBox));const centro=bx.getCenter(new T.Vector3()),g=new T.Group();
    let r=0;for(const k of e.m){const p=piezas[k],a=p.geometry.attributes.position;p.position.copy(centro).negate();p.material.userData.uH.value=0;for(let j=0;j<a.count;j+=3)r=Math.max(r,c.fromBufferAttribute(a,j).distanceToSquared(centro));p.userData.id.color.setRGB((i+1)/255,0,0,T.LinearSRGBColorSpace);g.add(p)}
    raiz.add(g);return{e,i,g,centro,r:Math.sqrt(r),x:0,y:0,s:1,f:0,h:0,d:0,dm:0,fm:0,hm:0,pd:e.m.some(k=>PARED.has(k)),ord:0}});
  casillas();aplica();
}
const deId=id=>est.find(s=>s.e.id===id);

/* casillas de la vista desarmada, en el plano de la pantalla */
let casa={w:1,h:1,c:1,f:1};const rollo={v:0,max:0};const PX=()=>2*Math.tan(gr(13))*Z/H;
function casillas(){
  if(!est)return;const n=est.length,mo=W<700,lab=mo?44:54,mw=mo?86:104,mh=mo?112:104,aw=W-(mo?12:24),ah=H-(mo?8:20);let m=null;
  for(let c=2;c<=n&&(aw/c>=mw||c===2);c++){const f=Math.ceil(n/c),h=ah/f;if(h<mh)continue;const l=Math.min(aw/c*.9,h-lab-6);if(!m||l>m.l)m={l,c,f,w:aw/c,h}}
  if(!m){const c=Math.max(2,Math.floor(aw/mw)),w=aw/c;m={l:Math.min(w*.9,mh-lab),c,f:Math.ceil(n/c),w,h:Math.max(mh,w*.9+lab+6)};m.l=Math.min(w*.9,m.h-lab-6)}
  const u=PX();casa=m;rollo.max=Math.max(0,(m.h*m.f-ah)/2);rollo.v=-rollo.max;
  est.forEach((s,i)=>{const f=Math.floor(i/m.c),c=i%m.c,en=f===m.f-1?n-f*m.c:m.c;s.px=(c-(en-1)/2)*m.w;s.py=((m.f-1)/2-f)*m.h+lab/2;s.x=s.px*u;s.y=s.py*u;s.s=Math.min(m.l*u/2/s.r,2.8);s.ord=c/m.c*.5+f/m.f*.5});
}
function mide(){W=caja.clientWidth||1;H=caja.clientHeight||1;render.setPixelRatio(Math.min(devicePixelRatio||1,W<700?2:2));render.setSize(W,H,false);cam.aspect=W/H;Z=Math.max(4.75,4.75/Math.min(1,W/H*1.02));if(S.nombres&&S.modo==="explorar"&&W>=700)Z*=1.1;cam.position.z=Z;cam.updateProjectionMatrix();casillas();sucio=true;viejo=true}
new ResizeObserver(mide).observe(caja);

/* ---------- qué se ve y qué se ilumina ---------- */
function aplica(){
  if(!est)return;const foco=S.modo==="practicar"?P.s:S.sel;
  for(const s of est){const yo=s===foco;let f=0;
    if(S.modo==="practicar"){if((foco?.e.in||foco?.e.x)&&!yo)f=s.e.in?.8:1}
    else{if((S.dentro||foco?.e.in||foco?.e.x)&&!s.e.in&&!yo)f=s.pd?1:.86;if((foco?.e.in||foco?.e.x)&&s.e.in&&!yo)f=.7;if(S.aisla&&foco&&!yo)f=1}
    if(S.abre)f=0;s.fm=f;s.hm=yo?1:0;s.dm=foco&&!yo?(S.modo==="practicar"?1:.6):0}
  viejo=true;sucio=true;
}
function elige(s,mover=true){S.sel=s;if(!s)S.aisla=false;aplica();ficha();lista();if(s&&mover&&!S.abre)mira(s);sucio=true}
function mira(s){const[y,x]=s.e.v||[0,0];let a=gr(y);while(a-giro.y>PI)a-=2*PI;while(a-giro.y<-PI)a+=2*PI;meta.y=a;meta.x=gr(x);S.gira&&boton("girar",S.gira=false)}

/* ---------- lectura de identidades: quién se ve en cada punto ---------- */
const NI=220;let tId=null,datos=null,iw=1,ih=1,viejo=true,ultima=0;const fuera=new T.Scene();
function lee_ids(){
  iw=W>=H?NI:Math.max(40,Math.round(NI*W/H));ih=W>=H?Math.max(40,Math.round(NI*H/W)):NI;if(!tId||tId.width!==iw||tId.height!==ih){tId?.dispose();tId=new T.WebGLRenderTarget(iw,ih,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});datos=new Uint8Array(iw*ih*4)}
  const env=cena.environment,gu=[];cena.environment=null;for(const s of est)for(const m of s.g.children){gu.push([m,m.material,m.visible]);m.material=m.userData.id;m.visible=m.visible&&s.fm<.5}
  const pt=polvo?.visible;if(polvo)polvo.visible=false;
  render.setRenderTarget(tId);render.clear();render.render(cena,cam);render.readRenderTargetPixels(tId,0,0,iw,ih,datos);render.setRenderTarget(null);
  for(const[m,a,v]of gu){m.material=a;m.visible=v}cena.environment=env;if(polvo)polvo.visible=pt;
}
const enPunto=(x,y)=>{if(!datos)return null;const c=Math.floor(x/W*iw),f=Math.floor((1-y/H)*ih);let mejor=null;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const X=c+a,Y=f+b;if(X<0||Y<0||X>=iw||Y>=ih)continue;const v=datos[(Y*iw+X)*4];if(v){mejor=est[v-1];break}}return mejor||null};

/* ---------- nombres ---------- */
const etiq=new Map();
function nombres(){
  const capa=$("nombres"),svg=$("lineas"),ver=S.nombres&&S.modo==="explorar";
  if(!ver||(S.abierto>.02&&S.abierto<.98)||(!S.abre&&S.abierto>.02)){capa.style.opacity=svg.style.opacity=0;capa.style.visibility="hidden";return}
  capa.style.opacity=svg.style.opacity=1;capa.style.visibility="";const usa=new Set();
  const pon=(s,cls)=>{let b=etiq.get(s.e.id);if(!b||b.s!==s){b?.b.remove();b={s,b:document.createElement("button"),w:0};b.b.tabIndex=-1;b.b.textContent=s.e.n;b.b.onclick=()=>elige(S.sel===s?null:s);capa.append(b.b);etiq.set(s.e.id,b)}const c=cls+(s===S.sel?" s":"");if(b.b.className!==c.trim()){b.b.className=c.trim();b.w=0}usa.add(s.e.id);return b};
  let dib="";
  if(S.abre){const px=1/PX();for(const s of est){const b=pon(s,"cel"),w=casa.w;b.b.style.width=(w-4)+"px";b.b.style.fontSize=Math.max(10.8,Math.min(13.5,w/8.6))+"px";b.b.style.transform=`translate(${W/2+s.px*zoom.v+zoom.x*px-w/2+2}px,${H/2-(s.py-casa.l/2)*zoom.v-zoom.y*px-rollo.v}px)`}}
  else{
    const c={};for(let f=0;f<ih;f++)for(let x=0;x<iw;x++){const v=datos[(f*iw+x)*4];if(v){const o=c[v]??={n:0,x:0,y:0};o.n++;o.x+=x;o.y+=f}}
    const cerca={};for(const v in c){const o=c[v];o.x/=o.n;o.y/=o.n;cerca[v]={d:1e9}}
    for(let f=0;f<ih;f++)for(let x=0;x<iw;x++){const v=datos[(f*iw+x)*4];if(!v)continue;const d=(x-c[v].x)**2+(f-c[v].y)**2;if(d<cerca[v].d)cerca[v]={d,x,y:f}}
    let l=Object.keys(c).filter(v=>c[v].n>=(iw*ih)*.00016||est[v-1]===S.sel).map(v=>({s:est[v-1],n:c[v].n,x:(cerca[v].x+.5)/iw*W,y:(1-(cerca[v].y+.5)/ih)*H}));
    const alto=W<700?25:30,cabe=Math.floor((H-20)/alto),tope=W<700?Math.min(6,cabe):Math.min(13,cabe);
    l.sort((a,b)=>(b.s===S.sel)-(a.s===S.sel)||b.n-a.n);const cen=l.reduce((n,o)=>n+o.x,0)/(l.length||1);const lad=[[],[]];
    for(const o of l){let k=o.x<cen?0:1;if(lad[k].length>=tope)k=1-k;if(lad[k].length<tope)lad[k].push(o)}
    let minX=W,maxX=0;for(let f=0;f<ih;f+=2)for(let x=0;x<iw;x++)if(datos[(f*iw+x)*4]){minX=Math.min(minX,x/iw*W);maxX=Math.max(maxX,x/iw*W)}
    lad.forEach((g,k)=>{g.sort((a,b)=>a.y-b.y);let y=8;for(const o of g){o.b=pon(o.s,"");o.b.b.style.width="";o.b.b.style.fontSize="";o.w=o.b.w||=o.b.b.offsetWidth;o.t=Math.max(y,o.y-alto/2);y=o.t+alto}
      let lim=H-8;for(let i=g.length-1;i>=0;i--){g[i].t=Math.min(g[i].t,lim-alto);lim=g[i].t}
      for(const o of g){const x=k?Math.max(4,Math.min(W-o.w-6,maxX+(W<700?6:44))):Math.min(W-o.w-4,Math.max(6,minX-(W<700?6:44)-o.w)),yy=o.t+alto/2-2,xb=k?x:x+o.w,q=k?-1:1;o.b.b.style.transform=`translate(${x}px,${o.t}px)`;
        dib+=`<g${o.s===S.sel?' class="s"':""}><path d="M${xb} ${yy}h${q*(W<700?4:14)}L${o.x.toFixed(1)} ${o.y.toFixed(1)}"/><circle cx="${o.x.toFixed(1)}" cy="${o.y.toFixed(1)}" r="3"/></g>`}});
  }
  svg.innerHTML=dib;for(const[k,b]of etiq)if(!usa.has(k)){b.b.remove();etiq.delete(k)}
}

/* ---------- partículas del acierto ---------- */
let polvo=null;
function estalla(s){
  if(CALMO)return;polvo?.parent?.remove(polvo);polvo?.geometry.dispose();polvo?.material.dispose();const tot=s.e.m.reduce((n,k)=>n+piezas[k].geometry.attributes.position.count,0),N=3600,p=new Float32Array(N*3),n=new Float32Array(N*3),r=new Float32Array(N);let i=0;
  for(const k of s.e.m){const g=piezas[k].geometry,a=g.attributes.position,b=g.attributes.normal,q=Math.min(N-i,Math.ceil(N*a.count/tot));for(let j=0;j<q;j++,i++){const v=Math.random()*a.count|0;p.set([a.getX(v)-s.centro.x,a.getY(v)-s.centro.y,a.getZ(v)-s.centro.z],i*3);n.set([b.getX(v),b.getY(v),b.getZ(v)],i*3);r[i]=Math.random()}}
  const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(p,3));g.setAttribute("normal",new T.BufferAttribute(n,3));g.setAttribute("azar",new T.BufferAttribute(r,1));
  polvo=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},e:{value:H*render.getPixelRatio()/900}},
    vertexShader:"attribute float azar;uniform float t,e;varying float a;varying float z;void main(){float r=fract(azar*7.31);vec3 q=position+normal*(.01+t*(.06+.34*azar*azar))+(vec3(fract(azar*37.7),fract(azar*91.3),fract(azar*53.1))-.5)*.09+vec3(sin(azar*90.+t*5.),t*.5*r,cos(azar*70.+t*4.))*.045*t;a=(1.-smoothstep(.45+.4*r,1.,t));z=azar;vec4 p=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*p;gl_PointSize=e*(9.+13.*r)*(1.-.5*t)*5.2/-p.z;}",
    fragmentShader:"varying float a;varying float z;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(mix(vec3(.776,.957,.196),vec3(.97,1.,.9),step(.62,z)),a*smoothstep(.5,.3,d));}"}));
  polvo.renderOrder=5;polvo.frustumCulled=false;s.g.add(polvo);polvo.userData.t0=performance.now();for(const k of s.e.m)piezas[k].material.userData.uB.value=.9;
}

/* ---------- cuadro ---------- */
const suave=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,qg=new T.Quaternion(),eu=new T.Euler(),pv=new T.Vector3();let ant=0;
function cuadro(ahora){
  requestAnimationFrame(cuadro);const dt=Math.min(.05,(ahora-ant)/1000);ant=ahora;if(!est)return;let vivo=false;const ir=(v,m,k)=>{const d=m-v;if(Math.abs(d)<.0008)return m;vivo=true;return CALMO?m:v+d*(1-Math.exp(-dt*k))};
  if(S.gira&&!arr.size){meta.y+=dt*.45;vivo=true}
  giro.y=ir(giro.y,meta.y,9);giro.x=ir(giro.x,meta.x,9);zoom.v=ir(zoom.v,zoom.m,12);zoom.x=ir(zoom.x,zoom.mx,9);zoom.y=ir(zoom.y,zoom.my,9);
  const mt=S.abre?1:0;if(S.abierto!==mt){S.abierto=CALMO?mt:Math.max(0,Math.min(1,S.abierto+(mt?dt:-dt)/1.15));vivo=true;viejo=true}
  if(vivo)viejo=true;
  for(const s of est){const f=ir(s.f,s.fm,10),h=ir(s.h,s.hm,12);const dd=ir(s.d,s.dm,10);s.f=f;s.h=h;s.d=dd;for(const m of s.g.children){const u=m.material?.userData;if(!u?.uF)continue;u.uF.value=f;u.uH.value=h;u.uD.value=dd;if(u.uB.value>.002){u.uB.value*=Math.exp(-dt*5);vivo=true}m.material.depthWrite=f<.5;m.renderOrder=s.hm?3:f>.02?2:0}if(s.h>.02&&!CALMO&&S.modo==="practicar")vivo=true}
  if(polvo){const t=(performance.now()-polvo.userData.t0)/1150;if(t>=1){polvo.parent?.remove(polvo);polvo.geometry.dispose();polvo.material.dispose();polvo=null}else{polvo.material.uniforms.t.value=1-Math.pow(1-t,2.2);vivo=true}}
  plano.constant=ir(plano.constant,S.corte&&!S.abre?.95-1.5*$("rcorte").value/100:plano.constant>3?99:1.3,10);if(!S.corte&&plano.constant>=1.29)plano.constant=99;else if(S.corte&&plano.constant>3)plano.constant=1.3;
  if(!vivo&&!sucio){if(viejo&&ahora-ultima>60)etiqueta(ahora);return}sucio=false;
  uT.value=ahora/1000;qg.setFromEuler(eu.set(giro.x,giro.y,0,"XYZ"));
  for(const s of est){const k=suave(Math.max(0,Math.min(1,S.abierto*1.5-s.ord*.5)));pv.copy(s.centro).applyQuaternion(qg);const arco=Math.sin(k*PI)*.35;s.g.position.set(pv.x*(1-k)+s.x*k,pv.y*(1-k)+s.y*k,pv.z*(1-k)+arco);s.g.quaternion.copy(qg);s.g.scale.setScalar(1+(s.s-1)*k)}
  raiz.scale.setScalar(zoom.v);raiz.position.set(zoom.x,zoom.y+rollo.v*PX()*suave(S.abierto),0);
  render.render(cena,cam);if(viejo&&ahora-ultima>(vivo?110:0))etiqueta(ahora);
}
function etiqueta(t){viejo=false;ultima=t;lee_ids();nombres()}

/* ---------- dedo y mouse ---------- */
const rolla=d=>{rollo.v=Math.max(-rollo.max,Math.min(rollo.max,rollo.v-d));sucio=viejo=true};
const arr=new Map();let mov=0,pel=0,previa=null;
lienzo.addEventListener("pointerdown",e=>{lienzo.setPointerCapture(e.pointerId);arr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(arr.size===1)mov=0;else mov=99;pel=0});
lienzo.addEventListener("pointermove",e=>{const a=arr.get(e.pointerId);
  if(!a){if(e.pointerType==="mouse"){const r=caja.getBoundingClientRect(),s=S.modo==="explorar"&&enPunto(e.clientX-r.left,e.clientY-r.top);caja.classList.toggle("toca",!!s);lienzo.title=s&&!S.nombres?s.e.n:""}return}
  const dx=e.clientX-a.x,dy=e.clientY-a.y;a.x=e.clientX;a.y=e.clientY;mov+=Math.abs(dx)+Math.abs(dy);
  if(arr.size===1){if(mov<4)return;meta.y+=dx*.0085;if(S.abre&&rollo.max)rolla(dy);else meta.x=Math.max(-1.5,Math.min(1.5,meta.x+dy*.0085))}
  else{const[p,q]=[...arr.values()],d=Math.hypot(p.x-q.x,p.y-q.y),u=2*Math.tan(gr(13))*Z/H;if(pel)zoom.m=zoom.v=Math.max(.6,Math.min(5,zoom.v*d/pel));pel=d;zoom.mx=zoom.x+=dx/2*u;zoom.my=zoom.y-=dy/2*u}
  sucio=viejo=true});
const suelta=e=>{const a=arr.delete(e.pointerId);if(arr.size<2)pel=0;if(a&&!arr.size&&mov<(e.pointerType==="touch"?12:5)&&e.type==="pointerup"&&S.modo==="explorar"){const r=caja.getBoundingClientRect();if(viejo)etiqueta(performance.now());const s=enPunto(e.clientX-r.left,e.clientY-r.top);elige(s===S.sel?null:s,false);if(s)bip(520,.07,.03)}};
lienzo.addEventListener("pointerup",suelta);lienzo.addEventListener("pointercancel",suelta);
lienzo.addEventListener("wheel",e=>{e.preventDefault();if(S.abre&&rollo.max&&!e.ctrlKey)return rolla(-e.deltaY);zoom.m=Math.max(.6,Math.min(5,zoom.m*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0014))));if(zoom.m<=1)zoom.mx=zoom.my=0;sucio=true},{passive:false});
lienzo.addEventListener("dblclick",()=>{zoom.m=1;zoom.mx=zoom.my=0;sucio=true});
lienzo.addEventListener("keydown",e=>{const d={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,-.2],ArrowDown:[0,.2]}[e.key];if(!d)return;e.preventDefault();meta.y+=d[0];meta.x=Math.max(-1.5,Math.min(1.5,meta.x+d[1]));sucio=true});
lienzo.addEventListener("webglcontextlost",e=>{e.preventDefault();$("carga").hidden=false;$("carga").textContent="El 3D se detuvo. Recargá la página."});

/* ---------- panel de explorar ---------- */
const boton=(b,v)=>$("b-"+b).setAttribute("aria-pressed",!!v);
const hex=k=>"#"+color(k).toString(16).padStart(6,"0");
function lista(){
  const q=puro($("q").value),l=est.filter(s=>!q||[s.e.n,...(s.e.o||[])].some(n=>puro(n).includes(q)));
  $("lista").innerHTML=l.length?GRUPOS.map(([g,n])=>{const x=l.filter(s=>s.e.g===g);return x.length?`<h3>${n}</h3>`+x.map(s=>`<button data-id="${s.e.id}" aria-current="${s===S.sel}"><i style="background:${hex(s.e.m[0])}"></i>${esc(s.e.n)}</button>`).join(""):""}).join(""):`<p>No hay ninguna estructura con ese nombre${nivel==="esencial"?" en el nivel esencial. Probá en Completo":""}.</p>`;
  if(S.sel&&!$("lado").matches(":hover"))$("lista").querySelector("[aria-current=true]")?.scrollIntoView({block:"nearest"});
}
const chico=matchMedia("(max-width:900px)");
function hoja(ab,solo=false){$("lado").classList.toggle("ab",ab);$("lado").classList.toggle("solo",solo);$("abre").setAttribute("aria-expanded",ab)}
function ficha(){
  const f=$("ficha"),s=S.sel;f.hidden=!s;if(!s){if(chico.matches)hoja(false);return}
  f.innerHTML=`<h2>${esc(s.e.n)}</h2><p>${esc(s.e.d)}</p>${s.e.o?`<p class="ot">También: ${esc(otros(s.e))}.</p>`:""}<div><button data-f="aisla" aria-pressed="${S.aisla}">${S.aisla?"Mostrar todo":"Ver sola"}</button><button class="cl" data-f="cierra">Cerrar</button></div>`;
  if(chico.matches)hoja(true,true);
}
const TILDES={atrio:"atrio",septum:"septum",valvula:"válvula",musculo:"músculo",musculos:"músculos",aortico:"aórtico",toracica:"torácica",aorta:"aorta",braquiocefalica:"braquiocefálica",braquiocefalico:"braquiocefálico",carotida:"carótida",comun:"común",cardiaca:"cardíaca",bicuspide:"bicúspide"};
const otros=e=>e.o.map(n=>n.split(" ").map(p=>TILDES[p]||p).join(" ")).join(", ");
$("ficha").onclick=e=>{const b=e.target.closest("[data-f]")?.dataset.f;if(b==="cierra")elige(null);if(b==="aisla"){S.aisla=!S.aisla;if(S.abre)abreCierra(false);aplica();ficha()}};
$("lista").onclick=e=>{const b=e.target.closest("[data-id]");if(b){const s=deId(b.dataset.id);elige(s===S.sel?null:s);bip(520,.07,.03)}};
$("q").oninput=lista;$("abre").onclick=()=>hoja(true);
caja.addEventListener("pointerdown",()=>{if(chico.matches&&$("lado").classList.contains("ab")&&!$("lado").classList.contains("solo"))hoja(false)});
function abreCierra(v){S.abre=v;boton("desarmar",v);$("b-desarmar").lastElementChild.textContent=v?"Armar":"Desarmar";zoom.m=1;zoom.mx=zoom.my=0;document.body.classList.toggle('des',v);if(v){S.aisla=false;S.corte=false;boton("corte",false);$("corte").hidden=true}sAbre(v);aplica();ficha()}
$("b-desarmar").onclick=()=>abreCierra(!S.abre);
$("b-dentro").onclick=()=>{S.dentro=!S.dentro;boton("dentro",S.dentro);if(S.dentro&&S.abre)abreCierra(false);aplica()};
$("b-corte").onclick=()=>{S.corte=!S.corte;boton("corte",S.corte);$("corte").hidden=!S.corte;if(S.corte&&S.abre)abreCierra(false);sucio=viejo=true};
$("rcorte").oninput=()=>{sucio=viejo=true};
$("b-nombres").onclick=()=>{S.nombres=!S.nombres;boton("nombres",S.nombres);mide()};
$("b-girar").onclick=()=>{S.gira=!S.gira;boton("girar",S.gira);sucio=true};
$("b-inicio").onclick=()=>{S.dentro=S.corte=S.gira=false;for(const b of["dentro","corte","girar"])boton(b,false);$("corte").hidden=true;if(S.abre)abreCierra(false);let y=FRENTE.y;while(y-giro.y>PI)y-=2*PI;while(y-giro.y<-PI)y+=2*PI;meta.y=y;meta.x=FRENTE.x;zoom.m=1;zoom.mx=zoom.my=0;elige(null)};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&S.modo==="explorar"&&!$("dinf").open){if(chico.matches)hoja(false);if(S.sel)elige(null)}});

/* ---------- práctica ---------- */
const P={s:null,fila:[],i:0,n:0,d:"",fallos:0,copia:false,racha:0,mejorR:0,limpias:0,rev:new Set(),t0:0,fase:"",rel:0,rev2:false};
const letrasDe=n=>[...n.normalize("NFC")].filter(c=>c!==" ");
/* si lo escrito sigue otro nombre aceptado, las casillas muestran ese */
const vale=(e,d)=>[e.n,...(e.o||[])].find(n=>puro(n).startsWith(d));
function empieza(l){Object.assign(P,{fila:mezcla(l||est),i:0,d:"",racha:0,mejorR:0,limpias:0,rev:new Set(),t0:Date.now(),todo:!l});P.n=P.fila.length;pone()}
function pone(){clearTimeout(P.rel);if(P.i>=P.fila.length)return termina();Object.assign(P,{s:P.fila[P.i],d:"",fallos:0,copia:false,fase:"escribe"});aplica();mira(P.s);zoom.m=P.s.r<.18?1.75:P.s.r<.32?1.35:1.08;pv.copy(P.s.centro).applyEuler(eu.set(meta.x,meta.y,0,"XYZ"));zoom.mx=-pv.x*zoom.m*(zoom.m-1);zoom.my=-pv.y*zoom.m*(zoom.m-1);pintaP()}
function pintaP(){
  const e=P.s.e,ok=P.fase==="bien",n=vale(e,P.d)||e.n,ls=letrasDe(n);$("juego").className="";$("m-paso").textContent=`${Math.min(P.i+1,P.fila.length)} de ${P.fila.length}`;$("m-racha").textContent=P.racha>1?`${P.racha} seguidas`:"";$("m-racha").className=P.racha>1?"si":"";
  $("barra").firstElementChild.style.width=(P.i+(ok?1:0))/P.fila.length*100+"%";$("pregunta").textContent=ok?"":P.copia?"Copiá el nombre. Vuelve a aparecer al final.":"¿Qué parte del corazón está iluminada?";$("pregunta").style.visibility=ok?"hidden":"";
  let j=0;$("palabra").innerHTML=n.split(" ").map(p=>`<span>${[...p].map(c=>{const h=j<P.d.length,x=j===P.d.length&&!ok;j++;return`<b class="${h||ok?"":P.copia?"h":"v"}${x?" c":""}">${esc(c)}</b>`}).join("")}</span>`).join(" ");
  $("palabra").classList.toggle("ok",ok);$("palabra").setAttribute("aria-label",ok||P.copia?n:`${ls.length} letras, ${P.d.length} escritas`);
  $("dato").textContent=ok?e.d:P.pista||P.fallos>1?e.p:"";
  $("acc").innerHTML=ok?`<button class="lleno" data-p="sigue">Siguiente</button>`:P.copia?"":`<button class="borde" data-p="letra">Dame una letra</button><button class="borde" data-p="pista">Pista</button><button class="borde" data-p="ver">No la sé</button>`;
}
function letra(c){
  if(P.fase!=="escribe")return;const d=P.d+c,n=vale(P.s.e,d);
  if(!n){P.fallos++;P.racha=0;sMal();const w=$("palabra");w.classList.remove("no");void w.offsetWidth;pintaP();w.classList.add("no");return}
  P.d=d;sTecla();if([P.s.e.n,...(P.s.e.o||[])].some(x=>puro(x)===d)&&!(puro(P.s.e.n)!==d&&puro(P.s.e.n).startsWith(d)))return bien();pintaP();
}
function bien(){
  const s=P.s;P.fase="bien";const limpia=!P.copia&&P.fallos<3&&!P.ayuda;if(limpia){P.racha++;P.mejorR=Math.max(P.mejorR,P.racha);if(!P.rev.has(s))P.limpias++}else{P.racha=0;P.rev.add(s)}
  if(P.copia&&P.fila.indexOf(s)===P.i&&P.fila.lastIndexOf(s)===P.i)P.fila.push(s);
  sBien();estalla(s);$("aviso").textContent=`Correcto: ${s.e.n}. ${s.e.d}`;P.ayuda=P.pista=false;pintaP();$("acc").querySelector("button")?.focus({preventScroll:true});clearTimeout(P.rel);P.rel=setTimeout(sigue,3600);sucio=true;
}
const sigue=()=>{if(P.fase!=="bien")return;P.i++;pone()};
function ayuda(q){if(P.fase!=="escribe")return;if(q==="letra"){P.ayuda=true;const n=vale(P.s.e,P.d);letra(puro(n)[P.d.length])}if(q==="pista"){P.pista=true;pintaP()}if(q==="ver"){P.copia=true;P.d="";P.racha=0;$("aviso").textContent=P.s.e.n;pintaP()}}
const reloj=ms=>{const s=ms/1000|0;return(s/60|0)+":"+String(s%60).padStart(2,"0")};
setInterval(()=>{if(S.modo==="practicar"&&P.fase&&P.fase!=="fin")$("m-tiempo").textContent=reloj(Date.now()-P.t0)},500);
function termina(){
  const t=Date.now()-P.t0,k="mejor."+nivel,an=lee(k,null),rv=[...P.rev],todas=P.todo&&P.limpias===P.n,rec=todas&&(!an||t<an);if(rec)graba(k,t);P.fase="fin";P.s=null;aplica();zoom.m=1;{let y=FRENTE.y;while(y-giro.y<PI)y+=2*PI;meta.y=y;meta.x=FRENTE.x}S.gira=false;
  $("juego").className="fin";$("m-paso").textContent=$("m-racha").textContent=$("m-tiempo").textContent="";$("barra").firstElementChild.style.width="100%";$("pregunta").style.visibility="";$("pregunta").textContent="";
  $("palabra").innerHTML=`<span>${P.limpias} de ${P.n}</span> <span>sin ayuda</span>`;$("palabra").removeAttribute("aria-label");
  $("dato").innerHTML=`Tiempo: ${reloj(t)}. Mejor racha: ${P.mejorR}.${rec?" Es tu mejor tiempo.":an?` Tu mejor tiempo con todas bien es ${reloj(an)}.`:""}${rv.length?" Para repasar:":""}`+(rv.length?`<span class="rv">${rv.map(s=>`<button data-r="${s.e.id}">${esc(s.e.n)}</button>`).join("")}</span>`:"");
  $("acc").innerHTML=(rv.length?`<button class="lleno" data-p="rep">Practicar las que fallé</button>`:"")+`<button class="${rv.length?"borde":"lleno"}" data-p="otra">Empezar de nuevo</button>`+(nivel==="esencial"&&!rv.length?`<button class="borde" data-p="mas">Pasar al nivel completo</button>`:"");$("aviso").textContent=$("palabra").textContent;sBien();
}
$("juego").onclick=e=>{const q=e.target.closest("[data-p]")?.dataset.p,r=e.target.closest("[data-r]")?.dataset.r;if(r){const id=r;modo("explorar");return elige(deId(id))}if(!q)return;if(q==="sigue")return sigue();if(q==="otra")return empieza();if(q==="rep")return empieza([...P.rev]);if(q==="mas"){cambiaNivel("completo");return empieza()}ayuda(q);e.target.closest("button").blur()};
addEventListener("keydown",e=>{if(S.modo!=="practicar"||e.ctrlKey||e.metaKey||$("dinf").open)return;const b=e.target.closest?.("button");
  if(P.fase==="bien"&&(e.key==="Enter"||e.key===" ")){e.preventDefault();return sigue()}
  if(b&&(e.key==="Enter"||e.key===" "))return;if(P.fase!=="escribe")return;
  if(e.key==="Backspace"){e.preventDefault();P.d=P.d.slice(0,-1);return pintaP()}
  const c=e.key.length===1?puro(e.key):"";if(c){e.preventDefault();if(!e.repeat)letra(c)}else if(e.key===" "||e.key==="'")e.preventDefault()});
for(const[i,l]of["qwertyuiop","asdfghjkl","zxcvbnm"].entries()){const d=document.createElement("div"),m=()=>Object.assign(document.createElement("i"),{className:"m"});if(i===1)d.append(m());const t=(c,f,k="",a)=>{const b=Object.assign(document.createElement("button"),{textContent:c,className:k,tabIndex:-1});if(a)b.setAttribute("aria-label",a);b.onpointerdown=e=>{e.preventDefault();b.classList.add("d");setTimeout(()=>b.classList.remove("d"),110);f()};b.onclick=e=>{if(e.detail===0)f()};d.append(b)};for(const c of l)t(c,()=>letra(c));if(i===1)d.append(m());if(i===2)t("⌫",()=>{if(P.fase==="escribe"){P.d=P.d.slice(0,-1);pintaP()}},"g","Borrar");$("tecl").append(d)}

/* ---------- modo, nivel ---------- */
function modo(m){
  if(S.modo===m&&P.fase!=="fin")return;S.modo=m;const pr=m==="practicar";document.body.classList.toggle("pr",pr);$("juego").hidden=!pr;$("modo").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.modo===m));clearTimeout(P.rel);
  S.sel=null;S.aisla=S.dentro=S.corte=S.gira=false;for(const b of["dentro","corte","girar"])boton(b,false);$("corte").hidden=true;if(S.abre){S.abre=false;document.body.classList.remove('des');boton("desarmar",false);$("b-desarmar").lastElementChild.textContent="Desarmar"}hoja(false);ficha();zoom.m=1;zoom.mx=zoom.my=0;
  history.replaceState(null,"",pr?"#practicar":location.pathname+location.search);if(pr)empieza();else{P.s=null;P.fase="";aplica();lista();$("b-inicio").onclick()}mide();
}
function cambiaNivel(n){nivel=n;graba("nivel",n);S.sel=null;S.aisla=false;for(const b of etiq.values())b.b.remove();etiq.clear();$("nivel").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.nivel===n));agrupa();ficha();lista();sucio=viejo=true}
$("modo").onclick=e=>{const b=e.target.closest("button");if(b){b.blur();modo(b.dataset.modo)}};
$("nivel").onclick=e=>{const b=e.target.closest("button");if(b&&b.dataset.nivel!==nivel){b.blur();cambiaNivel(b.dataset.nivel);if(S.modo==="practicar")empieza()}};
const pSon=()=>$("son").setAttribute("aria-pressed",son);$("son").onclick=()=>{son=!son;graba("son",son);pSon();$("son").blur();bip(520,.07,.04)};pSon();
$("inf").onclick=()=>$("dinf").showModal();$("cinf").onclick=()=>$("dinf").close();$("dinf").onclick=e=>{if(e.target===$("dinf"))$("dinf").close()};

/* ---------- arranque ---------- */
carga().then(()=>{cambiaNivel(nivel);mide();$("carga").hidden=true;requestAnimationFrame(cuadro);if(location.hash==="#practicar")modo("practicar");window.__listo=true},e=>{console.error(e);$("carga").textContent="No pude cargar el modelo. Revisá internet y recargá la página."});
window.__cz={S,P,giro,meta,zoom,elige,deId,letra,modo,cambiaNivel,get est(){return est},lee_ids:()=>{lee_ids();return datos},aplica,puro};
}
}
