"use strict";
/* También lo usa la pantalla Alumnos (login.js) para elegir la materia al crear un login. */
/* Mesas oficiales de la Facultad de Ciencias Médicas (UNR). Fuente: FUENTE_MESAS.
   a = área (id de AREAS), i = "Presente" (único día para inscribirse por SIU Guaraní), e = día en que empieza el examen. Revisado el 28/12/2026. Para agregar un turno, sumá filas en orden de fecha. */
const FUENTE_MESAS="https://fcm.unr.edu.ar/medicina-mesas-de-examenes/";
const AREA_MESA={cyd:["CYD","Crecimiento y Desarrollo"],nutricion:["Nutrición","Nutrición"],sgyr:["SGYR","Sexualidad, Género y Reproducción"],tytl:["TYTL","Trabajo y Tiempo Libre"],shysm:["SHYSM","El Ser Humano y su Medio"]};
const MIA=window.CUENTA?.materia||""; // alumno con materia: solo existen las mesas de la suya
const MESAS_UNR=[
  ["cyd","2027-02-01","2027-02-04"],["tytl","2027-02-01","2027-02-04"],
  ["shysm","2027-02-03","2027-02-10"],
  ["nutricion","2027-02-05","2027-02-11"],["sgyr","2027-02-05","2027-02-11"],
  ["cyd","2027-02-15","2027-02-18"],["tytl","2027-02-15","2027-02-18"],
  ["shysm","2027-02-17","2027-02-22"],
  ["nutricion","2027-02-22","2027-02-25"],["sgyr","2027-02-22","2027-02-25"],
  ["cyd","2027-03-01","2027-03-04"],["tytl","2027-03-01","2027-03-04"]
].map(([a,i,e])=>({id:a+"|"+e,a,i,e})).filter(m=>!MIA||m.a===MIA);
/* la mesa del día sigue vigente hasta la medianoche */
const mesasDesde=(a,h=dia())=>MESAS_UNR.filter(m=>m.e>=h&&(!a||m.a===a));
/* la que eligió el alumno; cuando pasa, la siguiente de la misma área */
const mesaElegida=()=>{const id=S.cfg.mesa;if(!id)return null;const [a,e]=id.split("|"),h=dia();return MESAS_UNR.find(m=>m.id===id&&m.e>=h)||mesasDesde(a,e>h?e:h)[0]||null};
/* cfg.data, cfg.nome y cfg.area van siempre con la mesa: el panel de la clase los lee. La fecha propia espera en cfg.propia. */
function elige(m){
  const {mesa,area,propia,...c}=S.cfg,suya=mesa?propia:c.data?{nome:c.nome,data:c.data}:undefined;delete c.nome;delete c.data;
  S.cfg=m?{...c,mesa:m.id,area:m.a,nome:"Mesa de "+AREA_MESA[m.a][1],data:m.e+"T00:00",...(suya?{propia:suya}:{})}:{...c,...suya};
}
/* las materias que todavía tienen mesa, con la próxima de cada una: botones de la cuenta regresiva */
const proximas=()=>Object.keys(AREA_MESA).map(a=>mesasDesde(a)[0]).filter(Boolean);
const deDia=k=>new Date(k+"T00:00");
const enDias=k=>Math.round((deDia(k)-deDia(dia()))/864e5);
const fechaLarga=(k,o)=>deDia(k).toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"long",...o});
const cuandoEs=n=>n===0?"hoy":n===1?"mañana":n>1?`en ${n} días`:"";
function avisoInscripcion(m){
  const n=enDias(m.i),f=fechaLarga(m.i);
  return n>1?`Inscripción por SIU Guaraní: ${f}, único día. ${n<=7?`Faltan ${n} días.`:""}`.trim():n===1?"Mañana es el único día para inscribirte por SIU Guaraní.":n===0?"Hoy es el único día para inscribirte por SIU Guaraní.":`La inscripción fue el ${f}.`;
}
