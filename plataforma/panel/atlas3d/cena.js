/* Cena 3D do atlas. Adaptada de Human Atlas (Copyright (c) 2026 Ashe Magalhaes, licença MIT) para JavaScript puro. */
(()=>{
const T=THREE;
/* cada peça visível ganha sua própria casa na vista totalmente separada */
function empacota(pecas,aspecto){
  const cs=pecas.map(p=>({i:p.i,w:Math.max(.035,p.max.x-p.min.x)+.04,h:Math.max(.035,p.max.y-p.min.y)+.04}));
  const area=cs.reduce((n,c)=>n+c.w*c.h,0),alvo=Math.max(.3,...cs.map(c=>c.w),Math.sqrt(area*Math.max(.5,Math.min(1.8,aspecto)))*1.18);
  cs.sort((a,b)=>b.h-a.h||a.i-b.i);
  const casas=new Map();let x=0,y=0,linha=0,larg=0;
  for(const c of cs){if(x>0&&x+c.w>alvo){x=0;y+=linha;linha=0}casas.set(c.i,{x:x+c.w/2,y:-y-c.h/2});x+=c.w;larg=Math.max(larg,x);linha=Math.max(linha,c.h)}
  const alt=y+linha;casas.forEach(c=>{c.x-=larg/2;c.y+=alt/2});return{casas,larg,alt};
}
/* toque é diferente de girar, arrastar ou fazer pinça */
class Toque{
  ativos=new Map();preso=false;
  desce(e){if(!this.ativos.size)this.preso=false;this.ativos.set(e.pointerId,{x:e.clientX,y:e.clientY,l:e.pointerType==="touch"?12:5});if(this.ativos.size>1)this.preso=true}
  move(e){const a=this.ativos.get(e.pointerId);if(a&&Math.hypot(e.clientX-a.x,e.clientY-a.y)>a.l)this.preso=true}
  sobe(e){this.move(e);const ok=this.ativos.size===1&&this.ativos.has(e.pointerId)&&!this.preso;this.ativos.delete(e.pointerId);return ok}
  cancela(e){this.ativos.delete(e.pointerId);this.preso=true}
}
/* host: caixa da cena · dados: {sistemas,piezas} · cores: cor por sistema · livre(): retângulo sem painéis */
window.cenaAtlas=function(host,dados,cores,{livre,aoTocar,aoCarregar,aoErrar}){
  const render=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"});
  render.setClearColor(0,0);render.toneMapping=T.ACESFilmicToneMapping;render.toneMappingExposure=1.12;
  const tela3=render.domElement;tela3.tabIndex=0;tela3.setAttribute("role","img");tela3.setAttribute("aria-label","Cuerpo humano en 3D. Arrastrá para girar, usá la rueda o pellizcá para acercar y tocá una estructura para ver su nombre.");host.append(tela3);
  const cena=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.005,100),ctl=new T.OrbitControls(cam,tela3);
  ctl.enableDamping=true;ctl.dampingFactor=.085;ctl.minDistance=.07;ctl.maxDistance=40;ctl.maxPolarAngle=Math.PI*.96;ctl.autoRotateSpeed=.65;
  let sujo=true;ctl.addEventListener("change",()=>{sujo=true});
  const pm=new T.PMREMGenerator(render),sala=new T.RoomEnvironment();cena.environment=pm.fromScene(sala,.04).texture;pm.dispose();
  cena.add(new T.HemisphereLight(0xffffff,0x8fb5a2,1.05));
  const l1=new T.DirectionalLight(0xfffaf4,2.3);l1.position.set(-2,4,3);const l2=new T.DirectionalLight(0xe4fff0,1.8);l2.position.set(2,2,-3);cena.add(l1,l2);
  const base=new T.Group(),disco=new T.Mesh(new T.CylinderGeometry(.68,.7,.028,100),new T.MeshStandardMaterial({color:0x0d3f31,metalness:.1,roughness:.8}));disco.position.y=-.016;
  const anel=new T.Mesh(new T.RingGeometry(.63,.634,128),new T.MeshBasicMaterial({color:0xc6f432,transparent:true,opacity:.55,side:T.DoubleSide}));anel.rotation.x=-Math.PI/2;anel.position.y=.001;base.add(disco,anel);cena.add(base);

  const N=dados.sistemas.length,pecas=dados.piezas.map(([nome,,s,nv,ni,b],i)=>{const min=new T.Vector3(b[0],b[1],b[2]),max=new T.Vector3(b[3],b[4],b[5]);return{i,nome,s,nv,ni,min,max,c:min.clone().add(max).multiplyScalar(.5),d:new T.Vector3(),casa:null,ve:false,malha:null}});
  const PELE=dados.sistemas.findIndex(s=>s[0]==="integumentary");
  const larg=T.MathUtils.ceilPowerOfTwo(pecas.length),est=new Float32Array(larg*4),texE=new T.DataTexture(est,larg,1,T.RGBAFormat,T.FloatType),sel=new Uint8Array(larg*4),texS=new T.DataTexture(sel,larg,1);
  const mats=dados.sistemas.map((_,s)=>{const pele=s===PELE,m=new T.MeshStandardMaterial({color:cores[s],metalness:.08,roughness:.53,side:T.DoubleSide,transparent:pele,opacity:pele?.14:1,depthWrite:!pele});
    m.onBeforeCompile=h=>{Object.assign(h.uniforms,{uE:{value:texE},uS:{value:texS},uL:{value:larg}});
      h.vertexShader="attribute float peca;uniform sampler2D uE,uS;uniform float uL;varying float vS;varying float vV;\n"+h.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nvec2 uvE=vec2((peca+.5)/uL,.5);vec4 eE=texture2D(uE,uvE);transformed+=eE.xyz;vV=eE.w;vS=texture2D(uS,uvE).r;").replace("#include <project_vertex>","#include <project_vertex>\nif(vV<.5)gl_Position=vec4(2.,2.,2.,1.);\nif(vS>.5)gl_Position.z=gl_Position.z*.05-gl_Position.w*.95;");
      h.fragmentShader="varying float vS;varying float vV;\n"+h.fragmentShader.replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>\nif(vV<.5)discard;").replace("#include <color_fragment>","#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.86,.03),vS*.85);")};return m});
  const malhas=[];

  /* carga: um arquivo por sistema, três de cada vez, esqueleto primeiro */
  const total=dados.sistemas.reduce((n,s)=>n+s[2],0);let lidos=0;
  async function carrega(s){
    const [,arq,bytes]=dados.sistemas[s],r=await fetch(`atlas3d/${arq}.json`);if(!r.ok)throw Error(arq);
    let txt;if(r.body){const u=[],le=r.body.getReader();for(;;){const{done,value}=await le.read();if(done)break;u.push(value);lidos+=value.length;aoCarregar(Math.min(99,lidos/total*100|0))}txt=await new Blob(u).text()}else{txt=await r.text();lidos+=bytes}
    const b64=atob(JSON.parse(txt).geometria),oct=new Uint8Array(b64.length);for(let j=0;j<b64.length;j++)oct[j]=b64.charCodeAt(j);const buf=oct.buffer;
    const meus=pecas.filter(p=>p.s===s),V=meus.reduce((n,p)=>n+p.nv,0),I=meus.reduce((n,p)=>n+p.ni,0);if(buf.byteLength!==V*9+I*2)throw Error(arq);
    const q=new Uint16Array(buf,0,V*3),ix=new Uint16Array(buf,V*6,I),pos=new Float32Array(V*3),id=new Uint16Array(V),ind=new Uint32Array(I);let v=0,k=0;
    for(const p of meus){const e=[(p.max.x-p.min.x)/65535,(p.max.y-p.min.y)/65535,(p.max.z-p.min.z)/65535],o=[p.min.x,p.min.y,p.min.z];
      for(let j=v*3;j<(v+p.nv)*3;j++)pos[j]=q[j]*e[j%3]+o[j%3];id.fill(p.i,v,v+p.nv);for(let j=k;j<k+p.ni;j++)ind[j]=ix[j]+v;
      const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(pos.subarray(v*3,(v+p.nv)*3),3));g.setIndex(new T.BufferAttribute(ix.subarray(k,k+p.ni),1));g.boundingBox=new T.Box3(p.min,p.max);g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());p.malha=new T.Mesh(g);p.malha.matrixAutoUpdate=false;v+=p.nv;k+=p.ni}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(pos,3));g.setAttribute("normal",new T.BufferAttribute(new Int8Array(buf,V*6+I*2,V*3),3,true));g.setAttribute("peca",new T.BufferAttribute(id,1));g.setIndex(new T.BufferAttribute(ind,1));
    const m=new T.Mesh(g,mats[s]);m.frustumCulled=false;malhas[s]=m;cena.add(m);refaz=true;
  }
  let refaz=true,estado=null,qtd=0,pacote=null,chave="",ultVista=null,ultIsola="";
  (async()=>{try{let k=0;await Promise.all([0,1,2].map(async()=>{while(k<N)await carrega(k++)}));aoCarregar(100)}catch(e){console.error(e);aoErrar()}})();

  /* enquadra uma caixa no espaço que os painéis deixam livre */
  const DIR={tres:[.35,.06,1],frente:[0,.02,1],costas:[0,.02,-1],lado:[1,.02,0]};
  function janela(){const w=host.clientWidth,h=host.clientHeight,r=livre();cam.setViewOffset(w,h,w/2-(r.e+r.d)/2,h/2-(r.t+r.b)/2,w,h);sujo=true;return r}
  function enquadra(centro,tam,vista,folga){
    const w=host.clientWidth,h=host.clientHeight,r=janela(),lw=Math.max(120,r.d-r.e),lh=Math.max(120,r.b-r.t);
    const lx=vista==="lado"?tam.z:tam.x,dist=Math.max(.07,Math.max(tam.y*h/lh,lx*w/lw/cam.aspect)/(2*Math.tan(T.MathUtils.degToRad(17)))*folga+(vista==="lado"?tam.x:tam.z)/2);
    ctl.target.copy(centro);cam.position.copy(centro).add(new T.Vector3(...DIR[vista]).normalize().multiplyScalar(dist));ctl.update();sujo=true;
  }
  let pes=true;
  function ajusta(){
    if(!estado||!host.clientWidth)return;
    if(estado.isola){const c=new T.Box3();for(const i of estado.sel){const p=pecas[i];c.union(new T.Box3(p.min,p.max).translate(p.d))}if(!c.isEmpty())return enquadra(c.getCenter(new T.Vector3()),c.getSize(new T.Vector3()),estado.vista,1.25)}
    const vb=new T.Box3();for(const p of pecas)if(p.ve)vb.expandByPoint(p.min).expandByPoint(p.max);if(vb.isEmpty())vb.set(new T.Vector3(-.36,0,-.1),new T.Vector3(.36,1.7,.1));
    const k=Math.max(0,(qtd-.3)/.7),t=vb.getSize(new T.Vector3()),corpo=vb.getCenter(new T.Vector3());if(vb.min.y<.1){corpo.y-=.03;t.y+=.06}pes=vb.min.y<.1;corpo.lerp(new T.Vector3(0,.84,0),Math.min(1,qtd/.45));if(qtd<=.3)t.x+=qtd*2;if(pacote)t.lerp(new T.Vector3(pacote.larg,pacote.alt,.1),k);
    enquadra(corpo,t,qtd>.5?"frente":estado.vista,1.06);
  }
  const mede=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;chave="";refaz=true;render.setPixelRatio(Math.min(devicePixelRatio,w<768?1.5:2));cam.aspect=w/h;render.setSize(w,h);ajusta()};
  const olho=new ResizeObserver(mede);olho.observe(host);

  function posiciona(){
    const vis=new Set(estado.vis),se=new Set(estado.sel);let total=0;
    for(const p of pecas){p.ve=estado.isola?se.has(p.i):vis.has(p.s)||se.has(p.i);if(p.ve)total++}
    const r=livre(),asp=(r.d-r.e)/Math.max(120,r.b-r.t);
    if(qtd>.3||estado.abre>.3){const nk=pecas.reduce((n,p)=>p.ve?(n*31+p.i+7)|0:n,total)+":"+asp.toFixed(2);if(nk!==chave){pacote=empacota(pecas.filter(p=>p.ve),asp);for(const p of pecas)p.casa=pacote.casas.get(p.i);chave=nk;if(!estado.isola)ajusta()}}
    const usa=new Set();
    for(const p of pecas){
      const an=p.s/N*Math.PI*2,sx=Math.sin(an)*.48,sz=Math.cos(an)*.48,sy=(p.c.y-.85)*.28;
      if(qtd<=.45||!p.casa){const t=Math.min(1,qtd/.45);p.d.set(sx*t,sy*t,sz*t)}
      else{const t=(qtd-.45)/.55,l=T.MathUtils.lerp;p.d.set(l(sx,p.casa.x-p.c.x,t),l(sy,p.casa.y+.84-p.c.y,t),l(sz,-p.c.z,t))}
      est.set([p.d.x,p.d.y,p.d.z,p.ve?1:0],p.i*4);sel[p.i*4]=!estado.isola&&se.has(p.i)?255:0;if(p.ve)usa.add(p.s);
      if(p.malha){p.malha.position.copy(p.d);p.malha.updateMatrix();p.malha.updateMatrixWorld(true)}
    }
    malhas.forEach((m,s)=>{m.visible=usa.has(s)});texE.needsUpdate=texS.needsUpdate=true;sujo=true;
  }
  /* alvos na tela: ajudam a tocar peças pequenas quando estão separadas */
  let alvos=[];const pr=new T.Vector3();
  function calculaAlvos(){alvos=[];if(qtd<=.45)return;const w=host.clientWidth,h=host.clientHeight;
    for(const p of pecas){if(!p.ve||p.s===PELE)continue;let e=1e9,d=-1e9,t=1e9,b=-1e9;for(let k=0;k<8;k++){pr.set(k&1?p.max.x:p.min.x,k&2?p.max.y:p.min.y,k&4?p.max.z:p.min.z).add(p.d).project(cam);const x=(pr.x+1)*w/2,y=(1-pr.y)*h/2;e=Math.min(e,x);d=Math.max(d,x);t=Math.min(t,y);b=Math.max(b,y)}alvos.push({i:p.i,e,d,t,b})}}
  function perto(x,y,raio){let m=-1,nota=1e9;for(const a of alvos){const q=Math.hypot(Math.max(a.e-x,0,x-a.d),Math.max(a.t-y,0,y-a.b));if(q>raio)continue;const n=q+Math.hypot((a.e+a.d)/2-x,(a.t+a.b)/2-y)*.025;if(n<nota){nota=n;m=a.i}}return m}
  const dica=document.createElement("div");dica.className="a3-dica";dica.hidden=true;host.append(dica);
  const toque=new Toque(),raio=new T.Raycaster(),pt=new T.Vector2(),cx=new T.Box3(),hp=new T.Vector3();
  tela3.addEventListener("pointerdown",e=>{dica.hidden=true;toque.desce(e)});
  tela3.addEventListener("pointercancel",e=>toque.cancela(e));tela3.addEventListener("pointerleave",()=>{dica.hidden=true});
  tela3.addEventListener("pointermove",e=>{toque.move(e);if(e.buttons||qtd<.5||e.pointerType==="touch"){dica.hidden=true;return}
    const r=host.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,i=perto(x,y,12);dica.hidden=i<0;if(i>=0){dica.textContent=pecas[i].nome;dica.style.left=Math.max(8,Math.min(x+14,host.clientWidth-270))+"px";dica.style.top=Math.min(y+18,host.clientHeight-60)+"px"}});
  tela3.addEventListener("pointerup",e=>{if(!toque.sobe(e))return;const r=tela3.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;pt.set(x/r.width*2-1,1-y/r.height*2);raio.setFromCamera(pt,cam);
    const solido=pecas.some(p=>p.ve&&p.s!==PELE);let melhor=1e9,i=-1;
    for(const p of pecas){if(!p.ve||!p.malha||(solido&&p.s===PELE))continue;cx.set(p.min,p.max).translate(p.d);if(!raio.ray.intersectBox(cx,hp))continue;const a=raio.intersectObject(p.malha,false)[0];if(a&&a.distance<melhor){melhor=a.distance;i=p.i}}
    if(i<0)i=perto(x,y,e.pointerType==="touch"?24:16);if(i>=0){dica.hidden=true;aoTocar(i)}});
  tela3.addEventListener("keydown",e=>{const g={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key],z={"+":.85,"=":.85,"-":1.18}[e.key];if(!g&&!z)return;e.preventDefault();const v=cam.position.clone().sub(ctl.target),s=new T.Spherical().setFromVector3(v);if(g){s.theta+=g[0];s.phi=Math.max(.1,Math.min(3,s.phi+g[1]))}else s.radius*=z;cam.position.copy(ctl.target).add(v.setFromSpherical(s));ctl.update();sujo=true});
  tela3.addEventListener("webglcontextlost",e=>{e.preventDefault();aoErrar()});

  const rel=new T.Clock(),calmo=matchMedia("(prefers-reduced-motion:reduce)");
  function passo(){
    requestAnimationFrame(passo);const dt=Math.min(rel.getDelta(),.05);if(!host.isConnected||!estado)return;
    const anda=Math.abs(qtd-estado.abre)>.0005;if(anda)qtd=calmo.matches?estado.abre:T.MathUtils.damp(qtd,estado.abre,8,dt);else qtd=estado.abre;
    if(refaz||anda){refaz=false;posiciona()}
    if(anda&&!estado.isola)ajusta();
    const plano=qtd>.8;ctl.enableRotate=!plano;ctl.mouseButtons.LEFT=plano?T.MOUSE.PAN:T.MOUSE.ROTATE;ctl.touches.ONE=plano?T.TOUCH.PAN:T.TOUCH.ROTATE;
    base.visible=pes&&qtd<.02&&!estado.isola;ctl.autoRotate=estado.gira&&qtd<.4;ctl.update();if(ctl.autoRotate)sujo=true;
    if(sujo){sujo=false;render.render(cena,cam);calculaAlvos()}
  }
  passo();
  return{
    /* e: {vis,sel,isola,vista,gira,abre,volta} */
    muda(e){const a=estado;estado=e;refaz=true;const ch=e.isola?e.sel.join():"";if(!a||a.vista!==e.vista||a.volta!==e.volta||ultIsola!==ch){ultIsola=ch;posiciona();ajusta()}},
    ajusta,
    /* abriu ou fechou um painel: reposiciona sem mexer no giro; se a estrutura ficou escondida, traz para o meio */
    encaixa(){if(!estado)return;if(estado.isola)return ajusta();const r=janela();if(!estado.sel.length)return;
      const c=new T.Vector3();for(const i of estado.sel)c.add(pecas[i].c).add(pecas[i].d);c.divideScalar(estado.sel.length);cam.updateMatrixWorld();const q=c.clone().project(cam),x=(q.x+1)*host.clientWidth/2,y=(1-q.y)*host.clientHeight/2;
      if(x<r.e+20||x>r.d-20||y<r.t+20||y>r.b-20){const v=c.sub(ctl.target);ctl.target.add(v);cam.position.add(v);ctl.update()}sujo=true}
  };
};
})();
