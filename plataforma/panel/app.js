"use strict";
/* ---------- utilidades ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const dia=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const mais=(n,d=new Date())=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const pl=(n,um,varios)=>n+" "+(n===1?um:varios);
const novoId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

const TRATO=CUENTA.trato==="doctora"?"Doctora":"Doctor";
const LEE_PROFE=!MIRA&&CUENTA.role==="aluno"?" Tu profesor puede leerlos.":"";
const PASSOS=["Leer la introducción","Responder las preguntas clave","Repasar las flashcards","Hacer las preguntas","Hacer un simulacro de mesa oral"];
/* checklists guardados antes da tradução: o texto original em português vira espanhol na leitura */
const ANTES={"Ler a introdução":PASSOS[0],"Responder às perguntas-chave":PASSOS[1],"Revisar os flashcards":PASSOS[2],"Fazer as questões":PASSOS[3],"Fazer um simulado de mesa oral":PASSOS[4]};
const ATLAS="../juego/";
const EXEMPLO={nome:"Próxima mesa",data:"2027-03-01T08:00"}; // só até a pessoa escolher a data dela
const DIAS_REV=[0,1,3,7,14,30];
const abertas=AREAS.filter(a=>a.u),UPS=abertas.flatMap(a=>Array.from({length:a.u},(_,i)=>({id:a.id+"-"+(i+1),a,n:i+1})));

/* ---------- progresso: fica na conta de quem usa; sem conta, neste navegador ---------- */
const VAZIO={cfg:{},passos:{},ups:{},rev:{},meus:{},resp:{},tarefas:{},dias:{},listas:{}}; // passos e tarefas: formato antigo, só leitura
const S=JSON.parse(JSON.stringify(VAZIO)),CH="sinapsis-painel-"+CUENTA.id; // cada cuenta tiene su propia copia en el navegador
if(!MIRA)try{const g=JSON.parse(localStorage.getItem(CH)||"{}");for(const k in VAZIO)if(g[k])S[k]=g[k]}catch{}
let docs=null;const sujos=new Set(),FALTA=CH+"-falta",lidos=new Set(),emVoo={};let rel=0;
/* lo que todavía no llegó a la cuenta queda anotado, para mandarlo aunque se cierre la página */
if(!MIRA)try{for(const k of JSON.parse(localStorage.getItem(FALTA)||"[]"))if(k in VAZIO)sujos.add(k)}catch{}
const anota=()=>{try{localStorage.setItem(FALTA,JSON.stringify([...new Set([...sujos,...Object.keys(emVoo).filter(k=>emVoo[k])])]))}catch{}};
const aviso=t=>$("#salvo").textContent=MIRA?"Solo lectura":t;
function guarda(k,conta=true){
  if(MIRA)return;
  if(conta){const h=dia();S.dias[h]=(S.dias[h]||0)+1;sujos.add("dias")}
  sujos.add(k);anota();try{localStorage.setItem(CH,JSON.stringify(S))}catch{}
  clearTimeout(rel);rel=setTimeout(envia,500);numeros();
}
async function envia(){
  if(MIRA||!docs)return;
  for(const k of [...sujos]){
    if(!lidos.has(k)||emVoo[k])continue;
    sujos.delete(k);emVoo[k]=true;
    try{await docs[k].set({v:JSON.parse(JSON.stringify(S[k]))});aviso("Progreso guardado en tu cuenta.")}
    catch{sujos.add(k);aviso("No pude guardar en la cuenta. El progreso está en este navegador.")}
    emVoo[k]=false;anota();
  }
  if([...sujos].some(k=>lidos.has(k))){clearTimeout(rel);rel=setTimeout(envia,4000)}
}
addEventListener("visibilitychange",()=>{if(document.hidden)envia()});
async function conecta(){
  aviso("Abriendo tu cuenta.");
  try{
    const [db,user,arq]=await Promise.all([NUBE.use("db"),NUBE.use("user"),NUBE.use("assets")]);if(!db)return;
    const id=await user?.id();if(!id)return;ligaResumos(db,id,arq);
    docs={};
    for(const k in VAZIO){docs[k]=db.doc("data/users/"+id+"/"+k);
      docs[k].onSnapshot(s=>{
        if(s.metadata?.fromCache)return;
        const v=s.exists?s.data().v:null;
        if(!lidos.has(k)){lidos.add(k);if(v)S[k]=sujos.has(k)?{...v,...S[k]}:{...v};if(sujos.size)envia()}
        else if(v&&!sujos.has(k)&&!emVoo[k])S[k]={...v};else return;
        if(lidos.size===Object.keys(VAZIO).length&&!sujos.size)aviso("Progreso guardado en tu cuenta.");
        if(!MIRA)try{localStorage.setItem(CH,JSON.stringify(S))}catch{}
        numeros();redesenha();
      },()=>aviso("Tu progreso está en este navegador. La cuenta no respondió."))}
  }catch{}
}
/* só refaz a tela quando ninguém está escrevendo nela */
let relT=0;function redesenha(){clearTimeout(relT);relT=setTimeout(()=>{const f=document.activeElement;if(f&&$("#tela").contains(f)&&(f.isContentEditable||f.closest("form"))||f&&$("#tela").contains(f)&&/INPUT|TEXTAREA|SELECT/.test(f.tagName)&&f.type!=="checkbox")return;mostra(false)},60)}

/* ---------- contas ---------- */
/* checklist de cada unidade: {i:[{id,t,f,g}]}, g = grupo do guia. Nasce do modelo e vira do aluno na primeira mudança.
   Listas próprias antigas (S.tarefas e outras em S.listas) continuam guardadas, sem tela. */
function lista(id){
  const s=S.listas[id],g=GUIA[id];
  if(g&&!s?.v){ // unidade com guia: temas do guia e, se já havia, o que o aluno escreveu antes
    const seus=(s?.i||[]).filter(x=>!/^p\d$/.test(x.id));return{v:1,i:[...g.grupos.flatMap(b=>b.i.map((t,k)=>({id:b.id+k,t,f:false,g:b.id}))),...seus]}}
  if(s)return{...s,i:s.i.map(x=>ANTES[x.t]?{...x,t:ANTES[x.t]}:x)};
  return{i:PASSOS.map((t,k)=>({id:"p"+k,t,f:!!S.passos[id]?.[k]}))};
}
const muda=(id,f,conta=false)=>{const l=JSON.parse(JSON.stringify(lista(id)));f(l);S.listas={...S.listas,[id]:l};guarda("listas",conta)};
const doGrupo=(id,g)=>lista(id).i.filter(x=>g===undefined||(x.g||"")===g);
const feitos=(id,g)=>doGrupo(id,g).filter(x=>x.f).length,quantos=(id,g)=>doGrupo(id,g).length,completa=id=>quantos(id)>0&&feitos(id)===quantos(id);
const soma=ids=>{const ok=ids.reduce((s,k)=>s+feitos(k),0),n=ids.reduce((s,k)=>s+quantos(k),0);return{ok,n,p:n?Math.round(ok/n*100):0}};
const totais=()=>soma(UPS.map(u=>u.id));
const baralho=()=>[...CARTOES,...Object.entries(S.meus).map(([id,c])=>({id,...c}))];
const pendentes=()=>baralho().filter(c=>!S.rev[c.id]||S.rev[c.id].d<=dia());
const respondidas=()=>PERGUNTAS.map((q,i)=>[q,S.resp[i]]).filter(x=>x[1]!=null);
const acertos=()=>respondidas().filter(([q,r])=>r===q.c).length;
const seguidos=()=>{let n=0,i=S.dias[dia()]?0:1;while(S.dias[dia(mais(-i))]){n++;i++}return n};
function numeros(){
  const t=totais(),q=respondidas().length;$("#vital").textContent=t.p+"%";
  $("#n-flashcards").textContent=pendentes().length||"";
  $("#n-perguntas").textContent=q+"/"+PERGUNTAS.length;
}
const tituloUp=id=>S.ups[id]?.t??GUIA[id]?.t??"";
const topo=(h,p)=>`<header class="topo"><h1>${h}</h1>${p?`<p>${p}</p>`:""}</header>`;
const icone=(a,c="ico")=>`<svg class="${c}" viewBox="0 0 64 64" aria-hidden="true">${a.ic}</svg>`;
const barra=p=>`<span class="barra"><i style="width:${p}%"></i></span>`;

/* ---------- início ---------- */
const saudacao=(h=new Date().getHours())=>h>=5&&h<12?"Buen día":h>=12&&h<20?"Buenas tardes":"Buenas noches";
let editando=false;
const NEURONIO=`<svg class="neu" id="neu" viewBox="0 0 620 420" aria-hidden="true"><path d="M272 140C230 110 200 115 160 80M215 108C200 90 195 70 200 45M180 92C150 95 130 85 105 95M266 165C220 170 190 190 140 185M190 183C170 200 150 225 120 235M285 190C260 230 255 260 225 295M252 255C270 275 275 295 270 320M300 126C300 90 320 65 315 30M310 75C330 60 350 55 370 35M328 140C360 115 390 110 420 85"/><circle cx="300" cy="160" r="34"/><circle class="nuc" cx="300" cy="160" r="11"/><path d="M331 174C400 200 420 285 520 310M520 310C540 300 550 290 565 280M520 310C545 315 555 318 572 318M520 310C535 330 545 345 558 355"/><circle class="bot" cx="570" cy="277" r="6"/><circle class="bot" cx="578" cy="318" r="6"/><circle class="bot" cx="563" cy="360" r="6"/><circle class="pul" r="8" style="offset-path:path('M331 174C400 200 420 285 520 310')"/><circle class="fen" cx="584" cy="277" r="3.5"/><circle class="fen" cx="592" cy="318" r="3.5"/><circle class="fen" cx="577" cy="360" r="3.5"/></svg>`;
function inicio(){
  const h=new Date(),t=totais(),r=respondidas().length,pd=pendentes().length,and=UPS.filter(u=>feitos(u.id)&&!completa(u.id)).length;
  const vv=UPS.filter(u=>quantos(u.id)&&!completa(u.id)),prox=vv.find(u=>feitos(u.id))||vv[0],seg=mais(-((h.getDay()+6)%7),h);
  const passo=prox&&lista(prox.id).i.find(x=>!x.f)?.t,sg=seguidos();
  $("#tela").innerHTML=`<header class="topo"><h1>${MIRA?`Panel de <span>${esc(CUENTA.nombre)}</span>`:`<span id="oi">${saudacao()}</span>, ${TRATO}`}</h1><p>${MIRA?(CUENTA.ultimo_ingreso?"Último ingreso: "+new Date(CUENTA.ultimo_ingreso).toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"long"})+".":"Todavía no ingresó."):h.toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"long"})+". "+(pd?`Tenés ${pl(pd,"flashcard","flashcards")} para repasar hoy.`:"Las flashcards de hoy están al día.")}</p>${MIRA?"":`<p class="cuenta">${esc(CUENTA.nombre)}${CUENTA.role==="admin"?`<a href="../#alunos">Mis alumnos</a>`:""}<button type="button" id="salir">Salir</button></p>`}</header>
  <div class="g1"><section class="cd" id="cd" aria-label="Cuenta regresiva"></section>
  <section class="cx cal" aria-label="Agenda"><div class="hoje"><b>${h.getDate()}</b><span><strong>${h.toLocaleDateString("es-AR",{month:"long"})}</strong>${h.getFullYear()}</span></div>
   <div class="sem">${[0,1,2,3,4,5,6].map(i=>{const d=mais(i,seg),k=dia(d);return`<div class="${k===dia()?"ho":""} ${S.dias[k]?"fez":""}" ${S.dias[k]?'title="Día con estudio"':""}>${"LMMJVSD"[i]}<b>${d.getDate()}</b><i></i></div>`}).join("")}</div>
   <a class="ag" href="#flashcards"><b>${pd}</b>${pd===1?"flashcard para hoy":"flashcards para hoy"}</a><a class="ag" href="#unidades"><b>${and}</b>${and===1?"unidad en curso":"unidades en curso"}</a><a class="ag" href="#perguntas"><b>${PERGUNTAS.length-r}</b>preguntas sin hacer</a></section></div>
  <section class="ks" aria-label="Resumen">
   <a class="k" href="#unidades"><span>Temas completados</span><b>${t.p}%</b><small>${t.ok} de ${t.n} en las unidades</small></a>
   <a class="k" href="#unidades"><span>Unidades completadas</span><b>${UPS.filter(u=>completa(u.id)).length}</b><small>de ${UPS.length} unidades problema</small></a>
   <a class="k" href="#perguntas"><span>Aciertos en el banco</span><b>${r?Math.round(acertos()/r*100)+"%":"0"}</b><small>${r?`${acertos()} de ${r} respondidas`:"ninguna respondida todavía"}</small></a>
   <a class="k" href="#flashcards"><span>Días seguidos</span><b>${sg}</b><small>${sg?"estudiando sin parar":MIRA?"sin racha ahora":"empezá hoy"}</small></a></section>
  <div class="g2"><section class="cx"><h2>Progreso por área</h2>${abertas.map(a=>{const x=soma(UPS.filter(u=>u.a===a).map(u=>u.id));return`<div class="pa">${icone(a)}<b>${a.n}</b><small>${x.ok} de ${x.n}</small>${barra(x.p)}</div>`}).join("")}</section>
  <section class="cx prox"><h2>${prox&&feitos(prox.id)?MIRA?"Dónde quedó":"Seguí donde lo dejaste":"Próxima unidad"}</h2>${prox?`<div class="up">${prox.a.n} · UP ${prox.n}</div><p>${tituloUp(prox.id)?esc(tituloUp(prox.id))+". ":""}A continuación: ${esc(passo)}.</p><a class="btn" href="#unidades/${prox.id}">Abrir unidad</a>`:`<p>${MIRA?"Completó":"Completaste"} todas las unidades.</p>`}</section></div>${LEE_PROFE?`<p class="fonte">Tu profesor puede ver tu progreso, tus notas y tus resúmenes.</p>`:""}`;
  contagem();
}
const alvo=()=>S.cfg.data?S.cfg:EXEMPLO;
function contagem(){
  const c=alvo(),d=new Date(c.data),cd=$("#cd"),quando=d.toLocaleDateString("es-AR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})+", a las "+d.toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"});
  cd.innerHTML=NEURONIO+`<div class="nome">${esc(!c.nome||c.nome==="Próxima mesa"?"Próxima mesa":c.nome)}</div><div class="dias"><b id="cd-d"></b><span id="cd-t"></span></div>
  <div class="base"><p class="quando">${S.cfg.data?"":"Fecha de ejemplo: "}${quando}</p><div class="hms" role="timer"><div><b id="cd-h"></b><span>horas</span></div><div><b id="cd-m"></b><span>minutos</span></div><div><b id="cd-s"></b><span>segundos</span></div></div></div>
  ${editando?`<form id="fcd"><label class="rot">Nombre del examen<input class="campo" id="fn" maxlength="60" value="${esc(S.cfg.nome||"")}" placeholder="Mesa de Nutrición"></label><label class="rot">Día<input class="campo" id="fd" type="date" required value="${esc(S.cfg.data?.slice(0,10))}"></label><label class="rot">Hora<input class="campo" id="fh" type="time" required value="${esc((S.cfg.data||EXEMPLO.data).slice(11,16))}"></label><div class="linha"><button class="btn">Guardar fecha</button><button class="btn vz" type="button" data-f="cd-cancela">Cancelar</button></div></form>`:`<button class="mudar" type="button" data-f="cd-edita">${S.cfg.data?"Cambiar la fecha":"Poner la fecha de mi mesa"}</button>`}`;
  tique();
}
function tique(){
  const b=$("#cd-d");if(!b)return;
  const s=Math.floor((new Date(alvo().data)-Date.now())/1e3),p=n=>String(n).padStart(2,"0"),x=Math.max(0,s);
  const D=x/86400|0;
  if(s>0){b.textContent=D;$("#cd-t").textContent=D===1?"día":"días"}
  else{b.textContent="";$("#cd-t").textContent=dia(new Date(alvo().data))===dia()?"Llegó la hora, "+TRATO:"Esa fecha ya pasó"}
  $("#cd-h").textContent=p(x/3600%24|0);$("#cd-m").textContent=p(x/60%60|0);$("#cd-s").textContent=p(x%60);
  const o=$("#oi");if(o&&o.textContent!==saudacao())o.textContent=saudacao();
  const n=$("#neu");if(n&&s>0){n.classList.remove("on");void n.getBoundingClientRect();n.classList.add("on")}
}
(function bate(){setTimeout(()=>{if(!document.hidden)tique();bate()},1000-Date.now()%1000)})();

/* ---------- unidades problema ---------- */
let area="cyd";
function unidades(sub){
  const u=UPS.find(x=>x.id===sub);if(u)return unidade(u);
  const a=AREAS.find(x=>x.id===area);
  $("#tela").innerHTML=topo("Unidades problema",MIRA?"Elegí el área y abrí una unidad para ver su checklist y sus notas.":"Elegí el área y abrí una unidad para marcar lo que ya estudiaste y guardar tus notas.")+
  `<div class="ars" role="group" aria-label="Área">${AREAS.map(x=>`<button class="ar" data-f="area" data-v="${x.id}" aria-pressed="${x.id===area}" ${x.u?"":"disabled"}>${icone(x)}<b>${esc(x.n)}</b><small>${x.u?x.u+" unidades":"Próximamente"}</small></button>`).join("")}</div>
  <div class="ups">${UPS.filter(x=>x.a===a).map(x=>{const f=feitos(x.id),n=quantos(x.id),ok=completa(x.id);return`<a class="upc ${ok?"ok":""}" href="#unidades/${x.id}"><b>UP ${x.n}</b><span>${esc(tituloUp(x.id))||(ok?"Completada":f?"En curso":"Sin empezar")}</span><div class="pts" role="img" aria-label="${f} de ${n} pasos">${n>10?`<i class="f" style="flex:${f}"></i><i style="flex:${n-f}"></i>`:lista(x.id).i.map((_,i)=>`<i class="${i<f?"f":""}"></i>`).join("")}</div></a>`}).join("")}</div>`;
}
const X='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',SOBE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
const itemHtml=(id,x,k)=>`<li class="it" data-it="${esc(x.id)}"><input type="checkbox" data-c="${esc(x.id)}" ${x.f?"checked":""} aria-label="Hecho: ${esc(x.t)}"><textarea rows="1" data-e="${esc(x.id)}" maxlength="400" aria-label="Texto del ítem" placeholder="Escribí acá">${esc(x.t)}</textarea><button data-f="sobe" data-v="${esc(x.id)}" aria-label="Subir ítem" ${k?"":"disabled"}>${SOBE}</button><button data-f="tira-i" data-v="${esc(x.id)}" aria-label="Eliminar ítem">${X}</button></li>`;
const itensHtml=(id,g)=>`<ul class="its" data-l="${id}">${doGrupo(id,g).map((x,k)=>itemHtml(id,x,k)).join("")}</ul><button class="mais" data-f="mais" data-v="${id}" ${g===undefined?"":`data-g="${g}"`}>Agregar ítem</button>`;
/* seta que recolhe um grupo inteiro; a escolha fica salva */
const rec=id=>!!S.cfg.rec?.[id];
const seta=(id,txt)=>`<button class="seta" data-f="rec" data-v="${id}" aria-expanded="${!rec(id)}" aria-controls="rec-${id}">${txt}</button>`;
const grupoHtml=(id,g,n)=>{const c=id+":"+g;return`<section class="cx sec"><div class="linha"><h2 lang="es">${seta(c,esc(n))}</h2><span data-tot="${c}">${feitos(id,g)}/${quantos(id,g)}</span></div><div id="rec-${c}" lang="es" ${rec(c)?"hidden":""}>${itensHtml(id,g)}</div></section>`};
const pontos=l=>`<ul class="pontos">${l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
function unidade(u){
  area=u.a.id;const i=UPS.indexOf(u),pr=UPS[i+1]?.a===u.a?UPS[i+1]:null,g=GUIA[u.id],mexida=S.listas[u.id];
  const suas=`<section class="cx pilha"><label class="rot">Tema de la unidad<input class="campo" data-up="${u.id}" data-k="t" maxlength="90" placeholder="Escribí el tema de esta UP" value="${esc(tituloUp(u.id))}"></label><label class="rot">${MIRA?"Notas del alumno":"Mis notas"}<textarea class="campo" data-up="${u.id}" data-k="n" maxlength="8000" rows="7" placeholder="${MIRA?"Sin notas en esta UP":"Qué toman, en qué me equivoco, qué preguntar en clase"}">${esc(S.ups[u.id]?.n)}</textarea></label>${LEE_PROFE?`<p class="fonte" style="margin:0">Tu profesor puede leer estas notas.</p>`:""}
  <div class="linha"><a class="btn vz" href="#flashcards">Flashcards</a><a class="btn vz" href="#perguntas">Preguntas</a><a class="btn vz" href="#resumos/${u.id}">${MIRA?"Resúmenes":"Mis resúmenes"}</a>${pr?`<a class="btn" href="#unidades/${pr.id}">Ir a la UP ${pr.n}</a>`:""}</div></section>`;
  const volta=mexida?`<button class="mais" data-f="modelo" data-v="${u.id}">Volver al checklist original</button>`:"";
  $("#tela").innerHTML=`<a class="volta" href="#unidades">Volver a ${u.a.n}</a>`+topo(`${u.a.n} <span>UP ${u.n}</span>`,g?esc(tituloUp(u.id)):"")+(g?`
  <section class="cx caso" lang="es"><h2>Situación problemática</h2><blockquote>${esc(g.caso)}</blockquote></section>
  <div class="det guia"><div><div class="linha andam"><h2 class="gr-t">Checklist de los temas</h2><span><b data-tot="${u.id}">${feitos(u.id)}/${quantos(u.id)}</b> completados</span></div>
   ${g.grupos.map(b=>grupoHtml(u.id,b.id,b.n)).join("")}${grupoHtml(u.id,"","Otros ítems")}${volta}</div>
  <div class="lat"><section class="cx" lang="es"><h2>Objetivos específicos</h2>${pontos(g.especificos)}<h2>Objetivos generales</h2>${pontos(g.generales)}</section>
   ${suas}
   <section class="cx" lang="es"><h2>Bibliografía</h2>${g.biblio.map(([n,l])=>`<h3>${esc(n)}</h3>${pontos(l)}`).join("")}<p class="fonte">Guía Nutrición 2026, FCM UNR, ${esc(g.pag)}.</p></section></div></div>`
  :`<div class="det"><section class="cx"><h2 style="margin-bottom:12px">Checklist de la unidad</h2>${itensHtml(u.id)}${volta}</section>${suas}</div>`);
  ajusta();
}

/* ---------- anatomia para se divertir ---------- */
let escondido=false;
function jogo(){
  $("#tela").innerHTML=topo("Anatomía para divertirse","Girá la pieza en 3D y escribí el nombre de la estructura resaltada. Cada lección se abre en otra pestaña.")+
  `<label class="chave"><input type="checkbox" id="esc" ${escondido?"checked":""}>Abrir con el nombre oculto</label>
  <div class="at">${LICOES.map(l=>`<a href="${ATLAS}#${l.id}${escondido?"-escondido":""}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"><img src="atlas/${l.id}.webp" alt="" width="500" height="400" loading="lazy"><div><b>${esc(l.n)}</b><small>${l.c} estructuras</small></div></a>`).join("")}</div>
  <p class="cred">Modelos 3D: BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 Japan y CC BY 4.0.</p>`;
}

/* ---------- atlas de anatomia ---------- */
// montado uma vez só: ao voltar para a aba, o corpo já carregado reaparece
let atlas3d=null;
function atlas(){if($("#atlas3d"))return;$("#tela").replaceChildren(atlas3d||(atlas3d=montaAtlas()))}

/* ---------- flashcards ---------- */
let fa="",vira=false,livre=null,abreNovo=false;
const nomeArea=id=>AREAS.find(a=>a.id===id)?.n||"";
/* vista del profesor: cómo va el alumno con las tarjetas, en lugar de la fila para practicar */
function flashcardsDe(){
  const vistas=baralho().filter(c=>S.rev[c.id]),flojas=vistas.filter(c=>!S.rev[c.id].b),suyas=Object.values(S.meus),pd=pendentes().length;
  $("#tela").innerHTML=topo("Flashcards","Las tarjetas que ya repasó, las que no supo y las que creó.")+
  `<section class="ks" aria-label="Resumen"><div class="k"><span>Repasadas</span><b>${vistas.length}</b><small>de ${baralho().length} tarjetas</small></div><div class="k"><span>Las supo la última vez</span><b>${vistas.length-flojas.length}</b><small>de ${vistas.length} repasadas</small></div><div class="k"><span>No las supo</span><b>${flojas.length}</b><small>para reforzar</small></div><div class="k"><span>Pendientes hoy</span><b>${pd}</b><small>contando las nuevas</small></div></section>
  <div class="g2"><section class="cx"><h2>Para reforzar</h2>${flojas.length?pontos(flojas.map(c=>c.q)):`<p class="vazio">${vistas.length?"Supo todas las que repasó.":"Todavía no repasó ninguna."}</p>`}</section><section class="cx"><h2>Creadas por el alumno</h2>${suyas.length?pontos(suyas.map(c=>c.q+" → "+c.a)):`<p class="vazio">Todavía no creó ninguna.</p>`}</section></div>`;
}
function flashcards(){
  if(MIRA)return flashcardsDe();
  const doFiltro=c=>!fa||(fa==="meus"?!!S.meus[c.id]:c.ar===fa),todos=baralho().filter(doFiltro);
  const fila=livre?livre.map(i=>baralho().find(c=>c.id===i)).filter(Boolean):pendentes().filter(doFiltro).sort((a,b)=>(S.rev[a.id]?.d||"").localeCompare(S.rev[b.id]?.d||"")),c=fila[0];
  const prox=todos.map(x=>S.rev[x.id]?.d).filter(d=>d>dia()).sort()[0];
  const meus=Object.entries(S.meus);
  $("#tela").innerHTML=topo("Flashcards","Intentá responder antes de darla vuelta. Lo que sabés vuelve más adelante; lo que no, vuelve hoy.")+
  `<div class="fichas" role="group" aria-label="Filtrar">${[["","Todas"],...abertas.map(a=>[a.id,a.n]),["meus","Mías"]].map(([v,n])=>`<button class="ficha" data-f="fa" data-v="${v}" aria-pressed="${fa===v}">${n}</button>`).join("")}</div>
  <div class="fl">${c?`<button class="carta ${vira?"vira":""}" data-f="vira" aria-label="${vira?"Respuesta: "+esc(c.a):"Pregunta: "+esc(c.q)+" Tocá para ver la respuesta"}"><span aria-hidden="true"><span class="face fr"><small>${esc(nomeArea(c.ar))} · ${pl(fila.length,"tarjeta","tarjetas")} en la fila</small><strong>${esc(c.q)}</strong><small>Tocá para dar vuelta</small></span><span class="face ve"><small>Respuesta</small><em>${esc(c.a)}</em><small>¿Lo sabías?</small></span></span></button>
   <div class="linha">${vira?`<button class="btn vz" data-f="nota" data-v="0" data-id="${esc(c.id)}">No lo sabía</button><button class="btn" data-f="nota" data-v="1" data-id="${esc(c.id)}">Lo sabía</button>`:`<button class="btn" data-f="vira">Ver respuesta</button>`}</div>`
   :`<div class="cx"><h2>${todos.length?"Todo repasado por hoy":"No hay tarjetas acá"}</h2><p class="vazio">${todos.length?(prox?"Las próximas vuelven el "+new Date(prox+"T12:00").toLocaleDateString("es-AR",{day:"numeric",month:"long"})+".":""):"Creá la primera tarjeta acá abajo."}</p>${todos.length?`<button class="btn" data-f="livre">Practicar todo de nuevo</button>`:""}</div>`}</div>
  ${abreNovo||fa==="meus"?`<form class="cx novo" id="fnovo"><h2>Nueva tarjeta</h2><label class="rot">Pregunta<input class="campo" id="nq" maxlength="300" required></label><label class="rot">Respuesta<textarea class="campo" id="na" maxlength="1500" required></textarea></label><div class="dois"><label class="rot">Área<select class="campo" id="nr">${abertas.map(a=>`<option value="${a.id}">${a.n}</option>`).join("")}</select></label></div><div class="linha"><button class="btn">Guardar tarjeta</button></div></form>${meus.length?`<ul class="meus">${meus.map(([id,m])=>`<li>${esc(m.q)}<button class="tira" data-f="tira-c" data-v="${esc(id)}">Eliminar</button></li>`).join("")}</ul>`:""}`:`<button class="btn vz" data-f="novo">Crear tarjeta</button>`}`;
}

/* ---------- itens do checklist ---------- */
/* caixas de texto crescem com o conteúdo */
const altura=e=>{e.style.height="auto";e.style.height=e.scrollHeight+"px"};
const ajusta=()=>$$(".it textarea").forEach(e=>{if(e.offsetParent)altura(e)});
addEventListener("resize",ajusta);
function placar(){ // atualiza os números sem refazer a tela
  $$("[data-tot]").forEach(e=>{const[k,g]=e.dataset.tot.split(":");e.textContent=feitos(k,g)+"/"+quantos(k,g)});
}
const listaDe=e=>e.closest("[data-l]")?.dataset.l;
function novoItem(id,depois,g){
  const n=novoId();muda(id,l=>{const k=depois?l.i.findIndex(x=>x.id===depois):-1;l.i.splice(k<0?l.i.length:k+1,0,{id:n,t:"",f:false,g:k<0?g||"":l.i[k].g||""})});
  refaz(`[data-e="${n}"]`);
}
/* apagar é na hora, com "Desfazer" */
const desfazer=(txt,antes)=>avisoCom(txt,()=>{S.listas=antes;guarda("listas",false);mostra(false)});
let relD=0,fimD=null;
/* volta(): a pessoa desfez; fim(): o prazo passou */
function avisoCom(txt,volta,fim){
  fechaAviso();const d=document.createElement("div");d.id="avisoD";d.setAttribute("role","status");d.innerHTML=`<span>${txt}</span><button>Deshacer</button>`;fimD=fim;
  $("button",d).onclick=()=>{fimD=null;fechaAviso();volta()};document.body.append(d);relD=setTimeout(fechaAviso,8000);
}
function fechaAviso(){clearTimeout(relD);$("#avisoD")?.remove();const f=fimD;fimD=null;f?.()}

/* ---------- banco de perguntas ---------- */
let bm="",bs="",qi=-1,zera=false,eligio=false;
const MATS=[...new Set(PERGUNTAS.map(q=>q.m))].sort((a,b)=>a.localeCompare(b,"es"));
const L="ABCDEF";
function filtradas(){return PERGUNTAS.map((q,i)=>i).filter(i=>(!bm||PERGUNTAS[i].m===bm)&&(!bs||(bs==="falta"?S.resp[i]==null||i===qi:S.resp[i]!=null&&S.resp[i]!==PERGUNTAS[i].c)))}
function perguntas(){
  let ls=filtradas();if(!ls.includes(qi)||MIRA&&!eligio)qi=ls.find(i=>(S.resp[i]==null)!==MIRA)??ls[0]??-1;
  const q=PERGUNTAS[qi],r=S.resp[qi],p=ls.indexOf(qi),n=respondidas().length,av=q?.e.startsWith("⚠");
  $("#tela").innerHTML=topo("Banco de preguntas",`Nutrición, Tema 1: ${PERGUNTAS.length} preguntas de opción múltiple con explicación.`)+
  `<div class="linha"><div class="fichas" role="group" aria-label="Estado">${[["","Todas"],["falta","Sin hacer"],["erro","Incorrectas"]].map(([v,t])=>`<button class="ficha" data-f="bs" data-v="${v}" aria-pressed="${bs===v}">${t}</button>`).join("")}</div><select class="campo" id="bm" aria-label="Materia" style="width:auto;min-height:44px"><option value="">Todas las materias</option>${MATS.map(m=>`<option ${m===bm?"selected":""}>${esc(m)}</option>`).join("")}</select></div>
  <div class="bq"><article class="cx">${q?`<div class="qh"><span>${esc(q.m)}</span><span>${p+1} de ${ls.length}</span></div><p class="qt" lang="es">${esc(q.q)}</p>${q.o.map((o,j)=>`<button class="op ${r==null?"":j===q.c?"c":j===r?"e":""}" data-f="op" data-v="${j}" lang="es" ${r==null&&!MIRA?"":"disabled"}><b>${L[j]}</b><span>${esc(o)}</span>${r==null?"":j===q.c?"<small>Correcta</small>":j===r?`<small>${MIRA?"Su":"Tu"} respuesta</small>`:""}</button>`).join("")}<div aria-live="polite">${r==null?MIRA?`<p class="vazio">Todavía no respondió esta pregunta.</p>`:"":`<div class="ex"><b>${r===q.c?"¡Correcto!":"Incorrecto"}${av?". Consultá con la cátedra":""}</b><span lang="es">${esc(q.e.replace("⚠","").trim())}</span></div>`}</div>
   <div class="nv"><button class="btn vz" data-f="qp" ${p>0?"":"disabled"}>Anterior</button><button class="btn" data-f="qn" ${p<ls.length-1?"":"disabled"}>Siguiente</button></div>`:`<p class="vazio">No hay preguntas con este filtro.</p>`}</article>
  <aside class="cx"><h2>${n?`${Math.round(acertos()/n*100)}% de aciertos`:"Mapa de preguntas"}</h2><div class="mapa">${ls.map((i,k)=>{const x=S.resp[i],ok=x===PERGUNTAS[i].c;return`<button data-f="ir" data-v="${i}" class="${x==null?"":ok?"c":"e"}" ${i===qi?'aria-current="true"':""} aria-label="Pregunta ${i+1}${x==null?"":ok?", correcta":", incorrecta"}">${i+1}</button>`}).join("")}</div><p class="leg">${acertos()} correctas, ${n-acertos()} incorrectas, ${PERGUNTAS.length-n} por hacer</p>${n?`<button class="btn vz" data-f="zera">${zera?"¿Borrar las respuestas?":"Empezar de nuevo"}</button>`:""}</aside></div>`;
}

/* ---------- biblioteca UNR: índice de los libros (tema, autores y páginas), sin el texto del libro ---------- */
let busca="";
const llano=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function biblioteca(){
  $("#tela").innerHTML=topo("Biblioteca UNR","Buscá un tema y encontrá en qué capítulo y en qué páginas del libro está.")+
  (BIBLIOTECA.length?`${MIRA?"":`<label class="rot bib-b">Buscar tema o autor<input class="campo" id="bib-q" type="search" autocomplete="off" placeholder="Por ejemplo: shock" value="${esc(busca)}"></label>`}<div id="bib-l">${librosHtml()}</div>`:'<div class="cx"><p class="vazio">Todavía no hay libros en la biblioteca.</p></div>');
}
function librosHtml(){
  const q=llano(MIRA?"":busca).split(/\s+/).filter(Boolean);let total=0;
  const h=BIBLIOTECA.map(l=>{
    const ps=l.p.map(p=>({...p,c:p.c.filter(c=>{const t=llano([p.t,c[1],c[2]].join(" "));return q.every(x=>t.includes(x))})})).filter(p=>p.c.length),n=ps.reduce((s,p)=>s+p.c.length,0);total+=n;
    return n?`<section class="cx bib"><h2>${esc(l.t)}</h2><p>${esc(l.s)}</p><p class="fonte">${esc(l.a)}. ${esc(l.e)}.</p>${ps.map(p=>`<details class="gr" ${q.length?"open":""}><summary><b>${esc(p.t)}</b><small>${p.c.length} ${p.c.length===1?"tema":"temas"}</small></summary><ol>${p.c.map(([k,t,a,g])=>`<li><b>${esc(t)}</b><span>Cap. ${k}, ${esc(a)}</span><small>p. ${esc(g)}</small></li>`).join("")}</ol></details>`).join("")}</section>`:""}).join("");
  return `<p class="bib-n" role="status">${q.length&&total?total+(total===1?" tema encontrado":" temas encontrados"):""}</p>`+(total?h:'<div class="cx"><p class="vazio">No encontré ese tema. Probá con otra palabra.</p></div>');
}

/* ---------- navegação e ações ---------- */
const TELAS={inicio,unidades,jogo,atlas,flashcards,perguntas,resumos,biblioteca};let rota="";
function mostra(nova=true){
  if(MIRA&&lidos.size<Object.keys(VAZIO).length){$("#tela").innerHTML=`<div class="cx"><h2>Abriendo el panel de ${esc(CUENTA.nombre)}</h2><p class="vazio">Si tarda, revisá internet.</p></div>`;return}
  const [r,sub]=location.hash.slice(1).split("/"),t=TELAS[r]?r:"inicio";if(t!=="resumos"||!sub)document.body.classList.remove("cheia");
  if(nova){fechaAviso();gravaAberto?.();gravaAberto=null;editando=false;zera=false;vira=false;livre=null;abreNovo=false}
  TELAS[t](sub);$$(".aba").forEach(a=>a.getAttribute("href")==="#"+t?(a.setAttribute("aria-current","page"),nova&&a.parentElement.scrollWidth>a.parentElement.clientWidth&&(a.parentElement.scrollLeft=a.offsetLeft-a.parentElement.clientWidth/2+30)):a.removeAttribute("aria-current"));
  if(nova&&rota){scrollTo(0,0);$("#tela").focus({preventScroll:true})}rota=t;
  if(MIRA)$$("#tela input,#tela textarea").forEach(e=>{if(e.type==="checkbox")e.disabled=true;else e.readOnly=true});
}
/* refaz a tela sem perder o foco do teclado */
function refaz(sel){mostra(false);const e=sel&&$(sel);if(e&&!e.disabled)e.focus({preventScroll:true})}
addEventListener("hashchange",()=>mostra());
const ACOES={...ACOES_R,
  "cd-edita"(){editando=true;contagem();$("#fn").focus()},
  "cd-cancela"(){editando=false;contagem();$(".mudar").focus()},
  area(v){area=v;refaz(`[data-f=area][data-v=${v}]`)},
  fa(v){fa=v;vira=false;livre=null;refaz(`[data-f=fa][data-v="${v}"]`)},
  vira(){vira=!vira;const c=$(".carta");c.classList.toggle("vira",vira);setTimeout(()=>{if(rota==="flashcards")refaz(".carta")},matchMedia("(prefers-reduced-motion:reduce)").matches?0:560)},
  nota(v,e){const id=e.dataset.id,b=S.rev[id]?.b||0;
    if(livre){const x=livre.shift();if(v==="0")livre.push(x);if(!livre.length)livre=null}
    else{const n=v==="1"?Math.min(b+1,5):0;S.rev[id]={b:n,d:dia(mais(DIAS_REV[n]))}}
    vira=false;guarda(livre?"dias":"rev");refaz(".carta")},
  livre(){livre=baralho().filter(c=>!fa||(fa==="meus"?!!S.meus[c.id]:c.ar===fa)).map(c=>c.id);refaz(".carta")},
  novo(){abreNovo=true;refaz("#nq")},
  "tira-c"(v,e){if(!e.dataset.ok){e.dataset.ok=1;e.textContent="¿Eliminar de verdad?";return}delete S.meus[v];delete S.rev[v];guarda("meus",false);guarda("rev",false);refaz("#nq")},
  rec(v){S.cfg={...S.cfg,rec:{...S.cfg.rec,[v]:!rec(v)}};guarda("cfg",false);refaz(`[data-f=rec][data-v="${v}"]`)},
  mais(v,e){novoItem(v,null,e.dataset.g)},
  sobe(v,e){const id=listaDe(e);muda(id,l=>{const k=l.i.findIndex(x=>x.id===v);let a=k-1;while(a>=0&&(l.i[a].g||"")!==(l.i[k].g||""))a--;if(a>=0)l.i.splice(a,0,...l.i.splice(k,1))});refaz(`[data-f=sobe][data-v="${v}"]`)},
  "tira-i"(v,e){const a=S.listas,id=listaDe(e);muda(id,l=>{l.i=l.i.filter(x=>x.id!==v)});const g=a[id]?.i.find(x=>x.id===v)?.g;refaz(g===undefined?"[data-f=mais]":`[data-f=mais][data-g="${g}"]`);desfazer("Ítem eliminado.",a)},
  modelo(v){const a=S.listas;S.listas={...a};delete S.listas[v];guarda("listas",false);refaz(".it textarea");desfazer("El checklist volvió al original.",a)},
  bs(v){bs=v;refaz(`[data-f=bs][data-v="${v}"]`)},
  op(v){S.resp[qi]=+v;guarda("resp");refaz("[data-f=qn]")},
  qp(){const l=filtradas();qi=l[l.indexOf(qi)-1];refaz("[data-f=qp]")},
  qn(){const l=filtradas(),i=l.indexOf(qi);qi=l[i+1];refaz("[data-f=qn]")},
  ir(v){qi=+v;refaz(`[data-f=ir][data-v="${v}"]`)},
  zera(){if(!zera){zera=true;return refaz("[data-f=zera]")}zera=false;S.resp={};qi=-1;guarda("resp",false);refaz(".op")}
};
const LEEN=new Set(["area","rec","bs","qp","qn","ir","r-abre","r-cheia"]); // lo único que el profesor puede tocar en el panel de un alumno
const tela=$("#tela");
tela.addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b||MIRA&&!LEEN.has(b.dataset.f))return;if(/^(qp|qn|ir)$/.test(b.dataset.f))eligio=true;ACOES[b.dataset.f](b.dataset.v,b)});
tela.addEventListener("change",e=>{const x=e.target;if(MIRA&&x.id!=="bm")return;
  if(x.dataset.c){const id=listaDe(x);muda(id,l=>{l.i.find(i=>i.id===x.dataset.c).f=x.checked},x.checked);placar()}
  else if(x.id==="esc"){escondido=x.checked;refaz("#esc")}
  else if(x.id==="bm"){bm=x.value;refaz("#bm")}});
tela.addEventListener("input",e=>{const x=e.target;if(MIRA)return;
  if(x.id==="bib-q"){busca=x.value;$("#bib-l").innerHTML=librosHtml();return}
  if(x.dataset.up){S.ups[x.dataset.up]={...S.ups[x.dataset.up],[x.dataset.k]:x.value};guarda("ups",false);if(x.dataset.k==="t"&&GUIA[x.dataset.up])$(".topo p").textContent=x.value}
  if(x.dataset.e){x.value=x.value.replace(/\n+/g," ");altura(x);muda(listaDe(x),l=>{l.i.find(i=>i.id===x.dataset.e).t=x.value})}
});
tela.addEventListener("keydown",e=>{const x=e.target;if(MIRA||e.isComposing)return;
  if(x.dataset.e&&e.key==="Enter"){e.preventDefault();novoItem(listaDe(x),x.dataset.e)}
  else if(x.dataset.e&&e.key==="Backspace"&&!x.value){e.preventDefault();const id=listaDe(x),i=lista(id).i,k=i.findIndex(z=>z.id===x.dataset.e),ant=i[k-1]?.id;muda(id,l=>{l.i.splice(k,1)});refaz(ant?`[data-e="${ant}"]`:"[data-f=mais]")}});
tela.addEventListener("submit",e=>{e.preventDefault();if(MIRA)return;const v=s=>$(s).value.trim();
  if(e.target.id==="fcd"){S.cfg={...S.cfg,nome:v("#fn")||"Próxima mesa",data:v("#fd")+"T"+v("#fh")};guarda("cfg",false);editando=false;contagem();$(".mudar").focus()}
  if(e.target.id==="fnovo"&&v("#nq")&&v("#na")){S.meus[novoId()]={q:v("#nq"),a:v("#na"),ar:$("#nr").value};abreNovo=true;guarda("meus",false);refaz("#nq")}});
/* salir: primero termina de guardar; después borra la copia de este navegador, por si la computadora es compartida */
const falta=()=>sujos.size||Object.values(emVoo).some(Boolean)||resSujos.size||resVoo.size;
addEventListener("beforeunload",e=>{gravaAberto?.();if(falta()){envia();enviaResumos();e.preventDefault()}});
let salirIgual=false;
addEventListener("click",async e=>{
  const b=e.target.closest("#salir");if(!b||b.disabled)return;
  if(!salirIgual){
    b.disabled=true;b.textContent="Guardando";gravaAberto?.();
    for(let i=0;i<20&&(!docs||falta()||fotosFaltan());i++){envia();enviaResumos();subeFaltantes();await new Promise(r=>setTimeout(r,400))}
    b.disabled=false;
    if(!docs||falta()||fotosFaltan()){salirIgual=true;b.textContent="Salir igual";b.insertAdjacentHTML("beforebegin","<span role=\"alert\">Todavía hay cambios sin subir a tu cuenta. Quedan en este navegador hasta que vuelvas a ingresar acá.</span>");return}
    localStorage.removeItem(CH);localStorage.removeItem(FALTA);await borraLocal();
  }
  sujos.clear();resSujos.clear();CUENTA.salir();
});
if(MIRA){
  document.title="SINAPSIS · Panel de "+CUENTA.nombre;document.body.classList.add("viendo");$('.aba[href="#resumos"] span').textContent="Resúmenes";
  const f=document.createElement("div");f.className="faja";f.innerHTML=`<p>Estás viendo el panel de <b>${esc(CUENTA.nombre)}</b>. Solo lectura.</p><a href="../#alunos">Volver a mis alumnos</a>`;$(".app").prepend(f);
}
numeros();mostra();conecta();
