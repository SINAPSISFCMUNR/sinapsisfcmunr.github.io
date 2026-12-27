"use strict";{
const $=i=>document.getElementById(i),calmo=matchMedia("(prefers-reduced-motion: reduce)").matches;
const ler=(k,d)=>{try{return JSON.parse(localStorage.getItem("anat."+k))??d}catch{return d}},gravar=(k,v)=>{try{localStorage.setItem("anat."+k,JSON.stringify(v))}catch{}};
let L="es"; // tudo em espanhol, sem seletor de idioma
let som=ler("som",true),notas=ler("notas",{}),oc=ler("oculto",false);
const nome=k=>OSSOS[k][L==="es"?1:0],fato=k=>OSSOS[k][L==="es"?4:2],pista=k=>OSSOS[k][L==="es"?5:3],tit=l=>l.n[L==="es"?1:0];
const puro=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),letras=k=>[...nome(k)].filter(c=>c!==" ");
const sorte=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- som ---------- */
let ac;const bip=(f,d=.05,v=.04,t="sine",q=0)=>{if(!som)return;try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+q;o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch{}};
const tec=()=>bip(340+Math.random()*60,.04,.05,"triangle"),bom=()=>[523,659,784].forEach((f,i)=>bip(f,.22,.05,"sine",i*.07)),mau=()=>bip(150,.14,.07,"triangle");

/* ---------- 3D ---------- */
const modelos={},esperas={};
window.MODEL=(id,h,b64)=>{const s=atob(b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);
 const pecas={},raiz=new THREE.Group();
 for(const[k,nv,ni,pp,pn,pi]of h.parts){const g=new THREE.BufferGeometry(),q=new Uint16Array(u.buffer,pp,nv*3),p=new Float32Array(nv*3),bx=new THREE.Box3(),v=new THREE.Vector3();
  for(let i=0;i<nv*3;i++)p[i]=q[i]*h.s+h.lo[i%3];
  for(let i=0;i<nv;i++)bx.expandByPoint(v.fromArray(p,i*3));
  g.setAttribute("position",new THREE.BufferAttribute(p,3));g.setAttribute("normal",new THREE.BufferAttribute(new Int8Array(u.buffer,pn,nv*3),3,true));
  g.setIndex(new THREE.BufferAttribute(nv<65536?new Uint16Array(u.buffer,pi,ni):new Uint32Array(u.buffer,pi,ni),1));
  const m=new THREE.Mesh(g,mat);m.frustumCulled=false;raiz.add(m);pecas[k]={m,bx}}
 modelos[id]={raiz,pecas}};
const carregar=id=>esperas[id]??=new Promise((ok,no)=>{const s=document.createElement("script");s.src="modelos/"+id+".js";s.onload=()=>modelos[id]?ok():no();s.onerror=()=>{delete esperas[id];no()};document.head.append(s)});
const U={cor:{value:new THREE.Color()},fundo:{value:new THREE.Color()},some:{value:0},brilho:{value:0}};
const mat=new THREE.ShaderMaterial({uniforms:U,side:THREE.DoubleSide,vertexShader:"varying vec3 n,e;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}",
fragmentShader:"uniform vec3 cor,fundo;uniform float some,brilho;varying vec3 n,e;void main(){vec3 N=normalize(n),V=normalize(e);if(dot(N,V)<0.)N=-N;vec3 S=normalize(vec3(-.45,.75,.7));float d=dot(N,S)*.5+.5;float r=pow(1.-max(dot(N,V),0.),2.5);vec3 c=cor*(.36+.78*d*d+.1*max(dot(N,vec3(.8,-.1,.4)),0.));c+=vec3(1.,.95,.92)*pow(max(dot(N,normalize(S+V)),0.),38.)*.22;c=mix(c,cor*.62,r*.45)+brilho*.35;gl_FragColor=vec4(mix(c,fundo,some),1.);}"});
let R,cena,cam,W=1,H=1;
try{R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:false})}catch{}
if(R){R.autoClear=false;R.setPixelRatio(Math.min(devicePixelRatio||1,2));$("palco").prepend(R.domElement);cena=new THREE.Scene();cam=new THREE.PerspectiveCamera(16,1,.1,60);cam.position.z=1/Math.tan(8*Math.PI/180);
 new ResizeObserver(()=>{W=$("palco").clientWidth||1;H=$("palco").clientHeight||1;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();sujo=true}).observe($("palco"))}
const cor={};const cores=()=>{const e=document.createElement("i");document.body.append(e);const c=document.createElement("canvas").getContext("2d");const pega=v=>{e.style.color=v;c.fillStyle=getComputedStyle(e).color;c.fillRect(0,0,1,1);const d=c.getImageData(0,0,1,1).data;return new THREE.Color(d[0]/255,d[1]/255,d[2]/255)};
 cor.fundo=pega("var(--bg)");cor.osso=pega("#b9c9ba");cor.hot=pega("#b4e61e");cor.mole=pega("#6fa892");cor.sob=cor.hot.clone().lerp(cor.osso,.38);e.remove();sujo=true};
let sujo=true,pos=0,alvo=0,pulso=0,giro={x:0,y:0};
const vista=(b,r)=>r<3?[b[1],b[2],b[3]]:b.length>4?[b[4],b[5],b[6]]:[b[1]+180,b[2],b[3]];
const quadro=(l)=>{if(l.qd)return l.qd;const M=modelos[l.m],bx=new THREE.Box3();for(const k in M.pecas)if(l.q?l.q.includes(k):k!=="hioide")bx.union(M.pecas[k].bx);const s=bx.getSize(new THREE.Vector3());return l.qd={c:bx.getCenter(new THREE.Vector3()),t:Math.max(s.y,Math.hypot(s.x,s.z)*.86)}};
const a=new THREE.Group(),b0=new THREE.Group();
function item(i,l,r,fila){const def=l.o.find(o=>o[0]===fila[i]);if(!def)return;const M=modelos[l.m],Q=quadro(l),d=i-pos,ad=Math.min(Math.abs(d),1.5);
 let[gy,gx,z]=vista(def,r);if(i===alvo){gy+=giro.y;gx+=giro.x}
 const alt=Math.min(1.62,2*W/H*.8),peq=1-.48*ad,e=alt/Q.t*z*peq,P=M.pecas[def[0]],c=Q.c.clone().lerp(P.bx.getCenter(new THREE.Vector3()),Math.min(1,Math.max(0,(z-1)*1.6)));
 const passo=Math.min(2*W/H*.42,1.75);
 a.clear();a.add(M.raiz);M.raiz.position.copy(c).negate();a.rotation.set(gx*Math.PI/180,-gy*Math.PI/180,0,"XYZ");a.scale.setScalar(e);a.position.set(d*passo,.06-.05*ad,0);
 U.some.value=Math.min(.94,ad*.62);U.fundo.value.copy(cor.fundo);
 const so=(f)=>{for(const k in M.pecas)M.pecas[k].m.visible=f(k)&&!l.some?.includes(k)};const osso=k=>k===def[0];
 R.clearDepth();U.brilho.value=0;const duro=k=>!l.duro||l.duro.includes(k);so(k=>!osso(k)&&duro(k));U.cor.value.copy(cor.osso);R.render(cena,cam);if(l.duro){so(k=>!osso(k)&&!duro(k));U.cor.value.copy(cor.mole);R.render(cena,cam)}
 R.clearDepth();so(osso);U.brilho.value=i===alvo?pulso:0;U.cor.value.copy(cor.sob);R.render(cena,cam);
 R.clearDepth();so(k=>!osso(k));mat.colorWrite=false;R.render(cena,cam);mat.colorWrite=true;so(osso);U.cor.value.copy(cor.hot);R.render(cena,cam)}
let ant=0;function quadroAnim(t){requestAnimationFrame(quadroAnim);const dt=Math.min(.05,(t-ant)/1e3);ant=t;
 if(!R||!modelos[E.l.m])return;
 if(pos!==alvo){pos+=(alvo-pos)*(calmo?1:1-Math.exp(-dt*7));if(Math.abs(alvo-pos)<.002)pos=alvo;sujo=true}
 if(pulso>0){pulso=Math.max(0,pulso-dt*1.8);sujo=true}
 if(!sujo)return;sujo=false;if(!a.parent)cena.add(a);R.clear();
 for(const i of[Math.floor(pos)-1,Math.floor(pos)+2,Math.floor(pos),Math.floor(pos)+1])if(i>=0&&i<E.fila.length&&Math.abs(i-pos)<1.45)item(i,E.l,E.r,E.fila)}
{let g=null;const p=$("palco");p.onpointerdown=e=>{g=[e.clientX,e.clientY];p.setPointerCapture(e.pointerId)};p.onpointermove=e=>{if(!g)return;giro.y-=(e.clientX-g[0])*.5;giro.x=Math.max(-90,Math.min(90,giro.x+(e.clientY-g[1])*.4));g=[e.clientX,e.clientY];sujo=true};p.onpointerup=p.onpointercancel=()=>g=null}

/* ---------- jogo ---------- */
const E={l:LICOES[0],r:1,fila:[],i:0,d:"",tent:0,copia:false,fase:"digita",erros:new Set(),ini:0,base:0,msg:"",ruins:[]};
let espera=0;const k=()=>E.fila[E.i],t=()=>T[L];
function licao(l,r=1){clearTimeout(espera);E.l=l;E.erros=new Set();E.ini=Date.now();rodada(r);$("carga").hidden=false;$("carga").textContent=t().carr;
 if(!R){$("carga").textContent=t().falha;return}
 carregar(l.m).then(()=>{if(E.l===l){$("carga").hidden=true;$("carga").style.display="none";sujo=true}},()=>{$("carga").style.display="";$("carga").textContent=t().falha});if(!modelos[l.m])$("carga").style.display=""}
function rodada(r){const ks=E.l.o.map(o=>o[0]);let f=ks;if(r>1||oc)do f=sorte(ks);while(f[0]===ks[ks.length-1]&&ks.length>1);Object.assign(E,{r,fila:f,i:0,fase:"digita"});pos=-.8;alvo=0;novo();tudo()}
function novo(){E.d="";E.tent=0;E.copia=false;E.ruins=[];E.msg="";E.fase="digita";giro={x:0,y:0};if(E.r===2&&!oc)E.d=puro(letras(k())[0])}
const fantasma=()=>E.r===1&&!oc||E.copia;
function esconde(v){oc=v;gravar("oculto",oc);licao(E.l)}
function certo(){E.fase="certo";pulso=1;bom();$("aviso").textContent=nome(k());pinta();clearTimeout(espera);espera=setTimeout(segue,E.r===1&&!oc?1100:2600)}
function segue(){clearTimeout(espera);if(E.fase!=="certo")return;
 if(E.i<E.fila.length-1){E.i++;alvo=E.i;novo()}
 else if(E.r<3)E.fase="fim";
 else{E.fase="pronto";const n=E.l.o.length*(oc?3:2),p=Math.round((n-E.erros.size)/n*100);E.t=Date.now()-E.ini;notas[E.l.id]=Math.max(notas[E.l.id]||0,p);gravar("notas",notas);sequencia(true)}
 tudo()}
function letra(c){if(E.fase==="certo"){segue();if(E.fase!=="digita")return}if(E.fase!=="digita")return;const ls=letras(k()).map(puro);
 if(fantasma()){if(c===ls[E.d.length]){E.d+=c;tec();if(E.d.length===ls.length)return certo()}else{treme();mau()}}
 else{if(E.r===2&&!oc&&E.d.length===1&&c===ls[0]&&ls[1]!==c&&!E.ruins.length)return tec();if(E.d.length<ls.length){E.d+=c;E.ruins=[];E.msg="";tec()}}
 pinta()}
function apaga(){if(E.fase!=="digita")return;if(E.d.length>(E.r===2&&!oc&&!E.copia?1:0)){E.d=E.d.slice(0,-1);E.ruins=[];tec();pinta()}}
function confere(){if(E.fase==="certo")return segue();if(E.fase==="fim")return rodada(E.r+1);if(E.fase==="pronto")return licao(prox());if(fantasma())return;
 const ls=letras(k()).map(puro);if(E.d===ls.join(""))return certo();if(E.d.length<=(E.r===2&&!oc?1:0))return treme();
 E.erros.add(E.r+k());E.tent++;mau();treme();if(E.tent>1)return ensina();E.ruins=ls.map((c,i)=>E.d[i]!==c?i:-1).filter(i=>i>=0);E.msg=t().erro1;$("aviso").textContent=E.msg;pinta()}
function ensina(){if(E.fase!=="digita"||fantasma())return;E.erros.add(E.r+k());E.copia=true;E.d="";E.ruins=[];E.msg=t().erro2;$("aviso").textContent=nome(k())+". "+E.msg;E.fila.push(k());sujo=true;pinta()}
const prox=()=>LICOES[(LICOES.indexOf(E.l)+1)%LICOES.length];
function treme(){const n=$("nome");n.classList.remove("treme");void n.offsetWidth;n.classList.add("treme")}
const dia=(n=0)=>{const d=new Date();d.setDate(d.getDate()-n);return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()};
function sequencia(fez){let s=ler("dias",{u:"",n:0});if(fez&&s.u!==dia()){s={n:s.u===dia(1)?s.n+1:1,u:dia()};gravar("dias",s)}const n=s.u===dia()||s.u===dia(1)?s.n:0;$("dias").innerHTML='<svg viewBox="0 0 12 16" aria-hidden="true"><path d="M6 0c1 4 6 5 6 10a6 6 0 0 1-12 0c0-2 1-4 2-5 0 2 1 3 2 3C4 5 4 2 6 0Z"/></svg>'+t().dias(n)}

/* ---------- tela ---------- */
const bot=(txt,f,c="leve")=>{const b=document.createElement("button");b.className=c;b.textContent=txt;b.onclick=()=>{b.blur();f()};return b};
function pinta(){const x=t(),n=$("nome"),fim=E.fase==="fim"||E.fase==="pronto";$("acoes").replaceChildren();n.className=E.fase==="certo"?"certo":n.classList.contains("treme")?"treme":"";
 if(fim){$("passo").textContent=tit(E.l);n.textContent=E.fase==="fim"?x.fim[E.r-1]:x.done;n.className="certo";n.style.color="var(--ink)";
  if(E.fase==="fim"){$("dica").textContent=(oc?x.proxOc:x.prox)[E.r-1];$("acoes").append(bot(x.ini(E.r+1),()=>rodada(E.r+1),"cheio"))}
  else{const n2=E.l.o.length*(oc?3:2),s=E.t/1e3|0,rv=[...new Set([...E.erros].map(e=>nome(e.slice(1))))];$("dica").textContent=x.res(n2-E.erros.size,n2,(s/60|0)+" min "+s%60+" s")+" "+(rv.length?x.rever+rv.join(", ")+".":oc?x.tudoOc:x.tudo);$("acoes").append(bot(x.outra,()=>vai(prox()),"cheio"),bot(x.denovo,()=>licao(E.l)))}
  teclas();return}
 n.style.color="";$("passo").textContent=`${x.rod} ${E.r}, ${(oc?x.rOc:x.r)[E.r-1]}: ${E.i+1} / ${E.fila.length}`;
 const g=fantasma(),ok=E.fase==="certo";let j=0;n.replaceChildren(...nome(k()).split(" ").flatMap((p,w)=>{const s=document.createElement("span");for(const c of p){const i=document.createElement("i"),f=j<E.d.length;i.textContent=ok||g?c:f?E.d[j]:"•";i.className=(f?g?"ok":E.ruins.includes(j)?"x":"t":"")+(!ok&&j===E.d.length?" c":"")+(!ok&&!g&&j===E.d.length-1&&j===letras(k()).length-1?" c f":"");s.append(i);j++}return w?[" ",s]:[s]}));
 n.setAttribute("aria-label",g||ok?nome(k()):(oc?x.rOc:x.r)[E.r-1]);
 $("dica").textContent=E.msg&&!ok?E.msg:ok||E.r===1&&!oc?fato(k()):E.r===(oc?1:2)?pista(k()):E.r===2?x.semPista:x.sem;
 if(!ok&&!g)$("acoes").append(bot(x.verif,confere),bot(x.naosei,ensina));else if(E.r===1&&!oc&&!ok)$("acoes").append(bot(x.esconder,()=>esconde(true)));
 $("palco").setAttribute("aria-label",g||ok?nome(k()):(oc?x.rOc:x.r)[E.r-1]);teclas()}
const linhas=["qwertyuiop","asdfghjkl","zxcvbnm"],tk={};
function montaTeclado(){const tq=$("teclado");linhas.forEach((l,i)=>{const d=document.createElement("div");if(i===1)d.append(Object.assign(document.createElement("button"),{className:"m",tabIndex:-1}));if(i===2)d.append(tk.Backspace=tecla("","g",apaga));for(const c of l)d.append(tk[c]=tecla(c,"",()=>letra(c)));if(i===1)d.append(Object.assign(document.createElement("button"),{className:"m",tabIndex:-1}));if(i===2)d.append(tk.Enter=tecla("enter","g",confere));tq.append(d)})}
const tecla=(s,c,f)=>{const b=document.createElement("button");b.textContent=s;b.className=c;b.tabIndex=-1;b.onpointerdown=e=>{e.preventDefault();aperta(b);f()};b.onclick=e=>{if(e.detail===0)f()};return b};
const aperta=b=>{if(!b)return;b.classList.add("d");setTimeout(()=>b.classList.remove("d"),120)};
function teclas(){const c=E.fase==="digita"&&fantasma()?puro(letras(k())[E.d.length]||""):"";for(const x in tk)tk[x].classList.toggle("p",x===c)}
function tudo(){document.documentElement.lang=L==="es"?"es":"pt-BR";const x=t();$("bl").textContent=x.licoes;$("licao").textContent=tit(E.l);$("som").textContent=x.som[+som];$("lang").textContent=L.toUpperCase();$("oc").lastElementChild.textContent=x.nomeV[+oc];$("oc").setAttribute("aria-pressed",oc);$("oc").setAttribute("aria-label",x.esconder);$("oc").title=x.nomeV[+oc];$("aj").setAttribute("aria-label",x.ajuda);tk.Backspace.textContent=x.apagar;sequencia();pinta();sujo=true}
addEventListener("keydown",e=>{if(document.querySelector("dialog[open]")||e.ctrlKey||e.metaKey||e.altKey&&!e.key.match(/^\p{L}$/u))return;
 if(e.target.closest?.("button,a")&&(e.key==="Enter"||e.key===" "))return;
 if(e.key==="Enter"){e.preventDefault();if(e.repeat)return;aperta(tk.Enter);confere()}
 else if(e.key==="Backspace"){e.preventDefault();aperta(tk.Backspace);apaga()}
 else{const c=puro(e.key);if(/^[a-z]$/.test(c)){e.preventDefault();if(e.repeat)return;aperta(tk[c]);letra(c)}else if(e.key===" "||e.key==="'"||e.key==="/")e.preventDefault()}});
const vai=l=>{if(location.hash.slice(1)===l.id)licao(l);else location.hash=l.id};
// #rins abre a lição; #rins-escondido abre com o nome escondido
const doLink=()=>{const h=location.hash.slice(1),f=h.replace(/-escondido$/,""),l=LICOES.find(l=>l.id===f);if(l&&f!==h){oc=true;gravar("oculto",oc)}return l};
addEventListener("hashchange",()=>{const l=doLink();if(l)licao(l)});
function topo(d,h){d.replaceChildren();const c=document.createElement("div");c.className="topo";const e=document.createElement("h2");e.textContent=h;c.append(e,bot(t().fechar,()=>d.close()));d.append(c)}
function abreLicoes(){const d=$("dl"),x=t();topo(d,x.licoes);for(const l of LICOES){const r=document.createElement("div");r.className="lin";const b=bot("",()=>{d.close();vai(l)},"ir"),n=document.createElement("b"),s=document.createElement("small");n.textContent=tit(l);s.textContent=x.ossos(l.o.length)+", "+(notas[l.id]!=null?x.melhor(notas[l.id]):x.novo);b.append(n,s);b.setAttribute("aria-current",l===E.l);const c=bot(x.copiar,async()=>{try{await navigator.clipboard.writeText(location.href.split("#")[0]+"#"+l.id);c.textContent=x.copiado}catch{c.textContent="#"+l.id}},"cp");r.append(b);if(window===top)r.append(c);d.append(r)}d.showModal()}
$("bl").onclick=$("licao").onclick=abreLicoes;
$("aj").onclick=()=>{const d=$("da"),x=t();topo(d,x.ajuda);const o=document.createElement("ol");for(const s of x.como){const i=document.createElement("li");i.textContent=s;o.append(i)}const p=document.createElement("p"),lk=(h,s)=>Object.assign(document.createElement("a"),{href:h,textContent:s,target:"_blank",rel:"noopener"});p.append(x.cred+" ",lk("https://dbarchive.biosciencedbc.jp/en/bodyparts3d/desc.html","BodyParts3D")," © The Database Center for Life Science, ",lk("https://creativecommons.org/licenses/by/4.0/deed.pt-br","CC BY 4.0")," / ",lk("https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en","CC BY-SA 2.1 JP"),". Via OrganUI Skeleton, OMF Atlas, Human Atlas.");d.append(o,bot(x.som[+som],function(){som=!som;gravar("som",som);tudo();d.close()}),p);d.showModal()};
$("som").onclick=()=>{som=!som;gravar("som",som);$("som").blur();tudo()};
$("oc").onclick=()=>{$("oc").blur();esconde(!oc)};
$("lang").onclick=()=>{L=L==="pt"?"es":"pt";gravar("lang",L);$("lang").blur();if(E.fase==="digita"){const c=E.copia;novo();E.copia=c}tudo()};
for(const d of[$("dl"),$("da")])d.onclick=e=>{if(e.target===d)d.close()};
montaTeclado();cores();new MutationObserver(cores).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});matchMedia("(prefers-color-scheme: dark)").addEventListener("change",cores);
window.claude?.hot?.snapshot?.(()=>({l:E.l.id,r:E.r,f:E.fila,i:E.i,e:[...E.erros],t:Date.now()-E.ini}));
const comeca=d=>{const h=doLink(),l=LICOES.find(l=>l.id===d?.l)||h||LICOES[0];licao(l,d?.r||1);if(d?.f?.every?.(x=>OSSOS[x])&&d.f[d.i]){E.fila=d.f;E.i=alvo=d.i;pos=alvo;E.erros=new Set(d.e);E.ini=Date.now()-d.t;novo();tudo()}};
window.claude?.hot?.ready?window.claude.hot.ready(comeca):comeca(window.claude?.hot?.data);
requestAnimationFrame(quadroAnim);
window.__jogo={E,licao,rodada,vai:(i,r)=>{E.r=r;E.i=alvo=pos=i;novo();tudo()},letra,confere};
}
