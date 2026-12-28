"use strict";
/* Lee, en el navegador del alumno, los archivos que exporta Anki (.apkg y .colpkg, formato nuevo y viejo) y texto separado por
   tabulaciones o comas. Nada se sube: de ahí salen solo pregunta, respuesta, mazo y, si está, cuándo toca repasar.
   LeeAnki(file, avance) => {mazos:Map(clave=>[nombres]), cartas:[{id,m,q,a,iq,ia,r}], vacias} */
const LeeAnki=(()=>{
const falla=m=>{const e=Error(m);e.propio=true;return e},respira=()=>new Promise(r=>setTimeout(r)),MAX=400e6;
const utf=new TextDecoder();

/* ---------- zip: solo se leen el índice y la base, no las imágenes ---------- */
const trozo=async(f,a,n)=>new DataView(await f.slice(a,a+n).arrayBuffer());
async function indice(f){
  const n=Math.min(f.size,65557),v=await trozo(f,f.size-n,n);let p=v.byteLength-22;while(p>=0&&v.getUint32(p,true)!==0x06054b50)p--;
  if(p<0)throw falla("El archivo está incompleto. Volvé a exportarlo o a descargarlo.");
  const tam=v.getUint32(p+12,true),ini=v.getUint32(p+16,true);if(ini===0xffffffff)throw falla("El archivo es demasiado grande. En Anki, exportá un solo mazo y sin multimedia.");
  const d=await trozo(f,ini,tam),m=new Map();
  for(let i=0;i+46<=d.byteLength&&d.getUint32(i,true)===0x02014b50;){const a=d.getUint16(i+28,true),b=d.getUint16(i+30,true),c=d.getUint16(i+32,true);
    m.set(utf.decode(new Uint8Array(d.buffer,i+46,a)),{met:d.getUint16(i+10,true),com:d.getUint32(i+20,true),tam:d.getUint32(i+24,true),pos:d.getUint32(i+42,true)});i+=46+a+b+c}
  return m}
async function saca(f,e){
  if(e.com>MAX||e.tam>MAX)throw falla("El archivo es demasiado grande. En Anki, exportá un solo mazo por vez.");
  const c=await trozo(f,e.pos,30),ini=e.pos+30+c.getUint16(26,true)+c.getUint16(28,true),b=f.slice(ini,ini+e.com);
  if(e.met===0)return new Uint8Array(await b.arrayBuffer());
  if(e.met!==8)throw falla("No pude abrir este archivo.");
  let ds;try{ds=new DecompressionStream("deflate-raw")}catch{throw falla("Tu navegador es muy viejo para abrir este archivo. Actualizalo o probá con otro.")}
  return new Uint8Array(await new Response(b.stream().pipeThrough(ds)).arrayBuffer())}

/* ---------- SQLite: lo justo para recorrer una tabla entera ---------- */
function base(u){
  if(u.length<100||utf.decode(u.subarray(0,15))!=="SQLite format 3")throw falla("No pude abrir la colección de este archivo.");
  const v=new DataView(u.buffer,u.byteOffset,u.byteLength),P=v.getUint16(16)===1?65536:v.getUint16(16),U=P-u[20],total=Math.floor(u.length/P);
  const vi=p=>{let x=0;for(let i=0;i<8;i++){const b=u[p+i];x=x*128+(b&127);if(b<128)return[x,p+i+1]}return[x*256+u[p+8],p+9]};
  function carga(p,largo,indice){ // une lo que sigue en páginas de desborde
    const X=indice?((U-12)*64/255|0)-23:U-35;if(largo<=X)return u.subarray(p,p+largo);
    const M=((U-12)*32/255|0)-23,K=M+(largo-M)%(U-4),l=K<=X?K:M,s=new Uint8Array(largo);s.set(u.subarray(p,p+l));let h=l,g=v.getUint32(p+l);
    while(h<largo&&g){const o=(g-1)*P,n=Math.min(U-4,largo-h);s.set(u.subarray(o+4,o+4+n),h);h+=n;g=v.getUint32(o)}
    return s}
  function fila(b,id,cols){
    const w=new DataView(b.buffer,b.byteOffset,b.byteLength),lee=p=>{let x=0;for(let i=0;i<8;i++){const c=b[p+i];x=x*128+(c&127);if(c<128)return[x,p+i+1]}return[x*256+b[p+8],p+9]};
    let[fin,p]=lee(0),d=fin;const r=[];
    for(let k=0;p<fin;k++){let t;[t,p]=lee(p);const n=t<5?t:t===5?6:t<8?8:t<10?0:(t-(t%2?13:12))/2;
      if(cols.includes(k))r[k]=t===0?(k===0?id:null):t===1?w.getInt8(d):t===2?w.getInt16(d):t===3?w.getInt8(d)*65536+w.getUint16(d+1):t===4?w.getInt32(d):t===5?w.getInt16(d)*4294967296+w.getUint32(d+2):t===6?Number(w.getBigInt64(d)):t===7?w.getFloat64(d):t<10?t-8:t%2?utf.decode(b.subarray(d,d+n)):b.subarray(d,d+n);
      d+=n}
    return r}
  function*recorre(raiz,cols){
    const pila=[raiz];let vistas=0;
    while(pila.length){
      const g=pila.pop();if(g<1||g>total||++vistas>total)throw falla("El archivo está dañado. Volvé a exportarlo.");
      const o=(g-1)*P,h=o+(g===1?100:0),t=u[h],n=v.getUint16(h+3),c=h+(t===5||t===2?12:8);
      if(![2,5,10,13].includes(t))throw falla("El archivo está dañado. Volvé a exportarlo.");
      if(t===5||t===2)pila.push(v.getUint32(h+8));
      for(let i=0;i<n;i++){let p=o+v.getUint16(c+i*2),largo,id=null;
        if(t===5||t===2){pila.push(v.getUint32(p));p+=4;if(t===5)continue}
        [largo,p]=vi(p);if(t===13)[id,p]=vi(p);yield fila(carga(p,largo,t!==13),id,cols)}}}
  const T=new Map();for(const r of recorre(1,[0,1,3]))if(r[0]==="table")T.set(r[1],r[3]);
  return{hay:n=>T.has(n),tabla:(n,cols)=>T.has(n)?recorre(T.get(n),cols):[]}}
/* protobuf: campos sueltos de un mensaje */
function proto(b){const r={};let p=0;const vi=()=>{let x=0,m=1;for(;;){const c=b[p++];x+=(c&127)*m;m*=128;if(!(c>=128))return x}};
  while(p<b.length){const t=vi(),k=Math.floor(t/8),w=t%8;if(w===0)r[k]=vi();else if(w===2){const n=vi();r[k]=b.subarray(p,p+n);p+=n}else if(w===5)p+=4;else if(w===1)p+=8;else break}return r}

/* ---------- plantillas y texto ---------- */
const dp=new DOMParser();
function texto(h){
  h=h.replace(/\[sound:[^\]]*\]|\[anki:[^\]]*\]/g,"").replace(/[\r\n\t]+/g," ");
  if(/[<&]/.test(h)){const d=dp.parseFromString(h,"text/html");d.querySelectorAll("script,style,title").forEach(e=>e.remove());
    d.querySelectorAll("br").forEach(e=>e.replaceWith("\n"));d.querySelectorAll("li").forEach(e=>e.prepend("• "));d.querySelectorAll("td,th").forEach(e=>e.append(" "));d.querySelectorAll("p,div,li,tr,hr,h1,h2,h3,h4,h5,h6,ul,ol,table").forEach(e=>{e.before("\n");e.append("\n")});h=d.body.textContent}
  return h.replace(/[ \u00a0]+/g," ").replace(/ ?\n ?/g,"\n").replace(/\n{3,}/g,"\n\n").trim()}
const CLOZE=/\{\{c([\d,]+)::((?:(?!\{\{c[\d,]+::)[\s\S])*?)(?:::((?:(?!\{\{c[\d,]+::)[\s\S])*?))?\}\}/;
function huecos(t,n,frente,dichas){
  let hay=false;for(let i=0,m;i<500&&(m=t.match(CLOZE));i++){const es=m[1].split(",").includes(String(n));if(es){hay=true;dichas?.push(m[2])}
    const pone=es&&frente?"["+(m[3]||"…")+"]":m[2];t=t.slice(0,m.index)+pone+t.slice(m.index+m[0].length)}
  return hay?t:""}
function arma(f,campos,n,frente,dichas){
  const lleno=k=>/^c\d+$/.test(k)?k==="c"+n:!!texto(campos[k]??"").length||/<img/i.test(campos[k]??"");
  for(let i=0,a;i<50&&a!==f;i++){a=f;f=f.replace(/\{\{([#^])\s*([^{}]+?)\s*\}\}((?:(?!\{\{[#^])[\s\S])*?)\{\{\/\s*\2\s*\}\}/g,(_,s,k,x)=>lleno(k)===(s==="#")?x:"")}
  return f.replace(/\{\{([^{}]+)\}\}/g,(_,x)=>{const l=x.split(":").map(s=>s.trim()),v=campos[l.at(-1)]??"",fl=l.slice(0,-1);
    if(fl.some(s=>s==="cloze"||s==="cloze-only"))return huecos(v,n,frente,dichas);
    if(fl.some(s=>s.startsWith("tts"))||frente&&fl.some(s=>s==="type"||s==="hint"))return"";return v})}
const corta=(s,n)=>s.length>n?s.slice(0,n-1).trimEnd()+"…":s;

/* ---------- colección de Anki ---------- */
async function coleccion(f,avance){
  const z=await indice(f),n=["collection.anki21b","collection.anki21","collection.anki2"].find(x=>z.has(x));if(!n)throw falla("Este archivo no es un mazo de Anki. Buscá uno terminado en .apkg.");
  let u=await saca(f,z.get(n));if(n.endsWith("b")){await respira();u=fzstd.decompress(u);if(u.length>MAX)throw falla("El archivo es demasiado grande. En Anki, exportá un solo mazo por vez.")}
  const D=base(u),tipos=new Map(),nombres=new Map();let crt=0;
  for(const c of D.tabla("col",[1,9,10])){crt=c[1];if(D.hay("notetypes"))break;
    for(const m of Object.values(JSON.parse(c[9]||"{}")))tipos.set(String(m.id),{cloze:m.type===1,campos:[...m.flds].sort((a,b)=>a.ord-b.ord).map(x=>x.name),pl:new Map(m.tmpls.map(t=>[t.ord,[t.qfmt,t.afmt]]))});
    for(const d of Object.values(JSON.parse(c[10]||"{}")))nombres.set(String(d.id),d.name.split("::"))}
  if(D.hay("notetypes")){
    for(const t of D.tabla("notetypes",[0,4]))tipos.set(String(t[0]),{cloze:proto(t[4])[1]===1,campos:[],pl:new Map()});
    for(const c of D.tabla("fields",[0,1,2])){const t=tipos.get(String(c[0]));if(t)t.campos[c[1]]=c[2]}
    for(const p of D.tabla("templates",[0,1,5])){const t=tipos.get(String(p[0])),c=proto(p[5]);t?.pl.set(p[1],[c[1],c[2]].map(x=>x?utf.decode(x):""))}
    for(const d of D.tabla("decks",[0,1]))nombres.set(String(d[0]),d[1].split("\x1f"))}
  const notas=new Map();for(const x of D.tabla("notes",[0,2,6]))notas.set(x[0],[String(x[2]),x[6]]);
  const R={mazos:new Map(),cartas:[],vacias:0},hoy=new Date(dia()+"T12:00");let i=0;
  for(const c of D.tabla("cards",[0,1,2,3,6,8,9,10,14,15])){
    if(++i%250===0){avance?.(i);await respira()}
    const no=notas.get(c[1]),t=no&&tipos.get(no[0]);if(!t)continue;
    const pl=t.pl.get(t.cloze?0:c[3]);if(!pl)continue;
    const campos=Object.create(null);no[1].split("\x1f").forEach((v,k)=>campos[t.campos[k]]=v);
    const dichas=[],hq=arma(pl[0],campos,c[3]+1,true),ha=arma(pl[1].replace(/\{\{\s*FrontSide\s*\}\}/g,""),campos,c[3]+1,false,dichas),q=texto(hq);let a=texto(ha);
    if(a!==q&&a.startsWith(q))a=a.slice(q.length).trim();
    if(dichas.length){const s=[...new Set(dichas.map(texto))].filter(Boolean).join(" · ");if(s)a=s+"\n\n"+a}
    if(!q||!a){R.vacias++;continue}
    const did=String(c[15]||c[2]),k=nombres.has(did)?did:"1",filtrado=!!c[15];if(!R.mazos.has(k))R.mazos.set(k,(nombres.get(k)||["Anki"]).map(s=>s.trim()).filter(Boolean));
    R.cartas.push({id:"k"+c[0].toString(36),m:k,q:corta(q,1500),a:corta(a,3000),iq:/<img/i.test(hq),ia:/<img/i.test(ha),r:agenda(c[6],filtrado?c[14]:c[8],c)})}
  return R;
  /* tipo 2 = en repaso: "due" cuenta días desde que se creó la colección; 1 y 3 = aprendiendo */
  function agenda(tipo,vence,c){
    if(!tipo)return null;const e=c[10]>=1300?Math.min(4,Math.round(c[10]/10)/100):2.5,i=Math.min(365,Math.max(1,c[9]||1));
    if(tipo!==2)return{b:0,e,l:0,t:0,d:dia(),...(tipo===3?{i:1}:{})};
    if(!(vence>=0&&vence<40000))return null;const d=mais(vence,new Date(crt*1000)),tope=mais(365,hoy);
    return{b:i<3?1:i<7?2:i<14?3:i<30?4:5,e,i,d:dia(d>tope?tope:d)}}}

/* ---------- texto: "pregunta <tab> respuesta", con o sin los encabezados de Anki ---------- */
const hash=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}return((a>>>0).toString(36)+(b>>>0).toString(36))};
async function plano(f){
  if(f.size>30e6)throw falla("El archivo es demasiado grande.");let s=(await f.text()).replace(/^\ufeff/,"").replace(/\r\n?/g,"\n");
  if(s.includes("\0"))throw falla("No reconozco este archivo. Buscá uno terminado en .apkg o .txt.");
  const H={};let m;while(m=s.match(/^#([a-z ]+):(.*)(\n|$)/i)){H[m[1].toLowerCase()]=m[2].trim();s=s.slice(m[0].length)}
  const NOM={tab:"\t",comma:",",semicolon:";",pipe:"|",colon:":",space:" "},x=H.separator,una=s.slice(0,s.indexOf("\n")<0?undefined:s.indexOf("\n"));
  const sep=x?NOM[x.toLowerCase()]||x[0]:["\t",";",","].find(c=>una.includes(c))||"\t",filas=[];let fila=[],v="",com=false,ini=true;
  for(let i=0;i<=s.length;i++){const c=s[i];
    if(com){if(c==='"'){if(s[i+1]==='"'){v+='"';i++}else com=false}else if(c===undefined){fila.push(v);filas.push(fila);break}else v+=c;continue}
    if(c==='"'&&ini){com=true;ini=false;continue}
    if(c===sep||c==="\n"||c===undefined){fila.push(v);v="";ini=true;if(c!==sep){filas.push(fila);fila=[]}continue}
    v+=c;ini=false}
  const col=k=>(+H[k+" column"]||0)-1,cd=col("deck"),fuera=new Set([cd,col("tags"),col("notetype"),col("guid")]),html=H.html!=="false"&&(H.html==="true"||/<(br|div|b|i|img|p)\b/i.test(s));
  const R={mazos:new Map(),cartas:[],vacias:0},propio=(H.deck||f.name.replace(/\.[^.]*$/,"")||"Importadas"),ya=new Set(),t=x=>html?texto(x):x.trim();
  for(const l of filas){if(l.length<2){if(l[0]?.trim())R.vacias++;continue}
    const n=(cd>=0&&l[cd])||propio,[q0="",a0=""]=l.filter((_,i)=>!fuera.has(i)),nums=[...new Set([...q0.matchAll(/\{\{c(\d+)/g)].map(m=>+m[1]))];
    for(const k of nums.length?nums:[0]){ // un texto con huecos da una tarjeta por hueco
      const dichas=[],q=t(k?huecos(q0,k,true):q0);if(k)huecos(q0,k,false,dichas);const a=[dichas.map(t).join(" · "),t(a0)].filter(Boolean).join("\n\n");
      if(!q||!a){R.vacias++;continue}
      const id="t"+hash(n+"\t"+q+"\t"+a);if(ya.has(id))continue;ya.add(id);
      if(!R.mazos.has(n))R.mazos.set(n,n.split("::").map(z=>z.trim()).filter(Boolean));
      R.cartas.push({id,m:n,q:corta(q,1500),a:corta(a,3000),iq:/<img/i.test(q0),ia:/<img/i.test(a0),r:null})}}
  return R}
return async(f,avance)=>{
  const c=await trozo(f,0,4);if(!f.size)throw falla("El archivo está vacío.");
  const R=c.byteLength===4&&c.getUint32(0,true)===0x04034b50?await coleccion(f,avance):await plano(f);
  if(!R.cartas.length)throw falla(R.vacias?"Las tarjetas de este archivo son solo imágenes o audio, y por ahora solo se importa texto.":"No encontré tarjetas en este archivo.");
  return R};
})();
