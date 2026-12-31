"use strict";
/* Abre el panel solo con acceso activo, trae el contenido y conecta el guardado con Supabase.
   Con ?alumno=ID, el administrador abre el panel de ese alumno solo para leer. RLS permite esa lectura únicamente al
   administrador y no deja que nadie escriba en la cuenta de otro.
   CUENTA = quién es; NUBE.use("db"|"user"|"assets") = lo que app.js y resumos.js usan para guardar. */
(async()=>{
  const {sb,yo,cierra}=await abrePuerta("../"),pide_=new URLSearchParams(location.search).get("alumno");let quien=yo;
  const bien=({data,error})=>{if(error)throw error;return data};
  if(pide_&&pide_!==yo.id){
    if(yo.role!=="admin"||!/^[0-9a-f-]{36}$/i.test(pide_)){location.replace("./");return}
    try{quien=bien(await sb.from("profiles").select("id,usuario,nombre,role,trato,materia,ultimo_ingreso").eq("id",pide_).eq("role","aluno").single())}
    catch{document.body.hidden=false;document.querySelector("#tela").innerHTML='<div class="cx"><h2>No pude abrir el panel de este alumno</h2><p class="vazio">Recargá la página o elegilo de nuevo en la lista.</p><a class="btn" href="../#alunos">Volver a mis alumnos</a></div>';return}
  }
  const id=quien.id,mira=quien!==yo,soloLee=()=>{if(mira)throw Error("solo lectura")};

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
    async set({v}){soloLee();escrituras++;try{bien(await sb.from("progreso").upsert({alumno:id,clave:k,valor:v},{onConflict:"alumno,clave"}))}finally{escrituras++}},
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
    doc:rid=>({async set(r){soloLee();
      const [f]=bien(await sb.from("resumenes").upsert({alumno:id,id:rid,up:r.up,titulo:r.t||"",html:r.h||"",creado:r.c,m:r.m,borrado:!!r.x},{onConflict:"alumno,id"}).select("m"));
      if(f.m>r.m)pide(true);else vistos.set(rid,{...r}); // en la cuenta ya había algo más nuevo: se trae
    }}),
    onSnapshot(f){oyeR=f;pide()}});

  /* ---- fotos: carpeta privada de cada alumno ---- */
  const fotos={
    async upload(b,fid){soloLee();const {error}=await sb.storage.from("fotos").upload(id+"/"+fid+".jpg",b,{contentType:"image/jpeg"});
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

  window.CUENTA={...quien,mira,foto:async fid=>bien(await sb.storage.from("fotos").download(id+"/"+fid+".jpg")),salir:()=>cierra("")};
  window.NUBE={use:async q=>q==="db"?{doc,collection:coleccion}:q==="user"?{id:async()=>id}:fotos};

  /* mesa oral: el alumno (o el profesor mirando su panel) ve las suyas; el profesor, en su propio panel, las de todos */
  window.ORAL={
    async lee(){let q=sb.from("mesas").select("*");if(mira||yo.role!=="admin")q=q.eq("alumno",id);return bien(await q.order("creada",{ascending:false}).limit(300))},
    crea:async m=>{soloLee();return bien(await sb.from("mesas").insert(m).select("*").single())},
    cambia:async(mid,c)=>{soloLee();return bien(await sb.from("mesas").update(c).eq("id",mid).select("*").single())},
    hora:async()=>bien(await sb.rpc("hora")),
    alumnos:async()=>bien(await sb.from("profiles").select("id,nombre").eq("role","aluno").eq("status","ativo").order("nombre")),
    meet:async u=>{soloLee();bien(await sb.from("contenidos").upsert({clave:"MESA",valor:{meet:u}},{onConflict:"clave"}))}};

  /* el contenido de la mentoría no está en el sitio: el banco lo entrega solo a quien tiene acceso */
  let hay;try{hay=new Map(Object.entries(bien(await sb.rpc("mi_contenido",{claves:["AREAS","CARTOES","LICOES","PERGUNTAS","GUIA","AUSCULTA","ECG","DICCIONARIO","SEMIO","MESA","RES"]}))))}catch{hay=new Map()}
  const PIEZAS=["AREAS","CARTOES","LICOES","PERGUNTAS","GUIA"];document.body.hidden=false;
  if(PIEZAS.some(k=>!hay.has(k))){document.querySelector("#tela").textContent="No pude abrir el contenido. Recargá la página en un momento.";return}
  /* con materia, las otras áreas quedan bloqueadas (tr). El banco ya no se las manda al alumno; acá se recorta también lo que ve el profesor al mirar su panel */
  const mt=CUENTA.materia;if(mt){hay.set("AREAS",hay.get("AREAS").map(a=>a.id===mt?a:{...a,u:0,tr:true}));hay.set("CARTOES",hay.get("CARTOES").filter(c=>c.ar===mt));hay.set("PERGUNTAS",hay.get("PERGUNTAS").filter(q=>(q.ar||"nutricion")===mt))}
  for(const k of PIEZAS)window[k]=hay.get(k);window.AUSCULTA=hay.get("AUSCULTA");window.ECG=hay.get("ECG");window.DICCIONARIO=hay.get("DICCIONARIO");window.SEMIO=hay.get("SEMIO");
  window.MESA=hay.get("MESA");
  /* resúmenes: RES dice qué temas tienen; el texto de cada UP se pide recién al abrirla */
  window.RESINDICE=hay.get("RES");window.TEXTOS=async k=>bien(await sb.from("contenidos").select("valor").eq("clave",k).single()).valor;
  if(!mira)sb.rpc("marca_ingreso").then(()=>{},()=>{});
  cargaScripts("purify.min.js","resumos.js","mazos/importar.js","mazos/mazos.js","calendario/mesas.js","resumenes/laminas/puntos.js","resumenes/laminas/fotos.js","resumenes/simuladores.js","resumenes/simuladores-cyd2.js","resumenes/simuladores-cyd3.js","resumenes/simuladores-cyd4.js","resumenes/simuladores-cyd5.js","resumenes/simuladores-cyd6.js","resumenes/simuladores-cyd7.js","resumenes/simuladores-cyd8.js","resumenes/simuladores-cyd9.js","resumenes/simuladores-cyd10.js","resumenes/simuladores-cyd11.js","resumenes/simuladores-cyd12.js","resumenes/simuladores-nut1.js","resumenes/simuladores-nut2.js","resumenes/simuladores-nut3.js","resumenes/simuladores-nut4.js","resumenes/simuladores-nut5.js","resumenes/simuladores-nut6.js","resumenes/simuladores-nut7.js","resumenes/simuladores-nut8.js","resumenes/simuladores-tyt1.js","resumenes/simuladores-tyt2.js","resumenes/simuladores-tyt3.js","resumenes/simuladores-tyt4.js","resumenes/simuladores-tyt5.js","resumenes/simuladores-tyt6.js","resumenes/simuladores-tyt7.js","resumenes/simuladores-tyt8.js","resumenes/simuladores-tyt9.js","resumenes/simuladores-sgr1.js","resumenes/simuladores-sgr2.js","resumenes/simuladores-sgr3.js","resumenes/simuladores-sgr4.js","resumenes/capas.js","resumenes/lector.js","app.js","calendario/calendario.js","ausculta/sonidos.js","ausculta/ausculta.js","ecg/trazos.js","ecg/teoria.js","ecg/senal.js","ecg/corazon3d.js","ecg/simulador.js","ecg/ecg.js","dic/dic.js","semiotecnia/cuerpo.js","semiotecnia/maniobras.js","semiotecnia/semiotecnia.js","mesa/mesa.js");
})().catch(()=>{});
