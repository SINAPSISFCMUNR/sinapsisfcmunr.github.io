"use strict";
/* Pantalla "Clase" (#clase), solo para el administrador: quién paró, quién viene atrasado y en qué se equivocan más.
   Lee progreso y resumenes de todos los alumnos; RLS solo le devuelve filas ajenas al administrador. No escribe nada.
   Lo que guarda cada alumno lo escribe su navegador: acá se trata como texto ajeno (se valida y se escapa todo). */
const PARADO=7,MARGEN=10,TIRA=14; // días sin entrar; puntos de tolerancia en el ritmo; días en la tira de actividad
const C={al:null,cont:null,hora:0,abre:false,mal:false,ve:"todos"};
const obj=x=>x&&typeof x==="object"&&!Array.isArray(x)?x:{},hoyDia=()=>aDia(Date.now());
const diasEntre=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5); // a y b: "AAAA-MM-DD"
const cant=(n,u,v)=>n+" "+(n===1?u:v);
const hace=d=>{const n=diasEntre(d,hoyDia());return n<=0?"hoy":n===1?"ayer":`hace ${n} días`};

/* ---------- cuentas ---------- */
/* igual que lista() de panel/app.js: total y hechos del checklist de una unidad */
function unidadDe(id,p){
  const s=obj(p.listas[id]),g=C.cont.GUIA[id],i=(Array.isArray(s.i)?s.i:[]).filter(x=>x&&typeof x==="object");
  if(g&&!s.v){const suyos=i.filter(x=>!/^p\d$/.test(x.id));return[suyos.filter(x=>x.f).length,suyos.length+g.grupos.reduce((n,b)=>n+b.i.length,0)]}
  return p.listas[id]?[i.filter(x=>x.f).length,i.length]:[Object.values(obj(p.passos[id])).filter(Boolean).length,5];
}
function areaDe(a,p){let ok=0,n=0;for(let k=1;k<=a.u;k++){const[x,y]=unidadDe(a.id+"-"+k,p);ok+=x;n+=y}return{a,ok,n,p:n?Math.round(ok/n*100):0}}
/* el área de la mesa: la que guardó el alumno; si no, la que nombra; si no, la que más marcó */
function areaMesa(cfg,areas){
  const t=semAcento(String(cfg.nome||"")),de=id=>areas.find(x=>x.a.id===id);
  return de(cfg.area)||(/nutri/.test(t)&&de("nutricion"))||(/\bcyd\b|crecimiento/.test(t)&&de("cyd"))||[...areas].sort((a,b)=>b.p-a.p).find(x=>x.ok)||null;
}
function calcula(perfil,filas,resumen){
  const p={};for(const k of["cfg","listas","passos","dias","resp","rev"])p[k]=obj(filas[k]);
  const hoy=hoyDia(),dias=Object.keys(p.dias).filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)&&p.dias[d]&&d<=hoy).sort();
  const res=resumen&&resumen<=Date.now()?aDia(resumen):"",estudio=[dias.at(-1)||"",res].sort().at(-1),ing=aDia(perfil.ultimo_ingreso),creado=aDia(perfil.creado);
  const visto=[ing,estudio].sort().at(-1),quieto=diasEntre(visto||creado,hoy);
  const areas=C.cont.AREAS.filter(a=>a.u).map(a=>areaDe(a,p)),ar=areaMesa(p.cfg,areas);
  const m=/^\d{4}-\d\d-\d\d/.exec(String(p.cfg.data||""))?.[0],mesa=m&&!isNaN(Date.parse(m))?m:"",faltan=mesa?diasEntre(hoy,mesa):null;
  /* ritmo: el camino recto entre el día en que recibió el acceso y el día de su mesa */
  const desde=[creado,dias[0]||creado].sort()[0],total=mesa?diasEntre(desde,mesa):0;
  const espera=mesa&&faltan>=0&&total>0?Math.round(diasEntre(desde,hoy)/total*100):null,va=ar?.p||0;
  const resp=Object.entries(p.resp).map(([i,r])=>[+i,r]).filter(([i,r])=>C.cont.PERGUNTAS[i]&&Number.isInteger(r)&&r>=0&&r<C.cont.PERGUNTAS[i].o.length);
  return{...perfil,visto,estudio,quieto,ar,va,mesa,faltan,espera,resp,bien:resp.filter(([i,r])=>r===C.cont.PERGUNTAS[i].c).length,
    dias:new Set(dias),rev:p.rev,parado:quieto>=PARADO,atrasado:espera!==null&&va+MARGEN<espera,sinFecha:!mesa||faltan<0};
}

/* ---------- lectura ---------- */
async function cargaClase(){
  if(C.abre)return;C.abre=true;C.mal=false;const quien=yo;
  const lee=async q=>{const{data,error}=await q;if(error)throw error;return data};
  try{
    const claves=["cfg","listas","passos","dias","resp","rev"]; // un pedido por clave: el banco devuelve hasta 1000 filas por pedido
    const[perfiles,cont,res,...prog]=await Promise.all([
      lee(sb.from("profiles").select("id,nombre,status,expires_at,ultimo_ingreso,creado").eq("role","aluno")),
      lee(sb.from("contenidos").select("clave,valor").in("clave",["AREAS","GUIA","PERGUNTAS","CARTOES"])),
      lee(sb.from("resumenes").select("alumno,m").order("m",{ascending:false})),
      ...claves.map(k=>lee(sb.from("progreso").select("alumno,valor").eq("clave",k)))]);
    if(yo!==quien)return; // salió mientras leía
    C.cont=Object.fromEntries(cont.map(f=>[f.clave,f.valor]));if(Object.keys(C.cont).length<4)throw Error("contenido");
    const de=new Map();claves.forEach((k,i)=>prog[i].forEach(f=>{if(!de.has(f.alumno))de.set(f.alumno,{});de.get(f.alumno)[k]=f.valor}));
    const ult=new Map();for(const r of res)if(!(ult.get(r.alumno)>=r.m))ult.set(r.alumno,r.m);
    C.fuera=perfiles.filter(a=>a.status!=="ativo"||vencido(a)).length;
    C.al=perfiles.filter(a=>a.status==="ativo"&&!vencido(a)).map(a=>calcula(a,de.get(a.id)||{},ult.get(a.id)))
      .sort((a,b)=>b.parado-a.parado||b.atrasado-a.atrasado||b.quieto-a.quieto||a.nombre.localeCompare(b.nombre,"es"));
    C.hora=Date.now();
  }catch(e){console.warn(e);C.mal=true}
  finally{C.abre=false;if(ruta()==="clase")mostra()}
}
const olvidaClase=()=>{C.al=C.cont=null;C.hora=0;C.ve="todos"};

/* ---------- pantalla ---------- */
const navProfe=t=>`<nav class="pes" aria-label="Pantallas del profesor">${[["alunos","Alumnos"],["clase","Clase"]].map(([h,n])=>`<a href="#${h}" ${h===t?'aria-current="page"':""}>${n}</a>`).join("")}<a href="panel/">Abrir el panel</a><button type="button" class="link" data-f="sai">Salir</button></nav>`;
const VISTAS={todos:["Con acceso activo",()=>true,"Todavía no hay alumnos con acceso activo."],parados:["Parados",a=>a.parado,"Nadie está parado."],atrasados:["Atrasados",a=>a.atrasado,"Nadie viene atrasado."],sinfecha:["Sin fecha de mesa",a=>a.sinFecha,"Todos tienen una mesa por delante."]};
const fechaCorta=d=>new Date(d+"T12:00:00Z").toLocaleDateString("es-AR",{day:"numeric",month:"short",timeZone:"UTC"});
function filaAlumno(a){
  const ch=[a.parado&&`<span class="chapa bl">${a.visto?"Parado":"Nunca ingresó"}</span>`,a.atrasado&&'<span class="chapa at">Atrasado</span>',!a.parado&&!a.atrasado&&(!a.visto?'<span class="chapa">Todavía no ingresó</span>':a.espera===null?'<span class="chapa">Activo</span>':'<span class="chapa ac">Al día</span>')].filter(Boolean).join("");
  const tira=Array.from({length:TIRA},(_,i)=>{const d=aDia(Date.now()-(TIRA-1-i)*864e5);return`<i class="${a.dias.has(d)||a.estudio===d?"f":""}"></i>`}),n=tira.filter(x=>x.includes('"f"')).length;
  return`<li class="cl"><div class="cl-n"><b>${esc(a.nombre)}</b><span>${ch}</span></div>
   <div><small>${a.visto?"Entró "+hace(a.visto):"Acceso creado "+hace(aDia(a.creado))}</small><span class="tira" role="img" aria-label="Estudió ${n} de los últimos ${TIRA} días">${tira.join("")}</span><small>${a.estudio?"Último estudio: "+hace(a.estudio):"Sin estudio registrado"}</small></div>
   <div><small>${a.ar?esc(a.ar.a.n)+": "+cant(a.ar.ok,"tema","temas")+" de "+a.ar.n:"Ningún tema marcado"}</small><span class="rit" role="img" aria-label="Completó ${a.va} por ciento${a.espera===null?"":`; a esta altura debería ir por ${a.espera} por ciento`}"><i style="width:${a.va}%"></i>${a.espera===null?"":`<u style="left:${a.espera}%"></u>`}</span><small>${a.va}%${a.espera===null?"":`, debería ir por ${a.espera}%`}</small></div>
   <div><small>${!a.mesa?"Sin fecha de mesa":a.faltan<0?"Su mesa ya pasó":"Mesa el "+fechaCorta(a.mesa)}</small><strong>${a.mesa&&a.faltan>=0?a.faltan===0?"Es hoy":(a.faltan===1?"Falta ":"Faltan ")+cant(a.faltan,"día","días"):"Pedile que la cargue"}</strong><small>${a.resp.length?`${Math.round(a.bien/a.resp.length*100)}% de aciertos en ${cant(a.resp.length,"pregunta","preguntas")}`:"Sin preguntas respondidas"}</small></div>
   <a href="panel/?alumno=${esc(a.id)}" aria-label="Ver el panel de ${esc(a.nombre)}">Ver panel</a></li>`;
}
function errores(){
  const Q=C.cont.PERGUNTAS,q=new Map(),mat=new Map(),fl=new Map();
  for(const a of C.al){
    for(const[i,r]of a.resp){const x=q.get(i)||{i,n:0,mal:[],op:{}},m=mat.get(Q[i].m)||{m:Q[i].m,n:0,mal:0},no=r!==Q[i].c;x.n++;m.n++;x.op[r]=(x.op[r]||0)+1;if(no){x.mal.push(a.nombre);m.mal++}q.set(i,x);mat.set(m.m,m)}
    for(const c of C.cont.CARTOES){const r=a.rev[c.id];if(!r||typeof r!=="object")continue;const x=fl.get(c.id)||{c,n:0,mal:0};x.n++;if(!r.b)x.mal++;fl.set(c.id,x)}
  }
  const tasa=x=>(x.mal.length??x.mal)/x.n,num=x=>x.mal.length??x.mal,peor=(a,b)=>num(b)-num(a)||tasa(b)-tasa(a);
  return{q:[...q.values()].filter(num).sort(peor).slice(0,10),mat:[...mat.values()].sort((a,b)=>tasa(b)-tasa(a)||b.n-a.n),fl:[...fl.values()].filter(num).sort(peor).slice(0,8),n:C.al.reduce((s,a)=>s+a.resp.length,0)};
}
function pantallaClase(){
  if(!C.abre&&!C.mal&&Date.now()-C.hora>6e4)setTimeout(cargaClase);
  const cab=`<section class="sala">${navProfe("clase")}<h1>Clase</h1><p>Solo vos ves esta pantalla.</p>`;
  if(!C.al)return cab+`<div class="cx">${C.mal?`<p role="alert">No pude leer los datos de la clase. Revisá internet.</p><button class="btn pq" data-c="lee">Probar de nuevo</button>`:"<p>Abriendo los datos de la clase.</p>"}</div></section>`;
  const E=errores(),[,f,vacio]=VISTAS[C.ve],ls=C.al.filter(f),L="ABCDEF",Q=C.cont.PERGUNTAS;
  return cab+`${C.mal?`<p class="erro" role="alert">No pude actualizar. Estos datos son de antes.</p>`:""}
  <div class="nums" role="group" aria-label="Filtrar alumnos">${Object.entries(VISTAS).map(([k,[t,g]])=>`<button data-c="ve" data-v="${k}" aria-pressed="${C.ve===k}"><b>${C.al.filter(g).length}</b>${t}</button>`).join("")}</div>
  <ul class="cx clase">${ls.length?ls.map(filaAlumno).join(""):`<li class="vacio">${vacio}</li>`}</ul>
  <p class="nota">Parado: ${PARADO} días o más sin entrar. Atrasado: le faltan más de ${MARGEN} puntos para llegar parejo a su mesa, contando desde que recibió el acceso; la rayita de la barra marca por dónde debería ir. Cada cuadradito es un día de las últimas dos semanas.${C.fuera?` ${C.fuera===1?"Queda afuera 1 alumno":"Quedan afuera "+C.fuera+" alumnos"} sin acceso activo.`:""}</p>
  <h2 class="cuantos">En qué se equivocan más</h2>
  ${E.n?`<div class="dos"><section class="cx"><h3>Preguntas más falladas</h3>${E.q.length?`<div class="fal">${E.q.map(x=>{const p=Q[x.i];return`<details data-q="${x.i}"><summary><span>${esc(p.q)}</span><small>${esc(p.m)}. ${x.mal.length===1?"Falló":"Fallaron"} ${x.mal.length} de ${x.n}</small></summary><ul>${p.o.map((o,j)=>`<li class="${j===p.c?"c":""}"><b>${L[j]}</b><span>${esc(o)}${j===p.c?" <em>Correcta</em>":""}</span><small>${x.op[j]?cant(x.op[j],"alumno","alumnos"):"Nadie"}</small></li>`).join("")}</ul><p><b>Para repasar con:</b> ${x.mal.map(esc).join(", ")}</p></details>`}).join("")}</div>`:"<p>Todas las respuestas son correctas por ahora.</p>"}</section>
  <div class="col"><section class="cx"><h3>Errores por materia</h3>${E.mat.map(m=>{const t=Math.round(m.mal/m.n*100);return`<div class="mat"><b>${esc(m.m)}</b><span>${t}%</span><span class="rit"><i style="width:${t}%"></i></span><small>${m.mal} de ${cant(m.n,"respuesta","respuestas")}</small></div>`}).join("")}</section>${flash(E.fl)}</div></div>`
  :`<div class="dos"><section class="cx"><h3>Preguntas</h3><p>Todavía nadie respondió el banco de preguntas. Cuando respondan, acá aparecen las más falladas.</p></section><div class="col">${flash(E.fl)}</div></div>`}</section>`;
}
const flash=l=>`<section class="cx"><h3>Flashcards que no supieron</h3>${l.length?`<ul class="fc">${l.map(x=>`<li><span>${esc(x.c.q)}</span><small>${x.mal} de ${x.n}</small></li>`).join("")}</ul>`:"<p>Ninguna por ahora.</p>"}</section>`;
addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b||ruta()!=="clase")return;
  if(b.dataset.c==="lee"){C.mal=false;C.hora=0;mostra()}
  if(b.dataset.c==="ve"){C.ve=b.dataset.v;mostra();$(`[data-v="${C.ve}"]`)?.focus({preventScroll:true})}});
