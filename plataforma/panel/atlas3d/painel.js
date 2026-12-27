/* Atlas de anatomía: interfaz en español. Los nombres están en atlas.json. */
(()=>{
const SIS={
 skeletal:["Esqueleto","#e2d9ba","Los huesos forman el armazón del cuerpo, protegen los órganos y dan inserción a los músculos. Su tejido interno también almacena minerales y produce células sanguíneas."],
 cardiac:["Corazón","#b96760","El corazón es una bomba muscular con cuatro cavidades. Sus válvulas dirigen la sangre hacia delante por los circuitos pulmonar y sistémico."],
 respiratory:["Respiratorio","#c993a0","Las vías aéreas conducen el aire hasta los pulmones, donde el oxígeno y el dióxido de carbono pasan entre el aire y la sangre. La respiración depende de los cambios de presión que producen los músculos respiratorios."],
 digestive:["Digestivo","#c79a70","El tubo digestivo descompone los alimentos, absorbe nutrientes y agua, y hace avanzar los desechos. Los órganos anexos aportan bilis y enzimas digestivas."],
 urinary:["Urinario","#c0795f","Los riñones filtran la sangre y regulan el equilibrio de líquidos, electrolitos y ácido-base. La orina baja por los uréteres hasta la vejiga y sale por la uretra."],
 endocrine:["Endocrino","#d3a59e","Los órganos endocrinos liberan hormonas en la sangre para coordinar procesos como el metabolismo, el crecimiento, la respuesta al estrés y la reproducción."],
 lymphatic:["Linfático","#8fb07f","Los vasos linfáticos devuelven a la circulación el exceso de líquido de los tejidos. Los ganglios y otros órganos linfoides sostienen la vigilancia y la respuesta inmunitarias."],
 reproductive:["Reproductor","#cbab9f","Las estructuras reproductoras masculinas representadas aquí participan en la producción, la maduración y el transporte de los espermatozoides, y en la producción de hormonas sexuales."],
 nervous:["Sistema nervioso","#e0ba62","El encéfalo, la médula espinal y los nervios periféricos conducen y procesan señales. Permiten la sensibilidad, el movimiento, la coordinación y la regulación automática de las funciones del cuerpo."],
 sensory:["Órganos de los sentidos","#b0c8ce","Estas estructuras participan en los sentidos especiales, como la vista, la audición y el equilibrio. Sus tejidos especializados detectan estímulos y trabajan con el sistema nervioso para transmitir la información."],
 connective:["Tejido conectivo","#aec3bb","Los cartílagos, los ligamentos y otros tejidos conectivos sostienen, unen y separan estructuras. Entre sus funciones están estabilizar las articulaciones y repartir las cargas mecánicas."],
 muscular:["Músculos","#a85b50","Los músculos esqueléticos generan movimiento al traccionar de sus inserciones. Junto con los tendones mueven las articulaciones, estabilizan la postura y producen calor."],
 arterial:["Arterias","#d1493c","Las arterias llevan la sangre desde el corazón hacia los tejidos o, en el circuito pulmonar, hacia los pulmones."],
 venous:["Venas","#5287b5","Las venas devuelven la sangre al corazón. Las redes superficiales y profundas la recogen de los tejidos; las venas pulmonares traen sangre oxigenada desde los pulmones."],
 integumentary:["Superficie corporal","#c9a98a","La superficie corporal sirve de referencia anatómica externa. El sistema tegumentario forma una barrera protectora y contribuye a la sensibilidad y a la regulación de la temperatura."]
};
const DESTACA={ // principales órganos: aparecen antes de buscar y tienen texto propio
 "Corazón":"Bomba muscular situada en el tórax. Su lado derecho envía la sangre a los pulmones; su lado izquierdo la impulsa por la circulación sistémica.",
 "Encéfalo":"Órgano central del sistema nervioso. Sus regiones interconectadas sostienen la percepción, el movimiento, la memoria, el lenguaje y la regulación de las funciones del cuerpo.",
 "Hígado":"Órgano grande situado bajo el lado derecho del diafragma. Procesa los nutrientes absorbidos, produce bilis y sintetiza muchas proteínas que circulan en la sangre.",
 "Estómago":"Cámara muscular entre el esófago y el intestino delgado. Almacena los alimentos y los mezcla con ácido y enzimas antes de pasarlos al duodeno.",
 "Bazo":"Órgano linfoide del abdomen superior izquierdo. Filtra la sangre, retira los glóbulos rojos envejecidos y participa en la respuesta inmunitaria.",
 "Páncreas":"Órgano abdominal con funciones digestivas y endocrinas. Aporta enzimas al intestino delgado y libera hormonas como la insulina y el glucagón.",
 "Vejiga urinaria":"Reservorio muscular de la pelvis que almacena la orina que llega de los riñones por los uréteres.",
 "Tráquea":"Vía aérea principal que une la laringe con los bronquios. Sus cartílagos la mantienen abierta durante la respiración.",
 "Diafragma":"Músculo ancho que separa el tórax del abdomen. Al contraerse aumenta el volumen del tórax y ayuda a que entre aire en los pulmones."
};
const VISTAS=[["tres","¾","Vista en tres cuartos"],["frente","Frente","Vista anterior"],["lado","Lado","Vista lateral"],["costas","Dorso","Vista posterior"]];
const ORG=["cardiac","respiratory","digestive","urinary","endocrine","lymphatic","reproductive"];
const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,X=ic('<path d="M6 6l12 12M18 6 6 18"/>');
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const limpa=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const mil=n=>String(n).replace(/\B(?=(\d{3})+$)/g,"\u202f"),pzs=n=>mil(n)+(n===1?" pieza":" piezas");

window.montaAtlas=function(){
  const raiz=document.createElement("section");raiz.id="atlas3d";raiz.lang="es";raiz.setAttribute("aria-label","Atlas de anatomía");
  raiz.innerHTML=`<div class="a3-cena"></div>
  <header class="a3-topo"><h1>Atlas de anatomía</h1><p>2${"\u202f"}234 piezas<span> del cuerpo humano</span></p></header>
  <div class="a3-acoes"><button class="a3-b" data-a="busca" aria-expanded="false">${ic('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.500 4.500"/>')}<span>Buscar estructura</span></button><button class="a3-b so" data-a="volta" aria-label="Restablecer" title="Restablecer">${ic('<path d="M4.500 12a7.500 7.500 0 1 0 2.300-5.400M4.500 3.500v4h4"/>')}</button><button class="a3-b so" data-a="sobre" aria-label="Fuente y créditos" aria-expanded="false">${ic('<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5M12 7.800v.01"/>')}</button></div>
  <aside class="a3-p a3-sis" aria-label="Sistemas"></aside>
  <aside class="a3-p a3-dir" aria-label="Detalle" hidden></aside>
  <div class="a3-p a3-doca"><button class="a3-b a3-cel" data-a="sis" aria-expanded="false">${ic('<path d="m12 4 8.500 4.500L12 13 3.500 8.500zM4 13l8 4.300L20 13"/>')}<span>Sistemas</span></button>
   <div class="a3-vistas" role="group" aria-label="Cámara">${VISTAS.map(([v,t,n])=>`<button data-vista="${v}" aria-label="${n}" title="${n}">${t}</button>`).join("")}<button data-a="gira" aria-label="Rotación automática" title="Rotación automática">${ic('<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M19.500 3.500v4h-4"/>')}</button></div>
   <label class="a3-abre"><span>Separar las piezas <output>0 %</output></span><input type="range" min="0" max="100" value="0"></label></div>
  <div class="a3-carga" role="status"><span>Preparando el atlas</span><i><b></b></i></div>`;
  const $=s=>raiz.querySelector(s),dir=$(".a3-dir"),sisP=$(".a3-sis"),carga=$(".a3-carga"),faixa=$("input[type=range]");
  let D,cena,modo="",escolha=null,E,ids,conta,foco=null;
  const inicial=()=>({vis:ids.map((_,i)=>i).filter(i=>ids[i]!=="integumentary"),sel:[],isola:false,vista:"tres",gira:false,abre:0,volta:0});
  const cel=()=>raiz.clientWidth<760;
  function livre(){const r=raiz.getBoundingClientRect(),q=e=>e.getBoundingClientRect(),d=q($(".a3-doca")),o={e:12,d:r.width-12,t:q($(".a3-topo")).bottom-r.top+10,b:d.top-r.top-12};
    const embaixo=dir.offsetWidth>r.width*.7,fixo=sisP.offsetWidth&&!raiz.classList.contains("sis");
    if(fixo){o.e=q(sisP).right-r.left+12;o.t=24}if(!dir.hidden&&modo!=="busca"&&embaixo)o.b=Math.min(o.b,q(dir).top-r.top-10);else if(!dir.hidden&&!embaixo)o.d=q(dir).left-r.left-12;return o}
  function aplica(n){E={...E,...n};cena.muda(E);pinta()}
  function pinta(){
    sisP.querySelectorAll("[data-liga]").forEach(b=>{b.checked=E.vis.includes(+b.dataset.liga)});
    const vis=E.isola?E.sel.length:D.piezas.reduce((n,p,i)=>n+(E.vis.includes(p[2])||E.sel.includes(i)),0);$(".a3-n").textContent=pzs(vis)+(vis===1?" visible":" visibles");
    const igual=l=>l.length===E.vis.length&&l.every(i=>E.vis.includes(i));sisP.querySelectorAll("[data-pre]").forEach(b=>b.setAttribute("aria-pressed",igual(PRE[b.dataset.pre]())));
    raiz.querySelectorAll("[data-vista]").forEach(b=>{b.setAttribute("aria-pressed",E.vista===b.dataset.vista);b.disabled=E.abre>.5&&b.dataset.vista!=="frente"});
    const g=$("[data-a=gira]");g.setAttribute("aria-pressed",E.gira);g.disabled=E.abre>=.4;
    faixa.value=Math.round(E.abre*100);$("output").textContent=faixa.value+" %";faixa.style.setProperty("--v",faixa.value+"%");
  }
  const PRE={todo:()=>ids.map((_,i)=>i),huesos:()=>[ids.indexOf("skeletal")],organos:()=>ORG.map(o=>ids.indexOf(o))};
  function montaSis(){sisP.innerHTML=`<div class="a3-cab"><h2>Sistemas</h2><button class="a3-x a3-cel" data-a="fecha-sis" aria-label="Cerrar sistemas">${X}</button></div>
    <div class="a3-pre"><button data-pre="todo">Todo</button><button data-pre="huesos">Huesos</button><button data-pre="organos">Órganos</button></div>
    <div class="a3-lista">${ids.map((id,i)=>`<div><button data-so="${i}" title="Ver solo: ${SIS[id][0]}"><i style="background:${SIS[id][1]}"></i><span>${SIS[id][0]}</span><small>${conta[i]}</small></button><input type="checkbox" class="a3-liga" data-liga="${i}" aria-label="Mostrar ${SIS[id][0]}"></div>`).join("")}</div>
    <div class="a3-pe"><span class="a3-n"></span><button data-a="nada">Ocultar todo</button></div>`}
  /* painel da direita: detalhe, busca ou créditos */
  function abre(m){modo=m;dir.hidden=!m;dir.className="a3-p a3-dir "+(m?"m-"+m:"");dir.setAttribute("aria-label",{busca:"Buscar",sobre:"Fuente y créditos"}[m]||"Detalle");raiz.classList.remove("sis");$("[data-a=sis]").setAttribute("aria-expanded",false);
    $("[data-a=busca]").setAttribute("aria-expanded",m==="busca");$("[data-a=sobre]").setAttribute("aria-expanded",m==="sobre")}
  const cab=t=>`<div class="a3-cab">${t}<button class="a3-x" data-a="fecha" aria-label="Cerrar">${X}</button></div>`;
  function fecha(){const era=modo;abre("");if(era==="det")aplica({sel:[],isola:false});cena.encaixa();(foco&&foco.isConnected?foco:$("canvas"))?.focus({preventScroll:true})}
  let achados=[];
  function busca(){abre("busca");dir.innerHTML=cab("<h2>Buscar estructura</h2>")+`<input class="a3-campo" type="search" placeholder="Corazón, fémur, nervio óptico…" aria-label="Nombre de la estructura" autocomplete="off" spellcheck="false"><p class="a3-nota" role="status"></p><div class="a3-res"></div>`;const c=dir.querySelector("input");c.oninput=()=>lista(c.value);
    c.onkeydown=e=>{if(e.key==="Enter"&&achados[0])mostraC(achados[0]);if(e.key==="ArrowDown"){e.preventDefault();dir.querySelector(".a3-res button")?.focus()}};lista("");cena.encaixa();c.focus()}
  function lista(t){const w=limpa(t).split(/\s+/).filter(x=>x&&!/^(de|del|la|el|los|las)$/.test(x));let todos;
    if(!w.length)todos=Object.keys(DESTACA).map(n=>D.conceptos.find(c=>c[1]===n)).filter(Boolean);
    else todos=D.conceptos.filter(c=>w.every(x=>c.b.includes(x)||c[0].toLowerCase()===x)).sort((a,b)=>(b.b.startsWith(w[0])-a.b.startsWith(w[0]))||a[1].length-b[1].length||a[1].localeCompare(b[1],"es"));
    achados=todos.slice(0,80);
    dir.querySelector(".a3-nota").textContent=!w.length?`Empezá por un órgano o escribí cualquiera de los ${mil(D.conceptos.length)} nombres.`:!todos.length?"Ninguna estructura coincide. Probá con otra palabra.":todos.length>80?`${mil(todos.length)} resultados. Se muestran los 80 primeros.`:todos.length+(todos.length===1?" resultado":" resultados");
    dir.querySelector(".a3-res").innerHTML=achados.map((c,i)=>`<button data-r="${i}"><span>${esc(c[1])}</span><small>${pzs(c[2].length)}</small></button>`).join("")}
  function mostraC(c){escolha=c;abre("det");aplica({sel:c[2],isola:false,gira:false});detalhe();cena.encaixa()}
  function mostraP(i){const p=D.piezas[i];mostraC([p[1],p[0],[i]])}
  function detalhe(){const [cod,nome,el]=escolha,cs={};el.forEach(i=>{const s=D.piezas[i][2];const b=D.piezas[i][5];cs[s]=(cs[s]||0)+(b[3]-b[0])*(b[4]-b[1])*(b[5]-b[2])});const s=+Object.keys(cs).sort((a,b)=>cs[b]-cs[a])[0],[sn,cor,txt]=SIS[ids[s]];
    dir.innerHTML=cab(`<span class="a3-sn"><i style="background:${cor}"></i>${sn}</span>`)+`<div class="a3-rol"><h2 tabindex="-1">${esc(nome)}</h2>${DESTACA[nome]?`<p>${DESTACA[nome]}</p>`:`<p>${txt}</p><p class="a3-nota">Texto general del sistema.</p>`}
    <dl><div><dt>Código FMA</dt><dd>${cod.replace("FMA","")}</dd></div><div><dt>Piezas</dt><dd>${mil(el.length)}</dd></div></dl>
    ${el.length>1?`<h3>Estructuras incluidas</h3><div class="a3-res">${el.slice(0,50).map(i=>`<button data-p="${i}"><span>${esc(D.piezas[i][0])}</span></button>`).join("")}</div>${el.length>50?`<p class="a3-nota">Y ${mil(el.length-50)} piezas más.</p>`:""}`:""}</div>
    <div class="a3-det"><button class="btn" data-a="isola">${E.isola?"Ver alrededor":"Aislar estructura"}</button><button class="btn vz" data-a="fecha">Quitar</button></div>`}
  function sobre(){if(modo==="det")aplica({sel:[],isola:false});abre("sobre");dir.innerHTML=cab("<h2>Fuente y créditos</h2>")+`<div class="a3-rol"><p>Anatomía de referencia de un hombre adulto: 2${"\u202f"}234 piezas y ${mil(D.conceptos.length)} nombres. No contiene todas las estructuras ni todas las variantes del cuerpo humano.</p><p>Los colores y los grupos por sistema están pensados para explorar. La geometría está simplificada y los nombres se tradujeron del inglés para este atlas. Es material de estudio, no una herramienta diagnóstica ni quirúrgica.</p>
    <h3>Datos</h3><p>BodyParts3D, © The Database Center for Life Science, con licencia CC Attribution 4.0 International. Modificado: formato compacto, nombres en español y sistema corregido en 61 piezas.</p><p><a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Licencia de los datos</a><br><a href="https://lifesciencedb.jp/bp3d/" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Fuente anatómica</a><br><a href="https://academic.oup.com/nar/article/37/suppl_1/D782/1000752" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Artículo original</a></p>
    <h3>Programa</h3><p>Basado en <a href="https://github.com/ashemag/human-atlas" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Human Atlas</a>, © 2026 Ashe Magalhaes, licencia MIT. Visor 3D con three.js.</p></div>`;cena.encaixa();dir.querySelector(".a3-x").focus()}
  const A={busca(b){foco=b;modo==="busca"?fecha():(modo==="det"&&aplica({sel:[],isola:false}),busca())},sobre(b){foco=b;modo==="sobre"?fecha():sobre()},fecha,
    sis(b){const on=!raiz.classList.contains("sis");if(on&&modo)fecha();raiz.classList.toggle("sis",on);b.setAttribute("aria-expanded",on)},"fecha-sis"(){raiz.classList.remove("sis");$("[data-a=sis]").setAttribute("aria-expanded",false);$("[data-a=sis]").focus()},
    nada(){limpaSel({vis:[]})},gira(){aplica({gira:!E.gira})},volta(){const v=E.volta+1;abre("");aplica({...inicial(),volta:v});cena.ajusta()},
    isola(){aplica({isola:!E.isola,abre:0});detalhe();cena.ajusta();dir.querySelector("[data-a=isola]").focus({preventScroll:true})}};
  function limpaSel(n){if(modo==="det")abre("");aplica({...n,sel:[],isola:false})}
  raiz.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!cena)return;const d=b.dataset;
    if(d.a)A[d.a](b);else if(d.vista)aplica({vista:d.vista,gira:false,volta:E.volta+1});else if(d.pre)limpaSel({vis:PRE[d.pre](),volta:E.volta+1});else if(d.so)limpaSel({vis:[+d.so],volta:E.volta+1});
    else if(d.r)mostraC(achados[+d.r]),cel()||dir.querySelector("h2")?.focus();else if(d.p){mostraP(+d.p);dir.querySelector("h2").focus()}});
  raiz.addEventListener("change",e=>{const i=e.target.dataset.liga;if(i!==undefined)limpaSel({vis:E.vis.includes(+i)?E.vis.filter(x=>x!==+i):[...E.vis,+i]})});
  faixa.addEventListener("input",()=>{if(!cena)return;const v=faixa.value/100;aplica({abre:v,isola:false,gira:false,vista:v>.5?"frente":E.vista});if(modo==="det")detalhe()});
  raiz.addEventListener("keydown",e=>{if(e.key==="Escape"&&modo){e.stopPropagation();fecha()}});
  document.addEventListener("keydown",e=>{if(e.key==="/"&&raiz.isConnected&&cena&&!/INPUT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();foco=document.activeElement;if(modo!=="busca")A.busca($("[data-a=busca]"))}});
  const erro=t=>{carga.hidden=false;carga.innerHTML=`<span>${t}</span><button class="btn" data-recarga>Volver a cargar</button>`;carga.querySelector("button").onclick=()=>location.reload()};
  const script=src=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)});
  (async()=>{
    try{[D]=await Promise.all([fetch("atlas3d/atlas.json").then(r=>{if(!r.ok)throw Error(r.status);return r.json()}),script("atlas3d/three.min.js")]);await script("atlas3d/cena.js")}catch(x){console.error(x);return erro("No se pudo cargar el atlas.")}
    ids=D.sistemas.map(s=>s[0]);conta=ids.map((_,i)=>D.piezas.filter(p=>p[2]===i).length);
    const v=new Set();D.conceptos=D.conceptos.filter(c=>{const k=c[1]+c[2];return!v.has(k)&&v.add(k)});D.conceptos.forEach(c=>c.b=limpa(c[1]));
    E=inicial();montaSis();
    try{cena=cenaAtlas($(".a3-cena"),D,ids.map(i=>SIS[i][1]),{livre,aoTocar:i=>mostraP(i),aoCarregar(n){carga.hidden=n===100;carga.querySelector("span").textContent=`Cargando el cuerpo: ${n} %`;carga.querySelector("b").style.width=n+"%"},aoErrar:()=>erro("Se interrumpió la carga del cuerpo en 3D.")})}
    catch(x){console.error(x);return erro("Este navegador no pudo iniciar el visor 3D.")}
    aplica({});raiz.pronto=true;raiz.api={mostraP,mostraC,D,estado:()=>E};
  })();
  return raiz;
};
})();
