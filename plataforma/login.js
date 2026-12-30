/* Login de SINAPSIS y pantalla de alumnos (solo para el profesor). Las contraseñas las verifica Supabase, nunca esta página. */
const $=(s,e=document)=>e.querySelector(s),esc=t=>String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const h=new Date().getHours(),OI=h>=5&&h<12?"Buen día,":h>=12&&h<20?"Buenas tardes,":"Buenas noches,";
const sb=supabase.createClient(NUBE_URL,NUBE_CLAVE);
/* Safari a veces no responde: espera hasta 4 s y borra la sesión de este navegador igual */
async function cierraSesion(){
  try{await Promise.race([sb.auth.signOut({scope:"local"}),new Promise(ok=>setTimeout(ok,4000))])}catch{}
  for(const k of Object.keys(localStorage))if(/^sb-.+-auth-token/.test(k))localStorage.removeItem(k);
}
let yo=null,alunos=null,criado=null,ocupado=false; // yo: {id,nombre,role,acceso}; acceso lo dice el servidor
const campoSenha=(id,rot,auto,regra="")=>`<label class="rot">${rot}${regra?`<span class="regra">${regra}</span>`:""}<span class="senha"><input class="campo" id="${id}" type="password" autocomplete="${auto}" maxlength="72" required><button type="button" data-ver="${id}" aria-label="Mostrar contraseña">Mostrar</button></span></label>`;
const senhaNova=()=>{const a="abcdefghjkmnpqrstuvwxyz23456789",r=crypto.getRandomValues(new Uint32Array(10));return [...r].map(x=>a[x%a.length]).join("").replace(/^(.{5})/,"$1-")};
const semAcento=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const usuarioDe=n=>{const p=semAcento(n).replace(/[^a-z ]/g,"").trim().split(/\s+/).filter(Boolean);return p.length>1?p[0]+"."+p.at(-1):p[0]||""};
const corta=d=>new Date(d).toLocaleDateString("es-AR",{day:"numeric",month:"short",year:"numeric"});
const ingreso=a=>a.ultimo_ingreso?"Último ingreso: "+corta(a.ultimo_ingreso):"Todavía no ingresó";
const vencido=a=>a.expires_at&&new Date(a.expires_at)<=new Date();
const dePrueba=a=>a.status==="ativo"&&a.plano==="prueba"; // acceso de 24 h; al guardar una fecha pasa a ser un acceso común
const termina=a=>(vencido(a)?"Terminó: ":"Termina: ")+new Date(a.expires_at).toLocaleString("es-AR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"America/Argentina/Cordoba"});
const estado=a=>a.status==="pendente"?["Pendiente","pe"]:a.status==="bloqueado"?["Bloqueado","bl"]:vencido(a)?[dePrueba(a)?"Prueba vencida":"Vencido","bl"]:[dePrueba(a)?"Prueba":"Activo","ac"];
const orden=a=>a.status==="pendente"?0:a.status==="ativo"&&vencido(a)?1:a.status==="ativo"?2:3;
/* el vencimiento es el final de ese día en Rosario (UTC-3) */
const aDia=t=>t?new Date(new Date(t).getTime()-108e5).toISOString().slice(0,10):"",aFin=d=>d?d+"T23:59:59-03:00":null;
const enUnMes=()=>{const d=new Date();d.setMonth(d.getMonth()+1);return aDia(d)};
/* materia del alumno: ve solo esa, y su cuenta regresiva sigue la próxima mesa oficial (fechas en panel/calendario/mesas.js) */
const MATERIAS=Object.keys(AREA_MESA),mesaDe=a=>mesasDesde(a,aDia(Date.now()))[0],diaMes=(k,month)=>deDia(k).toLocaleDateString("es-AR",{day:"numeric",month});
const pideMateria=a=>{const m=AREA_MESA[a]&&mesaDe(a);return{materia:AREA_MESA[a]?a:"",...(m?{mesa:m.id,nome:"Mesa de "+AREA_MESA[a][1]}:{})}};
const dichoMateria=a=>AREA_MESA[a]?`ve solo ${AREA_MESA[a][0]}${mesaDe(a)?` y su cuenta regresiva sigue la mesa del ${diaMes(mesaDe(a).e,"long")}`:""}`:"ve todas las materias";
const wa=t=>`<a class="btn" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Escribir por WhatsApp</a><a class="link sai" href="#entrar">Volver al login</a>`;
const CRED='<p class="cred">Modelos 3D: <a href="https://lifesciencedb.jp/bp3d/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">BodyParts3D</a>, CC BY 4.0</p>';
const T={
  entrar(){return`<section class="porta"><h1>${OI} <span>te damos la bienvenida</span></h1><p>Ingresá con el usuario y la contraseña que recibiste.</p>
    <form id="f-entrar" novalidate><label class="rot">Usuario<input class="campo" id="u" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="nombre.apellido" required></label>${campoSenha("s","Contraseña","current-password")}
    <div id="captcha"></div><p class="erro" id="erro" role="alert"></p><button class="btn">Ingresar</button><button type="button" class="link" data-f="esqueci">Olvidé mi contraseña</button><p class="dica" id="dica" role="status"></p></form>${CRED}</section>`},
  primeiro(){return`<section class="porta"><h1>Creá tu <span>contraseña</span></h1><p>Es tu primer ingreso. Desde ahora, solo vos sabés tu contraseña.</p>
    <form id="f-primeiro" novalidate>${campoSenha("s1","Contraseña nueva","new-password","Al menos 8 caracteres")}${campoSenha("s2","Repetí la contraseña","new-password")}<p class="erro" id="erro" role="alert"></p><button class="btn">Guardar e ingresar</button><button type="button" class="link" data-f="sai">Volver al login</button></form>${CRED}</section>`},
  pendiente(){return`<section class="porta"><h1>Tu acceso está <span>pendiente</span></h1><p>Falta confirmar tu pago. Cuando el profesor lo active, ingresás con tu usuario y tu contraseña.</p><div class="pilha">${wa("Hola, quiero confirmar mi acceso a SINAPSIS.")}</div>${CRED}</section>`},
  vencido(){return`<section class="porta"><h1>Tu acceso <span>venció</span></h1><p>Tus resúmenes y tu progreso siguen guardados. Escribí para renovar y seguís donde lo dejaste.</p><div class="pilha">${wa("Hola, quiero renovar mi acceso a SINAPSIS.")}</div>${CRED}</section>`},
  bloqueado(){return`<section class="porta"><h1>Tu acceso está <span>bloqueado</span></h1><p>Hablá con el profesor para saber qué pasó.</p><div class="pilha">${wa("Hola, mi acceso a SINAPSIS está bloqueado.")}</div>${CRED}</section>`},
  otro(){return`<section class="porta"><h1>Tu cuenta se abrió en <span>otro dispositivo</span></h1><p>Cada login funciona en un solo dispositivo por vez, por eso se cerró acá. Para seguir en este, ingresá de nuevo. Si no fuiste vos, avisale al profesor para que te cree otra contraseña.</p><div class="pilha"><a class="btn" href="#entrar">Ingresar acá</a></div>${CRED}</section>`},
  alunos(){const pend=(alunos||[]).filter(a=>a.status==="pendente").length;return`<section class="sala">${navProfe("alunos")}<h1>Alumnos</h1><p>Solo vos ves esta pantalla.</p>
    <form class="cx criar" id="f-criar" novalidate><label class="rot">Nombre del alumno<input class="campo" id="an" autocomplete="off" maxlength="60" required></label><label class="rot">Usuario<input class="campo" id="au" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="40" required></label><label class="rot">Saludo<select class="campo" id="at" required><option value="">Elegí</option><option value="doctor">Doctor (hombre)</option><option value="doctora">Doctora (mujer)</option></select></label><label class="rot">Materia<select class="campo" id="am" required><option value="">Elegí</option>${MATERIAS.map(a=>`<option value="${a}">${esc(AREA_MESA[a][0])}, ${mesaDe(a)?"mesa del "+diaMes(mesaDe(a).e,"short"):"sin fecha todavía"}</option>`).join("")}<option value="todas">Todas, sin bloquear</option></select></label><label class="rot">Contraseña inicial<input class="campo" id="as" autocomplete="off" value="${senhaNova()}" maxlength="40" required></label><button class="btn">Crear login</button><p class="erro" id="erro" role="alert" style="grid-column:1/-1"></p></form>
    ${criado?`<section class="cx novo"><h2>${criado.novo?"Login creado":"Contraseña nueva creada"}</h2><pre id="msg">${esc(`¡Hola, ${criado.nombre.split(" ")[0]}! Este es tu acceso a SINAPSIS.\n${location.origin+location.pathname}\nUsuario: ${criado.usuario}\nContraseña: ${criado.clave}\nEn el primer ingreso creás tu propia contraseña.`)}</pre><p>Copiá el mensaje ahora: esta contraseña no se vuelve a mostrar.${criado.novo?" El alumno ya puede entrar. Para limitar el acceso, poné una fecha o tocá Prueba 24 h.":""}${criado.novo?` Al entrar, ${dichoMateria(criado.mt)}.`:""}</p><div><button class="btn pq" data-f="copia">Copiar mensaje</button><button class="btn vz pq" data-f="fecha">Cerrar</button></div></section>`:""}
    <h2 class="cuantos">${!alunos?"":pend?pend===1?"1 alumno espera que lo actives":pend+" alumnos esperan que los actives":"Tus alumnos"}</h2>
    <div class="cx lista">${!alunos?"<p>Abriendo la lista de alumnos.</p>":alunos.length?alunos.map((a,i)=>{const [t,c]=estado(a),at=a.status==="ativo";return`<div class="al ${c}"><div><b>${esc(a.nombre)}</b><span class="us">${esc(a.usuario)}</span><select class="campo trato" data-trato="${i}" aria-label="Saludo para ${esc(a.nombre)}"><option value="doctor">Doctor</option><option value="doctora" ${a.trato==="doctora"?"selected":""}>Doctora</option></select><select class="campo trato" data-materia="${i}" aria-label="Materia de ${esc(a.nombre)}"><option value="">Todas las materias</option>${MATERIAS.map(m=>`<option value="${m}" ${a.materia===m?"selected":""}>Solo ${esc(AREA_MESA[m][0])}</option>`).join("")}</select></div><div><span class="chapa ${c}">${t}</span><small>${ingreso(a)}</small>${dePrueba(a)?`<small>${termina(a)}</small>`:""}</div><label class="ven">Vence<input class="campo" type="date" id="v${i}" value="${a.status==="pendente"&&!a.expires_at?enUnMes():aDia(a.expires_at)}"></label><div class="ac-b">${at?`<button data-f="data" data-i="${i}">Guardar fecha</button>`:`<button class="sim" data-f="ativa" data-i="${i}">Activar</button>`}${a.status==="pendente"||at&&(!a.expires_at||vencido(a))?`<button data-f="prueba" data-i="${i}">Prueba 24 h</button>`:""}${a.status!=="bloqueado"?`<button data-f="bloqueia" data-i="${i}">Bloquear</button>`:""}<button data-f="senha" data-i="${i}">Nueva contraseña</button><a href="panel/?alumno=${esc(a.id)}" aria-label="Ver el panel de ${esc(a.nombre)}">Ver panel</a><button class="borra" data-f="borra" data-i="${i}" aria-label="Borrar a ${esc(a.nombre)}">Borrar</button></div></div>`}).join(""):"<p>Todavía no creaste ningún alumno.</p>"}</div><p class="nota">Sin fecha, el acceso no vence. La prueba termina 24 horas después de que tocás el botón, y mientras dura se ve todo el contenido. Con una materia elegida, las demás le quedan bloqueadas y conserva su progreso. Bloquear corta el acceso y guarda todo; Borrar elimina al alumno para siempre.</p></section>`},
  clase:()=>pantallaClase() // clase.js
};
/* cada pantalla solo se abre a quien le corresponde; el servidor lo verifica de nuevo en cada pedido */
const PROFE=["alunos","clase"],LIBRES=["pendiente","vencido","bloqueado","otro"],ruta=()=>{const t=location.hash.slice(1);return LIBRES.includes(t)?t:PROFE.includes(t)&&yo?.role==="admin"&&yo.acceso==="ativo"||t==="primeiro"&&yo?.acceso==="clave"?t:"entrar"};
function mostra(foco){const t=ruta();document.body.classList.toggle("prof",PROFE.includes(t));$("#tela").innerHTML=T[t]();if(t==="entrar")captcha();if(foco)scrollTo(0,0);dispatchEvent(new Event("resize"))}
const erro=(t,...c)=>{$("#erro").textContent=t;document.querySelectorAll("[aria-invalid]").forEach(e=>e.removeAttribute("aria-invalid"));c.forEach(i=>$("#"+i).setAttribute("aria-invalid","true"));if(c[0])$("#"+c[0]).focus()};
const SINRED="No hay conexión con el servidor. Revisá internet y probá de nuevo.";
async function servidor(accion,mas={}){ // pide algo a la función "alumnos"; si no sale bien, lanza el texto para mostrar
  const {data,error}=await sb.functions.invoke("alumnos",{body:{accion,...mas}});if(!error)return data;
  let t=SINRED;try{t=(await error.context.json()).error||t}catch{}throw t;
}
async function lista(){ // RLS: a quien no es administrador el banco solo le devuelve su propio perfil
  const {data,error}=await sb.from("profiles").select("id,usuario,nombre,trato,materia,status,plano,expires_at,ultimo_ingreso").eq("role","aluno").order("creado",{ascending:false});
  if(error){alunos=alunos||[];mostra();return erro(SINRED)}
  alunos=data.sort((a,b)=>orden(a)-orden(b));if(ruta()==="alunos"&&!$("#an")?.value)mostra();
}
/* borrar es definitivo: hay que escribir el usuario, y el servidor lo compara de nuevo */
function pideBorrar(a){
  const d=document.createElement("dialog");d.className="cx borrar";d.setAttribute("aria-labelledby","b-t");
  d.innerHTML=`<form id="f-borrar" novalidate><h2 id="b-t">¿Borrar a ${esc(a.nombre)}?</h2><p>Se eliminan para siempre su login, su progreso, sus resúmenes, sus fotos y sus mesas orales. No se puede deshacer. Si solo querés cortarle el acceso, usá Bloquear.</p><label class="rot"><span>Para confirmar, escribí <b>${esc(a.usuario)}</b></span><input class="campo" id="bu" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="40"></label><p class="erro" role="alert"></p><div><button type="button" class="btn vz pq">Cancelar</button><button class="btn pq mal" disabled>Borrar para siempre</button></div></form>`;
  const c=$("#bu",d),no=$(".vz",d),si=$(".mal",d),igual=()=>c.value.trim().toLowerCase()===a.usuario;let va=false;
  c.oninput=()=>si.disabled=!igual();no.onclick=()=>d.close();d.oncancel=e=>{if(va)e.preventDefault()};d.onclose=()=>d.remove();
  $("form",d).onsubmit=async e=>{e.preventDefault();e.stopPropagation();if(va||!igual())return;va=true;c.disabled=no.disabled=si.disabled=true;si.textContent="Borrando";$(".erro",d).textContent="";
    try{const r=await servidor("borrar",{id:a.id,usuario:a.usuario});alunos=alunos.filter(x=>x!==a);if(criado?.usuario===a.usuario)criado=null;olvidaClase();d.close();mostra();
      const q=$(".cuantos"),m=document.createElement("p");m.className="dica";m.id="borrado";m.tabIndex=-1;m.setAttribute("role","status");m.textContent=`Borraste a ${a.nombre}.`+(r.fotos===false?" Algunas de sus fotos no se pudieron eliminar del depósito.":"");q.before(m);m.focus()}
    catch(t){va=false;c.disabled=no.disabled=si.disabled=false;si.textContent="Borrar para siempre";$(".erro",d).textContent=typeof t==="string"?t:SINRED}};
  document.body.append(d);d.showModal();c.focus();
}
async function cambia(a,campos){const {data,error}=await sb.from("profiles").update(campos).eq("id",a.id).select("id");if(error)throw SINRED;if(!data.length)throw"No tenés permiso para cambiar a este alumno."}
/* quién es y adónde va: lo decide el servidor (mi_acceso) */
async function abre(){
  const {data:{session}}=await sb.auth.getSession();if(!session){yo=null;return}
  const [{data:acceso,error},{data,error:e2}]=await Promise.all([sb.rpc("mi_acceso"),sb.from("profiles").select("id,nombre,role").eq("id",session.user.id).maybeSingle()]);
  if(error||e2){mostra();return erro(SINRED)}
  if(acceso!=="ativo"&&acceso!=="clave"){await cierraSesion();yo=null;location.hash=({pendente:"pendiente",vencido:"vencido",otro:"otro"})[acceso]||"bloqueado";return mostra(true)}
  yo={...data,acceso};
  if(acceso==="clave"){location.hash="primeiro";return mostra(true)}
  if(yo.role!=="admin")return location.replace("panel/");
  if(location.hash!=="#clase")location.hash="alunos";mostra(true);lista();
}
/* si el login se abre en otro aparato, esta pantalla también se cierra (el banco ya dejó de responderle) */
const vigila=async()=>{if(!yo||ocupado||document.hidden)return;const {data,error}=await sb.rpc("mi_acceso");if(!error&&yo&&!ocupado&&data!=="ativo"&&data!=="clave")abre()};
setInterval(()=>vigila().catch(()=>{}),20000);addEventListener("visibilitychange",()=>vigila().catch(()=>{}));
/* CAPTCHA (Turnstile): solo si hay clave en config.js */
let prueba="",widget=null;
function captcha(){if(!CAPTCHA)return;prueba="";const pone=()=>{if($("#captcha"))widget=turnstile.render("#captcha",{sitekey:CAPTCHA,theme:"dark",language:"es",callback:t=>prueba=t,"expired-callback":()=>prueba=""})};
  if(window.turnstile)return pone();if($("#ts"))return;const e=document.createElement("script");e.id="ts";e.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";e.onload=pone;document.head.append(e)}
/* después de un error, el botón espera: 2, 4, 8... hasta 30 segundos. El límite de verdad es el de Supabase. */
let fallos=0,espera=0;
function pausa(){fallos++;espera=Date.now()+Math.min(30,2**fallos)*1000;const c=()=>{const b=$("#f-entrar .btn"),n=Math.ceil((espera-Date.now())/1000);if(!b)return;b.disabled=n>0;b.textContent=n>0?`Esperá ${n} s`:"Ingresar";if(n>0)setTimeout(c,250)};setTimeout(c,0)}
addEventListener("hashchange",()=>mostra(true));
addEventListener("input",e=>{if(e.target.id==="an"&&!$("#au").dataset.m)$("#au").value=usuarioDe(e.target.value);if(e.target.id==="au")e.target.dataset.m=1});
addEventListener("submit",async e=>{e.preventDefault();if(ocupado)return;const v=i=>$("#"+i).value.trim(),b=$(".btn",e.target),t=b.textContent,F=e.target.id;
  const haz=async f=>{ocupado=true;b.disabled=true;b.textContent="Un momento";erro("");try{await f()}catch(x){erro(typeof x==="string"?x:SINRED)}finally{ocupado=false;b.disabled=false;b.textContent=t}};
  if(F==="f-entrar"){if(!v("u"))return erro("Escribí tu usuario.","u");if(!v("s"))return erro("Escribí tu contraseña.","s");
    const quem=semAcento(v("u")).replace(/\s+/g,".");
    if(Date.now()<espera)return;if(CAPTCHA&&!prueba)return erro("Completá la verificación de seguridad.");
    return haz(async()=>{const {error:x}=await sb.auth.signInWithPassword({email:correoDe(quem),password:$("#s").value,options:CAPTCHA?{captchaToken:prueba}:undefined});
      if(!x){fallos=0;return abre()}
      if(CAPTCHA){prueba="";turnstile.reset(widget)}
      if(x.status===429){pausa();throw"Hubo muchos intentos. Esperá unos minutos y probá de nuevo."}
      if(x.status>=400&&x.status<500){erro("El usuario o la contraseña no coinciden. Probá de nuevo.","u","s");return pausa()} // igual si el usuario no existe
      throw SINRED})}
  if(F==="f-primeiro"){const s=$("#s1").value;if(s.length<8)return erro("Usá al menos 8 caracteres.","s1");if(s!==$("#s2").value)return erro("Las dos contraseñas son distintas.","s2");
    return haz(async()=>{const {data:{user}}=await sb.auth.getUser();if(!user)throw"Ingresá de nuevo.";await servidor("mi-clave",{clave:s});
      const {error:x}=await sb.auth.signInWithPassword({email:user.email,password:s});if(x){yo=null;location.hash="entrar";mostra(true);$("#dica").textContent="Contraseña guardada. Ingresá con ella.";return}await abre()})}
  if(F==="f-criar"){const n=v("an"),u=semAcento(v("au")),s=v("as");if(!n)return erro("Escribí el nombre del alumno.","an");if(!/^[a-z0-9._-]{3,40}$/.test(u))return erro("En el usuario usá al menos 3 letras sin espacios, números o puntos.","au");if(!v("at"))return erro("Elegí si el saludo es Doctor o Doctora.","at");if(!v("am"))return erro("Elegí la materia que va a estudiar, o Todas, sin bloquear.","am");if(s.length<8)return erro("La contraseña inicial necesita al menos 8 caracteres.","as");
    return haz(async()=>{const mt=v("am");await servidor("crear",{nombre:n,usuario:u,trato:v("at"),clave:s,...pideMateria(mt)});criado={nombre:n,usuario:u,clave:s,novo:1,mt};$("#an").value="";await lista();$(".novo button")?.focus()})}});
addEventListener("click",async e=>{const o=e.target.closest("[data-ver]"),b=e.target.closest("[data-f]");
  if(o){const c=$("#"+o.dataset.ver),m=c.type==="password";c.type=m?"text":"password";o.textContent=m?"Ocultar":"Mostrar";o.setAttribute("aria-label",m?"Ocultar contraseña":"Mostrar contraseña")}
  if(!b||b.disabled)return;const f=b.dataset.f,a=alunos?.[b.dataset.i];
  if(f==="esqueci")$("#dica").textContent="Hablá con el profesor. Te crea una contraseña nueva en el momento.";
  if(f==="fecha"){criado=null;mostra()}
  if(f==="borra")pideBorrar(a);
  if(f==="sai"){await cierraSesion();yo=null;alunos=criado=null;olvidaClase();location.hash="entrar";mostra(true)}
  if(["ativa","data","prueba","bloqueia","senha"].includes(f)){b.disabled=true;const clave=senhaNova(),i=b.dataset.i,d=$("#v"+i).value,hoy=aDia(Date.now());
    try{
      if((f==="ativa"||f==="data")&&d&&d<hoy)throw"La fecha de vencimiento ya pasó. Elegí una fecha futura o dejala vacía.";
      if(f==="senha"){await servidor("clave",{id:a.id,clave});criado={...a,clave}}
      else{let c=f==="bloqueia"?{status:"bloqueado"}:{status:"ativo",expires_at:aFin(d),plano:null};
        if(f==="prueba"){const {data:ahora,error:x}=await sb.rpc("hora");if(x)throw SINRED;c={status:"ativo",expires_at:new Date(new Date(ahora).getTime()+864e5).toISOString(),plano:"prueba"}} // el reloj es el del servidor
        await cambia(a,c);Object.assign(a,c)}
    }catch(t){b.disabled=false;erro(typeof t==="string"?t:SINRED);$("#erro").scrollIntoView({block:"center"});return}
    mostra();const x=f==="senha"?$(".novo button"):$(`.ac-b [data-i="${i}"]`);if(f==="senha")$(".novo").scrollIntoView({block:"center"});x?.focus({preventScroll:f!=="senha"})}
  if(f==="copia"){const m=$("#msg");try{await navigator.clipboard.writeText(m.textContent);b.textContent="Copiado"}catch{getSelection().selectAllChildren(m);b.textContent="Seleccionado, copialo con el teclado"}}
});
addEventListener("change",async e=>{const x=e.target,a=alunos?.[x.dataset.trato];if(!a)return;x.disabled=true;
  try{await cambia(a,{trato:x.value});a.trato=x.value;erro("")}catch(t){x.value=a.trato;erro(typeof t==="string"?t:SINRED);$("#erro").scrollIntoView({block:"center"})}x.disabled=false});
addEventListener("change",async e=>{const x=e.target,a=alunos?.[x.dataset.materia];if(!a)return;x.disabled=true;
  try{await servidor("materia",{id:a.id,...pideMateria(x.value)});a.materia=x.value||null;olvidaClase();erro("");$("#dicho")?.remove();const p=document.createElement("p");p.id="dicho";p.className="dica";p.setAttribute("role","status");p.textContent=`Listo: la próxima vez que abra el panel, ${a.nombre} ${dichoMateria(x.value)}.`;x.closest(".al").after(p)}
  catch(t){x.value=a.materia||"";erro(typeof t==="string"?t:SINRED);$("#erro").scrollIntoView({block:"center"})}x.disabled=false});
mostra();abre().catch(()=>erro(SINRED));

/* frases: metade de estudo, metade da Bíblia (Reina-Valera 1909, conferida versículo a versículo) */
const FRASES=[["No hace falta saber todo hoy. Solo un poco más que ayer."],["Todo lo puedo en Cristo que me fortalece.","Filipenses 4:13"],["Tu guardapolvo empieza en la página que estudiás ahora."],["No temas, que yo soy contigo.","Isaías 41:10"],["La constancia vale más que el apuro."],["Jehová es mi pastor; nada me faltará.","Salmos 23:1"],["¿Te equivocaste? Mejor acá que en la guardia."],["Encomienda a Jehová tu camino, y espera en él; y él hará.","Salmos 37:5"],["Tu futuro paciente ya cuenta con vos."],["Los que esperan a Jehová tendrán nuevas fuerzas.","Isaías 40:31"],["¿Cansado? Descansá. Pero no aflojes."],["Si Dios por nosotros, ¿quién contra nosotros?","Romanos 8:31"],["Un tema por día también llega a la mesa."],["No temas ni desmayes, porque Jehová tu Dios será contigo.","Josué 1:9"]];
const DESENHO=4000,FRASE=8000; // milissegundos; a frase fica o dobro para dar tempo de ler
const calmo=matchMedia("(prefers-reduced-motion:reduce)");let parado=calmo.matches,nf=Math.floor(Math.random()*FRASES.length),trocaDesenho=()=>{};
const PAUSA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>',TOCA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6v12l10-6z"/></svg>';
function frase(){const [t,r]=FRASES[nf],q=$("#frase blockquote");q.classList.add("sai");setTimeout(()=>{q.innerHTML=`<p>${t}</p>${r?`<cite>${r}</cite>`:""}`;q.classList.remove("sai")},calmo.matches?0:260)}
function botao(){const b=$("#frase button");b.innerHTML=parado?TOCA:PAUSA;b.setAttribute("aria-label",parado?"Volver a pasar dibujos y frases":"Pausar dibujos y frases")}
$("#frase button").onclick=()=>{parado=!parado;botao()};botao();frase();
let volta=0;setInterval(()=>{if(parado||document.hidden||document.body.classList.contains("prof"))return;trocaDesenho();if(++volta%(FRASE/DESENHO)===0){nf=(nf+1)%FRASES.length;frase()}},DESENHO);

/* desenhos em 3D: partes claras e um destaque em verde-lima. BodyParts3D, CC BY 4.0, via Human Atlas (MIT). */
(async()=>{try{
  const pega=async f=>{const r=await fetch(f+".json");if(!r.ok)throw Error(f);return r.json()};
  const D=await pega("busto"),H=$("#cena"),r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:/[?&]foto/.test(location.search)});r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;H.append(r.domElement);
  const c=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,.1,10);c.add(new THREE.HemisphereLight(0xf3ffe8,0x0b3d2e,1.1));
  const l=(k,i,x,y,z)=>{const d=new THREE.DirectionalLight(k,i);d.position.set(x,y,z);c.add(d)};l(0xfffaf0,2.6,-2,3,3);l(0xc6f432,2.2,3,1,-2.500);
  const claro=new THREE.MeshStandardMaterial({color:0xd9dcc8,roughness:.62,side:THREE.DoubleSide}),lima=new THREE.MeshStandardMaterial({color:0xc6f432,emissive:0x6f9a00,emissiveIntensity:.55,roughness:.45,side:THREE.DoubleSide});
  const vidro=new THREE.MeshStandardMaterial({color:0xe6ead6,roughness:.5,transparent:true,opacity:.34,depthWrite:false}); // órgãos transparentes, para as artérias aparecerem
  const malha=(o,m)=>{const b=atob(o.g),u=Uint8Array.from(b,x=>x.charCodeAt(0)),q=new Uint16Array(u.buffer,0,o.v*3),p=new Float32Array(o.v*3);for(let i=0;i<p.length;i++)p[i]=o.min[i%3]+q[i]*(o.max[i%3]-o.min[i%3])/65535;
    const G=new THREE.BufferGeometry();G.setAttribute("position",new THREE.BufferAttribute(p,3));G.setAttribute("normal",new THREE.BufferAttribute(new Int8Array(u.buffer,o.v*6,o.v*3),3,true));G.setIndex(new THREE.BufferAttribute(new Uint32Array(u.buffer,u.length-o.i*4,o.i),1));return new THREE.Mesh(G,m)};
  const meio=o=>new THREE.Vector3(...o.min).add(new THREE.Vector3(...o.max)).multiplyScalar(.5);
  /* o busto fica na própria posição; os outros são centrados e ampliados para encher a mesma moldura */
  const solto=(...ms)=>{const e=new THREE.Group(),g=new THREE.Group();e.add(g);ms.forEach(m=>g.add(m));const b=new THREE.Box3().setFromObject(g),m=b.getCenter(new THREE.Vector3()),t=b.getSize(new THREE.Vector3());g.position.set(-m.x,-m.y,-m.z);e.userData.k=Math.min(.6/t.y,.56/Math.hypot(t.x,t.z));e.visible=false;return e};
  const co=malha(D.coracao,lima),m=meio(D.coracao),busto=new THREE.Group();co.geometry.translate(-m.x,-m.y,-m.z);co.position.copy(m);busto.add(malha(D.ossos,claro),co);
  const L=[busto];c.add(busto);let at=0;
  let cel=false;const mede=()=>{const w=H.clientWidth,a=H.clientHeight;if(!w||!a)return;r.setSize(w,a,false);cam.aspect=w/a;cel=innerWidth<=900;const y=cel?1.500:1.400,z=cel?1.350:Math.max(1.650,1.200/cam.aspect);cam.position.set(0,y,z);cam.lookAt(0,y,0);cam.updateProjectionMatrix();
    L.forEach(e=>{if(e!==busto){e.position.y=y;e.scale.setScalar(e.userData.k*(cel?.78:1))}});r.render(c,cam)};
  const poe=e=>{L.push(e);c.add(e);mede()};
  addEventListener("resize",mede);busto.rotation.y=.2;mede();const foto=$("#cena picture"),tela=r.domElement;let t0=0;
  requestAnimationFrame(()=>{tela.classList.add("ok");foto?.remove()}); // o 3D começa na mesma pose da imagem que já estava na tela
  trocaDesenho=()=>{if(L.length<2)return;tela.classList.add("troca");setTimeout(()=>{L[at].visible=false;at=(at+1)%L.length;L[at].visible=true;if(calmo.matches)r.render(c,cam);tela.classList.remove("troca")},calmo.matches?0:240)};
  window.vaiDesenho=n=>{L[at].visible=false;at=n;L[at].visible=true;r.render(c,cam)};
  const anda=t=>{requestAnimationFrame(anda);if(calmo.matches||document.hidden||document.body.classList.contains("prof"))return;t0||=t;t=(t-t0)/1000;L[at].rotation.y=.2+Math.sin(t*.3)*.75;const b=(t*1.1)%1,p=1+.055*(Math.exp(-(((b-.1)/.05)**2))+.6*Math.exp(-(((b-.32)/.06)**2)));co.scale.setScalar(p);r.render(c,cam)};requestAnimationFrame(anda);
  for(const n of ["irrigacao","cerebro","bronquios","rins","cranio","digestivo","mao"])try{const o=await pega("desenho-"+n);poe(solto(malha(o.ossos,n==="irrigacao"?vidro:claro),malha(o.coracao,lima)))}catch(e){console.warn(e)}
  document.body.dataset.desenhos=L.length;
}catch(e){console.warn(e)}})();
