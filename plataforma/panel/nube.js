"use strict";
/* Abre el panel solo con acceso activo, trae el contenido y conecta el guardado con Supabase.
   CUENTA = quién es; NUBE.use("db"|"user"|"assets") = lo que app.js y resumos.js usan para guardar. */
(async()=>{
  const {sb,yo,cierra}=await abrePuerta("../"),id=yo.id;
  const bien=({data,error})=>{if(error)throw error;return data};

  /* ---- progreso ---- */
  const oyeP={};let escrituras=0;
  async function leeProgreso(){
    if(!Object.keys(oyeP).length)return;
    for(let i=0;i<4;i++){
      const antes=escrituras,filas=new Map(bien(await sb.from("progreso").select("clave,valor").eq("alumno",id)).map(f=>[f.clave,f.valor]));
      if(antes!==escrituras)continue; // se guardó algo mientras leía: esta lectura ya es vieja
      for(const k in oyeP)oyeP[k]({exists:filas.has(k),data:()=>({v:filas.get(k)})});return}
  }
  const doc=ruta=>{const k=ruta.split("/").pop();return{
    async set({v}){escrituras++;try{bien(await sb.from("progreso").upsert({alumno:id,clave:k,valor:v},{onConflict:"alumno,clave"}))}finally{escrituras++}},
    onSnapshot(f){oyeP[k]=f;pide()}}};

  /* ---- resúmenes ---- */
  let oyeR=null;const vistos=new Map();
  const deFila=f=>({id:f.id,up:f.up,t:f.titulo,h:f.html,c:f.creado,m:f.m,...(f.borrado?{x:1}:{})});
  const COLS="id,up,titulo,html,creado,m,borrado";
  async function leeResumenes(){
    if(!oyeR)return;
    if(!vistos.size)for(const f of bien(await sb.from("resumenes").select(COLS).eq("alumno",id)))vistos.set(f.id,deFila(f));
    else{const nuevos=bien(await sb.from("resumenes").select("id,m").eq("alumno",id)).filter(f=>!(vistos.get(f.id)?.m>=f.m)).map(f=>f.id);
      for(let i=0;i<nuevos.length;i+=50)for(const f of bien(await sb.from("resumenes").select(COLS).eq("alumno",id).in("id",nuevos.slice(i,i+50))))vistos.set(f.id,deFila(f))}
    oyeR({docs:[...vistos.values()].map(r=>({id:r.id,data:()=>r}))});
  }
  const coleccion=()=>({
    doc:rid=>({async set(r){
      const [f]=bien(await sb.from("resumenes").upsert({alumno:id,id:rid,up:r.up,titulo:r.t||"",html:r.h||"",creado:r.c,m:r.m,borrado:!!r.x},{onConflict:"alumno,id"}).select("m"));
      if(f.m>r.m)pide(true);else vistos.set(rid,{...r}); // en la cuenta ya había algo más nuevo: se trae
    }}),
    onSnapshot(f){oyeR=f;pide()}});

  /* ---- fotos: carpeta privada de cada alumno ---- */
  const fotos={
    async upload(b,fid){const {error}=await sb.storage.from("fotos").upload(id+"/"+fid+".jpg",b,{contentType:"image/jpeg"});
      if(error&&!(String(error.statusCode)==="409"||/already exists|duplicate/i.test(error.message)))throw error;return{id:fid}},
    async delete(){}}; // la foto de un resumen eliminado queda en la cuenta, para poder recuperarla

  /* se lee al abrir, al volver a la página y al recuperar internet; si falla, prueba de nuevo */
  let rel=0,ultima=0,leyendo=false,otra=false;
  function pide(){clearTimeout(rel);rel=setTimeout(lee,30)}
  async function lee(){
    if(leyendo){otra=true;return}leyendo=true;otra=false;let mal=false;
    try{await Promise.all([leeProgreso(),leeResumenes()]);ultima=Date.now()}catch(e){console.warn(e);mal=true}
    leyendo=false;clearTimeout(rel);if(mal)rel=setTimeout(lee,8000);else if(otra)pide();
  }
  addEventListener("online",pide);addEventListener("visibilitychange",()=>{if(!document.hidden&&Date.now()-ultima>10000)pide()});

  window.CUENTA={...yo,foto:async fid=>bien(await sb.storage.from("fotos").download(id+"/"+fid+".jpg")),salir:()=>cierra("")};
  window.NUBE={use:async q=>q==="db"?{doc,collection:coleccion}:q==="user"?{id:async()=>id}:fotos};

  /* el contenido de la mentoría no está en el sitio: el banco lo entrega solo a quien tiene acceso */
  let filas;try{filas=bien(await sb.from("contenidos").select("clave,valor"))}catch{filas=[]}
  const PIEZAS=["AREAS","CARTOES","LICOES","PERGUNTAS","GUIA"],hay=new Map(filas.map(f=>[f.clave,f.valor]));document.body.hidden=false;
  if(PIEZAS.some(k=>!hay.has(k))){document.querySelector("#tela").textContent="No pude abrir el contenido. Recargá la página en un momento.";return}
  for(const k of PIEZAS)window[k]=hay.get(k);
  sb.rpc("marca_ingreso").then(()=>{},()=>{});
  cargaScripts("atlas3d/painel.js","purify.min.js","resumos.js","app.js");
})().catch(()=>{});
