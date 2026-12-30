"use strict";
/* Pestaña "Calendario": mesas oficiales, días de inscripción y la mesa que el alumno sigue en la cuenta regresiva. */
window.pantallaCalendario=(()=>{
const E={area:"",mes:""},DS=["lun","mar","mié","jue","vie","sáb","dom"];
const mesDe=k=>k.slice(0,7),mueve=(m,n)=>{const d=deDia(m+"-01");d.setMonth(d.getMonth()+n);return mesDe(dia(d))};
const nomMes=m=>deDia(m+"-01").toLocaleDateString("es-AR",{month:"long",year:"numeric"}).replace(" de "," ");
const ver=m=>!E.area||m.a===E.area;
const propia=()=>S.cfg.mesa||!S.cfg.data?null:{dia:S.cfg.data.slice(0,10),nombre:S.cfg.nome||"Mi examen"};
/* lo que hay en un día: primero los exámenes, después las inscripciones */
function eventos(k){
  const mia=mesaElegida(),p=propia();
  return[...MESAS_UNR.filter(m=>m.e===k&&ver(m)).map(m=>({t:"ex",n:AREA_MESA[m.a][0],l:"Mesa de "+AREA_MESA[m.a][1],mia:mia?.id===m.id})),
    ...MESAS_UNR.filter(m=>m.i===k&&ver(m)).map(m=>({t:"in",n:AREA_MESA[m.a][0],l:"Inscripción a "+AREA_MESA[m.a][1],mia:mia?.id===m.id})),
    ...(p?.dia===k?[{t:"ex",n:p.nombre,l:p.nombre,mia:true}]:[])];
}
function grilla(){
  const d0=deDia(E.mes+"-01"),hueco=(d0.getDay()+6)%7,n=new Date(d0.getFullYear(),d0.getMonth()+1,0).getDate(),h=dia(),c=[];
  for(let i=0;i<hueco;i++)c.push("<td></td>");
  for(let i=1;i<=n;i++){const k=E.mes+"-"+String(i).padStart(2,"0"),ev=eventos(k);
    c.push(`<td class="${k===h?"cl-hoy ":""}${k<h?"cl-pas":""}"${k===h?' aria-current="date"':""}><b>${i}</b>${ev.map(x=>`<span class="cl-ev cl-${x.t}${x.mia?" cl-mia":""}" title="${esc(x.l)}"><i>${esc(x.n==="Nutrición"?"NUTRI":x.n)}</i><span class="cl-voz">${esc(x.l)}${x.mia?", tu mesa":""}</span></span>`).join("")}</td>`)}
  while(c.length%7)c.push("<td></td>");
  const f=[];for(let i=0;i<c.length;i+=7)f.push("<tr>"+c.slice(i,i+7).join("")+"</tr>");
  return`<table><caption class="cl-voz">${nomMes(E.mes)}</caption><thead><tr>${DS.map(x=>`<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${f.join("")}</tbody></table>`;
}
function fila(m){
  const mia=mesaElegida()?.id===m.id,n=enDias(m.e),d=deDia(m.e),ni=enDias(m.i);
  return`<li class="${mia?"cl-si":""}"><div class="cl-f"><b>${d.getDate()}</b><span>${d.toLocaleDateString("es-AR",{month:"short"}).replace(".","")}</span></div>
  <div class="cl-d"><div><h3>${esc(AREA_MESA[m.a][1])}</h3><p>Examen: ${fechaLarga(m.e,{month:"long"})}, ${cuandoEs(n)}.</p><p class="${ni>=0&&ni<=7?"cl-ya":""}">${avisoInscripcion(m)}</p></div>
  ${MIRA?mia?"<p><b>Es la mesa que eligió.</b></p>":"":`<button class="ficha" data-cl="sigue" data-v="${m.id}" aria-pressed="${mia}" aria-label="${mia?"Mi mesa":"Es mi mesa"}: ${esc(AREA_MESA[m.a][1])}, ${fechaLarga(m.e)}">${mia?"Mi mesa":"Es mi mesa"}</button>`}</div></li>`;
}
function pantalla(){
  const h=dia(),l=mesasDesde(E.area),p=propia(),ult=MESAS_UNR.reduce((x,m)=>m.e>x?m.e:x,p&&p.dia>h?p.dia:h);
  if(!E.mes)E.mes=mesDe((mesaElegida()?.i>=h?mesaElegida().i:mesaElegida()?.e)||(p&&p.dia>=h?p.dia:"")||l[0]?.i||h);
  const min=mesDe(h),max=mesDe(ult)>min?mesDe(ult):min;if(E.mes<min)E.mes=min;if(E.mes>max)E.mes=max;
  $("#tela").innerHTML=topo("Calendario",MIRA?"Mesas oficiales y días de inscripción.":"Mesas oficiales y días de inscripción. Elegí la tuya y la cuenta regresiva de Inicio la sigue.")+
  (MIA?"":`<div class="cl-fil" role="group" aria-label="Área">${[["","Todas"],...Object.entries(AREA_MESA).map(([k,v])=>[k,v[0]])].map(([k,n])=>`<button class="ficha" data-cl="area" data-v="${k}" aria-pressed="${E.area===k}">${n}</button>`).join("")}</div>`)+`
  <div class="cl-g"><section class="cx cl-m" aria-label="Mes"><header><h2 aria-live="polite">${nomMes(E.mes)}</h2><button data-cl="mes" data-v="-1" aria-label="Mes anterior"${E.mes<=min?" disabled":""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button data-cl="mes" data-v="1" aria-label="Mes siguiente"${E.mes>=max?" disabled":""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></header>
  ${grilla()}<p class="cl-ley"><span><i class="cl-ex"></i>Examen</span><span><i class="cl-in"></i>Inscripción</span></p></section>
  <section class="cx cl-l"><h2>Próximas mesas</h2>${p?`<p class="cl-pr">Tu cuenta regresiva sigue una fecha propia: <b>${esc(p.nombre)}</b>, ${fechaLarga(p.dia)}.</p>`:""}${l.length?`<ul>${l.map(fila).join("")}</ul>`:`<p class="vazio">Todavía no hay más mesas cargadas${E.area?" de esta área":""}.</p>`}</section></div>
  <p class="fonte">Fechas del <a href="${FUENTE_MESAS}" target="_blank" rel="noopener">calendario de la Facultad de Ciencias Médicas</a>. El día del examen es cuando empieza la mesa: tu día, hora y lugar salen en la citación del área. Las fechas pueden cambiar, así que confirmalas ahí antes de inscribirte.</p>`;
}
const foco=s=>{pantalla();const e=$(s);(e&&!e.disabled?e:$("#tela")).focus({preventScroll:true})};
$("#tela").addEventListener("click",e=>{
  const b=e.target.closest("[data-cl]");if(!b)return;const v=b.dataset.v;
  if(b.dataset.cl==="area"){E.area=v;const l=mesasDesde(v);if(l.length&&!l.some(m=>mesDe(m.e)===E.mes||mesDe(m.i)===E.mes))E.mes=mesDe(l[0].i<dia()?l[0].e:l[0].i);foco(`[data-cl=area][data-v="${v}"]`)}
  else if(b.dataset.cl==="mes"){E.mes=mueve(E.mes,+v);foco(`[data-cl=mes][data-v="${v}"]`)}
  else if(b.dataset.cl==="sigue"&&!MIRA){ // tocar la elegida la suelta
    elige(mesaElegida()?.id===v?null:MESAS_UNR.find(m=>m.id===v));guarda("cfg",false);foco(`[data-cl=sigue][data-v="${v}"]`)}
});
return pantalla;
})();
/* app.js pinta la primera pantalla antes de que llegue este archivo */
if(location.hash.startsWith("#calendario"))mostra(false);
