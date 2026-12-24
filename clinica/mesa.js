/* Flashcards de la mesa oral */
window.MESA=(()=>{
const st=document.createElement("style");st.textContent="#mesa{--mut:rgba(205,225,247,.66);--line:var(--ln);--card:rgba(14,28,50,.55);--card2:rgba(170,205,245,.1);--fg:var(--ink);--l1:#8fd3ff;--l2:#7ff0c4;--l3:#ffd58a;--no:var(--sig);--warn:var(--star);--pf:rgba(14,28,50,.55)}\n#mesa button{font:inherit}\n#mesa .tabs{display:flex;flex-wrap:wrap;gap:8px;margin:36px 0 0}\n#mesa .tab{padding:10px 16px;min-height:44px;border:1px solid var(--ln);border-radius:999px;background:var(--pf);color:var(--mu);font-size:14.5px;font-weight:500;cursor:pointer;transition:background .15s,color .15s,border-color .15s}\n#mesa .tab:hover{color:var(--ink);border-color:var(--mu)}\n#mesa .tab[aria-selected=true]{background:#eaf3fc;color:#06101c;border-color:#eaf3fc}\n#mesa .controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px 0 0;padding:16px;border:1px solid var(--ln);border-radius:22px;background:var(--pf);box-shadow:var(--hi)}\n#mesa select,#mesa input[type=search]{font:inherit;font-size:14.5px;min-height:44px;padding:8px 14px;border:1px solid var(--ln);border-radius:12px;background:#0b1a30;color:var(--ink);max-width:100%}\n#mesa .controls select{flex:1 1 200px;min-width:0}#mesa input[type=search]{flex:1 1 100%}\n#mesa input::placeholder{color:var(--mu)}\n#mesa .chip{padding:8px 13px;min-height:38px;border:1px solid var(--ln);border-radius:999px;background:none;color:var(--mu);font-size:13.5px;font-weight:500;cursor:pointer;white-space:nowrap}\n#mesa .chip[aria-pressed=true]{background:var(--acs);border-color:color-mix(in srgb,var(--c,var(--ac)) 55%,transparent);color:var(--c,var(--ac))}\n#mesa .chip.l1{--c:var(--l1)}#mesa .chip.l2{--c:var(--l2)}#mesa .chip.l3{--c:var(--l3)}\n#mesa .sep{display:none}\n#mesa .deckbar{display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center;justify-content:space-between;margin-top:12px;padding:16px 20px;border:1px solid var(--ln);border-radius:22px;background:var(--pf);box-shadow:var(--hi)}\n#mesa .counts{display:flex;gap:22px;flex-wrap:wrap}\n#mesa .cnt{display:flex;align-items:baseline;gap:7px;margin:0;padding:0;background:none;font:inherit;font-size:13.5px;color:var(--mu)}\n#mesa .cnt b{font:400 36px/1 \"Instrument Serif\",Georgia,serif}\n#mesa .cnt.new b{color:var(--l1)}#mesa .cnt.lrn b{color:var(--sig)}#mesa .cnt.rev b{color:var(--ok)}\n#mesa .nl{display:flex;gap:8px;align-items:center;font-size:13px;font-weight:400;color:var(--mu)}\n#mesa .sync{font-size:12.5px;color:var(--mu)}\n#mesa .stats{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:18px 2px 0;font-size:13px;color:var(--mu)}\n#mesa .stats .bar{min-width:100px}#mesa .bar>i{width:0;transition:width .3s}\n#mesa .btn.small{min-height:36px;padding:6px 13px;font-size:13px}#mesa .btn.danger{background:var(--sig);border-color:var(--sig);color:#1a0604}\n#mesa .legend{display:none}\n#mesa .fc{position:relative;min-height:320px;padding:28px 30px;border:1px solid var(--ln);border-radius:22px;background:linear-gradient(155deg,rgba(24,46,80,.78),rgba(10,22,42,.78));box-shadow:var(--hi),0 30px 60px -40px rgba(0,0,0,.9);outline:none}\n#mesa .fc:focus-visible{outline:2px solid var(--ac);outline-offset:2px}\n#mesa .fc .meta{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:22px}\n#mesa .tag,#mesa .srsTag{display:inline-block;padding:4px 10px;border:1px solid var(--ln);border-radius:999px;background:none;color:var(--mu);font:500 12px/1.35 \"Geist\",system-ui,sans-serif;letter-spacing:0;text-transform:none}\n#mesa .tag.area{color:var(--ink);background:var(--card2)}\n#mesa .tag.area::before{content:\"\";display:inline-block;width:7px;height:7px;margin-right:7px;border-radius:50%;background:var(--area);vertical-align:1px}\n#mesa .tag.lv{color:var(--c);border-color:color-mix(in srgb,var(--c) 45%,transparent)}\n#mesa .tag.star{display:inline-block;width:auto;height:auto;margin:0;color:var(--star);border-color:rgba(255,213,138,.4)}#mesa .tag.star:hover{transform:none}\n#mesa .fc .q{margin:0;font-size:clamp(22px,2.7vw,29px);font-weight:400;line-height:1.35;letter-spacing:-.015em;text-wrap:pretty}\n#mesa .hint{margin-top:22px;font-size:13.5px;color:var(--mu)}\n#mesa .a{margin-top:22px;padding-top:20px;border-top:1px solid var(--ln);font-size:16px;line-height:1.6;color:rgba(226,239,252,.9)}\n#mesa .fc .a{display:none}#mesa .fc.flipped .a{display:block;animation:mesaIn .25s ease}#mesa .fc.flipped .hint{display:none}\n@keyframes mesaIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n#mesa .a b{font-weight:600;color:var(--ink)}#mesa .a mark{padding:0 3px;border-radius:4px;background:rgba(143,211,255,.22);color:inherit}\n#mesa .a .ok,#mesa .help .ok{color:var(--ok);font-weight:600}#mesa .a .no,#mesa .help .no{color:var(--sig);font-weight:600}#mesa .warnc{color:var(--star)!important;font-weight:600}\n#mesa .d{padding:1px 7px;border-radius:6px;background:rgba(143,211,255,.13);color:#bfe3ff;font:500 .88em \"Geist Mono\",ui-monospace,monospace}\n#mesa .pearl,#mesa .warn{margin:14px 0 0;padding:12px 16px;border-radius:14px;font-size:15px;color:inherit;background:var(--oks)}#mesa .warn{background:rgba(255,213,138,.1)}\n#mesa .pearl::before{content:\"Perla: \";font-weight:600;color:var(--ok)}#mesa .warn::before{content:\"Ojo: \";font-weight:600;color:var(--star)}\n#mesa table.t{display:block;width:100%;margin:12px 0;border-collapse:collapse;overflow-x:auto;font-size:14.5px}\n#mesa table.t th,#mesa table.t td{padding:8px 12px;border:1px solid var(--ln);text-align:left;vertical-align:top}#mesa table.t th{background:var(--card2);font-weight:600}\n#mesa .fig{margin-top:14px;padding:12px;border:1px solid var(--ln);border-radius:14px;background:#06121f;overflow-x:auto}\n#mesa .fig svg{display:block;width:100%;min-width:420px;max-width:640px;height:auto;margin:0 auto}\n#mesa .flow{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}#mesa .flow span{padding:5px 10px;border:1px solid var(--ln);border-radius:9px;background:var(--card2);font-size:14px}\n#mesa .grade{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:14px}\n#mesa .grade button{display:flex;flex-direction:column;align-items:center;gap:1px;min-height:60px;padding:10px 6px;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);border-radius:16px;background:color-mix(in srgb,var(--c) 9%,#0b1a30);color:var(--c);cursor:pointer;transition:background .15s}\n#mesa .grade button:hover{background:color-mix(in srgb,var(--c) 18%,#0b1a30)}#mesa .grade b{font-size:15.5px;font-weight:600}#mesa .grade small{font-size:12px;color:var(--mu)}\n#mesa .g1{--c:var(--sig)}#mesa .g2{--c:var(--star)}#mesa .g3{--c:var(--ok)}#mesa .g4{--c:var(--ac)}\n#mesa .show{width:100%;min-height:54px;margin-top:14px;font-size:16px}\n#mesa .nav{display:flex;justify-content:space-between;gap:10px;margin-top:14px}\n#mesa .kbd{text-align:center;margin-top:16px}\n#mesa .done{padding:44px 24px;text-align:center;border:1px solid var(--ln);border-radius:22px;background:var(--pf)}#mesa .done p{margin:6px 0;color:var(--mu)}#mesa .done .row{justify-content:center;margin-top:20px}\n#mesa .done h2,#mesa .phead h2{font-size:38px}\n#mesa .phead{padding:24px 26px;border:1px solid var(--ln);border-radius:22px;background:var(--pf)}#mesa .phead p{margin:8px 0;color:var(--mu)}#mesa .phead .row{margin-top:16px}\n#mesa a{color:var(--ac)}#mesa a.ts{padding:3px 10px;border:1px solid rgba(143,211,255,.35);border-radius:999px;font-size:12px;font-weight:500;text-decoration:none;white-space:nowrap}\n#mesa .list{border:0;border-radius:0;background:none;box-shadow:none;overflow:visible}\n#mesa .list h2{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:34px 0 10px;font-size:28px;line-height:1.15}\n#mesa .list details{margin:8px 0;padding:0 18px;border:1px solid var(--ln);border-radius:16px;background:var(--pf)}\n#mesa .list summary{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:14px 30px 14px 0}#mesa .list summary>span:not([class]){flex:1 1 260px}\n#mesa .list .a{margin:0 0 18px;padding-top:14px}\n#mesa .help{margin-top:36px;color:var(--mu)}#mesa .help summary{color:var(--ink)}#mesa .help p{margin:10px 0}#mesa .help li{color:var(--mu)}\n#mesa .mfoot{margin:24px 0 0;font-size:13px;color:var(--mu)}\n#mesa .exo.hide{display:none}\n@media (max-width:760px){#mesa .fc{padding:22px 18px;min-height:280px}#mesa .grade{grid-template-columns:repeat(2,minmax(0,1fr))}#mesa .tab{padding:9px 13px;font-size:14px}#mesa .deckbar{padding:16px}#mesa .kbd{display:none}#mesa .nav .btn{flex:1}}\n#mesa .ftog{display:none}\n@media (max-width:760px){#mesa .tabs{flex-wrap:nowrap;overflow-x:auto;margin:22px -18px 0;padding:0 18px 4px;scrollbar-width:none}#mesa .tabs::-webkit-scrollbar{display:none}#mesa .tab{flex:none}\n#mesa .ftog{display:flex;width:100%;margin-top:12px}#mesa:not(.fo) .controls,#mesa:not(.fo) .nl,#mesa:not(.fo) .sync,#mesa:not(.fo) #reset{display:none}\n#mesa .counts{gap:8px 16px;width:100%;justify-content:space-between}#mesa .cnt{font-size:12.5px;gap:5px}#mesa .cnt b{font-size:28px}#mesa .stats .bar{min-width:60px}#mesa .fc .meta{gap:6px;margin-bottom:16px}}\n";document.head.append(st);
const host=document.createElement("div");host.id="mesa";host.innerHTML="<p class=\"eyebrow\">Mesa oral</p><h2>Flashcards de la mesa</h2><p class=\"lead\">Basado en 118 relatos de Mesaflix: <span id=\"tot\"></span> tarjetas en 58 temas. L1 recuerdo, L2 comprensión, L3 razonamiento clínico.</p>\n<div>\n  <nav class=\"tabs\" role=\"tablist\" aria-label=\"Modo\">\n    <button class=\"tab hot\" role=\"tab\" data-mode=\"top10\" aria-selected=\"false\">Top 10 para hoy</button>\n    <button class=\"tab\" role=\"tab\" data-mode=\"srs\" aria-selected=\"true\">Repaso espaciado</button>\n    <button class=\"tab\" role=\"tab\" data-mode=\"explore\" aria-selected=\"false\">Explorar libre</button>\n    <button class=\"tab\" role=\"tab\" data-mode=\"list\" aria-selected=\"false\">Lista</button>\n    <button class=\"tab parodi\" role=\"tab\" data-mode=\"parodi\" aria-selected=\"false\">Preguntas de Roberto Parodi (YouTube)</button>\n  </nav>\n  <button class=\"btn ftog\" id=\"ftog\" type=\"button\" aria-expanded=\"false\">Filtros y ajustes</button>\n<div class=\"controls\" role=\"group\" aria-label=\"Filtros\">\n    <select id=\"area\" aria-label=\"Área\"><option value=\"\">Todas las áreas</option></select>\n    <select id=\"topic\" aria-label=\"Tema\"><option value=\"\">Todos los temas</option></select>\n    <input type=\"search\" id=\"q\" placeholder=\"Buscar (ej. enoxaparina, GASA, Kernig)…\" aria-label=\"Buscar\">\n    <span class=\"sep\"></span>\n    <button class=\"chip l1\" data-lv=\"1\" aria-pressed=\"true\">L1 Recuerdo</button>\n    <button class=\"chip l2\" data-lv=\"2\" aria-pressed=\"true\">L2 Comprensión</button>\n    <button class=\"chip l3\" data-lv=\"3\" aria-pressed=\"true\">L3 Razonamiento</button>\n    <span class=\"sep\"></span>\n    <button class=\"chip cm\" data-cat=\"CAE MUCHO\" aria-pressed=\"true\">CAE MUCHO</button>\n    <button class=\"chip fr\" data-cat=\"Frecuente\" aria-pressed=\"true\">Frecuente</button>\n    <button class=\"chip ra\" data-cat=\"Raro\" aria-pressed=\"true\">Raro</button>\n    <span class=\"sep\"></span>\n    <button class=\"chip st\" id=\"onlyStar\" aria-pressed=\"false\">★ solo lo que más se repite</button>\n    <button class=\"chip rv\" id=\"onlyLapsed\" aria-pressed=\"false\">Solo las que fallé</button>\n    <span class=\"sep exo\"></span>\n    <button class=\"btn exo\" id=\"shuffle\">Mezclar</button>\n    <button class=\"btn exo\" id=\"weighted\" title=\"Elige tarjetas al azar con peso por cuánto cae cada tema\">Modo mesa</button>\n  </div>\n  <div class=\"deckbar\" id=\"deckbar\">\n    <div class=\"counts\" aria-label=\"Tarjetas de hoy en la selección\">\n      <span class=\"cnt new\" title=\"Nuevas que te tocan hoy\"><b id=\"cNew\">0</b> nuevas</span>\n      <span class=\"cnt lrn\" title=\"En aprendizaje (vuelven en minutos)\"><b id=\"cLrn\">0</b> aprendiendo</span>\n      <span class=\"cnt rev\" title=\"Repasos que vencen hoy\"><b id=\"cRev\">0</b> para repasar</span>\n    </div>\n    <label class=\"nl\">Nuevas por día\n      <select id=\"newLimit\" aria-label=\"Tarjetas nuevas por día\"><option>10</option><option selected>20</option><option>30</option><option>50</option><option value=\"9999\">Todas</option></select>\n    </label>\n    <label class=\"nl\">Intervalo máximo\n      <select id=\"maxIvl\" aria-label=\"Intervalo máximo\"><option value=\"1\" selected>1 día (modo examen)</option><option value=\"730\">Sin límite (Anki normal)</option></select>\n    </label>\n    <span id=\"sync\" class=\"sync\">Guardando en este navegador…</span>\n  </div>\n  <div class=\"stats\" id=\"stats\">\n    <span id=\"pos\"></span>\n    <div class=\"bar\" title=\"Tarjetas ya vistas al menos una vez en esta selección\"><i id=\"prog\"></i></div>\n    <span id=\"known\"></span>\n    <button class=\"btn small\" id=\"reset\">Reiniciar progreso</button>\n  </div>\n  <div class=\"legend\" id=\"legend\"></div>\n  <div id=\"view\" style=\"margin-top:12px\"></div>\n  <details class=\"help\"><summary>¿Cómo funciona la repetición espaciada?</summary>\n  <p>Es el algoritmo de Anki (SM-2). Leé la pregunta, respondé mentalmente, tocá <b>Mostrar respuesta</b> y calificá con honestidad:</p>\n  <ul><li><b class=\"no\">Otra vez</b>: no la sabías. Vuelve en 1 minuto y, si ya era un repaso, baja su facilidad.</li>\n  <li><b class=\"warnc\">Difícil</b>: la sacaste con esfuerzo. El intervalo crece poco (×1,2) y baja la facilidad.</li>\n  <li><b class=\"ok\">Medio</b>: la sabías bien. El intervalo se multiplica por la facilidad (empieza en 2,5).</li>\n  <li><b style=\"color:var(--l1)\">Fácil</b>: obvia. Salto grande (×facilidad×1,3) y sube la facilidad.</li></ul>\n  <p><b>Modo examen</b> (activado): ninguna tarjeta se aleja más de 1 día; todo lo que ya viste vuelve mañana, aunque marques Fácil. Después del examen podés pasarlo a \"Sin límite\" para volver a los intervalos de Anki.</p>\n  <p>Las nuevas pasan por pasos de aprendizaje (1 min → 10 min → 1 día) antes de entrar en repaso. Cada día aparecen primero las que vencen y después las nuevas, hasta el límite diario; el día cambia a las 4 de la mañana, como en Anki. Las nuevas salen ordenadas por lo que más cae en la mesa. Los filtros de arriba funcionan como \"mazos\": si elegís un tema, repasás solo ese.</p>\n  <p class=\"mutp\">Atajos: <kbd>Espacio</kbd> mostrar respuesta / Medio · <kbd>1</kbd> Otra vez · <kbd>2</kbd> Difícil · <kbd>3</kbd> Medio · <kbd>4</kbd> Fácil</p></details>\n</div>\n<p class=\"mfoot\">\nRespuestas redactadas según guías de referencia (ADA, ESC/ESH, GOLD, GINA, KDIGO, AASLD/EASL, SADI, Ministerio de Salud de la Nación, OPS). Las dosis son las habituales en adultos: verificá con las guías de tu cátedra. Las tarjetas marcadas con «Ojo» señalan puntos donde lo que se pregunta en la mesa difiere de las guías actuales.\n</p>";
const AREAS = {
  "Cardiovascular":"#ff8f86","Respiratorio":"#6cc4f5","Infecto":"#7fdc9a","Hemato/Coagulación":"#b9a2ff",
  "Endocrino/Metabólico":"#ffb27a","Reumato":"#ff9ccb","Neuro":"#9aa8ff","Gastro/Hepato":"#e3c06d",
  "Nefro":"#6fe0d2","Farmacología":"#b4c4d8"
};
const TOPICS = [
 ["dbt","Diabetes (dx, tto, complicaciones crónicas)",36,"Endocrino/Metabólico"],
 ["hta","Hipertensión arterial",26,"Cardiovascular"],
 ["tep","TEP / TVP",23,"Hemato/Coagulación"],
 ["nac","Neumonía (NAC y nosocomial)",20,"Respiratorio"],
 ["les","Lupus (LES)",17,"Reumato"],
 ["men","Meningitis / LCR",17,"Neuro"],
 ["cir","Cirrosis y complicaciones",16,"Gastro/Hepato"],
 ["ane","Anemias",15,"Hemato/Coagulación"],
 ["cad","Complicaciones agudas de la DBT",15,"Endocrino/Metabólico"],
 ["icc","Insuficiencia cardíaca / EAP",15,"Cardiovascular"],
 ["acv","ACV",14,"Neuro"],
 ["coa","Anticoagulantes y coagulación",14,"Hemato/Coagulación"],
 ["iam","IAM / cardiopatía isquémica",14,"Cardiovascular"],
 ["nef","Síndrome nefrótico / nefrítico",13,"Nefro"],
 ["atb","Antibióticos",11,"Infecto"],
 ["hep","Hepatitis",11,"Gastro/Hepato"],
 ["dlp","Dislipemia y estatinas",10,"Endocrino/Metabólico"],
 ["hiv","HIV / SIDA y oportunistas",10,"Infecto"],
 ["itu","Infección urinaria / pielonefritis",9,"Infecto"],
 ["cor","Corticoides",8,"Farmacología"],
 ["epoc","EPOC",8,"Respiratorio"],
 ["tir","Tiroides",8,"Endocrino/Metabólico"],
 ["ar","Artritis reumatoidea / psoriásica",7,"Reumato"],
 ["piel","Infecciones de piel",7,"Infecto"],
 ["sif","Sífilis / ITS",7,"Infecto"],
 ["sme","Síndrome metabólico",7,"Endocrino/Metabólico"],
 ["tbc","Tuberculosis",7,"Respiratorio"],
 ["der","Derrame pleural",6,"Respiratorio"],
 ["dtx","Dolor torácico (abordaje)",6,"Cardiovascular"],
 ["hd","Hemorragia digestiva",6,"Gastro/Hepato"],
 ["ntx","Neumotórax",6,"Respiratorio"],
 ["ede","Edemas (abordaje)",5,"Nefro"],
 ["end","Endémicas (dengue, hanta, FHA, brucelosis…)",5,"Infecto"],
 ["fa","Fibrilación auricular / arritmias",5,"Cardiovascular"],
 ["ade","Adenopatías / linfoma",4,"Hemato/Coagulación"],
 ["eic","Endocarditis",4,"Cardiovascular"],
 ["cel","Enfermedad celíaca",4,"Gastro/Hepato"],
 ["ira","Insuficiencia renal aguda",4,"Nefro"],
 ["asma","Asma",3,"Respiratorio"],
 ["dermo","Dermato (escabiosis, ampollares, farmacodermias, zóster)",3,"Infecto"],
 ["saf","Síndrome antifosfolipídico",3,"Reumato"],
 ["cef","Cefaleas / migraña",2,"Neuro"],
 ["ccr","Cáncer colorrectal / diverticulitis",2,"Gastro/Hepato"],
 ["chc","Cáncer hepático / marcadores",2,"Gastro/Hepato"],
 ["pan","Pancreatitis",2,"Gastro/Hepato"],
 ["sep","Sepsis",2,"Infecto"],
 ["artrosis","Artrosis",1,"Reumato"],
 ["eii","Enfermedad inflamatoria intestinal",1,"Gastro/Hepato"],
 ["fibro","Fibromialgia",1,"Reumato"],
 ["gota","Gota",1,"Reumato"],
 ["gb","Guillain-Barré / neuropatías",1,"Neuro"],
 ["hsa","Hemorragias intracraneales (HSA, subdural)",1,"Neuro"],
 ["ir","Insuficiencia respiratoria",1,"Respiratorio"],
 ["mono","Mononucleosis",1,"Infecto"],
 ["npc","Nódulo pulmonar solitario",1,"Respiratorio"],
 ["op","Osteoporosis",1,"Reumato"],
 ["plaq","Plaquetopenia / púrpura",1,"Hemato/Coagulación"],
 ["vasc","Vasculitis",1,"Reumato"]
];
const CARDS = [];
// add(topic, [[level, star(0/1), question, answerHTML], ...])
function add(t, arr){ arr.forEach((c,i)=>CARDS.push({t, l:c[0], s:c[1], q:c[2], a:c[3], sub:c[4], ts:c[5]})); }

add("dbt", [
[1,1,"¿Cuáles son los criterios diagnósticos de diabetes?",
`Cualquiera de estos (sin hiperglucemia inequívoca, confirmar con una <b>segunda determinación</b>):
<table class="t"><tr><th>Prueba</th><th>Diabetes</th><th>Prediabetes</th></tr>
<tr><td>Glucemia en ayunas (≥8 h)</td><td class="no">≥126 mg/dl</td><td>100–125 (GAA)</td></tr>
<tr><td>PTOG 75 g, a las 2 h</td><td class="no">≥200 mg/dl</td><td>140–199 (TAG)</td></tr>
<tr><td>HbA1c (método NGSP)</td><td class="no">≥6,5 %</td><td>5,7–6,4 %</td></tr>
<tr><td>Glucemia al azar + síntomas clásicos</td><td class="no">≥200 mg/dl</td><td>—</td></tr></table>
<div class="pearl">La glucemia al azar ≥200 <b>sola</b> no alcanza: necesita síntomas (poliuria, polidipsia, pérdida de peso).</div>`],
[2,1,"¿Por qué los puntos de corte diagnósticos son 126 mg/dl, 200 mg/dl y 6,5 %?",
`Porque son los umbrales a partir de los cuales <mark>aumenta bruscamente la prevalencia de retinopatía diabética</mark> (complicación microvascular específica) en estudios poblacionales. No son números arbitrarios: marcan el nivel de glucemia que ya produce daño de órgano.`],
[2,0,"¿Qué refleja la HbA1c y en qué situaciones no es confiable?",
`Refleja la glucemia promedio de los <b>últimos 2–3 meses</b> (vida media del glóbulo rojo ≈120 días; la glucosa se une de forma no enzimática a la Hb).<br>
<span class="no">Falsamente baja</span>: hemólisis, hemorragia reciente, transfusión, embarazo, tratamiento con hierro/EPO.<br>
<span class="no">Falsamente alta</span>: ferropenia (GR más viejos), IRC, esplenectomía.<br>
Hemoglobinopatías: según el método. En estos casos usar glucemias.`],
[1,0,"¿Cuál es la diferencia fisiopatológica entre DBT tipo 1 y tipo 2?",
`<b>DBT1</b>: destrucción <b>autoinmune</b> de células β → <mark>déficit absoluto de insulina</mark>. Anticuerpos anti-GAD, anti-IA2, anti-insulina, anti-ZnT8. Predisposición HLA DR3/DR4 + desencadenantes ambientales (virus: coxsackie/enterovirus, rubéola congénita). Tendencia a cetoacidosis.<br>
<b>DBT2</b>: <mark>insulinorresistencia + falla progresiva de la célula β</mark> (déficit relativo). Obesidad visceral, sedentarismo, herencia poligénica.`],
[2,0,"¿Qué es la lipotoxicidad y la glucotoxicidad en la DBT2?",
`<b>Lipotoxicidad</b>: el exceso de ácidos grasos libres (lipólisis del tejido visceral insulinorresistente) se acumula en hígado, músculo y páncreas → altera la señal de la insulina (↑ resistencia) y produce apoptosis de células β.<br>
<b>Glucotoxicidad</b>: la hiperglucemia crónica por sí misma deteriora la secreción de insulina y la sensibilidad. → Por eso <b>bajar la glucemia mejora la propia función β</b>.`],
[1,1,"Metformina: grupo, mecanismo, efectos adversos y contraindicaciones.",
`<b>Biguanida</b>. Primera línea en DBT2.<br>
Mecanismo: <mark>↓ gluconeogénesis hepática</mark> (activa AMPK) y ↑ sensibilidad periférica. <span class="ok">No da hipoglucemia</span>, peso neutro o ↓.<br>
EA: GI (diarrea, náuseas — el más frecuente; dar con comidas, titular), <b>déficit de B12</b> (uso prolongado), acidosis láctica (rara, grave).<br>
Dosis: <span class="d">500–850 mg con las comidas, hasta 2000–2550 mg/día</span>.<br>
Contraindicada/suspender: <span class="no">TFG &lt;30</span>, hipoxia/shock/sepsis, IH grave, alcoholismo, antes de contraste yodado o cirugía mayor.`],
[1,1,"Sulfonilureas: mecanismo, efectos adversos y por qué la glibenclamida está en desuso.",
`Cierran el <b>canal K-ATP</b> de la célula β → despolarización → entra Ca → <mark>secreción de insulina independiente de la glucemia</mark>.<br>
EA: <span class="no">hipoglucemia</span> y aumento de peso.<br>
<b>Glibenclamida</b>: vida media larga y metabolitos activos de eliminación renal → hipoglucemias <b>prolongadas y graves</b>, sobre todo en ancianos e IR. Se prefieren gliclazida o glimepirida.`],
[2,0,"¿Qué interacciones importantes tienen las sulfonilureas?",
`Potencian la hipoglucemia: sulfamidas (TMP-SMX), fluconazol, AINE, alcohol, warfarina (desplazan de proteínas o inhiben CYP2C9).<br>
<b>Betabloqueantes</b>: enmascaran los síntomas adrenérgicos de hipoglucemia (temblor, palpitaciones; persiste la sudoración).<br>
Corticoides y tiazidas: ↑ glucemia (reducen el efecto).`],
[1,1,"Glifozinas (iSGLT2): mecanismo, beneficios y efectos adversos.",
`Ej.: dapagliflozina, empagliflozina. Inhiben el cotransportador <b>SGLT2 del túbulo proximal</b> → <mark>glucosuria</mark> (y natriuresis).<br>
<span class="ok">Beneficios</span>: ↓ eventos CV, ↓ internación por IC, ↓ progresión renal, ↓ peso y PA, sin hipoglucemia.<br>
<span class="no">EA</span>: infecciones micóticas genitales, ITU, depleción de volumen/hipotensión, <b>cetoacidosis euglucémica</b> (suspender 3 días antes de cirugía, en ayuno o enfermedad aguda).`],
[1,0,"iDPP4, agonistas GLP-1 y pioglitazona: mecanismo y dato clave de cada uno.",
`<b>iDPP4 (gliptinas)</b>: evitan la degradación del GLP-1 endógeno → ↑ insulina glucosa-dependiente. Peso neutro, sin hipoglucemia. Linagliptina no requiere ajuste renal.<br>
<b>aGLP-1 (liraglutida, semaglutida, dulaglutida)</b>: ↑ insulina glucosa-dependiente, ↓ glucagón, enlentecen vaciamiento gástrico, saciedad → <span class="ok">↓ peso y beneficio CV</span>. EA: GI. Contraindicados con antecedente de carcinoma medular de tiroides/MEN2.<br>
<b>Pioglitazona</b>: agonista PPAR-γ, ↑ sensibilidad. EA: retención hídrica, <span class="no">contraindicada en IC</span>, fracturas, ↑ peso.`],
[1,1,"Insulinas: tipos con inicio, pico y duración.",
`<table class="t"><tr><th>Tipo</th><th>Inicio</th><th>Pico</th><th>Duración</th></tr>
<tr><td>Ultrarrápida (lispro, aspart, glulisina)</td><td>10–15 min</td><td>1–2 h</td><td>3–5 h</td></tr>
<tr><td>Regular/corriente (cristalina)</td><td>30–60 min</td><td>2–4 h</td><td>6–8 h</td></tr>
<tr><td>NPH (intermedia)</td><td>1–2 h</td><td>4–10 h</td><td>12–18 h</td></tr>
<tr><td>Glargina U100 / detemir</td><td>1–2 h</td><td><b>sin pico</b></td><td>~20–24 h</td></tr>
<tr><td>Degludec</td><td>1–2 h</td><td>sin pico</td><td>&gt;40 h</td></tr></table>
<div class="pearl">La <b>regular</b> es la única que se usa EV (cetoacidosis, EHH).</div>
<div class="fig">INSULIN_SVG</div>`],
[2,0,"¿Cuándo se indica insulina en un DBT2 y cómo se inicia?",
`Indicaciones: HbA1c &gt;10 % o glucemia ≥300 con síntomas catabólicos (pérdida de peso, poliuria), falla de los orales, embarazo, descompensación aguda (CAD/EHH), internación con enfermedad grave, IR o IH avanzadas.<br>
Inicio habitual: <span class="d">insulina basal 10 U/día o 0,1–0,2 U/kg/día</span> a la noche (NPH) o una vez al día (glargina), titulando según glucemia en ayunas.`],
[1,0,"¿Cuáles son los objetivos de control glucémico en un adulto?",
`HbA1c <b>&lt;7 %</b> (general). Glucemia preprandial 80–130 mg/dl, posprandial &lt;180.<br>
Menos estricto (&lt;8 %) en ancianos frágiles, hipoglucemias graves, expectativa de vida corta. Más estricto (&lt;6,5 %) en jóvenes sin riesgo de hipoglucemia.`],
[1,1,"¿Cuáles son las complicaciones crónicas micro y macroangiopáticas de la diabetes?",
`<b>Microangiopáticas</b> (específicas de la DBT): retinopatía, nefropatía, neuropatía.<br>
<b>Macroangiopáticas</b> (aterosclerosis acelerada): cardiopatía isquémica, ACV, arteriopatía periférica.<br>
<div class="pearl">La principal causa de muerte del diabético es <b>cardiovascular</b>.</div>`],
[1,1,"¿Cómo se diagnostica cada complicación microvascular y cuándo se empieza a buscar?",
`<b>Retinopatía</b>: fondo de ojo con pupila dilatada anual.<br>
<b>Nefropatía</b>: cociente albúmina/creatinina en orina aislada + TFG (creatinina) anual.<br>
<b>Neuropatía</b>: examen del pie: monofilamento de 10 g, diapasón 128 Hz (vibración), reflejo aquiliano, temperatura/pinchazo. Autonómica: hipotensión ortostática, FC en reposo.<br>
Cuándo: <mark>DBT2 desde el diagnóstico</mark> (puede llevar años sin detectar); <mark>DBT1 a los 5 años</mark> del diagnóstico.`],
[2,0,"¿Por qué la hiperglucemia crónica daña la microcirculación?",
`Glucosa alta en células que no regulan su entrada (endotelio, retina, nervio, glomérulo) → 4 vías:<br>
1) <b>Polioles</b>: aldosa reductasa → sorbitol (estrés osmótico, ↓ NADPH).<br>
2) <b>AGEs</b> (productos de glicación avanzada) → entrecruzan colágeno, inflamación.<br>
3) Activación de <b>PKC</b> → permeabilidad, VEGF.<br>
4) Vía de las <b>hexosaminas</b>.<br>
Resultado: disfunción endotelial y <mark>engrosamiento de la membrana basal</mark>.`],
[1,0,"Neuropatía diabética: ¿cuál es la forma más frecuente y cómo se manifiesta la autonómica?",
`Más frecuente: <b>polineuropatía sensitiva distal simétrica</b> "en guante y calcetín": dolor urente/quemante, parestesias, peor de noche, pérdida de sensibilidad protectora y vibratoria → úlceras.<br>
<b>Autonómica</b>: hipotensión ortostática, taquicardia fija en reposo, gastroparesia, diarrea nocturna, vejiga neurogénica, disfunción eréctil, <mark>IAM silente</mark> e hipoglucemia inadvertida.`],
[1,0,"¿Cómo se clasifica la albuminuria y cómo se confirma?",
`Cociente albúmina/creatinina en orina aislada:<br>
<span class="ok">Normal &lt;30 mg/g</span> · <span class="warnc">Moderadamente aumentada ("microalbuminuria") 30–300 mg/g</span> · <span class="no">Severamente aumentada ("macroalbuminuria") &gt;300 mg/g</span>.<br>
Confirmar con <b>2 de 3 muestras</b> en 3–6 meses (falsos + por ejercicio, fiebre, ITU, IC, hiperglucemia marcada).`],
[2,1,"Nefropatía diabética: estadios evolutivos e histología.",
`Estadios (Mogensen): 1) hiperfiltración e hipertrofia renal → 2) lesiones histológicas silentes → 3) <b>nefropatía incipiente</b> (microalbuminuria) → 4) <b>nefropatía establecida</b> (macroalbuminuria/proteinuria, HTA, ↓ TFG) → 5) IRC terminal.<br>
Histología: engrosamiento de la MB, expansión mesangial y <mark>glomeruloesclerosis nodular de Kimmelstiel-Wilson</mark>.<br>
Es la causa más frecuente de diálisis.`],
[2,0,"¿Cómo se trata la nefropatía diabética y por qué IECA/ARA II?",
`IECA o ARA II (no juntos): producen <b>vasodilatación de la arteriola eferente</b> → <mark>↓ presión intraglomerular</mark> → ↓ proteinuria y progresión (por eso la creatinina puede subir hasta 30 % al inicio, es esperable).<br>
+ iSGLT2 (vasoconstricción aferente por feedback tubuloglomerular), finerenona, PA &lt;130/80, control glucémico, estatinas, dejar de fumar.`],
[2,1,"¿Qué antidiabético das en un paciente con compromiso renal?",
`<b>Metformina</b>: TFG ≥45 dosis plena; 30–44 máx. 1000 mg/día; <span class="no">&lt;30 contraindicada</span>.<br>
<b>iSGLT2</b>: iniciar si TFG ≥20–25 → <span class="ok">protegen el riñón</span> (aunque bajan menos la glucemia).<br>
<b>iDPP4</b>: <span class="ok">linagliptina sin ajuste</span> (eliminación biliar); las demás ajustar.<br>
<b>aGLP-1</b>: utilizables, beneficio renal.<br>
<b>Sulfonilureas</b>: <span class="no">evitar glibenclamida</span>; gliclazida con precaución.<br>
<b>Insulina</b>: sí, pero <mark>reducir dosis</mark> (el riñón degrada insulina → más riesgo de hipoglucemia).`],
[1,1,"Pie diabético: ¿cuáles son los tres mecanismos y cómo se previene?",
`<b>Neuropatía</b> (pérdida de sensibilidad protectora, deformidades, piel seca) + <b>isquemia</b> (arteriopatía periférica) + <b>infección</b>.<br>
Prevención: examen del pie anual (o en cada visita si alto riesgo), monofilamento, pulsos e ITB, calzado adecuado, educación (inspección diaria, no caminar descalzo), control de uñas y callos.`],
[1,0,"¿Cuáles son las infecciones más frecuentes o características del diabético?",
`ITU y pielonefritis (incluida <b>pielonefritis enfisematosa</b>), pie diabético/osteomielitis, celulitis y fascitis necrotizante, candidiasis (vulvovaginal, intertrigo), <b>otitis externa maligna</b> (Pseudomonas), <b>mucormicosis rinocerebral</b> (en cetoacidosis), colecistitis enfisematosa, neumonía, TBC.`],
[1,0,"¿Cuáles son los objetivos de control del riesgo cardiovascular en el diabético?",
`PA <b>&lt;130/80</b> · LDL <b>&lt;70 mg/dl</b> (&lt;55 en muy alto riesgo) con estatina · cesación tabáquica · AAS en prevención secundaria · descenso de peso 5–10 % · actividad física ≥150 min/semana · dieta de <b>bajo índice glucémico</b> (fibra, legumbres, integrales; evitar azúcares simples y bebidas azucaradas).`],
[3,0,"Fenómeno del alba vs efecto Somogyi: ¿cómo los diferenciás?",
`Ambos: hiperglucemia en ayunas. Medir glucemia a las <b>3 AM</b>:<br>
<b>Alba</b>: glucemia 3 AM normal/alta → pico de hormonas contrarreguladoras (GH, cortisol) de madrugada → <span class="ok">↑ o retrasar insulina nocturna</span>.<br>
<b>Somogyi</b>: <span class="no">hipoglucemia a las 3 AM</span> con rebote → <span class="ok">↓ la insulina nocturna</span>.<br>
Error típico: subir la dosis en un Somogyi.`],
[3,0,"Adulto delgado con 'DBT2' que falla rápido a los orales: ¿qué pensás?",
`<b>LADA</b> (diabetes autoinmune latente del adulto): DBT1 de instalación lenta. Pedir <b>anti-GAD</b> y <b>péptido C</b> (bajo). Requiere insulina precoz.<br>
Otro diferencial: MODY (joven, herencia autosómica dominante, sin obesidad, anticuerpos negativos).`],
[3,0,"Caso de mesa: hombre de 50 años con poliuria y padre diabético. ¿Cómo encarás?",
`<b>Anamnesis</b>: poliuria, polidipsia, polifagia, pérdida de peso, visión borrosa, infecciones a repetición, FR (obesidad, sedentarismo, HTA, dislipemia).<br>
<b>Examen</b>: IMC, cintura, PA, fondo de ojo, pie (monofilamento, pulsos), acantosis nigricans.<br>
<b>Laboratorio</b>: glucemia en ayunas (repetir), HbA1c, perfil lipídico, creatinina/TFG, albuminuria, orina (cetonas), hepatograma.<br>
Si se confirma: metformina + cambios de estilo de vida, buscar complicaciones desde ya (DBT2) y riesgo CV global.`]
]);

add("cad", [
[1,1,"¿Cuáles son los criterios diagnósticos de cetoacidosis diabética?",
`<b>Glucemia &gt;250 mg/dl</b> (o DBT conocida; puede ser euglucémica con iSGLT2) +<br>
<b>pH &lt;7,30</b> y/o <b>HCO₃⁻ &lt;18 mEq/l</b> +<br>
<b>Cetonemia</b> (β-hidroxibutirato ≥3 mmol/l) o cetonuria ++ +<br>
<b>Anion gap aumentado</b> (&gt;10–12).<br>
Gravedad: leve pH 7,25–7,30 · moderada 7,00–7,24 · <span class="no">grave &lt;7,00 (HCO₃ &lt;10, estupor)</span>.`],
[2,0,"¿Cuál es la fisiopatología de la cetoacidosis?",
`<b>Déficit de insulina + ↑ hormonas contrarreguladoras</b> (glucagón, cortisol, catecolaminas, GH):<br>
• Lipólisis → ácidos grasos libres → <mark>cetogénesis hepática</mark> (β-hidroxibutirato, acetoacetato) → acidosis metabólica con AG aumentado.<br>
• ↑ gluconeogénesis y ↓ captación → hiperglucemia → <b>diuresis osmótica</b> → deshidratación y pérdida de Na, K, P.<br>
• Vómitos agravan la depleción.`],
[1,0,"¿Cómo se presenta clínicamente la cetoacidosis?",
`Instalación en horas a 1–2 días: poliuria, polidipsia, náuseas, vómitos, <b>dolor abdominal</b> (puede simular abdomen agudo), deshidratación, taquicardia, <b>respiración de Kussmaul</b> (profunda y rápida, compensación respiratoria), <b>aliento a frutas</b> (acetona), alteración de conciencia en graves.`],
[1,1,"Tratamiento de la cetoacidosis: ¿cuáles son los pilares y en qué orden?",
`<b>1) Hidratación</b>: SF 0,9 % <span class="d">15–20 ml/kg (1–1,5 L) la 1ª hora</span>, luego 250–500 ml/h según Na corregido y volemia. Cuando glucemia &lt;250 → <b>agregar dextrosa 5 %</b> (seguir con insulina hasta cerrar el AG).<br>
<b>2) Potasio</b> (antes que la insulina si está bajo).<br>
<b>3) Insulina regular EV</b>: <span class="d">0,1 U/kg/h</span> en infusión (± bolo 0,1 U/kg). Objetivo: bajar 50–75 mg/dl/h.<br>
<b>4) Buscar y tratar el desencadenante.</b><br>
Monitoreo: glucemia horaria, iones y gases c/2–4 h.`],
[2,1,"¿Cómo manejás el potasio en la cetoacidosis y por qué?",
`<table class="t"><tr><th>K⁺ inicial</th><th>Conducta</th></tr>
<tr><td class="no">&lt;3,3</td><td><b>NO dar insulina</b>; reponer K (20–40 mEq/h) hasta ≥3,3</td></tr>
<tr><td>3,3–5,2</td><td>20–30 mEq de K por litro de solución</td></tr>
<tr><td class="ok">&gt;5,2</td><td>No reponer; controlar c/2 h</td></tr></table>
Por qué: el <mark>K corporal total está depletado</mark> (diuresis osmótica, vómitos) aunque el plasmático sea normal o alto (la acidosis y el déficit de insulina sacan K de las células). La insulina mete K en la célula → <span class="no">hipopotasemia grave y arritmias</span>.`],
[2,1,"¿Por qué el bicarbonato ya no se usa en la cetoacidosis? ¿Hay excepción?",
`No mejora la evolución y tiene riesgos: <b>hipopotasemia</b>, acidosis paradójica del LCR, <b>edema cerebral</b> (niños), retrasa la eliminación de cetonas, desvía la curva de la Hb a la izquierda (↓ entrega de O₂).<br>
La acidosis se corrige sola con insulina (las cetonas se metabolizan a bicarbonato).<br>
<span class="warnc">Excepción</span>: pH &lt;6,9–7,0 (según guía) → se puede considerar.`],
[2,0,"¿Cuándo se considera resuelta la cetoacidosis y cómo se pasa a insulina subcutánea?",
`Resuelta: glucemia &lt;200–250 + 2 de: HCO₃ ≥15–18, pH venoso &gt;7,30, <b>anion gap normal (≤12)</b>.<br>
Transición: dar la insulina SC (basal) <mark>1–2 horas antes</mark> de suspender la infusión EV (la regular EV dura minutos → si se corta antes, rebote de cetoacidosis).`],
[1,0,"¿Qué es el sodio corregido y por qué se calcula en la hiperglucemia?",
`La glucosa saca agua de las células y diluye el Na → <b>pseudohiponatremia (hiponatremia translocacional)</b>.<br>
Na corregido = Na medido + <span class="d">1,6 × (glucemia − 100)/100</span> (algunos usan 2,4).<br>
Sirve para elegir la solución y evaluar el verdadero déficit de agua.`],
[1,1,"Cetoacidosis vs estado hiperosmolar hiperglucémico: diferencias.",
`<table class="t"><tr><th></th><th>CAD</th><th>EHH</th></tr>
<tr><td>Paciente típico</td><td>DBT1, joven</td><td>DBT2, anciano</td></tr>
<tr><td>Instalación</td><td>Horas</td><td>Días–semanas</td></tr>
<tr><td>Glucemia</td><td>&gt;250</td><td class="no">&gt;600</td></tr>
<tr><td>pH / HCO₃</td><td class="no">&lt;7,30 / &lt;18</td><td>&gt;7,30 / &gt;15–18</td></tr>
<tr><td>Cetonas</td><td class="no">++</td><td>mínimas</td></tr>
<tr><td>Osmolaridad efectiva</td><td>variable</td><td class="no">&gt;320</td></tr>
<tr><td>Conciencia</td><td>variable</td><td>muy alterada</td></tr>
<tr><td>Mortalidad</td><td>&lt;5 %</td><td>mayor (5–20 %)</td></tr></table>
En el EHH hay <b>insulina residual suficiente para frenar la lipólisis</b> pero no la hiperglucemia → deshidratación extrema sin cetosis.`],
[2,1,"¿Qué es el anion gap y cómo diferenciás la acidosis de la cetoacidosis de la de una sepsis?",
`AG = Na − (Cl + HCO₃) · normal <b>8–12</b> (corregir por albúmina: +2,5 por cada 1 g/dl menos de 4).<br>
Ambas son acidosis con <b>AG aumentado</b>:<br>
• <b>CAD</b>: aniones = cetoácidos → <span class="ok">β-hidroxibutirato/cetonas +</span>, glucemia alta.<br>
• <b>Sepsis</b>: anión = lactato → <span class="ok">lactato &gt;4</span>, cetonas negativas o bajas.<br>
Pueden coexistir (la sepsis desencadena la CAD).<br>
Otras causas de AG ↑ (MUDPILES): metanol, uremia, CAD, paraldehído/propilenglicol, INH/hierro, lactato, etilenglicol, salicilatos.`],
[1,1,"Hipoglucemia: definición, clínica y tratamiento.",
`Nivel 1 &lt;70 mg/dl · nivel 2 &lt;54 · nivel 3 (grave) = requiere ayuda de un tercero. Tríada de Whipple: síntomas + glucemia baja + mejoría al corregir.<br>
<b>Adrenérgicos</b>: temblor, sudoración, palpitaciones, hambre, ansiedad. <b>Neuroglucopénicos</b>: confusión, conducta extraña, convulsiones, coma (puede simular ACV).<br>
<b>Consciente</b>: regla 15/15 → 15 g de hidratos rápidos, control a los 15 min.<br>
<b>Inconsciente</b>: <span class="d">dextrosa 25 g EV</span> (50 ml al 50 % o 250 ml al 10 %); sin vía: <span class="d">glucagón 1 mg IM/SC</span>. Luego dar hidratos complejos.`],
[3,0,"Hipoglucemia por sulfonilurea: ¿por qué se interna aunque mejore con la dextrosa?",
`Porque la sulfonilurea (sobre todo glibenclamida) tiene vida media larga → <mark>hipoglucemia recurrente</mark> durante 24–72 h. Requiere observación, infusión de dextrosa y eventualmente octreótido (inhibe la secreción de insulina).`],
[1,0,"¿Cuáles son los desencadenantes más frecuentes de cetoacidosis?",
`<b>Infecciones</b> (la más frecuente: ITU/pielonefritis, neumonía), <b>abandono u omisión de la insulina</b>, debut de DBT1, IAM, ACV, pancreatitis, trauma/cirugía, fármacos (corticoides, tiazidas, iSGLT2 → euglucémica), alcohol/cocaína, embarazo.<br>
<div class="pearl">Buscar siempre el desencadenante: hemocultivos, urocultivo, Rx, ECG, troponina, lipasa.</div>`],
[3,0,"Caso de mesa: adolescente de 15 años con deterioro de conciencia, poliuria y aliento a frutas; la madre te llama por teléfono. ¿Qué hacés?",
`Sospecha de cetoacidosis (debut de DBT1) → <b>emergencia</b>:<br>
• Activar el sistema de emergencias (107/SIES) y derivar a guardia.<br>
• No dar nada por boca si está somnoliento (riesgo de aspiración); posición lateral de seguridad.<br>
• Si hay glucómetro: medir. Si hay <b>hipoglucemia</b> y está consciente → azúcar; si tiene glucagón y está inconsciente → aplicarlo.<br>
• En el hospital: siempre se <b>interna</b> (UTI si grave), tratamiento completo.`],
[3,0,"Caso de mesa: 18 años con DBT1, mala adherencia, vómitos, dolor abdominal y glucemia 350. ¿Qué pedís?",
`Gases (venosos), iones con K, anion gap, cetonemia/cetonuria, creatinina/urea, hemograma, osmolaridad, lipasa (el dolor abdominal es parte de la CAD pero descartar pancreatitis), ECG (K), sedimento/urocultivo, Rx tórax y hemocultivos si fiebre. Test de embarazo en mujeres.<br>
El dolor abdominal suele <b>ceder al corregir la acidosis</b>; si persiste → buscar causa quirúrgica.`]
]);

add("dlp", [
[1,1,"Estatinas: mecanismo de acción y efecto sobre el LDL.",
`Inhiben la <b>HMG-CoA reductasa</b> (enzima limitante de la síntesis de colesterol) → ↓ colesterol intrahepático → <mark>↑ receptores de LDL</mark> en el hepatocito → ↑ captación de LDL de la sangre.<br>
↓ LDL 30–50 % (moderada intensidad) o <b>≥50 %</b> (alta intensidad). Efectos pleiotrópicos: estabilizan la placa, antiinflamatorios.`],
[1,1,"Nombrá estatinas de alta y moderada intensidad.",
`<b>Alta intensidad</b>: <span class="d">atorvastatina 40–80 mg</span>, <span class="d">rosuvastatina 20–40 mg</span>.<br>
<b>Moderada</b>: atorvastatina 10–20, rosuvastatina 5–10, simvastatina 20–40, pravastatina 40–80.`],
[1,1,"¿A qué hora se toman las estatinas y por qué?",
`La síntesis de colesterol es mayor <b>de noche</b>. Las de vida media corta (<b>simvastatina, pravastatina, lovastatina</b>) se toman a la noche.<br>
<b>Atorvastatina y rosuvastatina</b> tienen vida media larga → <span class="ok">a cualquier hora</span>.`],
[1,1,"Efectos adversos de las estatinas.",
`<b>Musculares</b>: mialgias (las más frecuentes), miopatía (CPK ↑), <span class="no">rabdomiólisis</span> (CPK &gt;10× LSN, mioglobinuria, IRA) — rara.<br>
<b>Hepáticos</b>: ↑ transaminasas (suspender si &gt;3× LSN).<br>
Leve ↑ de riesgo de DBT de novo. <span class="no">Contraindicadas en embarazo</span> y hepatopatía activa.`],
[3,1,"¿Qué combinaciones o interacciones con estatinas no se pueden hacer?",
`<span class="no">Gemfibrozil + estatina</span> → alto riesgo de rabdomiólisis (si se necesita fibrato, usar <b>fenofibrato</b>).<br>
Inhibidores del CYP3A4 con simvastatina/atorvastatina/lovastatina: claritromicina/eritromicina, azoles (itraconazol, ketoconazol), inhibidores de proteasa (HIV), ciclosporina, amiodarona, verapamilo/diltiazem, jugo de pomelo.<br>
Rosuvastatina y pravastatina no dependen del CYP3A4.`],
[2,1,"¿Por qué se indica estatina en prevención secundaria aunque el perfil lipídico sea normal?",
`Porque el beneficio depende del <b>riesgo absoluto del paciente</b> y de la reducción absoluta de LDL, no del valor basal: en quien ya tuvo IAM/ACV, bajar el LDL aun desde "normal" reduce eventos ~20 % por cada 39 mg/dl. Además estabiliza la placa.<br>
Objetivo: <b>LDL &lt;55 mg/dl</b> (ESC) / &lt;70 y ↓ ≥50 % del basal, con estatina de alta intensidad ± ezetimibe ± iPCSK9.`],
[1,0,"Otros hipolipemiantes: ezetimibe, fibratos, iPCSK9 y omega-3.",
`<b>Ezetimibe</b>: inhibe la absorción intestinal de colesterol (NPC1L1); se suma a la estatina.<br>
<b>Fibratos</b> (fenofibrato): agonistas PPAR-α → ↓ triglicéridos.<br>
<b>iPCSK9</b> (evolocumab, alirocumab): anticuerpos SC → ↑ receptores LDL, ↓ LDL 60 %.<br>
<b>Omega-3</b> altas dosis: ↓ TG.`],
[2,1,"¿Qué relación hay entre hipertrigliceridemia y pancreatitis?",
`TG <b>&gt;1000 mg/dl</b> (riesgo desde &gt;500) → pancreatitis aguda: los quilomicrones obstruyen capilares pancreáticos y la lipasa libera ácidos grasos libres tóxicos. La amilasa puede salir falsamente normal.<br>
Prevención/tto: <b>fibratos</b>, omega-3, dieta muy baja en grasas, <span class="no">alcohol cero</span>, control glucémico, suspender estrógenos/retinoides. En la pancreatitis: insulina EV, plasmaféresis.`]
]);

add("tir", [
[1,1,"Hipotiroidismo: clínica y laboratorio.",
`Clínica (todo "lento"): astenia, somnolencia, <b>intolerancia al frío</b>, aumento de peso, constipación, piel seca, pelo seco/caída, bradicardia, bradipsiquia, voz ronca, edema sin fóvea (mixedema), menorragia, reflejos con relajación lenta, hipercolesterolemia, anemia.<br>
Lab primario: <span class="no">TSH ↑ + T4 libre ↓</span>. Subclínico: TSH ↑ con T4L normal.<br>
Causa más frecuente (zonas con yodo suficiente): <b>Hashimoto</b>.`],
[1,1,"Tratamiento del hipotiroidismo.",
`<b>Levotiroxina</b> <span class="d">1,6 µg/kg/día</span>, en <b>ayunas</b> 30–60 min antes del desayuno, separada de hierro, calcio, IBP.<br>
Ancianos o cardiópatas: iniciar bajo (<span class="d">12,5–25 µg</span>) y subir lento (riesgo de angina/arritmia).<br>
Control con TSH a las <b>6–8 semanas</b> (tiempo para el nuevo estado estable).`],
[1,1,"Hipertiroidismo: clínica, laboratorio y causas.",
`Clínica (todo "rápido"): pérdida de peso con apetito ↑, intolerancia al calor, sudoración, taquicardia/<b>FA</b>, temblor fino, nerviosismo, insomnio, diarrea, oligomenorrea, debilidad proximal.<br>
Lab: <span class="no">TSH suprimida + T4L/T3 ↑</span>.<br>
Causas: <b>Graves</b> (la más frecuente), bocio multinodular tóxico, adenoma tóxico (Plummer), tiroiditis (subaguda, posparto, silente), amiodarona, ingesta exógena.`],
[2,0,"Enfermedad de Graves: ¿qué la distingue y cómo se confirma?",
`Autoanticuerpos estimulantes del receptor de TSH (<b>TRAb</b>). Bocio difuso, <b>oftalmopatía</b> (exoftalmos, retracción palpebral) y mixedema pretibial — estos dos son exclusivos de Graves.<br>
Centellograma: <b>captación aumentada y difusa</b> (vs focal en nódulo tóxico y baja en tiroiditis).`],
[1,1,"Tratamiento del hipertiroidismo.",
`<b>Sintomático</b>: betabloqueante (propranolol).<br>
<b>Antitiroideos</b>: metimazol (PTU en 1er trimestre de embarazo y tormenta tiroidea). EA: <span class="no">agranulocitosis</span> (fiebre/odinofagia → hemograma), hepatotoxicidad, rash.<br>
<b>Yodo radiactivo</b> (contraindicado en embarazo/lactancia; puede empeorar oftalmopatía).<br>
<b>Cirugía</b> (bocio grande compresivo, sospecha de cáncer, embarazo con falla del tto).<br>
Tiroiditis: solo betabloqueante (no antitiroideos).`],
[2,1,"Nódulo tiroideo: ¿cuál es el primer estudio y cuál es el algoritmo?",
`Primero <b>TSH</b>:<br>
• TSH <b>baja</b> → centellograma: nódulo "caliente" (hiperfuncionante) → casi nunca maligno, no punzar.<br>
• TSH normal/alta → <b>ecografía</b> → PAAF según tamaño y características (TI-RADS).`],
[1,1,"Características ecográficas de malignidad vs benignidad de un nódulo tiroideo.",
`<span class="no">Sospecha de malignidad</span>: sólido <b>marcadamente hipoecoico</b>, <b>microcalcificaciones</b>, márgenes irregulares/infiltrativos, <b>más alto que ancho</b>, extensión extratiroidea, adenopatías cervicales patológicas.<br>
<span class="ok">Benignidad</span>: quístico puro, <b>espongiforme</b>, isoecoico con halo completo, calcificaciones gruesas en cáscara (relativo).`],
[1,1,"Clasificación de Bethesda de la citología tiroidea y conducta.",
`<table class="t"><tr><th>Bethesda</th><th>Significado</th><th>Conducta</th></tr>
<tr><td>I</td><td>No diagnóstico</td><td>Repetir PAAF</td></tr>
<tr><td class="ok">II</td><td>Benigno</td><td>Seguimiento</td></tr>
<tr><td>III</td><td>Atipia de significado indeterminado</td><td>Repetir / molecular</td></tr>
<tr><td>IV</td><td>Neoplasia folicular</td><td>Lobectomía / molecular</td></tr>
<tr><td class="no">V</td><td>Sospechoso de malignidad</td><td>Cirugía</td></tr>
<tr><td class="no">VI</td><td>Maligno</td><td>Cirugía</td></tr></table>`],
[2,0,"¿Por qué una disfonía en un paciente con nódulo o bocio es un signo de alarma?",
`Por <b>compresión o infiltración del nervio laríngeo recurrente</b> (inerva todos los músculos intrínsecos de la laringe excepto el cricotiroideo) → parálisis de cuerda vocal. Sugiere <span class="no">malignidad con invasión local</span> o bocio grande compresivo. Pedir laringoscopia. Otros signos de compresión: disfagia, disnea, estridor, signo de Pemberton (bocio endotorácico).`],
[1,0,"Tiroiditis de Hashimoto: características.",
`Tiroiditis linfocitaria crónica <b>autoinmune</b>. Mujeres, bocio firme indoloro (o atrofia), <b>anti-TPO</b> (y anti-tiroglobulina) positivos. Evoluciona a hipotiroidismo; puede tener fase inicial de "hashitoxicosis". Asociada a otras autoinmunes (DBT1, anemia perniciosa, celiaquía, vitíligo) y a <b>linfoma tiroideo</b>.`],
[1,0,"¿Qué es un bocio y cuáles son sus causas?",
`Aumento de tamaño de la tiroides, difuso o nodular, con función normal, aumentada o disminuida. Causas: <b>déficit de yodo</b> (la más frecuente en el mundo), Hashimoto, Graves, bocio multinodular, bociógenos, fármacos (litio, amiodarona).`],
[3,0,"Caso de mesa: mujer de 30 años con sobrepeso, astenia, cansancio y pelo graso. ¿Qué pensás y qué pedís?",
`Pensar en <b>hipotiroidismo</b> (pedir TSH y T4L; anti-TPO si TSH ↑), pero también: anemia (hemograma, ferritina), depresión/trastornos del sueño, DBT/sd metabólico (glucemia, lípidos), SOP (pelo graso/acné, irregularidad menstrual: andrógenos), Cushing si hay estrías/HTA, embarazo.`],
[3,0,"Caso de mesa: mujer de 35 años que se palpó algo en la región anterior del cuello. ¿Qué preguntás y examinás?",
`Anamnesis: tiempo y crecimiento, disfonía, disfagia, disnea, síntomas de hipo/hipertiroidismo, <b>irradiación de cuello en la infancia</b>, AF de cáncer de tiroides/MEN2.<br>
Examen: se mueve con la deglución (tiroides) vs adenopatía; consistencia, fijación, tamaño, adenopatías cervicales.<br>
Estudios: <b>TSH</b> → ecografía → PAAF según TI-RADS.`]
]);

add("sme", [
[1,0,"¿Cuáles son los criterios de síndrome metabólico (armonizado ATP III/IDF)?",
`<b>3 de 5</b>:<br>
1) Circunferencia de cintura ↑ (ATP III ≥102 H / ≥88 M; para latinoamericanos IDF ≥94/90 H y ≥80 M)<br>
2) Triglicéridos <b>≥150 mg/dl</b> (o tratamiento)<br>
3) HDL <b>&lt;40 H / &lt;50 M</b> (o tratamiento)<br>
4) PA <b>≥130/85</b> (o tratamiento)<br>
5) Glucemia en ayunas <b>≥100 mg/dl</b> (o tratamiento)`],
[2,0,"¿Cuál es el eje fisiopatológico del síndrome metabólico?",
`<b>Obesidad visceral → insulinorresistencia</b>: el tejido adiposo visceral libera ácidos grasos libres al hígado (↑ VLDL/TG, ↓ HDL, ↑ gluconeogénesis) y adipoquinas inflamatorias (TNF-α, IL-6; ↓ adiponectina) → hiperinsulinemia, HTA (retención de Na, simpático), estado protrombótico (↑ PAI-1).`],
[1,0,"¿A qué predispone el síndrome metabólico y cómo se trata?",
`Predispone a <b>DBT2</b> (≈5 veces), <b>eventos cardiovasculares</b> (≈2 veces), hígado graso (MASLD), SOP, apnea del sueño, gota, algunos cánceres.<br>
Tratamiento: <mark>cambios de estilo de vida</mark> (descenso de peso 7–10 %, ejercicio, dieta mediterránea) + tratar cada componente (estatinas, antihipertensivos, metformina si prediabetes de alto riesgo).`]
]);

add("hta", [
[1,1,"¿Cómo se diagnostica la HTA y cuáles son los valores de corte según el método?",
`<table class="t"><tr><th>Método</th><th>HTA si</th></tr>
<tr><td>Consultorio (≥2 visitas, 2–3 tomas c/u)</td><td class="no">≥140/90</td></tr>
<tr><td>AMPA (domiciliario)</td><td class="no">≥135/85</td></tr>
<tr><td>MAPA 24 h</td><td class="no">≥130/80</td></tr>
<tr><td>MAPA diurno / nocturno</td><td class="no">≥135/85 / ≥120/70</td></tr></table>
AMPA/MAPA detectan HTA de guardapolvo blanco (alta solo en consultorio) y enmascarada (normal en consultorio, alta afuera).`],
[1,1,"¿Cuál es la técnica correcta de toma de la PA?",
`5 min de reposo, sentado, espalda apoyada, piernas sin cruzar, <b>brazo a la altura del corazón</b>, manguito adecuado (cámara cubre ≥80 % del brazo), sin café/tabaco/ejercicio 30 min antes, vejiga vacía, sin hablar. 2–3 tomas separadas 1–2 min.<br>
1ª consulta: <mark>ambos brazos</mark> (usar el más alto) y <mark>sentado y de pie</mark>.`],
[2,1,"¿Por qué se toma la PA en ambos brazos y acostado/de pie?",
`<b>Ambos brazos</b>: diferencia &gt;15–20 mmHg sugiere enfermedad vascular (estenosis subclavia, coartación, disección aórtica, Takayasu); se toma como referencia el brazo más alto.<br>
<b>De pie</b>: detectar <b>hipotensión ortostática</b> (↓ ≥20 sistólica o ≥10 diastólica a 1–3 min), frecuente en ancianos, diabéticos (disautonomía) y tratados → riesgo de caídas; cambia la elección/dosis del fármaco.`],
[1,0,"Clasificación de la presión arterial (ESH/SAC).",
`Óptima &lt;120/80 · Normal 120–129/80–84 · Normal-alta 130–139/85–89<br>
<span class="warnc">Grado 1</span>: 140–159 / 90–99 · <span class="no">Grado 2</span>: 160–179 / 100–109 · <span class="no">Grado 3</span>: ≥180 / ≥110<br>
HTA sistólica aislada: ≥140 con diastólica &lt;90 (típica del anciano por rigidez arterial).`],
[2,1,"¿Qué es el patrón dipper en el MAPA y qué riesgo tiene cada patrón?",
`Normal: la PA nocturna cae <b>10–20 %</b> respecto de la diurna (<span class="ok">dipper</span>).<br>
<b>No dipper</b> (&lt;10 %): ↑ riesgo CV y daño de órgano blanco; asociado a apnea del sueño, IRC, disautonomía (DBT), HTA secundaria.<br>
<b>Dipper extremo</b> (&gt;20 %): riesgo de isquemia nocturna (ACV) en ancianos.<br>
<span class="no">Riser / dipper invertido</span> (PA nocturna &gt; diurna): <b>el de peor pronóstico</b>.`],
[1,1,"IECA: ejemplo, mecanismo, tomas por día y efectos adversos.",
`Ej.: <span class="d">enalapril 5–20 mg c/12 h</span> (2 tomas); ramipril y lisinopril 1 toma.<br>
Mecanismo: inhiben la ECA → ↓ angiotensina II (vasodilatación, ↓ aldosterona) y <b>↑ bradicinina</b>. Nefroprotección (dilatan la eferente).<br>
EA: <b>tos seca</b> (bradicinina, 10–15 %), <span class="no">angioedema</span>, hiperpotasemia, ↑ creatinina/IRA, hipotensión de primera dosis, teratogenia.`],
[1,1,"¿Cuáles son las contraindicaciones de los IECA/ARA II?",
`<span class="no">Embarazo</span> (fetotoxicidad renal), antecedente de <b>angioedema</b> (IECA), <b>estenosis bilateral de arterias renales</b> o unilateral en monorreno (la TFG depende de la Ang II que contrae la eferente → IRA), hiperpotasemia &gt;5,5, hipotensión. No combinar IECA + ARA II (ni con aliskiren).`],
[1,1,"ARA II: ejemplo, mecanismo y diferencia con los IECA.",
`Ej.: <span class="d">losartán 50–100 mg/día en 1–2 tomas</span>; valsartán, telmisartán, candesartán (1 toma).<br>
Bloquean el <b>receptor AT1</b> de la angiotensina II.<br>
Diferencia: <span class="ok">no aumentan la bradicinina → no dan tos</span> (alternativa si el IECA da tos). Resto de EA y contraindicaciones similares. Losartán además es uricosúrico.`],
[1,1,"Betabloqueantes: ejemplos, mecanismo, efectos adversos y contraindicaciones.",
`Ej.: atenolol (1 toma), bisoprolol (1), <span class="d">carvedilol c/12 h</span>, nebivolol (1), propranolol (2–3).<br>
↓ FC, contractilidad y liberación de renina.<br>
EA: bradicardia, BAV, broncoespasmo (no selectivos), fatiga, frialdad distal, disfunción eréctil, enmascaran hipoglucemia.<br>
<span class="no">Contraindicados</span>: asma, BAV 2°–3° grado, bradicardia sinusal, IC descompensada (iniciar recién en euvolemia).<br>
Indicación preferente: post-IAM, ICFEr, FA, angina.`],
[1,1,"Bloqueantes cálcicos: tipos, ejemplos y efectos adversos.",
`<b>Dihidropiridínicos</b> (<span class="d">amlodipina 5–10 mg, 1 toma</span>; nifedipina retard): vasodilatación arteriolar. EA: <b>edema maleolar</b> (no responde a diuréticos), cefalea, rubor, taquicardia refleja.<br>
<b>No dihidropiridínicos</b> (verapamilo, diltiazem): ↓ FC y contractilidad. EA: bradicardia, BAV, constipación (verapamilo). <span class="no">Contraindicados en ICFEr y asociados a BB.</span>`],
[1,1,"Diuréticos tiazídicos: ejemplo, mecanismo y efectos adversos.",
`<span class="d">Hidroclorotiazida 12,5–25 mg</span>, clortalidona, indapamida (1 toma).<br>
Inhiben el cotransportador Na-Cl del <b>túbulo distal</b>.<br>
EA metabólicos: <b>hipopotasemia</b>, hiponatremia, hipomagnesemia, <b>hiperuricemia (gota)</b>, hiperglucemia, dislipemia, hipercalcemia. Pierden eficacia con TFG &lt;30 (salvo clortalidona).<br>
Útiles en ancianos, HTA sistólica, osteoporosis (retienen Ca).`],
[1,0,"¿Qué otros diuréticos se usan en HTA y cuándo?",
`<b>De asa</b> (furosemida): IRC con TFG &lt;30, IC con congestión.<br>
<b>Antagonistas de aldosterona</b> (espironolactona): <mark>4° fármaco en HTA resistente</mark> e hiperaldosteronismo; EA: hiperpotasemia, ginecomastia.<br>
<b>Ahorradores de K</b> (amilorida).`],
[1,1,"¿Cuál es el primer paso del tratamiento de la HTA y cuándo se agregan fármacos?",
`Siempre <b>cambios de estilo de vida</b>: sal &lt;5 g/día, dieta DASH (frutas, verduras, lácteos descremados), descenso de peso, actividad aeróbica ≥150 min/semana, limitar alcohol, dejar de fumar.<br>
Fármacos: <b>desde el inicio</b> en grado 2–3 o grado 1 con alto riesgo CV/daño de órgano blanco/DBT/IRC; en grado 1 de bajo riesgo, tras <b>3–6 meses</b> sin control.<br>
Hoy se prefiere iniciar con <b>combinación doble</b> en un comprimido (IECA/ARA II + BCC o tiazida). Objetivo general &lt;130/80 si se tolera.`],
[1,1,"¿Qué es daño de órgano blanco en HTA y cómo se busca?",
`<b>Corazón</b>: ECG (HVI: Sokolow-Lyon SV1 + RV5/V6 &gt;35 mm; Cornell), ecocardiograma (masa del VI), IC, cardiopatía isquémica.<br>
<b>Riñón</b>: creatinina/TFG, <b>albuminuria</b> (cociente albúmina/creatinina 30–300 = microalbuminuria), proteinuria.<br>
<b>Retina</b>: fondo de ojo.<br>
<b>Cerebro</b>: ACV, AIT, deterioro cognitivo.<br>
<b>Vasos</b>: ITB &lt;0,9, placas carotídeas, rigidez arterial.`],
[1,0,"Fondo de ojo en HTA: clasificación de Keith-Wagener-Barker.",
`I: estrechamiento arteriolar ("hilos de cobre/plata")<br>
II: + <b>cruces arteriovenosos patológicos</b> (signo de Gunn)<br>
III: + <b>hemorragias en llama</b> y exudados algodonosos<br>
IV: + <span class="no">papiledema</span> (HTA maligna = emergencia)`],
[1,1,"Nombrá más de 5 causas de HTA secundaria.",
`1) <b>Enfermedad renal parenquimatosa</b> (la más frecuente)<br>
2) <b>Renovascular</b>: aterosclerosis (anciano) o displasia fibromuscular (mujer joven)<br>
3) <b>Hiperaldosteronismo primario</b> (la endocrina más frecuente)<br>
4) <b>Feocromocitoma</b><br>
5) <b>Apnea obstructiva del sueño</b><br>
6) Cushing · 7) Hipo/hipertiroidismo · 8) Hiperparatiroidismo · 9) <b>Coartación de aorta</b> · 10) Acromegalia<br>
11) <b>Fármacos/tóxicos</b>: AINE, ACO, corticoides, descongestivos, EPO, ciclosporina, regaliz, cocaína, anfetaminas, alcohol.`],
[2,0,"¿Cuándo sospechás HTA secundaria?",
`HTA en &lt;30 años sin FR · <b>HTA resistente</b> (no controlada con 3 fármacos a dosis plenas incluido un diurético) · inicio brusco o empeoramiento de una HTA estable · HTA grado 3 o emergencia · <b>hipopotasemia espontánea</b> · daño de órgano desproporcionado · soplo abdominal · crisis paroxísticas · ↑ creatinina &gt;30 % con IECA.`],
[2,1,"Feocromocitoma e hiperaldosteronismo primario: clínica y diagnóstico.",
`<b>Feocromocitoma</b> (tumor cromafín productor de catecolaminas): crisis de <mark>cefalea + sudoración + palpitaciones</mark> con HTA paroxística o sostenida, palidez, ansiedad. Dx: <b>metanefrinas fraccionadas</b> en plasma u orina 24 h → imagen (TAC/RM). Tto: <span class="no">primero alfabloqueo (fenoxibenzamina/doxazosina), después BB</span> (si se da BB solo → crisis por α no opuesto), luego cirugía.<br>
<b>Hiperaldosteronismo primario</b> (adenoma de Conn o hiperplasia bilateral): HTA + <b>hipopotasemia</b> (a menudo normokalémico), alcalosis metabólica. Dx: <b>cociente aldosterona/renina</b> elevado → confirmación → TAC suprarrenal ± cateterismo de venas suprarrenales. Tto: adrenalectomía (adenoma) o espironolactona.`],
[1,1,"¿Qué antihipertensivo elegís según la comorbilidad?",
`<b>DBT con albuminuria / IRC</b> → IECA o ARA II<br>
<b>ICFEr</b> → IECA/ARNI + BB + antagonista mineralocorticoide (+ iSGLT2, diuréticos)<br>
<b>Post-IAM / angina</b> → BB + IECA<br>
<b>Adulto mayor</b> → BCC dihidropiridínico o tiazida, dosis bajas, cuidado ortostatismo<br>
<b>Asma</b> → <span class="no">evitar BB</span> (sobre todo no selectivos)<br>
<b>Embarazo</b> → metildopa, labetalol, nifedipina (<span class="no">IECA/ARA II contraindicados</span>)<br>
<b>Gota</b> → evitar tiazidas; losartán<br>
<b>HBP</b> → alfabloqueantes · <b>FA</b> → BB o no-DHP`],
[1,0,"¿Cuáles son los factores de riesgo cardiovascular y cómo se estima el riesgo global?",
`No modificables: edad (H ≥55, M ≥65), sexo masculino, AF de ECV precoz.<br>
Modificables: HTA, tabaquismo, dislipemia, DBT, obesidad abdominal, sedentarismo, dieta, IRC.<br>
Riesgo global (probabilidad de evento CV a 10 años): tablas <b>OMS/OPS</b> (usadas en Argentina), Framingham, SCORE2. Define intensidad del tratamiento (estatinas, metas de PA).`],
[2,0,"Urgencia vs emergencia hipertensiva.",
`Ambas: PA ≥180/110–120.<br>
<b>Urgencia</b>: <span class="ok">sin daño agudo de órgano blanco</span> → fármacos VO, descenso gradual en 24–48 h, ambulatorio.<br>
<b>Emergencia</b>: <span class="no">con daño agudo</span> (encefalopatía, ACV, SCA, EAP, disección aórtica, eclampsia, IRA, HTA maligna) → UTI, fármacos EV (labetalol, nitroprusiato, nitroglicerina), ↓ PAM no más de <b>25 % en la 1ª hora</b> (excepto disección aórtica: PAS &lt;120 en 20 min).<br>
<div class="pearl">Bajar bruscamente la PA en una urgencia puede provocar isquemia cerebral/coronaria.</div>`],
[3,0,"Caso de mesa: hombre de 40 años al que en un puestito le dijeron que tenía la presión alta. ¿Qué hacés?",
`<b>No diagnosticar con una sola toma.</b> Confirmar: toma correcta en consultorio en 2–3 visitas (ambos brazos, sentado y de pie) y/o AMPA/MAPA.<br>
Anamnesis: FR CV, fármacos (AINE, descongestivos), alcohol, ronquidos/apneas, síntomas de causas secundarias (40 años es joven → pensarlas).<br>
Examen: IMC, cintura, pulsos (femorales: coartación), soplos, fondo de ojo.<br>
Lab: glucemia, perfil lipídico, creatinina/TFG, iones (K), orina completa, albuminuria, ácido úrico, TSH; ECG.`],
[3,0,"Caso de mesa: paciente de 55 años mal adherente que llega a la guardia con 155/90. ¿Es una crisis?",
`<span class="no">No.</span> 155/90 es HTA grado 1 descontrolada, sin criterio de urgencia ni emergencia. No se baja agresivamente en la guardia (sublingual de nifedipina está contraindicado).<br>
Conducta: descartar síntomas de daño agudo, reforzar <b>adherencia</b> (barreras, efectos adversos, nº de tomas → preferir 1 toma/combinaciones fijas), ajustar tratamiento y control ambulatorio cercano.`]
]);

add("icc", [
[1,1,"¿Qué son los criterios de Framingham para insuficiencia cardíaca?",
`Diagnóstico: <b>2 mayores</b> o <b>1 mayor + 2 menores</b>.<br>
<b>Mayores</b>: disnea paroxística nocturna/ortopnea, <b>ingurgitación yugular</b>, crepitantes, cardiomegalia en Rx, EAP, <b>R3 (galope)</b>, reflujo hepatoyugular, PVC &gt;16 cmH₂O, pérdida de &gt;4,5 kg en 5 días con tratamiento.<br>
<b>Menores</b>: edema maleolar bilateral, tos nocturna, disnea de esfuerzo, hepatomegalia, derrame pleural, ↓ capacidad vital 1/3, taquicardia &gt;120.`],
[1,1,"¿Cómo se clasifica la insuficiencia cardíaca?",
`<b>Por FEy</b>: reducida (ICFEr) ≤40 % · levemente reducida 41–49 % · preservada (ICFEp) ≥50 % · mejorada.<br>
<b>NYHA</b> (síntomas): I sin limitación · II disnea con actividad habitual · III con actividad menor a la habitual · IV en reposo.<br>
<b>ACC/AHA (estadios)</b>: A en riesgo · B cardiopatía estructural sin síntomas · C con síntomas · D refractaria.<br>
También: aguda/crónica, izquierda/derecha.`],
[1,1,"Clínica de IC izquierda vs derecha.",
`<b>Izquierda</b> (congestión pulmonar/bajo gasto): disnea de esfuerzo → ortopnea → DPN, crepitantes, tos nocturna, R3, fatiga, oliguria.<br>
<b>Derecha</b> (congestión sistémica): <b>ingurgitación yugular</b>, reflujo hepatoyugular, hepatomegalia congestiva dolorosa, edemas de declive, ascitis.<br>
Causa más frecuente de IC derecha: la IC izquierda.`],
[1,0,"¿Cuáles son las causas y los desencadenantes de descompensación de la IC?",
`Causas: <b>cardiopatía isquémica</b>, HTA, valvulopatías, miocardiopatías (dilatada, alcohólica, Chagas), arritmias.<br>
Desencadenantes: <b>transgresión alimentaria (sal) o abandono del tratamiento</b>, infecciones, FA/arritmias, isquemia, HTA no controlada, AINE/glitazonas/BCC no-DHP, anemia, TEP, hipertiroidismo, IRA.`],
[1,1,"Tratamiento de la ICFEr: ¿cuál es la terapia cuádruple?",
`Los 4 pilares que <b>reducen mortalidad</b>:<br>
1) <b>Sacubitril-valsartán (ARNI)</b> o IECA/ARA II<br>
2) <b>Betabloqueante</b> (carvedilol, bisoprolol, metoprolol succinato, nebivolol)<br>
3) <b>Antagonista mineralocorticoide</b> (espironolactona, eplerenona)<br>
4) <b>iSGLT2</b> (dapagliflozina/empagliflozina 10 mg)<br>
+ <b>diuréticos de asa</b> para la congestión (<span class="warnc">alivian síntomas, no bajan mortalidad</span>).`],
[2,1,"¿Cuál es el mecanismo de cada fármaco de la terapia cuádruple?",
`<b>ARNI</b>: el sacubitril inhibe la <b>neprilisina</b> → ↑ péptidos natriuréticos (natriuresis, vasodilatación, antifibrosis) + valsartán bloquea AT1. <span class="no">No con IECA</span> (angioedema; 36 h de lavado).<br>
<b>BB</b>: bloquean la hiperactivación simpática crónica → ↓ FC, consumo de O₂, arritmias y remodelado.<br>
<b>ARM</b>: bloquean la aldosterona → ↓ fibrosis miocárdica y retención de Na (vigilar K y creatinina).<br>
<b>iSGLT2</b>: natriuresis/glucosuria, ↓ precarga, mejoran el metabolismo miocárdico y protegen el riñón (con o sin DBT).`],
[2,1,"¿Cuál es la diferencia entre carvedilol y un betabloqueante selectivo?",
`<b>Carvedilol</b>: no selectivo (β1 + β2) + <b>bloqueo α1</b> → vasodilatación; más hipotensión; <span class="no">evitar en asma</span>; 2 tomas/día.<br>
<b>Bisoprolol, metoprolol, nebivolol</b>: β1-selectivos → mejor en EPOC, DBT, arteriopatía periférica.<br>
Atenolol <span class="no">no</span> tiene evidencia en IC. Todos se inician en dosis bajas con el paciente <b>euvolémico</b> y se titulan cada 2 semanas.`],
[2,0,"Digoxina: mecanismo, indicaciones y toxicidad.",
`Inhibe la <b>Na⁺/K⁺-ATPasa</b> → ↑ Ca intracelular → inotrópico + ; efecto <b>vagotónico</b> → enlentece la conducción AV.<br>
Uso: FA con respuesta rápida en ICFEr; síntomas persistentes. <span class="warnc">↓ internaciones, no mortalidad.</span><br>
Toxicidad: náuseas, vómitos, <b>visión amarilla</b> (xantopsia), confusión, arritmias (TA con bloqueo, bidireccional, BAV). Favorecida por <b>hipopotasemia</b>, IR, ancianos, amiodarona/verapamilo. La "cubeta digitálica" del ST es efecto, no toxicidad. Antídoto: anticuerpos antidigoxina.`],
[1,1,"¿Qué estudios pedís en sospecha de IC y qué buscás en la Rx?",
`<b>Ecocardiograma</b> (FEy, función diastólica, válvulas, presiones) — estudio clave.<br>
<b>BNP/NT-proBNP</b>: valor normal descarta (ambulatorio BNP &lt;35, NT-proBNP &lt;125; agudo BNP &lt;100, NT &lt;300).<br>
ECG, laboratorio (función renal, iones, hemograma, TSH, ferritina).<br>
<b>Rx</b>: cardiomegalia (ICT &gt;0,5), redistribución de flujo a vértices (cefalización), <b>líneas B de Kerley</b>, edema intersticial y alveolar en "alas de mariposa", derrame pleural (bilateral o derecho).`],
[1,1,"EAP: clínica y tratamiento.",
`Clínica: disnea súbita intensa, ortopnea, taquipnea, <b>esputo espumoso rosado</b>, crepitantes bilaterales hasta vértices, sudoración, hipoxemia; a menudo HTA.<br>
Tratamiento:<br>
• Sentado con piernas colgando · O₂ si sat &lt;90 % / <b>VNI (CPAP)</b><br>
• <span class="d">Furosemida 40 mg EV</span> (o 1–2,5 × la dosis oral habitual)<br>
• <b>Nitroglicerina EV</b> si PAS &gt;110 (↓ pre y poscarga)<br>
• Tratar la causa: crisis hipertensiva, isquemia, arritmia<br>
• Si hipotensión/shock: inotrópicos (dobutamina), noradrenalina<br>
<span class="warnc">Morfina ya no se usa de rutina.</span>`],
[3,0,"¿Cómo se trata la IC con FEy preservada?",
`Diuréticos para la congestión, <b>iSGLT2</b> (única clase con beneficio demostrado en eventos), control estricto de HTA, FA, isquemia, DBT, obesidad y apnea. Los fármacos de la cuádruple (BB, IECA) no mostraron reducción de mortalidad en ICFEp.`],
[3,0,"Caso de mesa: paciente de 67 años con disnea de esfuerzo que ahora es de reposo, tos con expectoración mucosa y somnolencia. ¿Qué pensás?",
`Diferencial principal: <b>EPOC reagudizada con hipercapnia</b> (somnolencia = narcosis por CO₂) vs <b>IC descompensada</b> (o ambas). Pedir <b>gases arteriales</b> urgentes, Rx tórax, ECG, BNP, hemograma, troponina.<br>
Cuidado con el O₂: titular a sat 88–92 % si es EPOC retenedor. Si acidosis respiratoria → VNI.`],
[3,0,"Caso de mesa: hombre de 65 años con ortopnea y dolor torácico. ¿Qué pensás primero?",
`<b>Síndrome coronario agudo con IC</b> (isquemia que deteriora la función del VI) → ECG inmediato y troponina. Diferenciales: IC descompensada por otra causa, TEP, valvulopatía aórtica, disección. Tratar ambas: diuréticos/nitratos + manejo del SCA.`]
]);

add("iam", [
[1,1,"Conducta prehospitalaria ante sospecha de IAM.",
`• <b>Activar el SIES/107</b> y trasladar en ambulancia con desfibrilador.<br>
• ECG de 12 derivaciones en &lt;10 min (si hay).<br>
• <span class="d">AAS 162–325 mg masticada</span> (si no hay alergia).<br>
• <span class="d">Nitroglicerina 0,4 mg SL</span> si PAS &gt;90, sin IAM de VD ni sildenafil reciente.<br>
• O₂ <b>solo si sat &lt;90 %</b>.<br>
• Morfina solo si dolor refractario.<br>
• Vía periférica, monitor.<br>
<div class="warn">El "MONA" (morfina, O₂, nitratos, AAS) es lo que piden en la mesa, pero las guías actuales ya no indican O₂ ni morfina de rutina.</div>`],
[2,1,"¿A dónde derivás a un paciente con IAM con supra ST?",
`A un centro con <b>hemodinamia</b> para <b>angioplastia primaria</b> si el tiempo desde el primer contacto médico hasta la reperfusión es <b>&lt;120 min</b>.<br>
Si no es posible en ese tiempo → <b>fibrinolíticos en &lt;30 min</b> (idealmente prehospitalarios) y luego traslado a un centro con hemodinamia (estrategia farmacoinvasiva).`],
[1,1,"¿Cuáles son los criterios ECG de IAM con supradesnivel del ST?",
`Supra ST nuevo en <b>≥2 derivaciones contiguas</b>:<br>
≥1 mm en todas, excepto V2–V3: ≥2 mm hombres ≥40 años, ≥2,5 mm &lt;40 años, ≥1,5 mm mujeres.<br>
O <b>BCRI nuevo</b> (o presuntamente nuevo) con clínica compatible.<br>
Evolución: T hiperaguda → supra ST → onda Q → T negativa.<br>
Buscar <b>imagen especular</b> (infra ST en la cara opuesta).`],
[1,1,"Localización del IAM según las derivaciones y arteria responsable.",
`<table class="t"><tr><th>Cara</th><th>Derivaciones</th><th>Arteria</th></tr>
<tr><td>Anteroseptal/anterior</td><td>V1–V4</td><td>Descendente anterior</td></tr>
<tr><td>Lateral</td><td>DI, aVL, V5–V6</td><td>Circunfleja / diagonal</td></tr>
<tr><td>Inferior</td><td>DII, DIII, aVF</td><td>Coronaria derecha (80 %)</td></tr>
<tr><td>Posterior</td><td>Infra ST V1–V3 (supra V7–V9)</td><td>CD / circunfleja</td></tr>
<tr><td>VD</td><td>V3R–V4R</td><td>CD proximal</td></tr></table>
<div class="pearl">IAM inferior → pedir V3R–V4R: si hay compromiso del VD, <span class="no">no nitratos</span> (dependiente de precarga) y dar volumen.</div>`],
[1,1,"IAM sin supradesnivel del ST: ECG y cómo se diferencia de la angina inestable.",
`ECG: <b>infradesnivel del ST</b>, ondas T negativas o ECG normal.<br>
La diferencia es la <b>troponina</b>: <span class="no">elevada = IAMSEST</span>; normal = angina inestable.<br>
Manejo: doble antiagregación, anticoagulación, estratificación de riesgo (GRACE) y cateterismo en &lt;24 h si alto riesgo (inmediato si inestable).`],
[1,1,"Biomarcadores en el IAM: troponina y CPK-MB.",
`<b>Troponina</b> (I o T): marcador de elección. Ultrasensible: protocolo 0–1 h o 0–3 h. Sube a las 3–4 h, pico 24–48 h, dura <b>7–14 días</b>.<br>
<b>CPK-MB</b>: sube a las 4–6 h, normaliza en 48–72 h → útil para detectar <b>reinfarto</b>.<br>
Definición universal de IAM: ↑/↓ de troponina &gt;p99 + evidencia de isquemia (síntomas, ECG, imagen, trombo).`],
[2,1,"Angioplastia primaria vs trombolíticos: ventajas de cada uno.",
`<b>Angioplastia primaria</b> (de elección): recanalización &gt;90 %, menos reinfarto, menos ACV y hemorragia intracraneal, permite ver la anatomía y colocar <b>stent</b>. Requiere centro con hemodinamia en tiempo.<br>
<b>Fibrinolíticos</b> (estreptoquinasa, alteplasa, tenecteplasa): disponibles en cualquier lugar, rápidos. Eficaces sobre todo en las primeras 3 h; indicados hasta 12 h. Recanalización 50–60 %, más sangrado.`],
[2,0,"Contraindicaciones absolutas de los fibrinolíticos en el IAM.",
`Hemorragia intracraneal previa (cualquier momento) · ACV isquémico en los últimos 3–6 meses · lesión/neoplasia del SNC o MAV · trauma mayor, cirugía o TEC en el último mes · sangrado GI en el último mes · trastorno hemorrágico conocido · sospecha de <b>disección aórtica</b> · punciones no compresibles en 24 h.<br>
Relativas: HTA &gt;180/110, anticoagulación oral, embarazo, RCP traumática, úlcera activa.`],
[1,0,"¿Qué es un stent y qué antiagregación requiere?",
`Malla metálica que mantiene la arteria abierta tras la angioplastia. Farmacoactivos (liberan antiproliferativos, menos reestenosis; los usados hoy) vs metálicos convencionales.<br>
Requiere <b>doble antiagregación</b>: AAS de por vida + inhibidor P2Y12 (clopidogrel, ticagrelor, prasugrel) por <b>12 meses</b> tras un SCA (riesgo de trombosis del stent si se suspende).`],
[1,1,"Características del dolor torácico anginoso típico.",
`Retroesternal, <b>opresivo</b> (peso, "puño"), irradiado a brazo izquierdo, cuello, mandíbula o espalda, con síntomas neurovegetativos (sudoración, náuseas).<br>
Angina estable: desencadenado por esfuerzo, dura &lt;10–20 min, cede con reposo o nitratos.<br>
IAM: <b>&gt;20 min en reposo</b>, no cede.<br>
Equivalentes anginosos: disnea, epigastralgia, síncope, fatiga (ancianos, mujeres, diabéticos).`],
[1,0,"Angina estable: estudio y tratamiento.",
`Estudio: ECG, ergometría, eco-estrés, perfusión miocárdica o angio-TC coronaria; cinecoronariografía si alto riesgo.<br>
Tratamiento: <b>AAS</b> + <b>estatina de alta intensidad</b> (pronóstico), <b>BB</b> (antianginoso de 1ª línea), nitratos SL de rescate, BCC o nitratos de acción prolongada, control de FR; revascularización si refractaria o anatomía de alto riesgo.<br>
Inestable = de reposo, de reciente comienzo o progresiva → es un SCA.`],
[2,1,"¿Por qué el diabético puede tener un IAM silente?",
`Por la <b>neuropatía autonómica</b> que altera las fibras aferentes que transmiten el dolor visceral → el IAM se presenta sin dolor o con equivalentes: disnea, fatiga, náuseas, síncope, descompensación de la glucemia o IC.<br>
Por eso: alto índice de sospecha, ECG periódico y buscar isquemia ante síntomas atípicos.`],
[1,0,"Complicaciones del IAM.",
`<b>Eléctricas</b>: FV (primeras horas, causa de muerte súbita), BAV (inferior), FA.<br>
<b>Mecánicas</b> (días 3–7): rotura de pared libre (taponamiento), CIV, insuficiencia mitral aguda por rotura de músculo papilar.<br>
<b>Bomba</b>: IC, shock cardiogénico.<br>
Otras: aneurisma del VI, trombo mural (embolias), pericarditis precoz y síndrome de Dressler (semanas).`],
[1,0,"Prevención secundaria después de un IAM.",
`AAS de por vida + P2Y12 por 12 meses · <b>estatina de alta intensidad</b> (LDL &lt;55) · BB · IECA/ARA II (sobre todo FEy ↓, DBT, HTA) · ARM si FEy ≤40 % con IC o DBT · rehabilitación cardiovascular · cesación tabáquica · control de PA, DBT, peso · vacuna antigripal.`],
[3,0,"Caso de mesa: atención domiciliaria por dolor torácico sin electrocardiógrafo. ¿Qué hacés?",
`Tratar como SCA hasta demostrar lo contrario: signos vitales, <b>AAS masticada</b>, nitroglicerina SL si PA lo permite, O₂ si desatura, <b>pedir ambulancia de alta complejidad</b> (con ECG y desfibrilador) y derivar a un centro con <b>hemodinamia</b>. En la ambulancia: ECG, monitoreo, vía, desfibrilador listo, transmitir el ECG si se puede.`],
[3,0,"Caso de mesa: albañil de 48 años con dolor torácico. ¿Qué te importa en la anamnesis?",
`Características del dolor (opresivo vs punzante/mecánico — ¿levantó peso?), duración, irradiación, relación con el esfuerzo, síntomas acompañantes; FR CV (tabaco, HTA, DBT, dislipemia, AF); consumo de cocaína.<br>
Diferenciales: SCA, osteomuscular (esfuerzo físico, dolor reproducible a la palpación), neumotórax, TEP, disección. ECG + troponina siempre.`]
]);

add("dtx", [
[1,0,"¿Cuáles son las causas de dolor torácico que comprometen la vida?",
`Las "6 que matan":<br>
1) <b>SCA</b> (IAM)<br>2) <b>Disección aórtica</b><br>3) <b>TEP</b><br>4) <b>Neumotórax a tensión</b><br>5) <b>Taponamiento cardíaco</b><br>6) <b>Rotura esofágica</b> (Boerhaave)`],
[1,0,"Clasificación etiológica del dolor torácico.",
`<b>Cardiovascular isquémico</b>: SCA, angina, estenosis aórtica.<br>
<b>Cardiovascular no isquémico</b>: pericarditis, miocarditis, disección aórtica.<br>
<b>Pulmonar/pleural</b>: TEP, neumotórax, neumonía, pleuritis.<br>
<b>Digestivo</b>: ERGE, espasmo esofágico, úlcera, pancreatitis, cólico biliar.<br>
<b>Musculoesquelético</b>: costocondritis (Tietze), contractura.<br>
<b>Neurológico/cutáneo</b>: <b>herpes zóster</b>, radiculopatía.<br>
<b>Psicógeno</b>: ataque de pánico (diagnóstico de exclusión).`],
[1,0,"¿Cuál es la conducta inicial ante un dolor torácico?",
`ABC, <b>signos vitales</b> (PA en ambos brazos, sat O₂), <b>ECG en &lt;10 minutos</b>, acceso venoso, monitor, <b>troponina</b> (seriada), Rx tórax, O₂ si sat &lt;90 %. Anamnesis y examen dirigidos a las causas graves; según sospecha: dímero D/angio-TC (TEP), angio-TC de aorta (disección), eco (taponamiento).`],
[2,0,"Pistas clínicas que orientan a disección aórtica, pericarditis y TEP.",
`<b>Disección</b>: dolor súbito "desgarrante" irradiado a la espalda, asimetría de pulsos o PA &gt;20 mmHg entre brazos, soplo de insuficiencia aórtica, ensanchamiento mediastínico; HTA, Marfan. <span class="no">Contraindica trombolíticos/anticoagulantes.</span><br>
<b>Pericarditis</b>: dolor pleurítico que <b>mejora sentado e inclinado hacia adelante</b>, frote pericárdico, supra ST difuso cóncavo + infra PR.<br>
<b>TEP</b>: disnea súbita, taquicardia, hipoxemia, FR de TVP.`],
[3,0,"Caso de mesa: dolor en hemitórax derecho tipo quemazón que se irradia a la espalda. ¿Qué pensás y qué buscás?",
`<b>Herpes zóster</b>: dolor urente en <b>banda dermatómica unilateral</b> que no cruza la línea media, puede <mark>preceder 2–3 días a las vesículas</mark>; buscar vesículas agrupadas sobre base eritematosa, hiperestesia. Antes de la erupción simula SCA, cólico biliar o pleuritis → ECG igual.<br>
Tto: <span class="d">valaciclovir 1 g c/8 h</span> o <span class="d">aciclovir 800 mg 5 veces/día</span> × 7 días, ideal &lt;72 h; analgesia. Complicación: neuralgia posherpética.`]
]);

add("fa", [
[1,0,"ECG de la fibrilación auricular.",
`• <b>Ausencia de ondas P</b>, reemplazadas por ondas <b>f</b> (fibrilatorias, irregulares)<br>
• Intervalos <b>RR irregularmente irregulares</b><br>
• QRS habitualmente estrecho<br>
<div class="fig">FA_SVG</div>`],
[1,0,"Clínica y examen físico de la FA.",
`Palpitaciones, disnea, fatiga, mareo, síncope, angina, o asintomática (hallazgo/ACV como debut).<br>
Examen: <b>pulso irregular</b>, <b>déficit de pulso</b> (FC apical &gt; radial), primer ruido de intensidad variable, ausencia de onda "a" en el yugulograma.`],
[1,0,"Clasificación y causas de la FA.",
`Paroxística (cede sola en &lt;7 días) · persistente (&gt;7 días) · persistente de larga duración (&gt;1 año) · permanente (se acepta, no se busca ritmo).<br>
Causas: <b>HTA</b> (la más frecuente), valvulopatía mitral, IC, cardiopatía isquémica, <b>hipertiroidismo</b>, alcohol ("corazón de feriado"), apnea del sueño, EPOC, TEP, posoperatorio, sepsis.`],
[2,0,"¿Por qué la FA produce embolias y cuáles son sus complicaciones?",
`La aurícula no se contrae → <b>estasis en la orejuela izquierda</b> → trombo → <mark>embolia sistémica</mark>: <b>ACV cardioembólico</b> (el más temido; ×5 riesgo), isquemia de miembros, mesentérica, renal.<br>
Otras: taquicardiomiopatía, IC (pérdida de la contribución auricular).<br>
<div class="warn">En la mesa se nombra "TEP" como complicación embólica: la FA embolia a la circulación <b>sistémica</b>; el TEP en realidad es causa de FA (y la FA derecha puede embolizar al pulmón, pero es raro).</div>`],
[1,0,"CHA₂DS₂-VASc: componentes y cuándo anticoagular.",
`<b>C</b> IC (1) · <b>H</b> HTA (1) · <b>A₂</b> edad ≥75 (2) · <b>D</b> DBT (1) · <b>S₂</b> ACV/AIT/TE previo (2) · <b>V</b> enfermedad vascular (1) · <b>A</b> 65–74 años (1) · <b>Sc</b> sexo femenino (1).<br>
Anticoagular si <b>≥2 en hombres o ≥3 en mujeres</b> (considerar con 1/2).<br>
HAS-BLED estima sangrado: sirve para corregir factores, no para contraindicar.`],
[2,0,"Tratamiento de la FA: control de frecuencia vs ritmo y anticoagulación.",
`<b>Inestable</b> → cardioversión eléctrica sincronizada urgente.<br>
<b>Frecuencia</b>: BB, diltiazem/verapamilo (no en ICFEr), digoxina; objetivo &lt;110 lpm en reposo.<br>
<b>Ritmo</b>: cardioversión eléctrica o farmacológica (amiodarona). Si la FA lleva <b>&gt;48 h</b> o se desconoce → anticoagular 3 semanas antes (o ETE sin trombo) y 4 semanas después.<br>
<b>Anticoagulación</b>: DOAC (apixabán, rivaroxabán, dabigatrán) preferidos; <b>AVK (RIN 2–3)</b> obligatorio en válvula mecánica o estenosis mitral moderada-grave.`],
[3,0,"Caso de mesa: hombre de 70 años con pérdida de conocimiento recuperada en la vía pública, desorientado, con pulso irregular. ¿Qué pensás?",
`Pulso irregular → <b>FA</b>. Diferencial del episodio: <b>síncope</b> (arrítmico: bradi-taquicardia, pausas) vs <b>ACV/AIT cardioembólico</b> (persiste desorientado → examen neurológico focal) vs convulsión (estado postictal) vs hipoglucemia.<br>
Pedir: glucemia capilar, ECG, TAC de cerebro, laboratorio, troponina, TSH, ecocardiograma, Holter. Si ACV isquémico en ventana → evaluar trombólisis.`]
]);

add("eic", [
[1,0,"¿Cuál es el germen sospechado en una endocarditis después de una extracción dental?",
`<b>Estreptococos del grupo viridans</b> (flora oral) → endocarditis <b>subaguda</b> sobre válvula previamente dañada.<br>
Otros gérmenes: <b>S. aureus</b> (el más frecuente global, agudo, usuarios de drogas EV → tricúspide), enterococo (GU, ancianos), estafilococos coagulasa negativos (prótesis precoz), <b>S. gallolyticus (bovis)</b> → buscar cáncer de colon, HACEK (hemocultivos negativos).`],
[1,0,"¿Cómo se toman los hemocultivos en sospecha de endocarditis y por qué seriados?",
`<b>3 sets</b> (aerobio + anaerobio) de <b>sitios de punción distintos</b>, separados 30–60 min (en 1 h si está grave), <mark>antes del antibiótico</mark>.<br>
Seriados porque la bacteriemia es <b>continua</b>: varios positivos al mismo germen confirman endocarditis y descartan contaminación.`],
[1,0,"¿Qué ecocardiograma pedís en endocarditis?",
`<b>Transtorácico primero</b>. <b>Transesofágico</b> si el ETT es negativo con alta sospecha, hay prótesis valvular, dispositivo, o para buscar complicaciones (absceso perivalvular). Busca vegetaciones, abscesos, dehiscencia protésica, insuficiencia valvular nueva.`],
[2,0,"Criterios de Duke modificados: mayores y menores.",
`<b>Mayores</b>: 1) hemocultivos positivos para gérmenes típicos (2 separados o persistentes; Coxiella) · 2) evidencia de compromiso endocárdico (vegetación, absceso, dehiscencia, regurgitación nueva).<br>
<b>Menores</b>: predisposición (cardiopatía, drogas EV) · fiebre ≥38 °C · fenómenos vasculares (embolias, infartos sépticos, aneurismas micóticos, hemorragia conjuntival, <b>lesiones de Janeway</b>) · fenómenos inmunológicos (GN, <b>nódulos de Osler</b>, <b>manchas de Roth</b>, FR +) · microbiología que no cumple mayor.<br>
Definitiva: <b>2 mayores, 1 mayor + 3 menores, o 5 menores</b>.`],
[2,0,"Tratamiento empírico de la endocarditis y duración.",
`Tras los hemocultivos:<br>
<b>Válvula nativa, comunitaria</b>: <span class="d">ampicilina(-sulbactam) + (flu)cloxacilina + gentamicina</span>; alérgicos: vancomicina + gentamicina.<br>
<b>Prótesis precoz / nosocomial</b>: vancomicina + gentamicina + rifampicina.<br>
Luego dirigido por germen. Duración <b>4–6 semanas EV</b>.`],
[2,0,"Complicaciones de la endocarditis e indicaciones de cirugía.",
`<b>IC</b> por insuficiencia valvular aguda (principal causa de muerte), <b>embolias</b> (SNC, bazo, riñón, pulmón en derecha), abscesos perivalvulares y BAV, aneurismas micóticos, glomerulonefritis, sepsis.<br>
Cirugía: IC, infección no controlada (absceso, hongos, multirresistentes, bacteriemia persistente), prevención de embolias (vegetación &gt;10 mm con embolia).`],
[3,0,"¿A quién se le da profilaxis antibiótica de endocarditis y con qué?",
`Solo pacientes de <b>alto riesgo</b> (prótesis valvular, endocarditis previa, cardiopatía congénita cianótica no corregida) en procedimientos dentales con manipulación gingival o del periápice.<br>
<span class="d">Amoxicilina 2 g VO 30–60 min antes</span> (alérgicos: clindamicina/azitromicina). La higiene dental es la medida más importante.`],
[3,0,"Caso de mesa: paciente de 58 años, hipertenso, febril, que se sacó una muela hace 2 semanas. ¿Qué hacés?",
`Sospecha de endocarditis subaguda por viridans: buscar soplo nuevo, esplenomegalia, petequias, Osler/Janeway/Roth, signos de IC y embolias.<br>
<b>Hemocultivos seriados ×3 antes del ATB</b>, hemograma (anemia), VSG/PCR, orina (hematuria), función renal, ECG (BAV), <b>ecocardiograma</b>. Internación y ATB empírico tras los cultivos.`]
]);

add("nac", [
[1,1,"¿Qué buscás en la semiología de una neumonía?",
`<b>Síndrome de condensación</b>: ↓ expansión del hemitórax, <b>↑ vibraciones vocales</b>, matidez a la percusión, <b>soplo tubario</b>, broncofonía/pectoriloquia áfona, <b>crepitantes</b>.<br>
<b>Dolor en puntada de costado</b>: pleurítico (↑ con inspiración y tos) por compromiso de la pleura parietal.<br>
Expectoración herrumbrosa (neumococo).<br>
<b>Signos vitales</b>: FR (≥30 = gravedad), FC, PA, T°, <b>saturación</b>, estado de conciencia.`],
[1,1,"Gérmenes típicos y atípicos de la neumonía adquirida en la comunidad.",
`<b>Típicos</b>: <mark>S. pneumoniae</mark> (el más frecuente), H. influenzae (EPOC, tabaco), Moraxella, S. aureus (post-influenza, cavitación), Klebsiella (alcohólicos, esputo "jalea de grosella"), gram negativos.<br>
<b>Atípicos</b>: Mycoplasma (jóvenes, extrapulmonares), Chlamydophila pneumoniae, <b>C. psittaci</b> (psitacosis), Legionella, Coxiella.<br>
<b>Virus</b>: influenza, SARS-CoV-2, VSR.`],
[2,0,"Psitacosis y Legionella: pistas clínicas y tratamiento.",
`<b>Psitacosis</b> (Chlamydia psittaci): <b>contacto con aves</b> (loros, palomas); fiebre, cefalea intensa, tos seca, mialgias, bradicardia relativa, esplenomegalia. Tto: <span class="d">doxiciclina 100 mg c/12 h</span>.<br>
<b>Legionella</b>: agua contaminada (aire acondicionado, torres de enfriamiento), neumonía grave con <b>hiponatremia</b>, diarrea, ↑ transaminasas, confusión. Dx: antígeno urinario. Tto: macrólido o levofloxacina.`],
[1,1,"CURB-65: componentes e interpretación.",
`<b>C</b>onfusión · <b>U</b>rea &gt;42 mg/dl (&gt;7 mmol/l) · <b>R</b>espiratoria ≥30 · <b>B</b>lood pressure: PAS &lt;90 o PAD ≤60 · <b>65</b> años o más. 1 punto cada uno.<br>
<span class="ok">0–1</span>: ambulatorio · <span class="warnc">2</span>: internación en sala · <span class="no">≥3</span>: grave, evaluar UTI (4–5).<br>
Sin laboratorio: CRB-65.<br>
<div class="pearl">Además internar si <b>sat &lt;90 %</b>, comorbilidad descompensada, intolerancia oral o mala situación social, aunque el CURB sea bajo.</div>`],
[1,1,"Tratamiento de la NAC ambulatoria en &lt;65 años sin comorbilidades.",
`<span class="d">Amoxicilina 1 g c/8 h VO × 5–7 días</span>.<br>
Alternativa (sospecha de atípicos o alergia): <span class="d">claritromicina 500 mg c/12 h</span>, azitromicina 500 mg/día × 3–5 días o doxiciclina 100 mg c/12 h.`],
[1,1,"Tratamiento de la NAC ambulatoria en ≥65 años o con comorbilidades.",
`(EPOC, DBT, IC, IRC, hepatopatía, alcoholismo)<br>
<span class="d">Amoxicilina-clavulánico 875/125 mg c/12 h</span> (o 500/125 c/8 h) o ampicilina-sulbactam VO, × 5–7 días, ± macrólido si se sospechan atípicos.<br>
Alternativa: <b>levofloxacina 750 mg/día</b> (quinolona respiratoria) o cefuroxima.`],
[1,1,"Tratamiento de la NAC internada en sala y en UTI.",
`<b>Sala</b>: <span class="d">ampicilina-sulbactam 1,5 g c/6 h EV</span> o <span class="d">ceftriaxona 1 g/día EV</span> ± claritromicina 500 mg c/12 h.<br>
<b>UTI</b>: <span class="d">ceftriaxona 1–2 g/día</span> (o AMS) <b>+ claritromicina 500 mg c/12 h EV</b> (o levofloxacina).<br>
Riesgo de <b>Pseudomonas</b> (bronquiectasias, EPOC grave, ATB/internación reciente): piperacilina-tazobactam, cefepime o carbapenem. Riesgo de <b>SAMR</b>: + vancomicina o linezolid.`],
[1,0,"¿Cuántos días se trata una neumonía?",
`Mínimo <b>5 días</b> (habitualmente 5–7), siempre que esté <b>afebril 48–72 h</b> y clínicamente estable (FC, FR, PA, saturación y tolerancia oral normales). Más tiempo si hay complicaciones (empiema, absceso), S. aureus, Pseudomonas o Legionella.`],
[1,1,"¿Qué das en una neumonía con alergia a betalactámicos?",
`Depende del tipo de alergia:<br>
• <b>Reacción no grave</b> (rash tardío): una cefalosporina de 3ª (ceftriaxona) suele ser segura (reactividad cruzada baja).<br>
• <b>Anafilaxia / reacción grave</b>: <span class="d">levofloxacina 750 mg/día</span> o moxifloxacina 400 mg/día; en jóvenes ambulatorios, macrólido o doxiciclina.`],
[1,1,"¿Qué patrones radiológicos puede tener una neumonía?",
`<b>Alveolar lobar/segmentaria</b> con broncograma aéreo (neumococo) · <b>bronconeumonía</b> en parches (S. aureus, gram negativos) · <b>intersticial</b> (atípicos, virus, Pneumocystis) · <b>cavitación</b> (S. aureus, Klebsiella, anaerobios, TBC) · <b>derrame pleural</b> paraneumónico.<br>
Siempre pedir <b>frente y perfil</b>.`],
[2,1,"¿Qué es el signo de la silueta y cómo localiza la neumonía?",
`Una opacidad que <b>contacta</b> con una estructura de densidad agua <b>borra su borde</b> (están en el mismo plano).<br>
• Borra el borde cardíaco <b>derecho</b> → <b>lóbulo medio</b><br>
• Borra el borde cardíaco <b>izquierdo</b> → <b>língula</b><br>
• Borra el <b>hemidiafragma</b> → lóbulo inferior<br>
• Borra el botón aórtico → segmento apicoposterior del LSI<br>
Si el borde se ve conservado, la lesión está por detrás (lóbulo inferior).`],
[1,0,"Complicaciones de la neumonía.",
`<b>Derrame paraneumónico/empiema</b> (la más frecuente; punzar si &gt;1 cm en decúbito), absceso pulmonar, bacteriemia (meningitis, endocarditis, artritis), sepsis y shock, insuficiencia respiratoria/SDRA, descompensación de comorbilidades (IC, IAM, DBT).`],
[1,1,"Neumonía nosocomial: definición, gérmenes y tratamiento.",
`Aparece <b>≥48 h después de la internación</b> (y no se incubaba al ingreso). Asociada a ventilador: ≥48 h post intubación.<br>
Gérmenes: <b>Pseudomonas</b>, enterobacterias (Klebsiella, E. coli; BLEE), <b>Acinetobacter</b>, <b>S. aureus (SAMR)</b>.<br>
Tto empírico según epidemiología local: antipseudomónico (<span class="d">piperacilina-tazobactam 4,5 g c/6 h</span>, cefepime 2 g c/8 h o meropenem 1 g c/8 h) ± <b>vancomicina/linezolid</b> si riesgo de SAMR. Ajustar con cultivos. ~7 días.`],
[2,1,"¿Cómo ajustás los antibióticos en insuficiencia renal?",
`Calcular el <b>clearance de creatinina</b> (Cockcroft-Gault).<br>
• Primera dosis (carga) <b>completa</b>, sin ajuste.<br>
• Betalactámicos de eliminación renal (AMS, pip-tazo, cefepime, meropenem): reducir dosis o espaciar intervalo.<br>
• <span class="ok">Ceftriaxona no requiere ajuste</span> (eliminación biliar y renal).<br>
• Vancomicina y aminoglucósidos: ajustar por niveles plasmáticos (nefrotóxicos).<br>
• Claritromicina: ajustar con ClCr &lt;30.`],
[1,1,"¿Cuál es el efecto adverso más frecuente del amoxicilina-clavulánico y qué otro hay que conocer?",
`<b>Diarrea</b> (el clavulánico aumenta la motilidad y altera la flora). Si es grave/persistente → descartar <b>colitis por Clostridioides difficile</b>.<br>
Otro: <b>hepatotoxicidad colestásica</b> (es la causa más frecuente de hepatitis idiosincrática por fármacos), aparece incluso semanas después.`],
[3,0,"Caso de mesa: hombre de 65 años con fiebre, disnea y tos con expectoración herrumbrosa de 3 días. ¿Cómo lo encarás?",
`Sospecha de <b>NAC neumocócica</b>. Signos vitales y saturación, semiología de condensación, Rx frente y perfil, laboratorio (hemograma, urea, creatinina, glucemia, iones), gases si desatura, hemocultivos si se interna, esputo.<br>
CURB-65: tiene ≥1 por edad → calcular el resto. Si ambulatorio: amoxi-clavulánico (≥65 años). Si internación: AMS o ceftriaxona ± claritromicina.`],
[3,0,"Caso de mesa: varón joven con dolor de espalda a nivel costal, de inicio brusco, tipo puntada de costado. ¿Qué pensás?",
`<b>Dolor pleurítico</b>: neumonía con compromiso pleural (buscar fiebre, tos, condensación), <b>neumotórax espontáneo</b> (joven, inicio súbito, hipersonoridad, ↓ murmullo), TEP, pleuritis viral, osteomuscular/fractura costal. Rx de tórax define.`]
]);

add("epoc", [
[1,0,"Definición de EPOC y factores de riesgo.",
`Enfermedad con síntomas respiratorios persistentes y <b>limitación crónica al flujo aéreo no completamente reversible</b>: <mark>VEF1/CVF &lt;0,70 post-broncodilatador</mark>.<br>
FR: <b>tabaco</b> (principal), humo de biomasa (leña), exposición ocupacional, contaminación, <b>déficit de α1-antitripsina</b> (jóvenes, enfisema panacinar de bases, hepatopatía).`],
[2,0,"Bronquitis crónica vs enfisema: fisiopatología y clínica.",
`<b>Bronquitis crónica</b>: tos productiva ≥3 meses/año durante ≥2 años consecutivos; hipertrofia de glándulas mucosas, inflamación de vía aérea. "<b>Abotagado azul</b>": cianosis, hipoxemia/hipercapnia precoces, poliglobulia, cor pulmonale, edemas.<br>
<b>Enfisema</b>: destrucción de las paredes alveolares distal al bronquíolo terminal (centroacinar en fumadores, panacinar en α1-AT) → pérdida de retracción elástica → atrapamiento aéreo e hiperinsuflación. "<b>Soplador rosado</b>": delgado, disnea, espiración con labios fruncidos, tórax en tonel.`],
[2,0,"Rx y TAC en bronquitis crónica vs enfisema.",
`<b>Enfisema</b>: hiperinsuflación (diafragmas <b>aplanados</b>, &gt;10 arcos costales posteriores visibles), hiperlucidez, ↑ espacio aéreo retroesternal, corazón en gota/vertical, bullas. TAC: áreas de baja atenuación sin pared.<br>
<b>Bronquitis crónica</b>: Rx a menudo normal o "tórax sucio" (engrosamiento peribronquial, trama aumentada). TAC: engrosamiento de paredes bronquiales, bronquiectasias.`],
[1,0,"Espirometría: ¿qué muestra en la EPOC y cómo se clasifica la gravedad (GOLD)?",
`Patrón <b>obstructivo</b>: VEF1/CVF &lt;0,70 post-BD, sin reversibilidad completa.<br>
Gravedad por <b>VEF1 post-BD (% del predicho)</b>:<br>
GOLD 1 leve ≥80 % · GOLD 2 moderado 50–79 % · GOLD 3 grave 30–49 % · GOLD 4 muy grave &lt;30 %.<br>
Grupos de tratamiento (ABE) según síntomas (mMRC/CAT) y exacerbaciones.`],
[1,0,"Tratamiento de la EPOC estable.",
`<b>Cesación tabáquica</b> (junto al O₂ crónico, lo único que cambia la historia natural), vacunas (influenza, neumococo, COVID, VSR), rehabilitación.<br>
Broncodilatadores de acción larga: LAMA (tiotropio) o LABA; si muchos síntomas → <b>LAMA + LABA</b>; si exacerbaciones con <b>eosinófilos ≥300</b> → agregar corticoide inhalado.<br>
<b>O₂ domiciliario</b> ≥15 h/día si PaO₂ ≤55 mmHg o sat ≤88 % (o 56–59 con cor pulmonale/poliglobulia).`],
[1,1,"EPOC reagudizada: ¿cuál es la causa más frecuente?",
`<b>Infecciones respiratorias</b> (≈70–80 %): virales (rinovirus, influenza) y bacterianas: <mark>H. influenzae</mark>, S. pneumoniae, Moraxella catarrhalis (Pseudomonas en EPOC grave).<br>
Otras: contaminación, abandono del tratamiento, y descartar TEP, IC, neumotórax, arritmias.`],
[1,1,"Manejo de la EPOC reagudizada en la guardia.",
`• <b>O₂ controlado</b> (Venturi) objetivo <b>sat 88–92 %</b> (riesgo de hipercapnia)<br>
• <b>Broncodilatadores de acción corta</b>: salbutamol + ipratropio (aerosol con aerocámara o nebulizado)<br>
• <b>Corticoides sistémicos</b>: <span class="d">prednisona 40 mg/día × 5 días</span><br>
• <b>ATB</b> si ↑ purulencia del esputo + ↑ disnea o volumen (criterios de Anthonisen) o requiere ventilación: amoxi-clavulánico (macrólido/doxiciclina; quinolona si riesgo de Pseudomonas)<br>
• <b>Gases arteriales</b>: si pH &lt;7,35 y PaCO₂ &gt;45 → <b>VNI</b><br>
• Rx, ECG, laboratorio.`],
[1,1,"Criterios de internación en la EPOC reagudizada.",
`Síntomas graves (disnea de reposo, taquipnea, desaturación), insuficiencia respiratoria aguda (hipoxemia, acidosis respiratoria), alteración de conciencia, cianosis o edemas nuevos, falta de respuesta al tratamiento inicial, comorbilidades graves (IC, arritmias), edad avanzada, soporte domiciliario insuficiente.<br>
<b>UTI</b>: disnea sin respuesta, confusión/letargo, PaO₂ &lt;40 o pH &lt;7,25 pese a O₂/VNI, inestabilidad hemodinámica, necesidad de ventilación invasiva.`],
[1,0,"Efectos adversos de los corticoides inhalados.",
`Locales: <b>candidiasis orofaríngea</b>, <b>disfonía</b>, tos.<br>
En EPOC: <b>↑ riesgo de neumonía</b>.<br>
Dosis altas prolongadas: supresión suprarrenal, osteoporosis, cataratas, glaucoma, hematomas, DBT.<br>
Prevención: <b>enjuagarse la boca</b> y hacer gárgaras después, usar aerocámara, dosis mínima eficaz.`],
[3,0,"Diagnóstico diferencial de EPOC con asma y cáncer de pulmón.",
`<b>Asma</b>: inicio en la juventud, atopía, síntomas variables y nocturnos, <b>reversibilidad completa</b> con BD, eosinofilia. EPOC: &gt;40 años, fumador, progresiva, obstrucción persistente (pueden coexistir).<br>
<b>Cáncer de pulmón</b>: en un fumador, <b>cambio en el patrón de la tos</b>, hemoptisis, pérdida de peso, disfonía, dolor torácico, neumonía que no resuelve → Rx/TAC.<br>
Otros: IC, bronquiectasias, TBC.`],
[3,0,"Caso de mesa: paciente de 55 años tabaquista con tos de varios meses. ¿Qué hacés?",
`Anamnesis: carga tabáquica (<b>paquetes/año</b>), expectoración, disnea, hemoptisis, pérdida de peso, exposición laboral.<br>
Estudios: <b>espirometría con prueba BD</b>, Rx de tórax (descartar tumor/TBC), y si hay alarma TAC. Baciloscopía si tos &gt;15 días con expectoración (sintomático respiratorio). Consejo antitabáquico en cada consulta.`],
[3,0,"Caso de mesa: mujer de 50 años fumadora con disnea (reagudización). ¿Qué pedís y por qué cuidás el oxígeno?",
`Gases arteriales, Rx tórax, ECG, hemograma, iones, ± dímero D/BNP según sospecha.<br>
O₂ a sat <b>88–92 %</b>: en el retenedor crónico, el exceso de O₂ empeora la hipercapnia (↑ desequilibrio V/Q por liberación de la vasoconstricción hipóxica + efecto Haldane; secundariamente ↓ impulso) → narcosis por CO₂.`]
]);

add("tbc", [
[1,1,"Clínica de la tuberculosis pulmonar.",
`<b>Tos &gt;2–3 semanas</b> (en Argentina: "sintomático respiratorio" = tos y expectoración ≥15 días), expectoración, hemoptisis, <b>fiebre vespertina</b>, <b>sudoración nocturna</b>, pérdida de peso, astenia, anorexia.`],
[1,1,"¿Cómo se diagnostica la tuberculosis pulmonar?",
`<b>Baciloscopía</b> de esputo (Ziehl-Neelsen, BAAR): 2–3 muestras, la primera matinal.<br>
<b>Cultivo</b> (Löwenstein-Jensen o líquido): gold standard, 2–8 semanas, permite <b>antibiograma</b>.<br>
<b>PCR (GeneXpert MTB/RIF)</b>: rápida, detecta resistencia a rifampicina.<br>
<b>Rx</b>: reactivación → infiltrados y <b>cavitaciones en segmentos apicales y posteriores de lóbulos superiores</b>; primaria → complejo de Ghon (nódulo + adenopatía hiliar); miliar.<br>
PPD/IGRA detectan <b>infección</b>, no enfermedad activa.`],
[1,1,"Tratamiento de la tuberculosis pulmonar.",
`Esquema <b>2 HRZE / 4 HR</b> (6 meses), supervisado (DOTS/TAES):<br>
Fase inicial 2 meses: <b>isoniacida</b> (5 mg/kg, máx 300) + <b>rifampicina</b> (10 mg/kg, máx 600) + <b>pirazinamida</b> (25 mg/kg) + <b>etambutol</b> (15–20 mg/kg).<br>
Continuación 4 meses: isoniacida + rifampicina.<br>
Meníngea/ósea: 9–12 meses. Notificación obligatoria y estudio de contactos.`],
[1,1,"Efectos adversos de la rifampicina.",
`• <b>Tiñe de naranja</b> orina, lágrimas, sudor (mancha lentes de contacto) — avisar al paciente<br>
• <b>Hepatotoxicidad</b> (colestásica)<br>
• <mark>Potente inductor del CYP450</mark> → ↓ efecto de <b>anticonceptivos orales</b> (usar método de barrera), anticoagulantes (warfarina), antirretrovirales (IP), corticoides, azoles, metadona<br>
• Síndrome pseudogripal, trombocitopenia, nefritis intersticial.`],
[1,0,"Efectos adversos de isoniacida, pirazinamida y etambutol.",
`<b>Isoniacida</b>: hepatotoxicidad, <b>neuropatía periférica</b> (por déficit de B6 → dar <b>piridoxina</b>), lupus inducido.<br>
<b>Pirazinamida</b>: la más hepatotóxica, <b>hiperuricemia/gota</b>, artralgias.<br>
<b>Etambutol</b>: <b>neuritis óptica</b> (↓ agudeza visual, alteración de la visión rojo-verde) → control oftalmológico.`],
[2,1,"Compromiso pleural por TBC: ¿qué pedís y qué esperás encontrar?",
`Toracocentesis: <b>exudado</b> (Light), <b>predominio linfocitario</b> (&gt;50–80 %), <b>ADA elevada (&gt;40 U/l)</b>, glucosa normal o levemente baja, proteínas altas, pocas células mesoteliales (&lt;5 %).<br>
Baciloscopía del líquido casi siempre <b>negativa</b> (paucibacilar); cultivo + en &lt;30 %.<br>
<b>Biopsia pleural</b> (granulomas caseificantes + cultivo): rendimiento &gt;80–90 %.`]
]);

add("der", [
[1,0,"Semiología del derrame pleural.",
`↓ expansión del hemitórax, <b>matidez</b> (curva de Damoiseau, móvil con el decúbito si es libre), <b>↓ o abolición de vibraciones vocales</b>, ↓ o abolición del murmullo vesicular, soplo pleurítico/egofonía en el límite superior, frote si es escaso. Masivo: desplaza el mediastino al lado contrario.`],
[1,0,"Rx y ecografía en el derrame pleural.",
`<b>Rx de pie</b>: borramiento del seno costofrénico (perfil detecta ~50 ml, frente ~200 ml), menisco/curva de Damoiseau. <b>Decúbito lateral con rayo horizontal</b>: ver si es libre (&gt;10 mm → punzable).<br>
<b>Ecografía</b>: detecta volúmenes pequeños, tabiques/loculaciones, y <mark>guía la punción</mark> (↓ neumotórax y punciones fallidas).`],
[1,0,"¿Dónde y cómo se realiza la toracocentesis?",
`Paciente sentado, inclinado hacia adelante. Línea axilar posterior/escapular, 1–2 espacios por debajo del límite superior de la matidez (idealmente guiado por eco), <b>por el borde superior de la costilla inferior</b> (el paquete vasculonervioso intercostal corre por el borde inferior de cada costilla).`],
[1,0,"Criterios de Light: exudado vs trasudado.",
`<b>Exudado</b> si cumple <b>≥1</b>:<br>
1) Proteínas pleurales / séricas <b>&gt;0,5</b><br>
2) LDH pleural / sérica <b>&gt;0,6</b><br>
3) LDH pleural <b>&gt;2/3 del límite superior normal</b> sérico<br>
<div class="pearl">IC con diuréticos puede dar "pseudoexudado": si gradiente de albúmina suero − pleura <b>&gt;1,2 g/dl</b> → es trasudado.</div>`],
[1,0,"Causas de trasudado y de exudado pleural.",
`<b>Trasudado</b> (alteración de presiones): <b>IC</b> (la más frecuente), cirrosis (hidrotórax hepático), síndrome nefrótico, hipoalbuminemia, diálisis peritoneal, mixedema.<br>
<b>Exudado</b> (alteración de la pleura): <b>paraneumónico</b> (el más frecuente), <b>neoplasias</b> (pulmón, mama, linfoma, mesotelioma), <b>TBC</b>, TEP, LES/AR, pancreatitis, quilotórax, hemotórax.`],
[2,0,"¿Cuándo un derrame paraneumónico es complicado y qué se hace?",
`Complicado/empiema si: <b>pH &lt;7,2</b>, <b>glucosa &lt;60 mg/dl</b>, LDH &gt;1000, Gram o cultivo positivo, o <b>pus</b> franco (empiema).<br>
Conducta: <b>drenaje con tubo pleural</b> + ATB (± fibrinolíticos intrapleurales; cirugía VATS si loculado). El no complicado se trata solo con ATB.`]
]);

add("ntx", [
[1,1,"Neumotórax espontáneo primario: paciente típico, causa y clínica.",
`<b>Varón joven, alto y delgado (longilíneo)</b>, fumador, sin enfermedad pulmonar; por rotura de <b>bullas/blebs subpleurales apicales</b>, a veces con esfuerzo (levantar peso).<br>
Clínica: <b>dolor torácico súbito pleurítico</b> + disnea.<br>
Secundario: sobre enfermedad pulmonar (EPOC, PCP en HIV, TBC, fibrosis) → más grave.`],
[1,1,"Examen físico y Rx del neumotórax.",
`Examen: ↓ expansión, <b>hipersonoridad/timpanismo</b>, <b>↓ o abolición de vibraciones vocales y murmullo vesicular</b>.<br>
Rx (de pie, inspiración): <b>línea pleural visceral</b> con <b>ausencia de trama vascular</b> por fuera; grande si ≥2 cm (BTS) o ≥3 cm en el ápice.<br>
Eco: ausencia de deslizamiento pleural, "punto pulmón".`],
[1,0,"Neumotórax a tensión: signos y conducta.",
`Mecanismo valvular → aire entra y no sale → colapso pulmonar y desviación del mediastino → ↓ retorno venoso → <span class="no">shock obstructivo</span>.<br>
Signos: disnea intensa, hipotensión, taquicardia, <b>ingurgitación yugular</b>, <b>desviación traqueal contralateral</b>, ausencia de murmullo.<br>
Conducta: <b>diagnóstico clínico, no esperar la Rx</b> → descompresión inmediata con aguja (2° EIC línea medioclavicular o 4°–5° EIC línea axilar media) y luego tubo de drenaje.`],
[1,0,"Tratamiento del neumotórax según tamaño y tipo.",
`Primario pequeño y asintomático: observación + O₂ (acelera la reabsorción).<br>
Primario grande o sintomático: <b>aspiración con aguja</b>; si falla → tubo.<br>
Secundario, a tensión o bilateral: <b>tubo de drenaje pleural</b>.<br>
Recurrencia: pleurodesis/VATS (tras el 2° episodio o en profesiones de riesgo: pilotos, buzos).`],
[1,1,"¿Dónde se coloca el drenaje torácico?",
`En el <b>4°–5° espacio intercostal, línea axilar media</b>, dentro del "<b>triángulo de seguridad</b>" (borde lateral del pectoral mayor, borde anterior del dorsal ancho y línea horizontal a nivel del pezón), <b>por el borde superior de la costilla inferior</b>.`],
[2,1,"¿Cómo funciona el frasco bajo agua (sello de agua)?",
`El tubo del paciente queda <b>sumergido ~2 cm</b> en agua → actúa como <mark>válvula unidireccional</mark>: el aire sale en espiración/tos (<b>burbujeo</b>) y no puede volver a entrar (el agua sella).<br>
• <b>Oscilación</b> de la columna con la respiración = tubo permeable.<br>
• <b>Burbujeo persistente</b> = fuga aérea activa.<br>
• Frasco siempre <b>por debajo del tórax</b> (si se eleva, el líquido vuelve al tórax).<br>
• No pinzar un tubo que burbujea (riesgo de neumotórax a tensión).`],
[3,0,"Caso de mesa: joven de 25 años longilíneo con dolor torácico fortísimo que 'lo tumba' y no puede respirar, al levantar peso. ¿Qué hacés?",
`Sospecha de <b>neumotórax espontáneo</b>. Signos vitales (¿a tensión?), auscultación/percusión (hipersonoridad, ↓ murmullo), saturación, <b>Rx de tórax</b> (o eco). Si a tensión → descompresión inmediata. Si grande/sintomático → aspiración o tubo en 4°–5° EIC línea axilar media. Consejo: dejar de fumar.`]
]);

add("asma", [
[1,0,"Definición y clínica del asma.",
`Inflamación crónica de la vía aérea con <b>hiperreactividad bronquial</b> y <b>obstrucción variable y reversible</b>.<br>
Clínica: sibilancias, disnea, opresión torácica y tos, <b>variables</b>, nocturnas/de madrugada, desencadenadas por alérgenos, ejercicio, frío, infecciones virales, AINE.`],
[2,0,"Asma inducida por ejercicio: mecanismo y manejo.",
`Broncoconstricción que aparece a los 5–15 min de ejercicio intenso (o al terminar): la hiperventilación <b>enfría y deshidrata la vía aérea</b> → ↑ osmolaridad → liberación de mediadores de mastocitos.<br>
Manejo: calentamiento previo, <span class="d">salbutamol o budesonida-formoterol 15 min antes</span>; si es frecuente, controlar la inflamación de base con corticoide inhalado.`],
[1,0,"¿Cómo se estudia el asma?",
`<b>Espirometría con prueba broncodilatadora</b>: obstrucción con ↑ VEF1 <b>≥12 % y ≥200 ml</b> post-BD.<br>
Si es normal: variabilidad del pico flujo, <b>prueba de provocación</b> (metacolina, ejercicio), FeNO, eosinófilos, IgE/pruebas alérgicas.`],
[1,0,"Tratamiento del asma (GINA).",
`Pasos 1–2: <b>budesonida-formoterol a demanda</b> (preferido; ya no SABA solo).<br>
Pasos 3–4: corticoide inhalado-formoterol de mantenimiento y rescate (MART), dosis bajas → medias.<br>
Paso 5: + LAMA, biológicos (anti-IgE, anti-IL-5), derivar.<br>
Siempre: técnica inhalatoria, plan de acción, evitar desencadenantes.`],
[1,0,"Crisis asmática severa: signos de gravedad y de riesgo vital.",
`<b>Severa</b>: habla con palabras, sentado inclinado hacia adelante, agitado, FR &gt;30, FC &gt;120, uso de músculos accesorios, sat &lt;90 %, PEF ≤50 %.<br>
<span class="no">Riesgo vital</span>: <b>tórax silencioso</b>, cianosis, confusión/somnolencia, bradicardia, hipotensión, PEF &lt;33 %, <b>PaCO₂ normal o alta</b> (agotamiento: en la crisis debería estar baja).`],
[1,0,"Tratamiento de la crisis asmática severa en la guardia.",
`• O₂ para sat 93–95 %<br>
• <span class="d">Salbutamol 4–10 puff c/20 min × 3</span> en la 1ª hora (aerocámara) o nebulizado + <b>ipratropio</b><br>
• <b>Corticoides sistémicos precoces</b>: prednisona 40–50 mg VO o metilprednisolona/hidrocortisona EV<br>
• <span class="d">Sulfato de magnesio 2 g EV</span> en 20 min si no responde<br>
• Gases; IOT/UTI si signos de riesgo vital o falla.`],
[2,0,"¿Por qué los betabloqueantes están contraindicados en el asma?",
`El tono bronquial depende del <b>β2 adrenérgico</b> (broncodilatador). Bloquearlo → <span class="no">broncoespasmo</span> grave y ↓ respuesta al salbutamol. Sobre todo los no selectivos (propranolol, carvedilol) e incluso colirios de timolol. Los β1-selectivos se usan con cautela solo si hay indicación fuerte (ej. post-IAM).`],
[3,0,"Caso de mesa: hombre de 40 años sin antecedentes con disnea cuando sale a correr. ¿Qué pensás y qué pedís?",
`Diferencial: <b>asma inducida por ejercicio</b>, pero a los 40 años también <b>cardiopatía</b> (isquémica, valvular, miocardiopatía), anemia, obesidad/desacondicionamiento, disfunción de cuerdas vocales.<br>
Pedir espirometría con BD (± provocación con ejercicio/metacolina), ECG, hemograma; ergometría/eco si sospecha cardíaca.`]
]);

add("ir", [
[1,0,"Definición y tipos de insuficiencia respiratoria.",
`<b>PaO₂ &lt;60 mmHg</b> respirando aire ambiente a nivel del mar.<br>
<b>Tipo 1 (hipoxémica)</b>: PaCO₂ normal o baja; falla del intercambio (alteración V/Q, shunt): neumonía, EAP, SDRA, TEP, fibrosis.<br>
<b>Tipo 2 (hipercápnica)</b>: PaCO₂ &gt;45–50; falla de la bomba/ventilación: EPOC, asma grave, neuromusculares (Guillain-Barré, miastenia), depresores del SNC (opioides, benzodiacepinas), obesidad-hipoventilación, deformidad torácica.`],
[1,0,"¿Cómo llega el paciente con insuficiencia respiratoria?",
`Disnea, taquipnea, <b>uso de músculos accesorios</b>, tiraje, <b>respiración paradojal</b> (fatiga diafragmática), cianosis, taquicardia, sudoración, ansiedad o confusión.<br>
Hipercapnia: somnolencia, cefalea, <b>asterixis</b>, vasodilatación (piel caliente), coma.`],
[2,0,"Mecanismos de hipoxemia y cómo el gradiente A-a ayuda a distinguirlos.",
`1) <b>Alteración V/Q</b> (el más frecuente) — corrige con O₂<br>
2) <b>Shunt</b> — no corrige con O₂<br>
3) <b>Hipoventilación</b> — <span class="ok">gradiente A-a normal</span><br>
4) Trastorno de la difusión<br>
5) ↓ FiO₂ (altura)<br>
Gradiente A-a normal ≈ (edad/4)+4: si está normal con hipoxemia → hipoventilación pura (causa extrapulmonar).`]
]);

add("npc", [
[1,0,"Definición de nódulo pulmonar solitario.",
`Opacidad redondeada <b>≤3 cm</b>, rodeada de parénquima pulmonar, sin atelectasia ni adenopatías. &gt;3 cm = <b>masa</b> (alta probabilidad de malignidad).`],
[2,0,"Características de malignidad y benignidad de un nódulo pulmonar.",
`<span class="no">Malignidad</span>: tamaño &gt;8 mm, <b>bordes espiculados</b>, <b>crecimiento</b> (tiempo de duplicación 20–400 días), lóbulo superior, componente sólido en un nódulo en vidrio esmerilado, fumador, edad, enfisema, cáncer previo.<br>
<span class="ok">Benignidad</span>: <b>calcificación</b> central, laminar, difusa o en "palomitas de maíz" (hamartoma), <b>grasa</b> (hamartoma), <b>estabilidad ≥2 años</b> (nódulo sólido).`],
[3,0,"Caso de mesa: nódulo pulmonar en un fumador. ¿Por qué TAC y por qué no tratar solo con amoxicilina?",
`<b>TAC</b> (sin contraste/baja dosis para caracterizar densidad, calcificación, bordes y para el seguimiento de tamaño; con contraste para mediastino): define conducta según Fleischner → seguimiento, PET-TC (&gt;8 mm), biopsia o resección.<br>
<span class="no">No solo amoxicilina</span>: en un fumador un nódulo es <b>cáncer hasta demostrar lo contrario</b>; tratarlo como neumonía retrasa el diagnóstico. Si se cree que es un infiltrado infeccioso, hay que <b>repetir la imagen</b> a las 6–8 semanas y confirmar que resolvió.`]
]);

add("men", [
[1,1,"LCR normal vs meningitis bacteriana vs viral.",
`<table class="t"><tr><th></th><th>Normal</th><th class="no">Bacteriana</th><th class="ok">Viral</th><th>TBC/hongos</th></tr>
<tr><td>Aspecto</td><td>Agua de roca</td><td>Turbio</td><td>Claro</td><td>Claro/xantocrómico</td></tr>
<tr><td>Presión</td><td>5–20 cmH₂O</td><td>↑↑</td><td>N o ↑ leve</td><td>↑ (criptococo ↑↑)</td></tr>
<tr><td>Células</td><td>&lt;5 linfocitos</td><td>1000–5000 <b>PMN</b></td><td>10–500 <b>linfocitos</b></td><td>100–500 linfocitos</td></tr>
<tr><td>Proteínas</td><td>15–45 mg/dl</td><td><b>&gt;100</b></td><td>N o ↑ leve</td><td>↑↑ (100–500)</td></tr>
<tr><td>Glucosa</td><td>≥60 % de la glucemia</td><td><b>&lt;40</b> (&lt;40 % glucemia)</td><td>Normal</td><td>Baja</td></tr></table>
Extra: Gram y cultivo; lactato &gt;3,5 (bacteriana); <b>ADA</b> (TBC); tinta china/antígeno (criptococo).<div class="pearl">La viral puede tener PMN en las primeras 24–48 h.</div>`],
[1,1,"Tratamiento empírico de la meningitis bacteriana en un adulto, con dosis.",
`Tras hemocultivos (no demorar por la PL/TAC):<br>
• <span class="d">Dexametasona 0,15 mg/kg EV c/6 h × 4 días</span> — 10–20 min antes o junto con la 1ª dosis de ATB<br>
• <span class="d">Ceftriaxona 2 g EV c/12 h</span> (4 g/día)<br>
• + <span class="d">vancomicina 15–20 mg/kg c/8–12 h</span> (neumococo resistente)<br>
• + <span class="d">ampicilina 2 g EV c/4 h</span> si &gt;50 años, inmunodeprimido, alcohólico, embarazada (<b>Listeria</b>)<br>
• + <span class="d">aciclovir 10 mg/kg c/8 h</span> si sospecha de encefalitis herpética.`],
[2,1,"¿Para qué sirve la dexametasona en la meningitis bacteriana?",
`El ATB lisa las bacterias → liberan componentes de pared → <b>pico de inflamación</b> en el espacio subaracnoideo (citoquinas) → edema, vasculitis, daño neuronal.<br>
La dexametasona dada <b>antes o con</b> la 1ª dosis atenúa esa respuesta → <mark>↓ secuelas (hipoacusia) y mortalidad, sobre todo en neumococo</mark>.<br>
Suspender si se confirma otro germen. Después de iniciado el ATB pierde beneficio.`],
[1,1,"Contraindicaciones de la punción lumbar.",
`• Signos de <b>hipertensión endocraneana con riesgo de herniación</b> (papiledema, focalidad, deterioro de conciencia) / lesión ocupante de espacio<br>
• <b>Coagulopatía</b>: plaquetas &lt;50.000, RIN &gt;1,5, anticoagulación<br>
• Infección en el sitio de punción<br>
• Inestabilidad hemodinámica o respiratoria`],
[2,1,"¿Cuándo pedís TAC antes de la punción lumbar y qué buscás?",
`TAC previa si: <b>inmunocompromiso</b> (HIV, trasplante), antecedente de enfermedad del SNC, <b>convulsión reciente</b>, <b>papiledema</b>, <b>deterioro de conciencia</b> moderado-grave, <b>déficit focal</b>.<br>
Buscás: efecto de masa, desviación de línea media, edema cerebral, <b>borramiento de cisternas basales</b>, hidrocefalia, absceso.<br>
<div class="warn">Orden: hemocultivos → dexametasona + ATB → TAC → PL. Nunca demorar el ATB por la TAC.</div>`],
[1,0,"Clínica de la meningitis bacteriana y signos meníngeos.",
`<b>Cefalea</b> (el más frecuente), <b>fiebre</b>, <b>rigidez de nuca</b>, alteración de conciencia (tríada completa en &lt;50 %), <b>vómitos en chorro</b> (HTE), fotofobia, convulsiones; <b>petequias/púrpura</b> → meningococo.<br>
<b>Kernig</b>: cadera a 90°, extender la rodilla → dolor/resistencia. <b>Brudzinski</b>: flexión pasiva del cuello → flexión de caderas y rodillas.`],
[1,0,"Gérmenes de meningitis bacteriana según la edad y situación.",
`&lt;1 mes: S. agalactiae (EGB), E. coli, <b>Listeria</b>.<br>
1–23 meses: S. pneumoniae, N. meningitidis, EGB, (Hib).<br>
2–50 años: <b>N. meningitidis, S. pneumoniae</b>.<br>
&gt;50 años: <b>S. pneumoniae</b>, meningococo, <b>Listeria</b>, gram negativos.<br>
Inmunodeprimidos/alcohólicos: + Listeria, gram negativos.<br>
Fístula de LCR/fractura de base de cráneo: <b>neumococo</b>.<br>
Neurocirugía/derivación: S. aureus, SCN, Pseudomonas.`],
[2,0,"¿Por qué se agrega ampicilina en algunos pacientes y cuándo aciclovir?",
`<b>Ampicilina</b>: <b>Listeria</b> (bacilo gram + intracelular) es <span class="no">resistente a todas las cefalosporinas</span>. Riesgo en &gt;50 años, embarazadas, inmunodeprimidos, alcohólicos, neonatos.<br>
<b>Aciclovir</b>: sospecha de <b>encefalitis herpética</b> (fiebre + alteración de conducta/conciencia, convulsiones, focalidad temporal) — empírico hasta tener la PCR de HSV. La meningitis viral pura (enterovirus) solo requiere sostén.`],
[1,0,"Cobertura del cefepime y de las cefalosporinas por generación.",
`<b>1ª</b> (cefalexina, cefazolina, cefalotina): gram + (SAMS, estreptococos), algunos gram − comunitarios → piel, profilaxis quirúrgica.<br>
<b>2ª</b> (cefuroxima): + H. influenzae, Moraxella.<br>
<b>3ª</b> (ceftriaxona, cefotaxima): gram − amplio, neumococo, <b>buen pasaje al SNC</b>. Ceftazidima: Pseudomonas pero débil en gram +.<br>
<b>4ª — cefepime</b>: gram + y gram − <b>incluyendo Pseudomonas</b> (y Enterobacter AmpC).<br>
<b>5ª</b> (ceftarolina): SAMR.<br>
<span class="no">Ninguna cubre enterococo ni Listeria</span>; solo ceftarolina cubre SAMR.`],
[2,0,"Meningitis criptocócica en HIV: clínica, diagnóstico y tratamiento.",
`CD4 <b>&lt;100</b>. Cefalea subaguda, fiebre, náuseas, poca rigidez; <b>presión de apertura muy alta</b> (&gt;25 cmH₂O) con poca celularidad.<br>
Dx: <b>antígeno criptocócico</b> en LCR/suero (el más sensible), <b>tinta china</b> (cápsula), cultivo.<br>
Tto: inducción con anfotericina B liposomal + flucitosina (2 semanas) → fluconazol. <b>Punciones evacuadoras</b> repetidas para la HTE. Diferir el TARV 4–6 semanas (SIRI).`],
[2,0,"Toxoplasmosis cerebral en HIV.",
`CD4 <b>&lt;100</b>, IgG anti-toxo +. Cefalea, fiebre, focalidad, convulsiones.<br>
TAC/RM: <b>lesiones múltiples con realce en anillo</b> en ganglios basales y unión córtico-subcortical.<br>
Tto empírico: pirimetamina + sulfadiazina + ácido folínico → respuesta en ~2 semanas; si no mejora → biopsia (pensar <b>linfoma primario del SNC</b>, EBV).<br>
Profilaxis con TMP-SMX si CD4 &lt;100 e IgG +.`],
[3,0,"Caso de mesa: paciente de 28 años con cefalea; lo mandaron a la casa el día anterior y ahora tiene vómitos en chorro. ¿Qué hacés?",
`Cefalea que progresa con signos de <b>hipertensión endocraneana</b> → sospecha de meningitis (o HSA, tumor, trombosis venosa). Examen: fiebre, rigidez de nuca, Kernig/Brudzinski, fondo de ojo, focalidad, petequias.<br>
Hemocultivos → dexametasona + ceftriaxona (+ vanco) → TAC (por los vómitos/HTE) → PL.`],
[3,0,"Caso de mesa: 38 años, etilista y consumidor de cocaína, con rinorrea y cefalea de 2 días, ya medicado con antibióticos. ¿Qué tenés en cuenta?",
`• <b>Rinorrea</b> → posible <b>fístula de LCR</b> (traumatismo/cocaína) → <b>neumococo</b>.<br>
• <b>Alcoholismo</b> → agregar <b>ampicilina</b> (Listeria).<br>
• <b>ATB previo</b> → "meningitis decapitada": cultivo y Gram pueden ser negativos y el citoquímico menos típico → apoyarse en antígenos/PCR.<br>
• TAC antes de la PL si hay deterioro de conciencia.`]
]);

add("hiv", [
[1,1,"¿Cómo se diagnostica la infección por HIV?",
`<b>Tamizaje</b>: ELISA/inmunoensayo de <b>4ª generación</b> (antígeno p24 + anticuerpos) o test rápido.<br>
<b>Confirmación</b>: carga viral (PCR), Western blot o inmunoensayo diferenciador.<br>
Test reactivo → siempre confirmar con nueva muestra.`],
[1,1,"¿Qué es el período de ventana?",
`Tiempo entre la infección y la detección por el test. 4ª generación: <b>~2–4 semanas</b> (p24 aparece ~14–18 días); 3ª generación (solo anticuerpos): ~3–4 semanas; PCR/carga viral: ~10 días.<br>
Un test negativo con exposición reciente <span class="no">no descarta</span> → repetir a las 4–6 semanas (y a los 3 meses).`],
[1,1,"¿Para qué sirven los CD4 y la carga viral?",
`<b>CD4</b>: grado de <b>inmunodepresión</b> → riesgo de oportunistas e indicación de profilaxis (normal 500–1500/µl; <b>SIDA &lt;200</b>).<br>
<b>Carga viral</b>: nivel de <b>replicación</b> → respuesta al TARV (objetivo: <b>indetectable &lt;50 copias</b> a los 6 meses), fallo virológico, riesgo de transmisión. <mark>Indetectable = intransmisible</mark>.`],
[1,0,"Infecciones oportunistas según el recuento de CD4.",
`<b>&lt;500</b>: TBC, candidiasis oral, zóster, neumonía bacteriana, Kaposi.<br>
<b>&lt;200</b>: <b>Pneumocystis</b> (define SIDA), candidiasis esofágica.<br>
<b>&lt;100</b>: <b>toxoplasmosis cerebral</b>, <b>criptococo</b>.<br>
<b>&lt;50</b>: CMV (retinitis), Mycobacterium avium complex, linfoma primario del SNC.`],
[1,1,"Neumonía por Pneumocystis jirovecii: clínica, diagnóstico y tratamiento.",
`CD4 &lt;200. Curso <b>subagudo</b> (semanas): tos seca, fiebre, disnea progresiva, <b>desaturación con el esfuerzo</b>, LDH ↑. Rx: infiltrado <b>intersticial bilateral perihiliar / vidrio esmerilado</b> (puede ser normal); neumatoceles, neumotórax.<br>
Dx: esputo inducido o BAL (IFI/PCR), β-D-glucano.<br>
Tto: <span class="d">TMP-SMX 15–20 mg/kg/día de TMP en 3–4 dosis × 21 días</span> + <b>prednisona</b> si PaO₂ &lt;70 mmHg o gradiente A-a ≥35.<br>
Profilaxis: TMP-SMX 1 comp forte/día si CD4 &lt;200.`],
[1,1,"Efectos adversos del cotrimoxazol (TMP-SMX).",
`• <b>Rash</b> (muy frecuente en HIV) → <span class="no">Stevens-Johnson/NET</span><br>
• <b>Citopenias</b>/mielosupresión, anemia megaloblástica (antifolato)<br>
• <b>Hiperpotasemia</b> (el TMP bloquea el ENaC como la amilorida)<br>
• ↑ creatinina (bloquea su secreción tubular, sin ↓ real de la TFG)<br>
• Hepatitis, hipoglucemia, fiebre<br>
• Interacciones: ↑ RIN con warfarina, toxicidad de metotrexato<br>
• Kernicterus en el recién nacido.`],
[1,0,"Antirretrovirales: grupos y cómo actúan.",
`<b>INTR</b> (tenofovir, emtricitabina, lamivudina, abacavir): análogos que terminan la cadena de ADN de la <b>transcriptasa inversa</b>.<br>
<b>INNTR</b> (efavirenz, rilpivirina, doravirina): unión alostérica a la transcriptasa inversa.<br>
<b>Inhibidores de integrasa</b> (dolutegravir, bictegravir, raltegravir): impiden que el ADN viral se integre al genoma.<br>
<b>Inhibidores de proteasa</b> (darunavir/ritonavir): viriones inmaduros no infecciosos.<br>
Inhibidores de entrada (maraviroc) y fusión (enfuvirtida).<br>
Esquema habitual: <b>2 INTR + 1 inhibidor de integrasa</b>, iniciar lo antes posible en todos.`],
[1,0,"PrEP, PEP y medidas de prevención del HIV.",
`<b>PrEP</b>: TDF/FTC diario (o a demanda en HSH) en personas HIV negativas con alto riesgo; requiere test negativo, función renal, control de ITS y HBV.<br>
<b>PEP</b>: TARV dentro de las <b>72 h</b> (ideal &lt;2 h) de la exposición, por <b>28 días</b>.<br>
Otras: preservativo, I=I, testeo, material descartable, prevención de transmisión vertical (TARV en embarazo, no lactancia).`],
[2,0,"¿Cómo cambia la neumonía según el grado de inmunodepresión en HIV?",
`<b>Bacteriana</b> (neumococo) en cualquier CD4, patrón lobar.<br>
<b>Pneumocystis</b> (CD4 &lt;200): intersticial bilateral.<br>
<b>TBC</b>: con CD4 altos → típica (cavitaciones apicales); con <b>CD4 bajos → atípica</b>: infiltrados en lóbulos medios/inferiores, adenopatías mediastínicas, miliar, <b>sin cavitación</b>, Rx puede ser normal.`],
[2,0,"¿Qué tenés en cuenta al hacer una punción lumbar en un paciente con HIV?",
`<b>TAC previa</b> (riesgo de lesión ocupante: toxo, linfoma). Medir <b>presión de apertura</b> (criptococo).<br>
Pedir: citoquímico, Gram y cultivo, <b>tinta china y antígeno criptocócico</b>, VDRL (neurosífilis), PCR virales (CMV, JC, EBV, HSV), BAAR/ADA/GeneXpert (TBC).`],
[3,0,"Caso de mesa: varón de 30 años, no fumador, que trabaja en una fábrica, con tos seca, fiebre y mal estado general de 14 días. ¿Qué pensás?",
`Curso subagudo con tos seca → <b>neumonía por Pneumocystis</b> (pedir <b>HIV</b>), TBC, atípicos, neumonitis ocupacional.<br>
Pedir: <b>saturación en reposo y con esfuerzo</b>, gases, LDH, Rx, HIV, CD4/carga viral, esputo (BAAR, cultivo) o esputo inducido para Pneumocystis.`]
]);

add("itu", [
[1,1,"Clínica de ITU baja vs alta (pielonefritis).",
`<b>Cistitis</b>: disuria, polaquiuria, urgencia, dolor suprapúbico, hematuria; <b>sin fiebre</b>.<br>
<b>Pielonefritis</b>: <b>fiebre</b>, escalofríos, <b>dolor lumbar</b>, puño-percusión positiva, náuseas/vómitos, ± síntomas bajos.`],
[1,1,"¿Cómo se diagnostica una ITU y cuándo pedís urocultivo?",
`Cistitis no complicada en mujer joven: diagnóstico <b>clínico</b> (± tira reactiva: leucocito-esterasa, nitritos).<br>
<b>Urocultivo</b> (≥10⁵ UFC/ml; ≥10³ en mujer sintomática) si: pielonefritis, ITU complicada, recurrente, <b>hombre</b>, <b>embarazo</b>, sondado, falla del tratamiento, inmunodeprimido.<br>
Germen: <b>E. coli</b> (75–95 %), Klebsiella, Proteus, S. saprophyticus (mujer joven), enterococo.`],
[1,1,"Tratamiento empírico del primer episodio de cistitis en mujer joven.",
`• <span class="d">Nitrofurantoína 100 mg c/12 h × 5 días</span><br>
• <span class="d">Fosfomicina trometamol 3 g dosis única</span><br>
• Cefalexina 500 mg c/6–12 h × 5–7 días<br>
TMP-SMX solo si la resistencia local es &lt;20 % (en Argentina suele ser alta). <span class="warnc">Reservar quinolonas.</span>`],
[1,1,"Tratamiento de la pielonefritis.",
`<b>Ambulatoria</b> (tolera VO, sin sepsis): ciprofloxacina 500 mg c/12 h × 7 días (si resistencia local &lt;10 %) o cefalosporina oral.<br>
<b>Internación</b>: <span class="d">ceftriaxona 1–2 g/día EV</span>, luego VO según antibiograma, total 10–14 días.<br>
Internar si: vómitos/intolerancia oral, sepsis, embarazo, obstrucción, inmunosupresión, mala adherencia.`],
[2,1,"ITU recurrente o en mujer inmunodeprimida: ¿qué cambia?",
`<b>Recurrente</b>: ≥2 episodios en 6 meses o ≥3 en 1 año → urocultivo en cada episodio, buscar factores (relaciones sexuales, espermicidas, menopausia, anomalías, residuo posmiccional), profilaxis continua o poscoital (nitrofurantoína, fosfomicina), estrógenos vaginales en posmenopausia.<br>
<b>Inmunodeprimida / diabética mal controlada</b>: se considera <b>complicada</b> → urocultivo, tratamiento más largo (7–14 días), imágenes si no mejora (pielonefritis enfisematosa, absceso).`],
[2,0,"¿Por qué la ITU en el hombre se considera complicada?",
`Porque generalmente hay un factor anatómico/funcional (<b>próstata</b>: HBP, prostatitis; litiasis, instrumentación) y la próstata puede ser reservorio.<br>
Siempre urocultivo, tratamiento <b>7–14 días</b> (prostatitis 2–6 semanas con quinolona o TMP-SMX, que penetran en la próstata) y evaluación urológica.`],
[2,0,"ITU en el paciente sondado.",
`La <b>bacteriuria asintomática NO se trata</b> (excepto embarazo o antes de cirugía urológica).<br>
ITU asociada a sonda = fiebre/síntomas sin otro foco → <b>recambiar la sonda</b> antes de tomar el urocultivo, ATB 7 días (10–14 si respuesta lenta); gérmenes nosocomiales (Pseudomonas, enterococo, Candida).<br>
Prevención: retirar la sonda lo antes posible, sistema cerrado.`],
[2,0,"Pielonefritis: ¿cuándo pedís imágenes y qué complicaciones buscás?",
`Ecografía o TAC si: <b>no mejora a las 48–72 h</b>, sepsis, sospecha de obstrucción/litiasis, DBT, hombre, recurrencia.<br>
Complicaciones: <b>absceso renal</b>/perinefrítico (fiebre persistente; drenaje si &gt;3–5 cm), <b>pielonefritis enfisematosa</b> (DBT; gas en TAC), <b>urosepsis</b>, uropatía obstructiva infectada → <span class="no">desobstrucción urgente</span> (nefrostomía o catéter doble J).`],
[3,0,"Caso de mesa: mujer de 26 años con disuria y polaquiuria. ¿Y si fuera recurrente o inmunodeprimida?",
`Sin fiebre ni dolor lumbar, no embarazada → <b>cistitis no complicada</b>: tratamiento empírico (nitrofurantoína 5 días o fosfomicina dosis única), sin urocultivo.<br>
Preguntar: fiebre, flujo vaginal (vaginitis/ITS), embarazo, episodios previos.<br>
Recurrente/inmunodeprimida → urocultivo, esquema más largo, buscar factores predisponentes, profilaxis.`]
]);

add("atb", [
[1,1,"Clasificación de los antibióticos según el sitio de acción.",
`<b>Pared celular</b>: betalactámicos (penicilinas, cefalosporinas, carbapenems, monobactámicos) — se unen a PBP; glucopéptidos (vancomicina); fosfomicina.<br>
<b>Membrana</b>: polimixinas (colistina), daptomicina.<br>
<b>Síntesis proteica 30S</b>: aminoglucósidos, tetraciclinas. <b>50S</b>: macrólidos, clindamicina, linezolid, cloranfenicol.<br>
<b>Ácidos nucleicos</b>: quinolonas (ADN girasa/topoisomerasa IV), rifampicina (ARN polimerasa), metronidazol.<br>
<b>Folato</b>: sulfonamidas + trimetoprima (cotrimoxazol).`],
[1,1,"¿Qué gérmenes cubre cada grupo de betalactámicos?",
`<b>Penicilina G</b>: estreptococos, <b>Treponema</b>, meningococo, anaerobios orales.<br>
<b>Aminopenicilinas</b> (amoxicilina, ampicilina): + <b>enterococo</b>, <b>Listeria</b>, H. influenzae no productor de BL.<br>
<b>Con inhibidor</b> (amoxi-clav, ampi-sulbactam): + productores de betalactamasa: SAMS, H. influenzae, Moraxella, <b>anaerobios</b>, E. coli, Klebsiella.<br>
<b>Pip-tazo</b>: amplio + Pseudomonas + anaerobios.<br>
<b>Carbapenems</b>: el espectro más amplio (incluye BLEE).`],
[1,0,"¿Qué cubren vancomicina, macrólidos, quinolonas, clindamicina, metronidazol y doxiciclina?",
`<b>Vancomicina</b>: gram + incluido <b>SAMR</b>, enterococo; C. difficile (VO). Nada de gram −.<br>
<b>Macrólidos</b>: atípicos, estreptococos, H. pylori, Bordetella.<br>
<b>Quinolonas</b>: cipro → gram − y Pseudomonas (ITU); levo/moxi "respiratorias" → neumococo + atípicos.<br>
<b>Clindamicina</b>: gram + (SAMR comunitario), anaerobios supradiafragmáticos; inhibe toxinas.<br>
<b>Metronidazol</b>: anaerobios (B. fragilis), protozoos, C. difficile.<br>
<b>Doxiciclina</b>: atípicos, rickettsias, Brucella, leptospira, SAMR comunitario.`],
[1,0,"¿Qué antibióticos cubren Pseudomonas y cuáles SAMR?",
`<b>Pseudomonas</b>: piperacilina-tazobactam, ceftazidima, <b>cefepime</b>, imipenem/<b>meropenem</b> (no ertapenem), aztreonam, ciprofloxacina/levofloxacina, aminoglucósidos (amikacina), colistina.<br>
<b>SAMR</b>: <b>vancomicina</b>, <b>linezolid</b>, daptomicina (<span class="no">no en pulmón</span>: la inactiva el surfactante), teicoplanina, ceftarolina. SAMR comunitario: TMP-SMX, clindamicina, doxiciclina.`],
[1,0,"Meropenem: espectro, usos y precauciones.",
`Carbapenem de amplio espectro: gram + (no SAMR), gram − incluidos <b>BLEE</b> y <b>Pseudomonas</b>, anaerobios. Buen pasaje al SNC (meningitis nosocomial); menos convulsiones que imipenem.<br>
No cubre: SAMR, E. faecium, Stenotrophomonas, atípicos. Amenazado por <b>carbapenemasas (KPC)</b>.<br>
Uso restringido (infecciones graves por BLEE, nosocomiales) para evitar resistencia; ajuste renal.`],
[1,0,"Efectos adversos de los aminoglucósidos.",
`<b>Nefrotoxicidad</b> (NTA no oligúrica, reversible) · <b>ototoxicidad</b> coclear y vestibular (<span class="no">irreversible</span>) · <b>bloqueo neuromuscular</b> (contraindicados en miastenia) · teratogenia (ototoxicidad fetal).<br>
Prevención: dosis única diaria, niveles valle, tratamientos cortos, evitar otros nefrotóxicos (vancomicina, AINE, contraste, furosemida).`],
[1,0,"Efectos adversos de los betalactámicos.",
`<b>Hipersensibilidad</b> (rash, urticaria, <span class="no">anafilaxia</span> IgE), nefritis intersticial, <b>convulsiones</b> (dosis altas, IR, imipenem), diarrea/C. difficile, citopenias, anemia hemolítica (Coombs +), colestasis (amoxi-clav), <b>rash por amoxicilina en mononucleosis</b>.`],
[2,0,"¿Qué son los gérmenes intracelulares y qué antibióticos sirven?",
`Viven dentro de las células: Chlamydia, Mycoplasma (además sin pared), Legionella, <b>Brucella</b>, Rickettsia, Coxiella, <b>Listeria</b>, Salmonella typhi, micobacterias.<br>
Sirven ATB que <b>penetran en la célula</b>: <b>macrólidos, tetraciclinas/doxiciclina, quinolonas, rifampicina, TMP-SMX</b>, cloranfenicol.<br>
<span class="no">Betalactámicos y aminoglucósidos</span> penetran mal (y no actúan sobre Mycoplasma por falta de pared). Excepción: ampicilina sí sirve para Listeria.`],
[2,0,"¿Cuáles son los mecanismos de resistencia antibiótica y cómo se previene?",
`Mecanismos: 1) <b>enzimas</b> que inactivan el ATB (betalactamasas: BLEE, AmpC, carbapenemasas KPC) · 2) <b>alteración del blanco</b> (PBP2a en SAMR por gen mecA) · 3) ↓ <b>permeabilidad</b> (porinas) · 4) <b>bombas de eflujo</b>. Se adquieren por mutación o transferencia de plásmidos.<br>
Prevención: uso racional, cultivos antes del ATB, desescalar, duraciones cortas, higiene de manos y aislamiento.`],
[2,0,"Antibióticos bactericidas vs bacteriostáticos y tiempo vs concentración dependientes.",
`<b>Bactericidas</b>: betalactámicos, vancomicina, aminoglucósidos, quinolonas, metronidazol. <b>Bacteriostáticos</b>: macrólidos, tetraciclinas, clindamicina, linezolid, sulfas.<br>
<b>Tiempo-dependientes</b> (betalactámicos, vancomicina): importa el tiempo sobre la CIM → dosis frecuentes o infusión extendida.<br>
<b>Concentración-dependientes</b> (aminoglucósidos, quinolonas): importa el pico → dosis única diaria.`]
]);

add("piel", [
[1,1,"Erisipela vs celulitis: diferencias.",
`<table class="t"><tr><th></th><th>Erisipela</th><th>Celulitis</th></tr>
<tr><td>Profundidad</td><td>Dermis superficial + linfáticos</td><td>Dermis profunda + TCS</td></tr>
<tr><td>Germen</td><td><b>S. pyogenes</b> (EBHGA)</td><td>S. aureus y estreptococos</td></tr>
<tr><td>Bordes</td><td><b>Netos, sobreelevados</b></td><td>Difusos, mal delimitados</td></tr>
<tr><td>Aspecto</td><td>Rojo brillante, inicio brusco con fiebre</td><td>Puede supurar/abscedarse</td></tr>
<tr><td>Sitio</td><td>MMII (puerta: intertrigo/tiña) y cara</td><td>MMII</td></tr></table>`],
[1,1,"Tratamiento antibiótico de erisipela y celulitis.",
`<b>Erisipela</b>: <span class="d">amoxicilina 1 g c/8 h</span> o penicilina (EV si grave).<br>
<b>Celulitis</b>: <span class="d">cefalexina 500 mg–1 g c/6 h</span> o amoxi-clavulánico, 5–7 días (hasta 10–14).<br>
Purulenta/sospecha de SAMR comunitario: TMP-SMX o clindamicina. Internación: cefazolina/cefalotina EV ± clinda/vanco. Alérgicos: clindamicina.<br>
Medidas: elevar el miembro, tratar la puerta de entrada (tiña pedis).`],
[2,0,"Signos de alarma de fascitis necrotizante.",
`<b>Dolor desproporcionado</b> a lo que se ve, ampollas hemorrágicas, <b>crepitación</b>, anestesia cutánea, necrosis, progresión rápida, toxicidad sistémica/shock, CPK ↑.<br>
Conducta: <span class="no">cirugía urgente</span> (desbridamiento) + ATB amplio (pip-tazo o carbapenem + <b>clindamicina</b> por toxinas + vancomicina).`],
[1,0,"Forúnculo vs ántrax: definición y tratamiento.",
`<b>Forúnculo</b>: infección profunda de un folículo pilosebáceo por <b>S. aureus</b>; nódulo doloroso con centro necrótico ("clavo").<br>
<b>Ántrax (carbunco)</b>: conglomerado de forúnculos con múltiples bocas, en piel gruesa (nuca, espalda), más en diabéticos, con fiebre.<br>
Tto: calor local, <b>drenaje</b> si fluctúa; ATB (cefalexina o TMP-SMX) si ántrax, celulitis, fiebre, inmunodeprimido o localización centrofacial (riesgo de trombosis del seno cavernoso).`],
[2,0,"Pie diabético infectado: gérmenes y tratamiento según gravedad.",
`<b>Leve</b> (celulitis &lt;2 cm, superficial): S. aureus y estreptococos → cefalexina, amoxi-clav, clindamicina, TMP-SMX.<br>
<b>Moderada/grave</b> (profunda, absceso, &gt;2 cm, sistémica) o crónica: <b>polimicrobiana</b> (gram −, anaerobios; Pseudomonas si maceración) → AMS, pip-tazo o carbapenem ± vancomicina.<br>
Cultivo de <b>tejido profundo</b> (no hisopado). Desbridamiento, descarga, evaluar isquemia, control glucémico.`],
[2,0,"¿Cómo se diagnostica la osteomielitis en el pie diabético?",
`Sospecha: úlcera profunda o de larga evolución, "dedo en salchicha", <b>probe-to-bone positivo</b> (se toca hueso con estilete), VSG &gt;70.<br>
Rx (normal las primeras 2 semanas) → <b>RM</b> (la más sensible) → <b>biopsia ósea</b> con cultivo (gold standard).<br>
Tto: ~6 semanas de ATB o resección quirúrgica del hueso.`],
[3,0,"Caso de mesa: paciente diabético de 50 años con dolor y enrojecimiento en una pierna. ¿Qué pensás y qué hacés?",
`Diferencial: <b>celulitis/erisipela</b> vs <b>TVP</b> (descartar con eco-Doppler si duda) vs fascitis necrotizante (signos de alarma) vs dermatitis por estasis, gota, quiste de Baker roto.<br>
Buscar puerta de entrada (interdigital, úlcera), fiebre, linfangitis, glucemia. Marcar el borde para seguir la evolución. ATB según gravedad; internar si sistémico o mala evolución.`]
]);

add("sif", [
[1,1,"Ante una lesión en el pene, ¿qué preguntás sobre conductas sexuales de riesgo?",
`Número de parejas y parejas nuevas, uso de <b>preservativo</b>, prácticas (vaginal, anal, oral), HSH, trabajo sexual o pago por sexo, ITS previas, estado de HIV (propio y de parejas), consumo de drogas, síntomas en la pareja, tiempo desde la última exposición.<br>
Y de la lesión: tiempo, dolor, número, secreción, adenopatías, rash.`],
[1,1,"Fases de la sífilis y su clínica.",
`<b>Primaria</b> (~3 semanas): <b>chancro</b>: úlcera única, <b>indolora</b>, bordes indurados, fondo limpio + adenopatía regional indolora; cura sola en 3–6 semanas.<br>
<b>Secundaria</b> (6 sem–6 meses): diseminación: <b>sifílides</b> (roséola, pápulas en <b>palmas y plantas</b> con collarete), <b>condiloma plano</b>, placas mucosas, alopecia "apolillada", adenopatías generalizadas, fiebre.<br>
<b>Latente</b>: asintomática, serología + (temprana &lt;1 año / tardía &gt;1 año).<br>
<b>Terciaria</b>: gomas, aortitis (aneurisma de aorta ascendente), neurosífilis (tabes dorsal, parálisis general, pupila de Argyll Robertson). La neurosífilis puede aparecer en cualquier etapa.`],
[1,1,"Pruebas diagnósticas de sífilis: directas, no treponémicas y treponémicas.",
`<b>Directas</b>: <b>microscopía de campo oscuro</b> del exudado del chancro o condiloma (treponemas móviles); PCR.<br>
<b>No treponémicas</b> (VDRL, RPR): <b>cualitativa</b> (reactiva/no) y <b>cuantitativa</b> (títulos por diluciones) → actividad y <b>seguimiento</b> (se negativizan con el tratamiento).<br>
<b>Treponémicas</b> (<b>FTA-abs</b>, TPHA, EIA): confirman; quedan <b>positivas de por vida</b> ("cicatriz serológica") → no sirven para seguimiento.`],
[2,1,"Interpretación de combinaciones de VDRL y FTA-abs.",
`<table class="t"><tr><th>VDRL</th><th>FTA-abs</th><th>Interpretación</th></tr>
<tr><td class="no">+</td><td class="no">+</td><td>Sífilis (activa, o tratada recientemente → ver títulos)</td></tr>
<tr><td class="no">+</td><td class="ok">−</td><td><b>Falso positivo</b> biológico de la VDRL</td></tr>
<tr><td class="ok">−</td><td class="no">+</td><td>Sífilis tratada (cicatriz), muy precoz o tardía</td></tr>
<tr><td class="ok">−</td><td class="ok">−</td><td>No sífilis (o período de ventana: repetir en 2–4 semanas)</td></tr></table>
Respuesta al tto: ↓ de <b>4 veces (2 diluciones)</b> del título de VDRL a los 6–12 meses.`],
[2,1,"Causas de falso positivo de VDRL y fenómeno de prozona.",
`<b>Falso +</b> (anticuerpos anticardiolipina): <b>embarazo</b>, <b>LES/SAF</b>, HIV, hepatitis, mononucleosis, usuarios de drogas EV, vejez, vacunas recientes, malaria, lepra, otras infecciones. Suelen ser títulos bajos.<br>
<b>Prozona</b>: <span class="no">falso negativo</span> de la VDRL por exceso de anticuerpos (sífilis secundaria, títulos altísimos) → pedir que diluyan el suero.`],
[1,1,"Tratamiento de la sífilis con dosis.",
`<b>Temprana</b> (primaria, secundaria, latente &lt;1 año): <span class="d">penicilina G benzatínica 2.400.000 UI IM, dosis única</span>.<br>
<b>Latente tardía/desconocida, terciaria no neurológica</b>: <span class="d">2.400.000 UI IM semanal × 3 semanas</span>.<br>
<b>Neurosífilis/ocular/ótica</b>: <span class="d">penicilina G sódica 18–24 millones UI/día EV × 10–14 días</span>.<br>
Alergia (no embarazada): doxiciclina 100 mg c/12 h × 14 días (28 si tardía). <b>Embarazo: desensibilizar y dar penicilina</b> (única que trata al feto).<br>
Tratar a las parejas, testear HIV y otras ITS, notificar.`],
[2,1,"¿Qué es la reacción de Jarisch-Herxheimer?",
`Fiebre, escalofríos, cefalea, mialgias y exacerbación transitoria de las lesiones en las <b>primeras 24 h</b> del tratamiento, por la liberación de antígenos y citoquinas al morir los treponemas (más en sífilis secundaria).<br>
Es <b>autolimitada</b>, se trata con antitérmicos y <span class="ok">no es alergia</span> (no suspender la penicilina). En embarazadas puede desencadenar contracciones.`],
[2,0,"Sífilis secundaria: lesiones típicas.",
`<b>Roséola sifilítica</b>: máculas rosadas en tronco (primera manifestación).<br>
<b>Sifílides papulosas</b> en <b>palmas y plantas</b> con collarete de descamación periférica (de Biett).<br>
<b>Condiloma plano</b>: pápulas húmedas, aplanadas, en pliegues y zona genital/perianal — <b>muy contagiosas</b> (diferencial con condiloma acuminado por HPV, verrugoso).<br>
Placas mucosas, alopecia en claros, adenopatías, lesiones de comisuras.`],
[2,1,"Diagnóstico diferencial de úlcera genital: sífilis, herpes y chancro blando.",
`<table class="t"><tr><th></th><th>Sífilis</th><th>Herpes</th><th>Chancro blando</th></tr>
<tr><td>Nº</td><td>Única</td><td>Múltiples (vesículas agrupadas)</td><td>Múltiples</td></tr>
<tr><td>Dolor</td><td class="ok">Indolora</td><td class="no">Dolorosa</td><td class="no">Dolorosa</td></tr>
<tr><td>Base/bordes</td><td>Limpia, <b>indurada</b></td><td>Superficial, eritematosa</td><td>Sucia/purulenta, bordes blandos socavados</td></tr>
<tr><td>Adenopatía</td><td>Indolora, bilateral</td><td>Dolorosa</td><td>Dolorosa, <b>supurada</b> (bubón)</td></tr>
<tr><td>Germen / tto</td><td>T. pallidum / penicilina</td><td>HSV / aciclovir</td><td>H. ducreyi / azitromicina 1 g o ceftriaxona</td></tr></table>
Otros: linfogranuloma venéreo (C. trachomatis L1–L3: adenopatía inguinal con fístulas, doxiciclina 21 días), donovanosis.`],
[1,0,"Uretritis: gonocócica vs no gonocócica.",
`<b>Gonocócica</b> (N. gonorrhoeae): secreción purulenta abundante, disuria, incubación 2–5 días → <span class="d">ceftriaxona 500 mg IM dosis única</span>.<br>
<b>No gonocócica</b> (C. trachomatis, Mycoplasma genitalium): secreción mucosa escasa → <span class="d">doxiciclina 100 mg c/12 h × 7 días</span>.<br>
Empíricamente se cubren ambas. Tratar parejas, testear HIV/sífilis/hepatitis.`],
[3,0,"Caso de mesa: paciente de 25 años con una lesión indolora en el pene de una semana de evolución. ¿Qué hacés?",
`Sospecha de <b>chancro sifilítico</b>. Anamnesis de conductas de riesgo, examen (úlcera única indurada, adenopatía inguinal indolora).<br>
Estudios: <b>campo oscuro</b> del exudado, VDRL cuantitativa + FTA-abs (la VDRL puede ser negativa en el chancro temprano), HIV, hepatitis B/C.<br>
Tto: penicilina G benzatínica 2.400.000 UI IM dosis única + tratar a las parejas. Seguimiento con VDRL a los 3, 6 y 12 meses.`]
]);

add("end", [
[1,0,"Dengue: transmisión, clínica y fases.",
`Flavivirus (4 serotipos), transmitido por el mosquito <b>Aedes aegypti</b>.<br>
Fiebre alta brusca, <b>cefalea retroocular</b>, mialgias y artralgias intensas, exantema, náuseas; lab: leucopenia y plaquetopenia.<br>
Fases: <b>febril</b> (2–7 días) → <b>crítica</b> (en la defervescencia, días 3–7: fuga plasmática, riesgo de shock) → recuperación.`],
[1,0,"Dengue: signos de alarma.",
`Dolor abdominal intenso y continuo · vómitos persistentes · <b>acumulación de líquidos</b> (ascitis, derrame) · sangrado de mucosas · letargo/irritabilidad · hepatomegalia &gt;2 cm · hipotensión postural · <b>↑ del hematocrito con ↓ rápida de plaquetas</b>.`],
[1,0,"Dengue: ¿cuándo internar y cómo hidratar?",
`<b>Grupo A</b> (sin signos de alarma, tolera VO): ambulatorio, <b>hidratación oral abundante</b> (sales, agua, jugos), <b>paracetamol</b> (<span class="no">NO AINE ni aspirina</span>, ni inyecciones IM), control diario.<br>
<b>Grupo B</b> (signos de alarma o condiciones especiales: embarazo, extremos de edad, comorbilidades, riesgo social) → <b>internar</b>, cristaloides <span class="d">10 ml/kg/h la 1ª hora</span> y reevaluar.<br>
<b>Grupo C</b> (shock, sangrado grave, daño de órgano) → <span class="d">20 ml/kg en 15–30 min</span>, UTI.
<div class="warn">En la mesa piden "internar con &lt;50.000 plaquetas": es el corte que relatan los alumnos; la clasificación OPS se basa en signos de alarma. Decí ambos.</div>`],
[1,0,"Hantavirus: transmisión, clínica y prevención.",
`Reservorio: roedor <b>colilargo</b> (Oligoryzomys); inhalación de aerosoles de excretas en lugares cerrados; el virus Andes (sur argentino) tiene transmisión interhumana.<br>
Pródromo febril (fiebre, mialgias, cefalea, síntomas GI) → <b>síndrome cardiopulmonar</b>: edema pulmonar no cardiogénico y shock. Lab: plaquetopenia, hemoconcentración, leucocitosis con inmunoblastos.<br>
Tto: sostén en UTI (no hay antiviral). Prevención: ventilar 30 min antes de entrar, <b>humedecer con lavandina y no barrer en seco</b>.`],
[1,0,"Fiebre hemorrágica argentina: agente, epidemiología, clínica y tratamiento.",
`Virus <b>Junín</b> (arenavirus), reservorio el ratón maicero (<b>Calomys musculinus</b>); pampa húmeda (Bs As, Santa Fe, Córdoba, La Pampa); <b>trabajadores rurales</b> en cosecha.<br>
Clínica: fiebre, astenia, cefalea, mialgias, inyección conjuntival, petequias, <b>gingivorragia</b>; lab: <b>leucopenia</b> (&lt;4000) y <b>plaquetopenia</b> (&lt;100.000), proteinuria.<br>
Tto: <b>plasma inmune de convaleciente</b> en los primeros 8 días → mortalidad de 15–30 % a &lt;1 %.<br>
Prevención: <b>vacuna Candid#1</b> (≥15 años en zona endémica; no en embarazo ni inmunodeprimidos).`],
[1,0,"Leptospirosis: transmisión, clínica y tratamiento.",
`Espiroqueta eliminada en la orina de roedores, perros, ganado; contacto con agua o barro contaminado (inundaciones, trabajo rural, cloacas).<br>
Fiebre, cefalea, <b>mialgias en pantorrillas</b>, <b>sufusión conjuntival</b>. Forma grave (<b>Weil</b>): ictericia + IRA + hemorragias (pulmonar).<br>
Tto: leve <span class="d">doxiciclina 100 mg c/12 h</span>; grave <span class="d">penicilina G EV</span> o ceftriaxona.`],
[1,0,"Brucelosis: agente, transmisión, clínica, diagnóstico y tratamiento.",
`<b>Brucella</b> (cocobacilo gram −, <b>intracelular</b>): vacas, cabras, cerdos, perros. Contagio por contacto con animales/placentas/abortos, <b>lácteos no pasteurizados</b>, inhalación (laboratorio).<br>
Clínica: <b>fiebre ondulante</b>, sudoración profusa, artralgias, <b>sacroileítis/espondilitis</b>, orquiepididimitis, hepatoesplenomegalia.<br>
Dx: <b>hemocultivo</b> (avisar al laboratorio: incubación prolongada y riesgo biológico), mielocultivo, serología (Rosa de Bengala, Wright, 2-ME).<br>
Tto: <span class="d">doxiciclina 100 mg c/12 h + rifampicina 600–900 mg/día × 6 semanas</span> (combinado por ser intracelular y recaer).`],
[2,0,"Brucelosis: medidas de prevención según la ocupación.",
`Ocupaciones de riesgo: veterinarios, tamberos, carniceros, trabajadores de frigoríficos, rurales, laboratoristas.<br>
Medidas: <b>pasteurización</b> de lácteos, guantes, antiparras y barbijo al asistir partos/abortos animales, manejo seguro de placentas, <b>vacunación del ganado</b> y eliminación de animales infectados, bioseguridad en el laboratorio.`],
[3,0,"Caso de mesa: trabajador rural con gingivorragia, leucopenia y plaquetas de 80.000. ¿Qué pensás?",
`<b>Fiebre hemorrágica argentina</b> (zona endémica + trabajador rural + leucopenia + plaquetopenia + sangrado de mucosas). Diferenciales: dengue, leptospirosis, hantavirus, sepsis.<br>
Conducta: internar, aislamiento, notificar, <b>plasma inmune</b> si &lt;8 días de evolución.`],
[3,0,"Caso de mesa: albañil con fiebre, cefalea y gingivorragia. ¿Cuál es tu diferencial?",
`<b>Dengue</b> (zona/época de Aedes, cefalea retroocular, plaquetopenia), <b>leptospirosis</b> (contacto con agua/barro, mialgias de pantorrillas, sufusión conjuntival), <b>FHA</b> (zona rural endémica), hantavirus, sepsis, leucemia aguda.<br>
Pedir hemograma con plaquetas, hematocrito, hepatograma, función renal, coagulación, serologías/NS1.`]
]);

add("sep", [
[1,0,"Definición de sepsis y shock séptico (Sepsis-3).",
`<b>Sepsis</b>: disfunción orgánica potencialmente mortal causada por una respuesta desregulada del huésped a la infección = ↑ <b>SOFA ≥2</b> puntos.<br>
<b>Shock séptico</b>: requiere vasopresores para PAM ≥65 mmHg <b>y</b> lactato &gt;2 mmol/l pese a reanimación adecuada.<br>
<b>qSOFA</b> (screening, ≥2): FR ≥22, alteración del sensorio, PAS ≤100.`],
[1,0,"Clínica y laboratorio de la sepsis.",
`Fiebre o hipotermia, taquicardia, taquipnea, hipotensión, <b>oliguria</b>, confusión, piel moteada, relleno capilar lento.<br>
Lab: <b>lactato</b>, hemocultivos ×2, leucocitosis o leucopenia, plaquetopenia, creatinina, bilirrubina, coagulación, gases, PCR/procalcitonina.`],
[2,0,"Manejo inicial de la sepsis (primera hora).",
`1) Medir <b>lactato</b><br>2) <b>Hemocultivos</b> antes del ATB<br>3) <b>ATB de amplio espectro en &lt;1 h</b><br>4) <span class="d">Cristaloides 30 ml/kg</span> si hipotensión o lactato ≥4<br>5) <b>Noradrenalina</b> si PAM &lt;65 pese a fluidos<br>+ <b>control del foco</b> (drenar abscesos, retirar catéteres, desobstruir vía urinaria).`]
]);

add("mono", [
[1,0,"Mononucleosis infecciosa: agente y clínica.",
`Virus de <b>Epstein-Barr</b>, adolescentes y adultos jóvenes ("enfermedad del beso").<br>
Tríada: <b>fiebre + faringoamigdalitis exudativa + adenopatías</b> (cervicales posteriores o generalizadas). Además: <b>esplenomegalia</b>, hepatomegalia, ↑ transaminasas, edema palpebral, astenia prolongada; <b>rash si recibe amoxicilina/ampicilina</b>.`],
[1,0,"Diagnóstico de la mononucleosis.",
`Hemograma: <b>linfocitosis con linfocitos atípicos</b> (&gt;10 %, células de Downey = linfocitos T CD8 reactivos).<br>
<b>Monotest</b> (anticuerpos heterófilos/Paul-Bunnell): falsos negativos en la 1ª semana y en niños.<br>
Serología: <b>IgM anti-VCA</b> (infección aguda).`],
[2,0,"Tratamiento y complicaciones de la mononucleosis.",
`Tto: <b>sostén</b> (reposo, paracetamol). Evitar <b>deportes de contacto 3–4 semanas</b> (riesgo de rotura esplénica). Corticoides solo si obstrucción de la vía aérea, anemia hemolítica o plaquetopenia grave.<br>
Complicaciones: rotura esplénica, obstrucción de vía aérea, anemia hemolítica (crioaglutininas anti-i), plaquetopenia, hepatitis, Guillain-Barré; asociación con linfoma de Burkitt, Hodgkin y carcinoma nasofaríngeo.`],
[3,0,"Caso de mesa: camionero con fiebre y adenopatías generalizadas. ¿Cuál es tu diferencial?",
`Infecciosas: <b>mononucleosis</b> (EBV), CMV, <b>HIV agudo</b> (síndrome retroviral; conducta de riesgo), <b>sífilis secundaria</b>, toxoplasmosis, TBC, brucelosis.<br>
Neoplásicas: <b>linfoma</b>, leucemia. Autoinmunes: LES. Fármacos.<br>
Pedir: hemograma con frotis, monotest/serología EBV, HIV, VDRL, toxo, hepatograma, LDH, Rx tórax; biopsia si persiste.`]
]);

add("dermo", [
[1,0,"Escabiosis: agente, ciclo y contagio.",
`<b>Sarcoptes scabiei var. hominis</b>. La hembra excava <b>surcos</b> en la capa córnea y pone huevos; ciclo huevo → larva → ninfa → adulto en <b>~10–15 días</b>.<br>
Contagio por <b>contacto directo prolongado piel con piel</b> (convivientes, sexual) y menos por ropa.`],
[1,0,"Escabiosis: clínica y diagnóstico.",
`<b>Prurito intenso, nocturno</b>, con convivientes afectados.<br>
Lesiones: surcos acarinos, pápulas, vesículas perladas en <b>espacios interdigitales</b>, muñecas, axilas, cintura, ombligo, areolas, glúteos y <b>genitales</b> (nódulos en pene/escroto). En adultos respeta cara y cuero cabelludo.<br>
Sarna costrosa (noruega) en inmunodeprimidos (muy contagiosa).<br>
Dx clínico ± raspado (ácaro, huevos) o dermatoscopia.`],
[2,0,"Escabiosis: tratamiento y por qué se repite la dosis.",
`• <span class="d">Permetrina 5 % crema</span> de cuello hacia abajo, dejar 8–12 h, <b>repetir a los 7 días</b>.<br>
• <span class="d">Ivermectina 200 µg/kg VO</span> dosis única, <b>repetir a los 7–14 días</b> (no en embarazo ni niños &lt;15 kg).<br>
Se repite porque <b>no matan los huevos</b>: la 2ª dosis elimina las larvas que nacieron.<br>
Tratar a <b>todos los convivientes a la vez</b>, lavar ropa a &gt;60 °C o guardarla en bolsa 72 h. El prurito puede durar 2–4 semanas (no es fracaso).`],
[2,0,"Pénfigo vulgar vs penfigoide ampolloso.",
`<table class="t"><tr><th></th><th>Pénfigo vulgar</th><th>Penfigoide ampolloso</th></tr>
<tr><td>Nivel</td><td><b>Intraepidérmica</b> (acantólisis)</td><td><b>Subepidérmica</b></td></tr>
<tr><td>Anticuerpo</td><td>Anti-desmogleína 3 (±1)</td><td>Anti-BP180/BP230</td></tr>
<tr><td>Ampollas</td><td><b>Flácidas</b>, erosiones</td><td><b>Tensas</b>, sobre piel urticariforme, prurito</td></tr>
<tr><td>Nikolsky</td><td class="no">+</td><td class="ok">−</td></tr>
<tr><td>Mucosas</td><td>Casi siempre (oral)</td><td>Raras</td></tr>
<tr><td>Edad</td><td>40–60</td><td>Ancianos</td></tr>
<tr><td>Tto</td><td>Corticoides sistémicos + rituximab</td><td>Corticoides tópicos potentes</td></tr></table>`],
[1,0,"¿Qué es el prurigo y qué causas sistémicas tiene?",
`Pápulas/nódulos muy pruriginosos y excoriados. Agudo (estrófulo): picaduras de insectos, en niños. <b>Prurigo nodular crónico</b>: asociado a enfermedades sistémicas → <b>IRC</b>, colestasis, HIV, linfoma, ferropenia, dermatitis atópica, causas psicógenas. Buscar la causa.`],
[2,0,"Farmacodermias: tipos principales y fármacos asociados.",
`<b>Exantema morbiliforme</b> (el más frecuente, 4–14 días): betalactámicos, sulfas, anticonvulsivantes, alopurinol.<br>
<b>Urticaria/angioedema</b> (minutos-horas): betalactámicos, AINE, IECA (angioedema).<br>
<b>Eritema pigmentado fijo</b>: placa que reaparece en el mismo sitio (AINE, sulfas).<br>
<b>DRESS</b> (2–8 semanas): rash + fiebre + <b>eosinofilia</b> + compromiso hepático/renal (anticonvulsivantes, alopurinol, sulfas).<br>
<b>SJS/NET</b> (1–4 semanas): despegamiento epidérmico (&lt;10 % SJS, &gt;30 % NET), mucosas, Nikolsky + (alopurinol, cotrimoxazol, carbamazepina, lamotrigina, nevirapina) → <span class="no">suspender el fármaco, unidad de quemados</span>.`],
[1,0,"Herpes zóster: fisiopatología, clínica y tratamiento.",
`Reactivación del VZV latente en ganglios sensitivos. Dolor/ardor prodrómico → <b>vesículas agrupadas sobre base eritematosa en un dermatoma, unilateral</b>, sin cruzar la línea media (torácico el más frecuente → simula dolor torácico).<br>
Oftálmico (V1, signo de Hutchinson en punta de nariz) → oftalmología.<br>
Tto: <span class="d">valaciclovir 1 g c/8 h</span> o <span class="d">aciclovir 800 mg 5 veces/día</span> × 7 días, idealmente &lt;72 h. Complicación: <b>neuralgia posherpética</b> (gabapentina, pregabalina, amitriptilina). Vacuna recombinante ≥50 años.`]
]);

add("tep", [
[1,1,"Factores de riesgo de enfermedad tromboembólica venosa.",
`Tríada de <b>Virchow</b>: estasis + lesión endotelial + hipercoagulabilidad.<br>
• <b>Cirugía mayor</b>, sobre todo <b>ortopédica de cadera/rodilla</b>; trauma<br>
• <b>Inmovilización/reposo</b>, viajes largos<br>
• <b>Cáncer</b> activo y quimioterapia<br>
• <b>Embarazo y puerperio</b>, ACO/terapia hormonal con estrógenos<br>
• TVP/TEP previa, edad, obesidad, IC, catéter central, síndrome nefrótico, EII<br>
• <b>Trombofilias</b>: hereditarias (factor V Leiden — la más frecuente, protrombina G20210A, déficit de proteína C, S, antitrombina) y adquiridas (<b>SAF</b>).`],
[1,0,"Clínica de la TVP y escore de Wells para TVP.",
`Pierna <b>edematizada y dolorosa unilateral</b> (diferencia de circunferencia &gt;3 cm), calor, eritema, empastamiento de pantorrilla, venas superficiales colaterales (Homans: poco útil).<br>
Wells: cáncer activo, parálisis/yeso, encamado &gt;3 días o cirugía &lt;12 semanas, dolor en trayecto venoso, edema de todo el miembro, pantorrilla &gt;3 cm, edema con fóvea, colaterales, TVP previa (+1 c/u); diagnóstico alternativo igual de probable (−2). <b>≥2 = probable</b>.`],
[1,1,"¿Cómo se diagnostica una TVP?",
`Probabilidad baja (Wells &lt;2) → <b>dímero D</b>: negativo descarta; positivo → eco-Doppler.<br>
Probabilidad alta → <b>eco-Doppler venoso</b> directo: <mark>vena no compresible</mark> = trombo.`],
[1,1,"Clínica del TEP.",
`<b>Disnea súbita</b> (síntoma más frecuente), <b>taquipnea</b> (signo más frecuente), <b>taquicardia</b>, dolor torácico pleurítico, tos, hemoptisis, <b>síncope</b> (TEP masivo), hipoxemia, ansiedad/sudoración; signos de TVP; si es grave: hipotensión, ingurgitación yugular, R2 aumentado.`],
[1,1,"Escore de Wells para TEP.",
`Signos clínicos de TVP <b>3</b> · TEP como diagnóstico más probable <b>3</b> · FC &gt;100 <b>1,5</b> · inmovilización ≥3 días o cirugía en las últimas 4 semanas <b>1,5</b> · TVP/TEP previos <b>1,5</b> · hemoptisis <b>1</b> · cáncer <b>1</b>.<br>
<b>≤4 = improbable</b> → dímero D · <b>&gt;4 = probable</b> → angio-TC.<br>
(Ginebra revisada: alternativa sin el ítem subjetivo; incluye edad &gt;65.)`],
[1,1,"Algoritmo diagnóstico del TEP en paciente estable.",
`<div class="flow"><span>Probabilidad clínica (Wells/Ginebra)</span>→<span>Baja/improbable → <b>dímero D</b> (corte ajustado por edad &gt;50: edad×10)</span>→<span>Negativo: <span class="ok">descarta</span> · Positivo: <b>angio-TC</b></span></div>
Alta/probable → <b>angio-TC directo</b> (sin dímero).<br>
Si no se puede angio-TC (IR, alergia, embarazo): <b>centellograma V/Q</b> o eco-Doppler de MMII (TVP + clínica = tratar).`],
[2,1,"¿Por qué el dímero D sirve para descartar pero no para confirmar TEP?",
`Es un producto de degradación de la fibrina: <b>muy sensible</b> (casi siempre ↑ si hay trombo) pero <b>poco específico</b> (↑ en cirugía, cáncer, embarazo, infección, inflamación, edad avanzada, IAM).<br>
→ Alto <b>valor predictivo negativo</b>: normal con probabilidad baja descarta. Elevado no confirma nada. <span class="no">No pedirlo en probabilidad alta</span> (un negativo no alcanza para descartar).`],
[1,1,"ECG, Rx de tórax y gases en el TEP.",
`<b>ECG</b>: taquicardia sinusal (lo más frecuente), <b>S1Q3T3</b> (McGinn-White, poco frecuente), BCRD nuevo, T negativas V1–V4 (sobrecarga de VD), eje a la derecha, FA. Sirve para descartar IAM.<br>
<b>Rx</b>: a menudo <b>normal</b> (disnea + Rx normal → pensar TEP). Signos: Westermark (oligohemia), <b>joroba de Hampton</b> (opacidad triangular periférica = infarto), Fleischner (arteria pulmonar dilatada), atelectasias, derrame pequeño.<br>
<b>Gases</b>: hipoxemia, hipocapnia, alcalosis respiratoria, ↑ gradiente A-a.`],
[2,0,"Estratificación de riesgo del TEP.",
`<span class="no">Alto riesgo (masivo)</span>: <b>shock o hipotensión</b> (PAS &lt;90 por ≥15 min o vasopresores) → reperfusión (trombólisis).<br>
<span class="warnc">Intermedio (submasivo)</span>: normotenso con <b>disfunción de VD</b> (eco/angio-TC: VD/VI &gt;1) y/o troponina ↑ → anticoagular, monitorizar; trombólisis de rescate si se descompensa.<br>
<span class="ok">Bajo</span>: sPESI 0 → considerar alta precoz.`],
[1,1,"Tratamiento del TEP/TVP: enoxaparina a dosis terapéutica y profiláctica.",
`<b>Anticoagular de inmediato</b> (aun antes de confirmar si la sospecha es alta).<br>
<b>Terapéutica</b>: <span class="d">enoxaparina 1 mg/kg SC c/12 h</span> (o 1,5 mg/kg/día). ClCr &lt;30: 1 mg/kg c/24 h.<br>
<b>Profiláctica</b>: <span class="d">enoxaparina 40 mg SC 1 vez/día</span> (ClCr &lt;30: 20–30 mg/día).<br>
<b>HNF</b> (bolo 80 UI/kg + 18 UI/kg/h ajustada por KPTT): de elección si inestable/candidato a trombólisis, IR grave o alto riesgo de sangrado (vida media corta, reversible con protamina).`],
[2,1,"¿Cómo se pasa de heparina a dicumarínicos?",
`Iniciar acenocumarol/warfarina el día 1 <b>superpuesto con la heparina</b> durante <b>≥5 días</b> y hasta lograr <b>RIN 2–3 en 2 controles</b> separados 24 h; recién ahí suspender la heparina.<br>
Por qué: el AVK tarda días en bajar los factores II y X y al principio cae primero la <b>proteína C</b> (vida media corta) → estado procoagulante transitorio (riesgo de necrosis cutánea).<br>
Alternativa: <b>DOAC</b> (rivaroxabán 15 mg c/12 h × 21 días → 20 mg/día; apixabán 10 mg c/12 h × 7 días → 5 mg c/12 h).`],
[1,1,"¿Cuánto tiempo se anticoagula un TEP/TVP?",
`• Provocado por un <b>factor transitorio</b> (cirugía, inmovilización): <b>3 meses</b>.<br>
• <b>No provocado</b> o factor persistente: ≥3 meses y considerar <b>indefinido</b> según riesgo de sangrado.<br>
• <b>Cáncer activo</b>: mientras dure el cáncer (≥6 meses; HBPM o DOAC).<br>
• <b>Recurrente</b>: indefinido.`],
[1,1,"¿Cómo se controla la anticoagulación? Rango terapéutico.",
`<b>HNF</b> → <b>KPTT</b>: 1,5–2,5 veces el control (o anti-Xa).<br>
<b>AVK</b> (acenocumarol, warfarina) → <b>TP/RIN</b>: objetivo <b>2–3</b> (2,5–3,5 en válvula mecánica mitral/alto riesgo).<br>
<b>HBPM</b> → no requiere control; anti-Xa en obesos, IR, embarazo.<br>
<b>DOAC</b> → no requieren monitoreo.<br>
Controlar plaquetas con heparina (TIH).`],
[2,1,"TEP con inestabilidad hemodinámica: trombólisis y contraindicaciones.",
`Indicada en TEP de <b>alto riesgo</b> (shock/hipotensión): <span class="d">alteplasa 100 mg EV en 2 h</span> (o tenecteplasa); hasta 14 días del inicio.<br>
<span class="no">Absolutas</span>: ACV hemorrágico o de origen desconocido previo · ACV isquémico en 6 meses · neoplasia del SNC · trauma mayor/cirugía/TEC en 3 semanas · diátesis hemorrágica · sangrado activo.<br>
Relativas: AIT en 6 meses, anticoagulación oral, embarazo/1ª semana posparto, punciones no compresibles, RCP traumática, HTA &gt;180, hepatopatía avanzada, úlcera activa.<br>
Si está contraindicada o falla: trombectomía por catéter o embolectomía quirúrgica.`],
[1,1,"Efectos adversos de la heparina.",
`• <b>Sangrado</b> (antídoto: <b>protamina</b>; revierte completo la HNF y ~60 % la HBPM)<br>
• <b>Trombocitopenia inducida por heparina</b> (TIH)<br>
• <b>Osteoporosis</b> (uso prolongado, sobre todo HNF)<br>
• Hiperpotasemia (inhibe la aldosterona), ↑ transaminasas, alopecia, reacciones locales.`],
[2,1,"Trombocitopenia inducida por heparina tipo II: mecanismo, clínica y conducta.",
`Anticuerpos IgG contra el complejo <b>factor plaquetario 4–heparina</b> → activan plaquetas → consumo y <span class="no">trombosis paradójicas</span> venosas y arteriales.<br>
Aparece a los <b>5–10 días</b> con ↓ <b>&gt;50 %</b> de las plaquetas (más con HNF). Escore 4T.<br>
Conducta: <b>suspender TODA heparina</b> (incluidos lavados de catéter), anticoagulante no heparínico (argatrobán, fondaparinux, DOAC), <span class="no">no transfundir plaquetas</span>, no AVK hasta plaquetas &gt;150.000.<br>
(Tipo I: leve, no inmune, días 1–4, benigna.)`],
[1,0,"Prevención de la enfermedad tromboembólica en internados.",
`Evaluar riesgo (Padua en clínicos, Caprini en quirúrgicos) y sangrado.<br>
<b>Mecánica</b>: deambulación precoz, medias de compresión graduada, compresión neumática intermitente.<br>
<b>Farmacológica</b>: <span class="d">enoxaparina 40 mg/día SC</span> o HNF 5000 UI c/8–12 h SC. Cirugía de cadera/rodilla: 10–35 días (HBPM, rivaroxabán, apixabán).`],
[3,0,"Caso de mesa: paciente de 80 años con disnea súbita, operado de cadera hace 2 días, con taquicardia, taquipnea, sudoración y palidez. ¿Qué hacés?",
`Probabilidad alta de <b>TEP</b>. Primero: ¿está <b>estable</b>? (PA, perfusión).<br>
• Inestable → eco a la cabecera (VD dilatado) → <b>trombólisis</b> (cirugía reciente = contraindicación relativa → considerar trombectomía) + HNF.<br>
• Estable → <b>anticoagular ya</b> (enoxaparina 1 mg/kg c/12 h, ajustada a función renal) y <b>angio-TC</b> (sin dímero, probabilidad alta); ECG, troponina, BNP, gases.`],
[3,0,"Caso de mesa: mujer embarazada con disnea. ¿Qué cambia si sospechás TEP?",
`El dímero D es menos útil (sube en el embarazo). Empezar por <b>eco-Doppler de MMII</b> (si hay TVP → tratar). Si no: Rx tórax → <b>centellograma V/Q</b> (si Rx normal) o angio-TC con dosis baja.<br>
Tratamiento: <b>HBPM</b> a dosis terapéutica ajustada a peso. <span class="no">AVK (teratogénicos) y DOAC contraindicados.</span> Planificar el parto (suspender HBPM 24 h antes de la anestesia neuroaxial).`],
[3,0,"Caso de mesa: mujer de 50 años con edema del miembro inferior derecho. ¿Y si fueran los dos miembros?",
`<b>Unilateral</b> → causa local: <b>TVP</b> (Wells + eco-Doppler), celulitis/erisipela, quiste de Baker roto, insuficiencia venosa asimétrica, linfedema, compresión pélvica (tumor, May-Thurner), trauma.<br>
<b>Bilateral</b> → causa <b>sistémica</b>: IC, cirrosis, síndrome nefrótico/IRC, hipoalbuminemia, hipotiroidismo, fármacos (amlodipina, AINE, corticoides); o insuficiencia venosa bilateral; TVP bilateral/cava (raro, pensar cáncer).`],
[3,0,"Caso de mesa: mujer de 56 años con dolor en la pantorrilla. ¿Qué diferenciales tenés?",
`<b>TVP</b> (FR, edema, Wells → Doppler), <b>quiste de Baker roto</b> (pseudotromboflebitis), desgarro muscular/hematoma, celulitis, tromboflebitis superficial, insuficiencia arterial (claudicación), radiculopatía, calambres/mialgias por estatinas.`]
]);

add("coa", [
[1,1,"Cascada de la coagulación: vías extrínseca, intrínseca y común.",
`<b>Extrínseca</b>: factor tisular + <b>VII</b> → activa X.<br>
<b>Intrínseca</b>: <b>XII → XI → IX</b> (+ VIII como cofactor) → activa X.<br>
<b>Común</b>: <b>X</b> (+ V) → protrombina (<b>II</b>) → <b>trombina</b> → fibrinógeno (<b>I</b>) → fibrina; <b>XIII</b> la estabiliza.<br>
Vit K dependientes: <b>II, VII, IX, X</b> + proteínas C y S.
<div class="fig">CASCADE_SVG</div>`],
[2,0,"¿Qué plantea el modelo celular de la coagulación?",
`La coagulación ocurre sobre superficies celulares en 3 fases:<br>
1) <b>Iniciación</b>: FT-VIIa en la célula lesionada genera poca trombina.<br>
2) <b>Amplificación</b>: esa trombina activa plaquetas y los factores V, VIII y XI.<br>
3) <b>Propagación</b>: sobre la plaqueta activada, los complejos tenasa (IXa-VIIIa) y protrombinasa (Xa-Va) generan una <mark>explosión de trombina</mark>.<br>
Explica por qué la hemofilia (déficit de VIII o IX) sangra aunque la vía extrínseca esté intacta.`],
[1,1,"¿Qué evalúan el TP y el KPTT? Valores normales.",
`<b>TP / RIN</b> (11–13 s; actividad 70–100 %; RIN 0,8–1,2): vía <b>extrínseca + común</b> (VII, X, V, II, fibrinógeno). Se prolonga con AVK, déficit de vit K, <b>hepatopatía</b>, CID.<br>
<b>KPTT</b> (~25–40 s): vía <b>intrínseca + común</b> (XII, XI, IX, VIII, X, V, II, I). Se prolonga con <b>HNF</b>, hemofilias A (VIII) y B (IX), von Willebrand, anticoagulante lúpico, CID.<br>
Fibrinógeno normal 200–400 mg/dl.`],
[2,0,"Interpretación de TP y KPTT alterados.",
`<table class="t"><tr><th>TP</th><th>KPTT</th><th>Pensar en</th></tr>
<tr><td class="no">↑</td><td>N</td><td>Déficit de <b>VII</b>: AVK inicial, déficit leve de vit K, hepatopatía inicial</td></tr>
<tr><td>N</td><td class="no">↑</td><td>VIII, IX, XI, XII: hemofilias, von Willebrand, <b>heparina</b>, anticoagulante lúpico</td></tr>
<tr><td class="no">↑</td><td class="no">↑</td><td>Vía común (X, V, II, I): hepatopatía grave, <b>CID</b>, sobredosis AVK, déficit grave de vit K</td></tr></table>
Prueba de mezcla: <b>corrige</b> = déficit de factor · <b>no corrige</b> = inhibidor.`],
[1,0,"Hemostasia primaria vs secundaria.",
`<b>Primaria</b>: vasoconstricción + <b>plaquetas</b>: adhesión al colágeno vía <b>factor de von Willebrand</b> (GpIb) → activación (ADP, TXA₂) → agregación (GpIIb/IIIa + fibrinógeno) → tapón plaquetario. Se evalúa con recuento de plaquetas (150.000–400.000), tiempo de sangría (2–8 min), PFA-100. Falla → <b>petequias, sangrado mucoso inmediato</b>.<br>
<b>Secundaria</b>: cascada → fibrina que consolida el tapón. Se evalúa con TP, KPTT, fibrinógeno. Falla → <b>hematomas profundos, hemartrosis, sangrado tardío</b>.`],
[1,0,"AAS y clopidogrel: mecanismo de acción.",
`<b>AAS</b>: acetila e inhibe <b>irreversiblemente la COX-1</b> plaquetaria → ↓ tromboxano A₂ → ↓ agregación durante <b>toda la vida de la plaqueta (7–10 días)</b>, porque la plaqueta no tiene núcleo y no resintetiza COX. Dosis antiagregante 75–325 mg (100 mg).<br>
<b>Clopidogrel</b>: profármaco (CYP2C19) que bloquea irreversiblemente el receptor <b>P2Y12 del ADP</b>.`],
[1,0,"Efectos adversos de la aspirina.",
`Sangrado GI/úlcera péptica, broncoespasmo (asma con poliposis nasal: enfermedad respiratoria exacerbada por AAS), hipersensibilidad, <b>síndrome de Reye</b> en niños con virosis, tinnitus (dosis altas), nefrotoxicidad. Interacción: el ibuprofeno compite por la COX-1 y reduce su efecto antiagregante.`],
[1,1,"Heparina: mecanismo de acción. HNF vs HBPM.",
`Se une a la <b>antitrombina</b> y acelera ~1000 veces su acción → inhibe <b>trombina (IIa) y Xa</b>.<br>
<b>HNF</b>: cadenas largas que "puentean" trombina y antitrombina → anti-IIa = anti-Xa; EV/SC; vida media corta; control con KPTT; más TIH y osteoporosis.<br>
<b>HBPM</b> (enoxaparina): cadenas cortas → actúa sobre todo <b>anti-Xa</b>; SC, dosis por peso, no requiere control, eliminación renal.<br>
Fondaparinux: pentasacárido, solo anti-Xa.`],
[1,1,"Acenocumarol/warfarina: mecanismo de acción.",
`Antagonistas de la vitamina K: inhiben la <b>vitamina K epóxido reductasa</b> → no se regenera la vit K activa → no hay <b>γ-carboxilación</b> de los factores <b>II, VII, IX, X</b> y proteínas C y S → factores no funcionales.<br>
Efecto anticoagulante pleno en <b>3–5 días</b> (vida media de los factores, la protrombina es la más larga). Control con <b>RIN</b>.`],
[2,1,"Interacciones de los dicumarínicos.",
`<span class="no">↑ RIN (más sangrado)</span>: amiodarona, macrólidos, fluconazol y azoles, metronidazol, <b>TMP-SMX</b>, quinolonas, omeprazol, paracetamol a dosis altas, alcohol agudo, hipertiroidismo. AAS/AINE: más sangrado sin cambiar el RIN.<br>
<span class="ok">↓ RIN (menos efecto)</span>: <b>rifampicina</b>, carbamazepina, fenitoína, barbitúricos, alimentos ricos en vit K (vegetales de hoja verde), alcohol crónico.<br>
Ante cualquier fármaco nuevo → controlar el RIN.`],
[1,0,"Efectos adversos de los dicumarínicos y su reversión.",
`<b>Sangrado</b> (el principal), <b>necrosis cutánea</b> (déficit de proteína C, al inicio sin heparina), <b>teratogenia</b> (embriopatía warfarínica: hipoplasia nasal, condrodisplasia punctata, semanas 6–12), síndrome del dedo púrpura, alopecia.<br>
Reversión: suspender + <b>vitamina K</b> (VO/EV); sangrado grave → <b>complejo protrombínico</b> (o plasma fresco).`],
[2,1,"Diferencias entre heparina y anticoagulantes orales.",
`<table class="t"><tr><th></th><th>Heparina</th><th>AVK (acenocumarol)</th><th>DOAC</th></tr>
<tr><td>Vía</td><td>EV/SC</td><td>Oral</td><td>Oral</td></tr>
<tr><td>Inicio</td><td>Inmediato</td><td>3–5 días</td><td>Horas</td></tr>
<tr><td>Mecanismo</td><td>Vía antitrombina</td><td>↓ factores vit K dependientes</td><td>Anti-Xa o anti-trombina directos</td></tr>
<tr><td>Control</td><td>KPTT (HNF)</td><td>RIN</td><td>No</td></tr>
<tr><td>Antídoto</td><td>Protamina</td><td>Vit K, complejo protrombínico</td><td>Idarucizumab / andexanet</td></tr>
<tr><td>Embarazo</td><td class="ok">Sí (HBPM)</td><td class="no">No</td><td class="no">No</td></tr>
<tr><td>EA típico</td><td>TIH, osteoporosis</td><td>Necrosis cutánea, interacciones</td><td>Menos HIC</td></tr></table>`],
[1,0,"DOAC: cuáles son, ventajas y contraindicaciones.",
`<b>Dabigatrán</b> (inhibidor directo de la trombina; antídoto idarucizumab). <b>Rivaroxabán, apixabán, edoxabán</b> (inhibidores directos del Xa; antídoto andexanet alfa).<br>
Ventajas: dosis fijas, sin controles, inicio rápido, menos interacciones, <b>menos hemorragia intracraneal</b>.<br>
<span class="no">Contraindicados</span>: válvula mecánica, estenosis mitral moderada-grave, SAF (sobre todo triple positivo), embarazo/lactancia, IR grave (ClCr &lt;15; dabigatrán &lt;30).`],
[2,1,"¿Por qué los anticoagulantes pueden producir osteoporosis y anemia?",
`<b>Osteoporosis</b>: la <b>heparina</b> en uso prolongado (sobre todo HNF) ↓ formación ósea y ↑ resorción osteoclástica → fracturas (embarazadas con tratamiento largo). Los AVK interfieren con proteínas óseas vit K dependientes (osteocalcina).<br>
<b>Anemia</b>: por <b>sangrado</b> crónico u oculto (GI, menstrual) → anemia <b>ferropénica</b>. Un anticoagulado con anemia → buscar sangrado (y lesión subyacente, ej. cáncer de colon).`]
]);

add("ane", [
[1,0,"Definición de anemia (OMS).",
`Hemoglobina <b>&lt;13 g/dl en hombres</b>, <b>&lt;12 g/dl en mujeres</b> no embarazadas, &lt;11 g/dl en embarazadas.`],
[1,1,"Clasificación morfológica de las anemias con ejemplos.",
`<b>Microcítica</b> (VCM &lt;80 fl): <b>ferropénica</b>, <b>talasemia</b>, enfermedad crónica (a veces), sideroblástica, plomo.<br>
<b>Normocítica</b> (80–100): <b>enfermedad crónica</b>, IRC (↓ EPO), hemorragia aguda, hemólisis, aplasia, infiltración medular, mixta.<br>
<b>Macrocítica</b> (&gt;100): <b>megaloblástica</b> (B12, folato, fármacos: metotrexato, hidroxiurea) y no megaloblástica (alcohol, hepatopatía, hipotiroidismo, reticulocitosis, SMD).
<div class="fig">ANEMIA_SVG</div>`],
[1,1,"Anemia regenerativa vs arregenerativa: definición y ejemplos.",
`Se define por los <b>reticulocitos</b> (normal 0,5–2 %; corregir por Hto: IR = % ret × Hto/45; índice de producción &gt;2–3 = regenerativa).<br>
<b>Regenerativa</b> (médula responde): <b>hemólisis</b>, <b>hemorragia aguda</b> (tras 3–5 días), respuesta al tratamiento.<br>
<b>Arregenerativa</b> (falla de producción): carenciales (Fe, B12, folato), enfermedad crónica, IRC, aplasia, infiltración medular, SMD.`],
[1,0,"Síndrome anémico: síntomas y signos.",
`Astenia, fatiga, disnea de esfuerzo, palpitaciones, cefalea, mareos, acúfenos, irritabilidad, ↓ concentración; palidez cutáneo-mucosa, taquicardia, soplo sistólico funcional.<br>
Propios de ferropenia: <b>pica</b> (pagofagia: comer hielo), coiloniquia (uñas en cuchara), queilitis angular, glositis, caída del cabello, piernas inquietas.`],
[2,1,"Anamnesis de un síndrome anémico en una mujer joven: ¿qué preguntás?",
`<b>Pérdidas</b>: menstruaciones (duración, cantidad, toallas/día, coágulos — <b>metrorragia/menorragia</b>), embarazos, parto, lactancia, sangrado digestivo (melena), donaciones.<br>
<b>Dieta</b>: <b>vegana/vegetariana</b> (hierro no hemo, B12), restrictiva.<br>
<b>Malabsorción</b>: <b>celiaquía</b> (diarrea, distensión, antecedentes autoinmunes), cirugía bariátrica, gastritis, IBP.<br>
Fármacos (AINE), enfermedades crónicas/autoinmunes (LES), ictericia/coluria (hemólisis), AF (talasemia), síntomas B.`],
[1,1,"Anemia ferropénica: causas.",
`• <b>Pérdidas</b>: menstruales (la causa más frecuente en la mujer fértil); <b>digestivas</b> en hombres y posmenopáusicas → <span class="no">descartar cáncer de colon</span><br>
• ↑ requerimientos: embarazo, lactancia, crecimiento<br>
• ↓ aporte: dieta<br>
• ↓ absorción: <b>celiaquía</b>, gastrectomía/bariátrica, H. pylori, gastritis atrófica, IBP`],
[1,1,"Perfil de hierro: ferropénica vs enfermedad crónica vs talasemia.",
`<table class="t"><tr><th></th><th>Ferropénica</th><th>Enf. crónica</th><th>Talasemia menor</th></tr>
<tr><td>VCM</td><td>↓</td><td>N o ↓ leve</td><td>↓↓ (desproporcionado a la anemia)</td></tr>
<tr><td>Hierro sérico</td><td>↓</td><td>↓</td><td>N</td></tr>
<tr><td><b>Ferritina</b></td><td class="no">↓ (&lt;15–30)</td><td class="ok">N o ↑</td><td>N</td></tr>
<tr><td>Transferrina/TIBC</td><td>↑</td><td>N o ↓</td><td>N</td></tr>
<tr><td>Saturación</td><td>↓ (&lt;16–20 %)</td><td>↓ o N</td><td>N</td></tr>
<tr><td>RDW</td><td>↑</td><td>N</td><td>N</td></tr>
<tr><td>GR</td><td>↓</td><td>↓</td><td>N o ↑ (&gt;5 M)</td></tr></table>
<div class="pearl">La ferritina es reactante de fase aguda: con inflamación, &lt;100 ng/ml ya sugiere ferropenia asociada.</div>`],
[2,0,"¿Por qué la inflamación produce anemia (enfermedad crónica)?",
`La IL-6 ↑ la <b>hepcidina</b> hepática → la hepcidina degrada la <b>ferroportina</b> → el hierro queda <b>secuestrado en macrófagos</b> y ↓ absorción intestinal → "ferropenia funcional" con depósitos llenos. Además ↓ EPO y menor respuesta medular.<br>
Por eso: hierro sérico bajo con <b>ferritina normal o alta</b>.`],
[2,0,"¿Cómo diferenciás talasemia menor de ferropenia?",
`Talasemia: microcitosis marcada con anemia leve o ausente, <b>GR normales o ↑</b>, <b>índice de Mentzer (VCM/GR) &lt;13</b> (ferropenia &gt;13), perfil de hierro y RDW normales, frotis con <b>dianocitos</b> y punteado basófilo.<br>
Confirmar: <b>electroforesis de Hb → HbA2 &gt;3,5 %</b> (β-talasemia). α-talasemia: HbA2 normal (estudio genético).<br>
<span class="no">No dar hierro</span> (riesgo de sobrecarga).`],
[1,1,"Tratamiento de la anemia ferropénica.",
`<b>Corregir la causa</b> + hierro oral: <span class="d">sulfato ferroso ~65 mg de Fe elemental 1 vez al día o en días alternos</span>, en ayunas o con vitamina C; evitar té, café, lácteos, antiácidos. EA: GI (constipación, epigastralgia), heces negras.<br>
Respuesta: <b>reticulocitos ↑ a los 5–10 días</b>, Hb ↑ ~2 g/dl en 3–4 semanas. Continuar <b>3–6 meses</b> después de normalizar la Hb (repletar depósitos, ferritina &gt;50).<br>
<b>Hierro EV</b>: intolerancia/falla oral, malabsorción (celiaquía, bariátrica, EII), pérdidas mayores a la absorción, IRC, 2°–3° trimestre.<br>
Transfusión: inestabilidad o Hb &lt;7 (&lt;8 cardiópatas).`],
[1,1,"Anemia megaloblástica: fisiopatología y laboratorio.",
`Déficit de B12 o folato → falla en la síntesis de <b>ADN</b> (timidina) con maduración citoplasmática normal → <b>asincronía núcleo-citoplasma</b> → eritropoyesis ineficaz (los precursores mueren en la médula = hemólisis intramedular).<br>
Lab: <b>VCM &gt;100</b> (macroovalocitos), <b>neutrófilos hipersegmentados</b>, reticulocitos bajos, pancitopenia posible, <span class="no">LDH muy ↑ y bilirrubina indirecta ↑</span>. Ácido metilmalónico ↑ (solo B12), homocisteína ↑ (ambos).`],
[1,1,"¿Cómo se absorbe la vitamina B12?",
`1) En el estómago, el ácido y la pepsina la liberan de las proteínas de la carne → se une a la <b>haptocorrina</b> (proteína R salival).<br>
2) En el duodeno, las proteasas pancreáticas degradan la haptocorrina → la B12 se une al <b>factor intrínseco</b> (secretado por las <b>células parietales</b>).<br>
3) El complejo FI-B12 se absorbe en el <b>íleon terminal</b> (receptor cubilina).<br>
4) Viaja con transcobalamina II; depósitos hepáticos para <b>3–5 años</b>.<br>
→ Fallas en cualquier paso: dieta vegana, gastrectomía, gastritis atrófica, IBP/metformina, insuficiencia pancreática, enfermedad/resección ileal (Crohn), sobrecrecimiento bacteriano, Diphyllobothrium.`],
[2,1,"Anemia perniciosa: mecanismo, diagnóstico y tratamiento.",
`<b>Gastritis atrófica autoinmune</b> del cuerpo/fondo → destrucción de células parietales → sin factor intrínseco (y aclorhidria).<br>
Dx: B12 baja + <b>anticuerpos anti-factor intrínseco</b> (específicos) y anti-células parietales (sensibles); gastrina ↑.<br>
Asociaciones: Hashimoto, DBT1, vitíligo; ↑ riesgo de <b>adenocarcinoma gástrico</b> y carcinoides.<br>
Tto: <span class="d">B12 1000 µg IM</span> (diaria/semanal al inicio, luego <b>mensual de por vida</b>) o VO a dosis altas (1000–2000 µg/día).`],
[2,0,"Manifestaciones neurológicas del déficit de B12 y por qué no dar folato solo.",
`<b>Degeneración combinada subaguda</b> de cordones posteriores y laterales: parestesias, ↓ sensibilidad vibratoria y propioceptiva, ataxia, <b>Romberg +</b>, espasticidad; también deterioro cognitivo, depresión, neuropatía. Lengua depapilada (Hunter), ictericia leve.<br>
El folato <b>no da</b> síntomas neurológicos.<br>
<span class="no">Dar folato a un déficit de B12</span> corrige la anemia pero <b>no frena (y puede agravar) el daño neurológico</b> → siempre descartar/tratar B12 primero.`],
[1,1,"Anemia hemolítica: laboratorio característico.",
`Anemia normocítica <b>regenerativa</b> (reticulocitos ↑) +<br>
• <b>LDH ↑</b> (se libera del GR)<br>• <b>Bilirrubina indirecta ↑</b><br>• <b>Haptoglobina ↓</b> (se une a la Hb libre y se depura)<br>
• Intravascular: hemoglobinemia, <b>hemoglobinuria</b>, hemosiderinuria<br>
• Frotis: esferocitos (AHAI, esferocitosis), esquistocitos (microangiopática), policromatofilia<br>
• <b>Coombs directo</b>: + → inmune (anticuerpos o complemento sobre el GR).`],
[2,1,"Anemia hemolítica autoinmune por anticuerpos calientes vs fríos.",
`<table class="t"><tr><th></th><th>Calientes</th><th>Fríos (crioaglutininas)</th></tr>
<tr><td>Anticuerpo</td><td><b>IgG</b>, reacciona a 37 °C</td><td><b>IgM</b>, reacciona &lt;37 °C</td></tr>
<tr><td>Coombs</td><td>IgG (± C3)</td><td>Solo <b>C3</b></td></tr>
<tr><td>Hemólisis</td><td>Extravascular (bazo), esferocitos</td><td>Complemento → intravascular/hígado; acrocianosis con frío; aglutinación en frotis</td></tr>
<tr><td>Causas</td><td>Idiopática, <b>LES</b>, LLC, linfomas, fármacos (metildopa, penicilinas)</td><td><b>Mycoplasma</b> (anti-I), <b>mononucleosis</b> (anti-i), linfomas, Waldenström</td></tr>
<tr><td>Tto</td><td><b>Corticoides</b>, rituximab, esplenectomía</td><td>Evitar el frío, rituximab; corticoides y esplenectomía poco útiles</td></tr></table>`],
[1,0,"Causas de anemia hemolítica: hereditarias y adquiridas.",
`<b>Hereditarias</b>: de membrana (esferocitosis), enzimáticas (<b>déficit de G6PD</b> — fármacos/habas, piruvato quinasa), hemoglobinopatías (drepanocitosis, talasemias).<br>
<b>Adquiridas</b>: inmunes (AHAI, transfusional), <b>microangiopáticas</b> (PTT, SHU, CID, HTA maligna), mecánicas (prótesis valvular), infecciosas (malaria, Clostridium), HPN, tóxicos.`],
[2,0,"Síndromes mielodisplásicos.",
`Neoplasias <b>clonales</b> de la célula madre con hematopoyesis ineficaz → <b>citopenias</b> (anemia macrocítica arregenerativa frecuente) + <b>displasia</b> en ≥1 línea; riesgo de evolucionar a <b>leucemia mieloide aguda</b>.<br>
Ancianos, exposición a quimio/radioterapia, benceno. Dx: <b>médula ósea</b> (displasia, blastos &lt;20 %; ≥20 % = LMA) + citogenética (del 5q).<br>
Tto: soporte transfusional, EPO, lenalidomida (5q−), azacitidina; trasplante alogénico (único curativo).`],
[2,0,"¿Por qué puede haber anemia en la artritis reumatoidea?",
`• <b>Enfermedad crónica</b> (la más frecuente)<br>
• <b>Ferropénica</b> por sangrado GI (AINE, corticoides)<br>
• <b>Megaloblástica</b> por <b>metotrexato</b> (antifolato)<br>
• Hemolítica autoinmune (rara), síndrome de Felty (esplenomegalia + neutropenia), aplasia por fármacos.`],
[3,0,"Caso de mesa: mujer joven con un bebé en brazos, fatiga y palidez de 3 meses; Hb 8,9. ¿Qué pensás?",
`Lo más probable: <b>ferropénica</b> (embarazo + parto + lactancia + menstruaciones). Anamnesis: sangrado en el parto, menstruaciones, dieta, lactancia, suplementos en el embarazo.<br>
Pedir: hemograma con VCM, reticulocitos, <b>ferritina</b>, perfil de hierro, B12/folato, TSH (tiroiditis posparto), función renal, frotis.<br>
Otros posibles: Sheehan (hemorragia posparto + agalactia), enfermedad autoinmune.`],
[3,0,"Caso de mesa: mujer de 20 años con astenia y palidez. ¿Cuándo pensás en LES?",
`Si además de la anemia hay: artralgias/artritis, eritema malar, fotosensibilidad, úlceras orales, alopecia, serositis, edemas/orina espumosa, fiebre, Raynaud.<br>
Anemias en LES: <b>enfermedad crónica</b>, <b>hemolítica autoinmune</b> (Coombs + — es criterio), por IRC (nefritis), por fármacos.<br>
Pedir: hemograma completo (otras citopenias), reticulocitos, LDH, haptoglobina, Coombs, ANA, orina completa.`]
]);

add("plaq", [
[1,0,"Plaquetopenia: definición, riesgo de sangrado y primer paso.",
`&lt;150.000/µl. Sangrado espontáneo raro con &gt;50.000; riesgo grave &lt;10.000–20.000.<br>
Primer paso: descartar <b>pseudotrombocitopenia</b> (agregación por EDTA) → repetir en tubo con citrato y mirar el <b>frotis</b>.<br>
Petequias: puntiformes, <b>no desaparecen a la vitropresión</b>; púrpura plaquetaria plana vs palpable (vasculitis).`],
[1,0,"Causas primarias y secundarias de plaquetopenia.",
`<b>Primaria</b>: <b>PTI primaria</b> (autoinmune, aislada, sin esplenomegalia).<br>
<b>Secundarias</b>:<br>
• ↓ producción: aplasia, leucemia, infiltración medular, SMD, quimio, déficit B12/folato, alcohol, virus (HIV, HCV, EBV, dengue)<br>
• Destrucción inmune: <b>LES</b>, SAF, HIV, HCV, H. pylori, LLC, <b>fármacos</b> (heparina, quinina, sulfas, valproato)<br>
• Consumo: <b>CID</b>, <b>PTT/SHU</b>, HELLP, sepsis<br>
• <b>Secuestro esplénico</b>: hiperesplenismo (cirrosis con HTP)<br>
• Dilucional, gestacional.`],
[2,0,"¿Qué te orienta la esplenomegalia en un paciente con plaquetopenia?",
`La PTI <b>no da esplenomegalia</b>. Si hay bazo grande pensar en: <b>hiperesplenismo por hipertensión portal</b> (cirrosis), síndromes linfoproliferativos/leucemias, infecciones (mononucleosis, malaria, leishmaniasis, endocarditis), hemólisis, enfermedades de depósito (Gaucher).`],
[2,0,"PTI: diagnóstico y tratamiento.",
`Diagnóstico de <b>exclusión</b>: plaquetopenia aislada, frotis con plaquetas grandes, sin otras citopenias ni esplenomegalia; descartar HIV, HCV, HBV, LES (ANA), H. pylori, TSH, fármacos, embarazo. MO si &gt;60 años, otras citopenias o atipías.<br>
Tto si &lt;30.000 o sangrado: <b>corticoides</b> (prednisona 1 mg/kg o dexametasona 40 mg × 4 días), <b>IgIV</b> (respuesta rápida); plaquetas solo en sangrado grave. 2ª línea: agonistas de TPO, rituximab, esplenectomía.`],
[3,0,"Caso de mesa: mujer de 25 años con petequias en todo el cuerpo. ¿Cómo lo encarás?",
`Hemograma completo + frotis (¿aislada? ¿esquistocitos? ¿blastos?), coagulación, LDH, bilirrubina, haptoglobina, función renal, HIV/HCV/HBV, ANA, test de embarazo, TSH; preguntar fármacos, infección viral reciente, sangrados.<br>
Diferenciales: <b>PTI</b>, <b>LES</b>, HIV, fármacos, <b>leucemia aguda</b>, <b>PTT</b> (fiebre + anemia hemolítica microangiopática + neuro + renal → plasmaféresis urgente, <span class="no">no transfundir plaquetas</span>), dengue.`]
]);

add("ade", [
[1,0,"¿Cómo se examina y caracteriza una adenopatía?",
`• <b>Localización</b>: localizada vs generalizada (≥2 regiones no contiguas); examinar el territorio que drena<br>
• <b>Tamaño</b>: patológica &gt;1 cm (inguinal &gt;1,5; epitroclear &gt;0,5; <span class="no">supraclavicular siempre</span>)<br>
• <b>Consistencia</b>: blanda (inflamatoria), elástica/gomosa (linfoma), <b>pétrea</b> (metástasis)<br>
• <b>Dolor</b> (inflamación/infección), <b>movilidad</b> (fija → maligna), <b>confluencia</b> (TBC, linfoma, metástasis), piel suprayacente/fístulas<br>
• Tiempo de evolución, síntomas B, hepatoesplenomegalia.`],
[2,0,"¿Por qué la adenopatía supraclavicular siempre preocupa?",
`Tiene alta probabilidad de malignidad (sobre todo &gt;40 años).<br>
<b>Derecha</b>: drena mediastino, pulmón, esófago.<br>
<b>Izquierda (Virchow / signo de Troisier)</b>: drena abdomen vía conducto torácico → cáncer gástrico, páncreas, colon, testículo, ovario.`],
[1,0,"Diagnósticos diferenciales de adenopatías.",
`<b>Infecciosas</b>: piógenas locales, faringitis, <b>arañazo de gato</b> (Bartonella), <b>TBC</b> (escrófula), sífilis, brucelosis, <b>mononucleosis</b> (EBV), CMV, <b>HIV</b>, <b>toxoplasmosis</b> (cervicales posteriores).<br>
<b>Neoplásicas</b>: <b>linfoma</b> (Hodgkin, no Hodgkin), leucemias, metástasis.<br>
<b>Autoinmunes</b>: LES, AR, sarcoidosis, Still, Kikuchi.<br>
<b>Fármacos</b>: fenitoína, carbamazepina, alopurinol.`],
[2,0,"¿Por qué se pide Rx de tórax antes de biopsiar una adenopatía?",
`1) Buscar <b>adenopatías mediastínicas/hiliares</b>: una masa mediastínica anterior puede comprimir la vía aérea en la anestesia general → cambia la técnica.<br>
2) Buscar lesiones pulmonares (TBC, sarcoidosis, cáncer) que orienten el diagnóstico o den un sitio más accesible.<br>
3) Estadificar si es linfoma.`],
[2,0,"PAAF vs biopsia escisional: ¿cuándo cada una?",
`<b>PAAF</b>: útil para <b>metástasis de carcinoma</b>, infecciones (cultivo) o recaídas. <span class="no">No sirve para diagnosticar ni clasificar un linfoma</span> (no conserva la arquitectura ganglionar).<br>
<b>Biopsia escisional</b> (ganglio entero, el más grande y representativo; preferir cervical/supraclavicular/axilar antes que inguinal): <b>de elección ante sospecha de linfoma</b> → histología, inmunohistoquímica, citometría, cultivo para micobacterias.`],
[1,0,"Linfoma de Hodgkin: características clave.",
`Distribución <b>bimodal</b> (20–30 y &gt;55 años). Adenopatías cervicales/supraclaviculares/mediastínicas, diseminación <b>por contigüidad</b>.<br>
Histología: <b>células de Reed-Sternberg</b> (CD15+, CD30+) en fondo inflamatorio; asociado a EBV. Subtipo más frecuente: esclerosis nodular.<br>
<b>Síntomas B</b>: fiebre &gt;38 °C, sudoración nocturna, pérdida de &gt;10 % del peso en 6 meses; prurito, dolor con el alcohol.<br>
Estadificación Ann Arbor/Lugano con PET-TC. Tto ABVD ± RT; curación &gt;80 %.`],
[3,0,"Caso de mesa: mujer de 35 años con una adenopatía única unilateral debajo del cuello. ¿Cómo encarás?",
`Anamnesis: tiempo, crecimiento, dolor, síntomas B, infecciones recientes, <b>gatos</b>, contacto con TBC, conductas de riesgo (HIV/sífilis), fármacos.<br>
Examen: características del ganglio, otras regiones, hígado y bazo, <b>tiroides</b> (¿es un nódulo tiroideo?), región de drenaje (boca, cuero cabelludo).<br>
Lab: hemograma, VSG, LDH, serologías (EBV, CMV, toxo, HIV, VDRL), PPD, Rx tórax.<br>
Si persiste &gt;4 semanas sin causa, es supraclavicular, dura/fija o hay síntomas B → <b>biopsia escisional</b>.`]
]);

add("saf", [
[1,0,"Criterios del síndrome antifosfolipídico.",
`<b>Clínicos</b>: trombosis (venosa, arterial o de pequeño vaso) y/o <b>morbilidad obstétrica</b> (≥3 abortos &lt;10 semanas, ≥1 muerte fetal &gt;10 semanas, parto prematuro &lt;34 semanas por preeclampsia/insuficiencia placentaria).<br>
<b>Laboratorio</b> (positivo en <b>≥2 ocasiones separadas ≥12 semanas</b>): <b>anticoagulante lúpico</b>, anticardiolipinas IgG/IgM, anti-β2-glicoproteína I.`],
[2,0,"¿Qué relación tiene el SAF con el LES y qué otras manifestaciones da?",
`Puede ser primario o <b>secundario a LES</b> (30–40 % de los LES tienen anticuerpos antifosfolípidos).<br>
Otras: livedo reticularis, plaquetopenia, valvulopatía (Libman-Sacks), nefropatía, ACV en jóvenes, <b>VDRL falso positivo</b>, <b>KPTT prolongado</b> (anticoagulante lúpico: prolonga in vitro pero trombosa in vivo). SAF catastrófico: trombosis multiorgánica.`],
[2,0,"Tratamiento del SAF (incluido el embarazo).",
`<b>Trombosis</b>: <b>AVK</b> (warfarina/acenocumarol) RIN 2–3 <b>indefinido</b>. <span class="no">DOAC no recomendados</span> (más trombosis, sobre todo triple positivo o arterial).<br>
<b>Embarazo</b>: <b>HBPM + AAS en dosis bajas</b> (AVK teratogénico).<br>
Portador sin eventos de alto riesgo: AAS.`]
]);

add("les", [
[1,1,"Criterios diagnósticos de LES (EULAR/ACR 2019).",
`<b>Criterio de entrada</b>: ANA ≥1:80 (IFI en HEp-2) alguna vez.<br>
Luego dominios con puntaje (se cuenta el más alto de cada dominio); <b>≥10 puntos</b> con ≥1 criterio clínico:<br>
<b>Clínicos</b>: fiebre 2 · leucopenia 3, plaquetopenia 4, hemólisis autoinmune 4 · delirium 2, psicosis 3, convulsiones 5 · alopecia no cicatrizal 2, úlceras orales 2, lupus subagudo/discoide 4, <b>lupus cutáneo agudo 6</b> · derrame pleural/pericárdico 5, pericarditis 6 · <b>artritis 6</b> · proteinuria &gt;0,5 g/día 4, nefritis clase II/V 8, <b>clase III/IV 10</b>.<br>
<b>Inmunológicos</b>: antifosfolípidos 2 · C3 o C4 bajo 3, ambos 4 · <b>anti-dsDNA o anti-Sm 6</b>.`],
[1,1,"Anticuerpos en el LES: cuál es sensible, cuál específico y cuál marca actividad.",
`<b>ANA</b>: muy <b>sensibles</b> (&gt;95 %), poco específicos → screening (negativo casi descarta).<br>
<b>Anti-dsDNA</b>: específicos, se <b>correlacionan con la actividad y con la nefritis</b>.<br>
<b>Anti-Sm</b>: <b>el más específico</b> (casi patognomónico), poco sensible, no varía con la actividad.<br>
<b>Anti-histonas</b>: <b>lupus inducido por fármacos</b> (hidralazina, procainamida, isoniacida, metildopa, minociclina, anti-TNF).<br>
<b>Anti-Ro/SSA</b>: lupus subagudo, <b>lupus neonatal/bloqueo cardíaco congénito</b>, Sjögren. <b>Anti-RNP</b>: enfermedad mixta.<br>
<b>C3/C4 bajos</b>: consumo = actividad. VSG ↑ con <b>PCR normal</b> (PCR alta → pensar infección o serositis).`],
[2,0,"Manifestaciones cutáneas del lupus: diferencias entre agudo, subagudo y discoide.",
`<b>Agudo</b>: <b>eritema malar en alas de mariposa</b>, fotosensible, <b>respeta los surcos nasogenianos</b>, no deja cicatriz; acompaña a la actividad sistémica.<br>
<b>Subagudo</b>: lesiones anulares policíclicas o psoriasiformes en zonas fotoexpuestas (escote, brazos), sin cicatriz; <b>anti-Ro</b>.<br>
<b>Crónico/discoide</b>: placas infiltradas con escama adherente y tapones foliculares en cara, cuero cabelludo y orejas; <b>deja cicatriz atrófica</b> y alopecia cicatrizal; solo 5–10 % evoluciona a LES.<br>
Diferencial del malar: rosácea, dermatitis seborreica (afecta los surcos), dermatomiositis.`],
[1,0,"Compromiso articular en el LES y diferencia con la AR.",
`Artralgias/artritis <b>simétrica de pequeñas articulaciones</b> (manos, muñecas, rodillas), <b>no erosiva</b>.<br>
<b>Artropatía de Jaccoud</b>: deformidades (desviación cubital, cuello de cisne) <b>reductibles</b> y sin erosiones en Rx — en la AR son fijas y erosivas.<br>
Ojo con la <b>necrosis avascular</b> de cadera (corticoides, SAF).`],
[1,0,"Fenómeno de Raynaud: fases, primario vs secundario y tratamiento.",
`Vasoespasmo digital por frío/estrés: <b>palidez</b> (isquemia) → <b>cianosis</b> → <b>rubor</b> (hiperemia reactiva).<br>
<b>Primario</b>: mujer joven, simétrico, sin úlceras, capilaroscopia normal, ANA −.<br>
<b>Secundario</b>: esclerodermia (&gt;90 %), LES, Sjögren, EMTC; asimétrico, <b>úlceras/necrosis digital</b>, capilaroscopia patológica.<br>
Tto: evitar frío y tabaco, <span class="no">evitar BB</span>; nifedipina/amlodipina, sildenafil, iloprost.`],
[2,1,"Nefritis lúpica: clasificación ISN/RPS y cuándo biopsiar.",
`I mesangial mínima · II mesangial proliferativa · <b>III focal</b> (&lt;50 % glomérulos) · <b>IV difusa</b> (≥50 %; la más frecuente y grave, síndrome nefrítico, "asas de alambre") · <b>V membranosa</b> (síndrome nefrótico) · VI esclerosante (≥90 %).<br>
Biopsia si: proteinuria ≥0,5 g/día, sedimento activo (hematuria dismórfica, cilindros), ↑ creatinina inexplicada.`],
[2,1,"Tratamiento de la nefritis lúpica clase III/IV.",
`<b>Inducción</b>: <span class="d">pulsos de metilprednisolona 250–1000 mg/día × 3 días</span> → prednisona oral en descenso + <b>micofenolato</b> (2–3 g/día) o <b>ciclofosfamida EV</b> (esquema Euro-Lupus 500 mg c/15 días × 6) ± belimumab o voclosporina.<br>
<b>Mantenimiento</b>: micofenolato o azatioprina ≥3 años.<br>
Siempre: <b>hidroxicloroquina</b>, IECA/ARA II (antiproteinúrico), control de PA.`],
[2,0,"Neurolupus (encefalitis lúpica): manifestaciones y tratamiento.",
`Convulsiones, psicosis, estado confusional agudo, ACV, mielitis transversa, meningitis aséptica, neuropatías, cefalea.<br>
Primero descartar <b>infección</b> (PL), fármacos y causas metabólicas.<br>
Inflamatorio: <span class="d">pulsos de metilprednisolona 1 g/día × 3</span> + ciclofosfamida EV (o rituximab). Trombótico (SAF): <b>anticoagulación</b>. + sintomáticos (anticonvulsivantes, antipsicóticos).`],
[1,0,"Tratamiento general del LES.",
`<b>Hidroxicloroquina</b> (≤5 mg/kg/día) a <b>todos</b>: ↓ brotes, daño, trombosis y mejora la supervivencia (control oftalmológico por retinopatía en "ojo de buey").<br>
Fotoprotección · AINE para artralgias · <b>corticoides a la menor dosis</b> (≤5 mg/día de prednisona en mantenimiento) · ahorradores: azatioprina, metotrexato, micofenolato · biológicos: belimumab, anifrolumab, rituximab · vacunas, prevención CV y de osteoporosis.`],
[2,1,"LES y embarazo: ¿qué fármacos se pueden usar y cuáles no?",
`Planificar en <b>remisión ≥6 meses</b>.<br>
<span class="ok">Permitidos</span>: <b>hidroxicloroquina</b> (no suspender), prednisona, azatioprina, tacrolimus/ciclosporina, <b>AAS en dosis bajas</b> (preeclampsia) y <b>HBPM</b> (si SAF).<br>
<span class="no">Contraindicados</span>: <b>micofenolato</b> (suspender ≥6 semanas antes), <b>ciclofosfamida</b>, <b>metotrexato</b>, leflunomida, IECA/ARA II, warfarina.<br>
Riesgos: brotes, preeclampsia (difícil de diferenciar de nefritis), pérdida fetal (SAF), <b>bloqueo AV congénito</b> si anti-Ro (ecocardiograma fetal semanas 16–26).`],
[2,1,"¿Qué son los pulsos de corticoides y cuándo se usan en el LES?",
`<span class="d">Metilprednisolona 250–1000 mg EV/día × 3 días consecutivos</span>.<br>
Indicados en manifestaciones graves que amenazan órgano o vida: nefritis III/IV, neurolupus, vasculitis, hemorragia alveolar, AHAI grave, plaquetopenia severa.<br>
Logran un efecto antiinflamatorio rápido (efectos no genómicos) y permiten bajar después la dosis oral. EA: hiperglucemia, HTA, arritmias, infecciones, psicosis, necrosis avascular.`],
[3,0,"Caso de mesa: paciente de 20 años con caída del cabello. ¿Cuál es tu diferencial?",
`• <b>Efluvio telógeno</b> (el más frecuente): estrés, posparto, fiebre, dietas, fármacos<br>
• <b>Ferropenia</b>, <b>hipotiroidismo</b>/hipertiroidismo<br>
• <b>LES</b> (alopecia no cicatrizal; discoide → cicatrizal)<br>
• <b>Sífilis secundaria</b> (alopecia "apolillada")<br>
• Alopecia areata, tiña capitis, tricotilomanía, androgenética/SOP<br>
Pedir: hemograma, ferritina, TSH, VDRL, ANA (si clínica), andrógenos (si hirsutismo).`]
]);

add("ar", [
[1,1,"Clínica de la artritis reumatoidea.",
`Poliartritis <b>simétrica</b> de pequeñas articulaciones: <b>MCF, IFP</b> y muñecas (<b>respeta las IFD</b>), MTF; <b>rigidez matinal &gt;30–60 min</b> que mejora con el movimiento, astenia, febrícula.<br>
Tardías: desviación cubital, cuello de cisne, en ojal, pulgar en Z, <b>subluxación atlantoaxoidea</b> (cuidado al intubar).<br>
Extraarticulares: nódulos reumatoideos, pulmón (EPID, derrame), Sjögren secundario, escleritis, vasculitis, ↑ riesgo CV, anemia, Felty, túnel carpiano.`],
[1,0,"Criterios ACR/EULAR 2010 de artritis reumatoidea.",
`<b>≥6/10</b> puntos en paciente con ≥1 articulación con sinovitis no explicada por otra causa:<br>
• <b>Articulaciones</b>: 1 grande 0 · 2–10 grandes 1 · 1–3 pequeñas 2 · 4–10 pequeñas 3 · &gt;10 (≥1 pequeña) 5<br>
• <b>Serología</b>: FR y anti-CCP neg 0 · bajo título + 2 · alto título (&gt;3×) + 3<br>
• <b>Reactantes</b> (PCR o VSG anormal) 1<br>
• <b>Duración ≥6 semanas</b> 1`],
[1,1,"Anticuerpos en la AR: FR vs anti-CCP.",
`<b>Factor reumatoideo</b> (IgM anti-Fc de IgG): sensible (70–80 %) pero <b>poco específico</b> (Sjögren, hepatitis C, endocarditis, TBC, crioglobulinemia, ancianos sanos).<br>
<b>Anti-CCP</b> (anti-péptidos citrulinados): <b>muy específico (&gt;95 %)</b>, puede preceder años a la enfermedad y predice <b>enfermedad erosiva</b>/peor pronóstico.`],
[1,1,"Hallazgos radiológicos de la AR.",
`Aumento de partes blandas → <b>osteopenia yuxtaarticular</b> (signo precoz) → <b>pinzamiento simétrico</b> del espacio articular → <b>erosiones marginales</b> → subluxaciones y anquilosis.<br>
Eco y RM detectan sinovitis y erosiones antes que la Rx.`],
[1,1,"Tratamiento de la artritis reumatoidea.",
`<b>Ventana de oportunidad</b>: iniciar FAME en los primeros 3–6 meses. Estrategia "treat to target" (remisión/baja actividad, DAS28).<br>
1) <b>Metotrexato</b> (FAME de anclaje) <span class="d">7,5–25 mg UNA VEZ POR SEMANA</span> + ácido fólico otro día. Alternativas: leflunomida, sulfasalazina, hidroxicloroquina.<br>
2) Corticoides en dosis bajas como <b>puente</b> (≤3–6 meses); AINE sintomáticos.<br>
3) Falla a 3–6 meses → <b>biológicos</b> (anti-TNF: adalimumab, etanercept, infliximab; tocilizumab, abatacept, rituximab) o inhibidores JAK. Antes: <b>PPD/IGRA</b>, HBV, HCV, vacunas.`],
[1,1,"Metotrexato: mecanismo y efectos adversos.",
`Antagonista del folato (inhibe la dihidrofolato reductasa; en dosis bajas, efecto antiinflamatorio por ↑ adenosina). Metabolismo hepático, <b>eliminación renal</b>.<br>
EA: GI (náuseas, <b>úlceras orales</b>), <b>hepatotoxicidad</b> (fibrosis; evitar alcohol), <b>mielosupresión</b> (anemia megaloblástica/macrocitosis, leucopenia, pancitopenia), neumonitis, infecciones, <span class="no">teratogénico/abortivo</span> (suspender 3 meses antes de la concepción), alopecia.<br>
Más tóxico con IR (contraindicado ClCr &lt;30) y con TMP-SMX/AINE. El ácido fólico ↓ los EA. Control: hemograma, hepatograma, creatinina c/1–3 meses.<br>
<div class="warn">Error grave: tomarlo diario en vez de semanal → toxicidad fatal (rescate con ácido folínico).</div>`],
[1,0,"Nódulos reumatoideos.",
`Nódulos subcutáneos firmes, indoloros, en zonas de presión/extensoras (<b>olécranon</b>, antebrazo, tendón de Aquiles); también en pulmón (síndrome de Caplan con neumoconiosis). Se asocian a <b>FR positivo</b> y enfermedad más grave/extraarticular. Histología: necrosis fibrinoide central con empalizada de histiocitos.`],
[2,0,"Artritis psoriásica: patrones y características distintivas.",
`Espondiloartritis <b>seronegativa</b> (FR y anti-CCP −) asociada a psoriasis (la piel suele preceder), HLA-B27 en la forma axial.<br>
Patrones: <b>oligoartritis asimétrica</b> (la más frecuente), poliartritis simétrica (tipo AR), <b>predominio IFD</b>, artritis mutilante ("dedos en catalejo"), axial (sacroileítis asimétrica).<br>
Distintivos: <b>dactilitis</b> (dedo en salchicha), <b>entesitis</b> (Aquiles, fascia plantar), <b>uñas</b> (pitting, onicólisis, mancha de aceite), uveítis.<br>
Rx: erosiones <b>con proliferación ósea</b>, imagen en "<b>lápiz en copa</b>", acroosteólisis.`],
[2,0,"Tratamiento de la artritis psoriásica.",
`AINE, <b>metotrexato</b> (también mejora la piel), leflunomida, sulfasalazina; biológicos: anti-TNF, <b>anti-IL-17</b> (secukinumab), anti-IL-12/23 o anti-IL-23; apremilast.<br>
<span class="no">Evitar corticoides sistémicos</span>: al suspenderlos pueden desencadenar psoriasis pustulosa (rebote).`],
[3,0,"AR vs artritis psoriásica vs artrosis de manos: ¿cómo las diferenciás?",
`<b>AR</b>: simétrica, MCF/IFP/muñecas, <b>respeta IFD</b>, rigidez &gt;1 h, FR/anti-CCP +, osteopenia yuxtaarticular y erosiones.<br>
<b>Psoriásica</b>: asimétrica, <b>IFD</b>, dactilitis, entesitis, uñas, seronegativa, erosión + proliferación.<br>
<b>Artrosis</b>: dolor <b>mecánico</b>, rigidez &lt;30 min, <b>IFD (Heberden)</b> e IFP (Bouchard), rizartrosis, osteofitos, lab normal.`],
[3,0,"Caso de mesa: costurera de 40 años a la que le duelen las manos. ¿Qué pensás?",
`• <b>Artritis reumatoidea</b>: rigidez matinal prolongada, tumefacción de MCF/IFP simétrica → FR, anti-CCP, VSG/PCR, Rx de manos.<br>
• <b>Síndrome del túnel carpiano</b> (ocupacional): parestesias nocturnas en territorio del mediano, Phalen y Tinel +.<br>
• <b>Tenosinovitis de De Quervain</b> (Finkelstein +).<br>
• Artrosis (menos probable a los 40), psoriásica, LES, hipotiroidismo.`]
]);

add("cor", [
[1,1,"Dosis equivalentes de los corticoides.",
`<table class="t"><tr><th>Corticoide</th><th>Dosis equivalente</th><th>Potencia antiinflam.</th><th>Mineralocort.</th><th>Vida media biológica</th></tr>
<tr><td>Hidrocortisona</td><td>20 mg</td><td>1</td><td>++ (1)</td><td>Corta 8–12 h</td></tr>
<tr><td><b>Prednisona</b>/prednisolona</td><td><b>5 mg</b></td><td>4</td><td>+ (0,8)</td><td>Intermedia 12–36 h</td></tr>
<tr><td>Meprednisona</td><td>4 mg</td><td>~5</td><td>±</td><td>Intermedia</td></tr>
<tr><td><b>Metilprednisolona</b></td><td><b>4 mg</b></td><td>5</td><td>± (0,5)</td><td>Intermedia</td></tr>
<tr><td><b>Dexametasona</b>/betametasona</td><td><b>0,75 mg</b></td><td>25–30</td><td>0</td><td>Larga 36–72 h</td></tr></table>
Fludrocortisona: mineralocorticoide puro.`],
[1,1,"Vías de administración de los corticoides con ejemplos.",
`<b>Oral</b>: prednisona, meprednisona, dexametasona.<br>
<b>EV</b>: hidrocortisona, metilprednisolona, dexametasona.<br>
<b>IM</b>: betametasona/triamcinolona de depósito.<br>
<b>Intraarticular</b>: triamcinolona, betametasona.<br>
<b>Inhalada</b>: budesonida, fluticasona, beclometasona.<br>
<b>Tópica</b> (piel, ocular, nasal) y <b>rectal</b> (enemas en EII).`],
[2,0,"Mecanismo de acción de los corticoides.",
`Se unen a un receptor <b>intracelular</b> → regulan la transcripción génica: ↓ fosfolipasa A₂ (vía anexina/lipocortina) → ↓ prostaglandinas y leucotrienos; inhiben <b>NF-κB</b> → ↓ citoquinas (IL-1, IL-2, TNF), ↓ COX-2; ↓ migración leucocitaria.<br>
En el hemograma: <b>neutrofilia</b> (desmarginación), linfopenia, eosinopenia.`],
[1,1,"Efectos adversos de los corticoides sistémicos.",
`• <b>Metabólicos</b>: hiperglucemia/DBT, dislipemia, aspecto cushingoide (cara de luna, giba, obesidad central)<br>
• <b>CV</b>: HTA, retención hídrica<br>
• <b>Óseos</b>: <b>osteoporosis</b> (la complicación crónica más frecuente), necrosis avascular de cadera; miopatía proximal<br>
• <b>Oculares</b>: cataratas, glaucoma<br>
• <b>Piel</b>: atrofia, estrías rojo-vinosas, equimosis, acné, mala cicatrización<br>
• <b>GI</b>: úlcera (sobre todo con AINE)<br>
• <b>Infecciones</b>: oportunistas, reactivación de TBC, Strongyloides, Pneumocystis<br>
• <b>Neuropsiquiátricos</b>: insomnio, euforia, psicosis, depresión<br>
• <b>Supresión del eje</b> → insuficiencia suprarrenal al suspender<br>
• Hipopotasemia, retraso del crecimiento.`],
[1,1,"Efectos adversos oculares de los corticoides.",
`<b>Cataratas subcapsulares posteriores</b> (dosis y tiempo dependientes) y <b>glaucoma de ángulo abierto</b> (↑ PIO por ↓ drenaje trabecular, en "respondedores"), también con colirios y altas dosis inhaladas. Además: reactivación de queratitis herpética, infecciones fúngicas, coriorretinopatía serosa central.<br>
→ Control oftalmológico en tratamientos prolongados.`],
[2,0,"¿Por qué no se suspenden bruscamente los corticoides?",
`Dosis supresivas (≥20 mg de prednisona por &gt;3 semanas, o cualquier dosis prolongada) <b>suprimen el eje hipotálamo-hipófiso-suprarrenal</b> → la suprarrenal se atrofia → al cortar: <span class="no">insuficiencia suprarrenal aguda</span> (hipotensión, hipoglucemia, hiponatremia, shock) y rebote de la enfermedad.<br>
→ Descenso gradual; dosis de estrés en cirugía o enfermedad grave.`],
[2,0,"Medidas preventivas en un paciente con corticoides prolongados.",
`Dosis mínima eficaz y por el menor tiempo, dosis única matinal · <b>calcio + vitamina D</b>; bifosfonatos y densitometría si ≥2,5–7,5 mg/día ≥3 meses · control de glucemia, PA, peso, potasio · control oftalmológico · <b>profilaxis de Pneumocystis</b> (TMP-SMX) si ≥20 mg &gt;4 semanas con otro inmunosupresor · ivermectina si riesgo de Strongyloides · PPD · vacunas · IBP si se asocian AINE.`],
[1,1,"Corticoides inhalados: usos y efectos adversos.",
`Base del tratamiento del <b>asma</b>; en EPOC si exacerbaciones con eosinófilos ≥300.<br>
EA locales: <b>candidiasis orofaríngea</b>, <b>disfonía</b>, tos. En EPOC ↑ <b>neumonía</b>. Dosis altas: supresión suprarrenal, osteoporosis, cataratas, glaucoma, hematomas.<br>
Prevención: <b>enjuagarse la boca</b> después, aerocámara, dosis mínima.`]
]);

add("artrosis", [
[1,0,"Artrosis: clínica y Rx.",
`Dolor <b>mecánico</b> (empeora con el uso, mejora con el reposo), rigidez breve (<b>&lt;30 min</b>), crepitación, deformidad ósea, derrame no inflamatorio. Rodilla, cadera, manos (IFD: <b>Heberden</b>; IFP: <b>Bouchard</b>; rizartrosis), columna.<br>
Rx: <b>pinzamiento asimétrico</b>, <b>osteofitos</b>, esclerosis subcondral, geodas.`],
[2,0,"¿Cómo se trata el dolor en la artrosis de rodilla?",
`Escalonado:<br>
1) <b>No farmacológico</b> (base): educación, <b>descenso de peso</b>, ejercicio (fortalecer cuádriceps), bastón del lado contralateral.<br>
2) <b>AINE tópicos</b> (diclofenac gel) — de elección en rodilla, poca toxicidad sistémica.<br>
3) <b>Paracetamol</b> (beneficio modesto, máx. 3 g/día) o <b>AINE orales</b> a menor dosis y tiempo (+ IBP si riesgo GI; evitar en IRC, IC, HTA no controlada).<br>
4) Duloxetina; tramadol en casos refractarios.<br>
5) Infiltración intraarticular con corticoides (alivio corto) o ácido hialurónico.<br>
6) <b>Artroplastia</b> si dolor refractario con limitación funcional.`],
[3,0,"Caso de mesa: paciente de 68 años con dolor mecánico de rodilla que no se hace un chequeo hace 20 años; PA elevada y glucemia de 178. ¿Qué hacés?",
`No quedarse en la rodilla: hacer el <b>examen periódico de salud</b>.<br>
• <b>PA</b>: confirmar HTA con tomas repetidas/AMPA.<br>
• <b>Glucemia 178</b> (no en ayunas) no alcanza para diagnosticar DBT (&lt;200 al azar) → pedir glucemia en ayunas y/o HbA1c.<br>
• Lípidos, función renal, orina, IMC, riesgo CV global, rastreo de cáncer de colon (y mama/próstata según sexo), vacunas.<br>
• Rodilla: artrosis → ojo con los <b>AINE en un hipertenso</b> → preferir tópicos/paracetamol.`]
]);

add("fibro", [
[1,0,"Fibromialgia: clínica y diagnóstico.",
`<b>Dolor crónico generalizado</b> (≥3 meses) sin daño tisular, por <b>sensibilización central</b>; mujeres 30–50. Fatiga, sueño no reparador, alteraciones cognitivas, rigidez, ansiedad/depresión, colon irritable, cefalea.<br>
Dx clínico (ACR 2010/2016): índice de dolor generalizado + escala de severidad de síntomas, dolor en ≥4 de 5 regiones. Ya <b>no se exigen los 18 puntos gatillo</b>.<br>
Examen y lab <b>normales</b>: descartar hipotiroidismo, polimialgia reumática, miopatía (estatinas, CPK), LES, AR, déficit de vitamina D.`],
[2,0,"Tratamiento de la fibromialgia.",
`<b>Educación</b>, <b>ejercicio aeróbico gradual</b> (lo más eficaz), terapia cognitivo-conductual, higiene del sueño.<br>
Fármacos: <b>amitriptilina</b> en dosis bajas a la noche, duloxetina/milnaciprán, pregabalina/gabapentina.<br>
<span class="no">Evitar opioides y corticoides</span> (no sirven).`]
]);

add("gota", [
[1,0,"Ataque agudo de gota: clínica y diagnóstico.",
`Depósito de cristales de <b>urato monosódico</b> por hiperuricemia (&gt;6,8 mg/dl).<br>
<b>Monoartritis</b> muy dolorosa, nocturna, con eritema y tumefacción, típicamente en la <b>1ª MTF (podagra)</b>; se autolimita en 7–10 días.<br>
Desencadenantes: alcohol (cerveza), carnes rojas/mariscos, fructosa, deshidratación, <b>diuréticos</b>, AAS en dosis bajas, cirugía, inicio de hipouricemiantes.<br>
Dx: <b>artrocentesis</b> → cristales <b>en aguja con birrefringencia negativa</b>. El ácido úrico puede ser normal durante el ataque.<br>
(Pseudogota: pirofosfato de calcio, romboidales, birrefringencia positiva, rodilla.)`],
[2,0,"Tratamiento de la gota aguda y crónica.",
`<b>Agudo</b>: AINE a dosis plenas, <b>colchicina</b> en dosis bajas (1 mg + 0,5 mg a la hora), o corticoides (si IR). <span class="no">No iniciar ni suspender alopurinol durante el ataque</span>.<br>
<b>Crónico</b> (≥2 ataques/año, tofos, artropatía, litiasis úrica): <b>alopurinol</b> (inhibe la xantina oxidasa; iniciar 100 mg y titular; ojo HLA-B*5801 → SJS/DRESS; interacción con azatioprina) o febuxostat; objetivo uricemia <b>&lt;6 mg/dl</b> (&lt;5 con tofos); profilaxis con colchicina los primeros 3–6 meses.<br>
Medidas: ↓ alcohol, peso, fructosa; cambiar tiazida por losartán si es hipertenso.`],
[3,0,"¿Qué rol tiene la gota en el examen periódico de salud?",
`La <b>hiperuricemia asintomática no se trata con fármacos</b>, pero es un marcador de riesgo: se asocia a síndrome metabólico, HTA, IRC, DBT y enfermedad CV → evaluar y tratar el riesgo CV global, revisar fármacos (tiazidas), alcohol y dieta.`]
]);

add("op", [
[1,0,"Osteoporosis: definición, diagnóstico y factores de riesgo.",
`↓ masa ósea + deterioro de la microarquitectura → fracturas por fragilidad (vertebrales, cadera, muñeca).<br>
Dx: DXA (columna, cadera) con <b>T-score ≤ −2,5</b> (osteopenia −1 a −2,5) <b>o fractura por fragilidad</b> de cadera/vértebra. FRAX estima riesgo a 10 años.<br>
FR: edad, mujer, menopausia precoz, bajo peso, AF de fractura de cadera, tabaco, alcohol, <b>corticoides</b>, hipertiroidismo, hiperparatiroidismo, celiaquía, AR, fármacos (heparina, anticonvulsivantes, IBP).`],
[2,0,"Tratamiento de la osteoporosis.",
`<b>Base</b>: calcio 1000–1200 mg/día, <b>vitamina D</b> 800–1000 UI/día (25-OH-D &gt;30), ejercicio con carga, prevención de caídas, dejar tabaco/alcohol.<br>
<b>Bifosfonatos</b> (1ª línea): <span class="d">alendronato 70 mg semanal</span>, risedronato, <b>zoledronato 5 mg EV anual</b>. Tomar en <b>ayunas con agua, 30 min antes de comer, sin acostarse</b> (esofagitis). EA: osteonecrosis maxilar, fractura atípica de fémur; no si ClCr &lt;35. Vacaciones a los 3–5 años.<br>
<b>Denosumab</b> (anti-RANKL SC c/6 meses; no suspender sin pasar a bifosfonato → fracturas de rebote). Raloxifeno. <b>Anabólicos</b> (teriparatida, romosozumab) en muy alto riesgo.`]
]);

add("vasc", [
[1,0,"Clasificación de las vasculitis según el tamaño del vaso (Chapel Hill).",
`<b>Grandes</b>: <b>arteritis de células gigantes</b> (temporal; &gt;50 años, cefalea, claudicación mandibular, amaurosis, VSG ↑↑ → corticoides urgentes), Takayasu (mujer joven, "sin pulsos").<br>
<b>Medianos</b>: poliarteritis nodosa (HBV, aneurismas, respeta pulmón), Kawasaki (niños, coronarias).<br>
<b>Pequeños ANCA</b>: granulomatosis con poliangeítis (c-ANCA/PR3, vía aérea + pulmón + riñón), poliangeítis microscópica (p-ANCA/MPO), eosinofílica (asma + eosinofilia).<br>
<b>Pequeños por inmunocomplejos</b>: <b>IgA/Schönlein-Henoch</b> (púrpura palpable en MMII + artralgias + dolor abdominal + nefropatía), crioglobulinémica (HCV), leucocitoclástica por fármacos.`],
[1,0,"¿Cuándo sospechás una vasculitis y cómo se confirma?",
`Síntomas constitucionales + compromiso multisistémico: <b>púrpura palpable</b>, <b>mononeuritis múltiple</b>, glomerulonefritis (hematuria, cilindros), hemorragia alveolar (síndrome riñón-pulmón), sinusitis destructiva.<br>
Estudios: ANCA, complemento, crioglobulinas, serologías HBV/HCV, orina, <b>biopsia</b> del órgano afectado, angiografía (vasos medianos). Tto: corticoides ± ciclofosfamida o rituximab.`]
]);

add("acv", [
[1,1,"ACV isquémico vs hemorrágico: frecuencia, causas y clínica.",
`<b>Isquémico (80–85 %)</b>: aterotrombótico de gran vaso, <b>cardioembólico</b> (FA), lacunar (pequeño vaso: HTA, DBT), otras causas, criptogénico.<br>
<b>Hemorrágico (15–20 %)</b>: intraparenquimatoso (<b>HTA</b>: ganglios basales, tálamo, protuberancia, cerebelo; angiopatía amiloide lobar en ancianos; anticoagulantes; malformaciones) y HSA.<br>
Ambos: <b>déficit neurológico focal súbito</b>. Sugieren hemorragia: <b>cefalea intensa, vómitos, deterioro progresivo de conciencia</b>, HTA muy alta, convulsiones, anticoagulación.<br>
<div class="warn">La clínica no permite diferenciarlos con certeza → imagen obligatoria antes de tratar.</div>`],
[1,0,"¿Cómo reconocés el territorio afectado en un ACV?",
`<b>Cerebral media</b> (el más frecuente): hemiparesia y hemihipoestesia contralateral <b>faciobraquial &gt; crural</b>, parálisis facial central (respeta la frente), <b>afasia</b> (hemisferio dominante, izquierdo) o negligencia (no dominante), hemianopsia.<br>
<b>Cerebral anterior</b>: predominio <b>crural</b>, abulia.<br>
<b>Vertebrobasilar/posterior</b>: vértigo, ataxia, diplopía, disartria, disfagia, síndromes cruzados, hemianopsia, alteración de conciencia.`],
[1,1,"Factores de riesgo de ACV modificables y no modificables.",
`<b>No modificables</b>: edad (se duplica cada década &gt;55), sexo masculino, etnia, AF, ACV/AIT previo.<br>
<b>Modificables</b>: <b>HTA (el más importante)</b>, <b>FA</b>, DBT, dislipemia, tabaco, alcohol, obesidad/sedentarismo, dieta, cardiopatías (IC, valvulopatías), estenosis carotídea, ACO, cocaína, apnea del sueño.`],
[1,1,"TAC vs RM en el ACV agudo.",
`<b>TAC sin contraste</b>: primera elección (rápida, disponible). <b>Descarta hemorragia</b> (hiperdensa desde el inicio). La isquemia puede no verse en las primeras 6–24 h; signos precoces: ACM hiperdensa, pérdida de la diferenciación córtico-subcortical, borramiento de surcos/ribete insular. + angio-TC para buscar oclusión de gran vaso (trombectomía).<br>
<b>RM con difusión</b>: más <b>sensible para isquemia aguda</b> (minutos), fosa posterior y lesiones pequeñas; mismatch difusión-FLAIR en inicio desconocido. Más lenta y menos disponible.<br>
+ <b>glucemia capilar</b> antes de todo (la hipoglucemia simula ACV), ECG, laboratorio, coagulación.`],
[1,1,"¿Cuándo dar fibrinolíticos en el ACV isquémico?",
`<span class="d">Alteplasa 0,9 mg/kg (máx 90 mg): 10 % en bolo y el resto en 60 min</span> (o tenecteplasa 0,25 mg/kg) dentro de las <b>4,5 h</b> del inicio (o de la última vez visto bien), si:<br>
• déficit discapacitante<br>• <b>TAC sin hemorragia</b><br>• <b>PA &lt;185/110</b> antes y &lt;180/105 las 24 h siguientes.<br>
<b>Trombectomía mecánica</b>: oclusión de gran vaso proximal hasta 6 h (24 h con selección por imagen de perfusión).`],
[2,1,"¿Cuándo NO dar fibrinolíticos en un ACV isquémico?",
`Hemorragia en la TAC · hipodensidad extensa (&gt;1/3 de la ACM) · TEC o ACV en los últimos 3 meses · antecedente de hemorragia intracraneal · neoplasia intracraneal · cirugía mayor en 14 días · sangrado GI en 21 días · punción arterial no compresible en 7 días · <b>plaquetas &lt;100.000</b>, <b>RIN &gt;1,7</b>, KPTT prolongado, HBPM terapéutica en 24 h o DOAC en 48 h · <b>glucemia &lt;50</b> · PA no controlable &gt;185/110 · endocarditis · disección aórtica.`],
[1,1,"Antiagregación en el ACV isquémico agudo.",
`<span class="d">AAS 160–325 mg</span> dentro de las 24–48 h (si se trombolisó: esperar 24 h y TAC de control).<br>
ACV menor (NIHSS ≤3) o AIT de alto riesgo: <b>AAS + clopidogrel × 21 días</b> y luego monoterapia.<br>
En FA: <b>no anticoagular de entrada</b>; iniciar según tamaño del infarto (días).`],
[2,1,"Manejo de la glucemia y la PA en la fase aguda del ACV.",
`<b>Glucemia</b>: objetivo 140–180 mg/dl. La hiperglucemia agranda el infarto y empeora el pronóstico; la <b>hipoglucemia simula ACV</b> y daña la penumbra. Glucemia &gt;400 es contraindicación relativa de trombólisis → corregir.<br>
<b>PA isquémico</b>: <span class="no">no bajarla</span> salvo &gt;220/120 (bajar 15 % en 24 h) — la autorregulación está perdida y la <b>penumbra depende de la presión de perfusión</b>. Si va a trombólisis: &lt;185/110 (labetalol, nicardipina).<br>
<b>PA hemorrágico</b>: PAS objetivo ~140 (↓ expansión del hematoma).`],
[1,1,"Prevención secundaria del ACV isquémico.",
`• No cardioembólico: <b>antiagregación</b> (AAS 100 mg o clopidogrel 75 mg)<br>
• Cardioembólico (FA): <b>anticoagulación</b> (DOAC o AVK)<br>
• <b>Estatina de alta intensidad</b> (LDL &lt;70)<br>
• PA &lt;130/80, control de DBT, cesación tabáquica, actividad física<br>
• <b>Endarterectomía carotídea</b> si estenosis sintomática 70–99 % (en &lt;2 semanas).`],
[2,0,"¿Qué es un AIT y por qué es una urgencia?",
`Déficit neurológico focal <b>transitorio</b> (habitualmente &lt;1 h) <b>sin infarto</b> en la imagen. Riesgo alto de ACV en los días siguientes (sobre todo 48 h) → estudiar rápido (imagen, Doppler de vasos de cuello, ECG/Holter, eco) e iniciar prevención secundaria. Escala ABCD².`],
[3,0,"Caso de mesa: hombre de 80 años con parálisis facial, afasia y hemiparesia derecha. ¿Qué tiene y qué hacés?",
`ACV en territorio de la <b>arteria cerebral media izquierda</b> (hemisferio dominante → afasia).<br>
Conducta: <b>código ACV</b>: ABC, glucemia capilar, <b>hora de inicio</b>, NIHSS, <b>TAC sin contraste urgente</b> (± angio-TC), laboratorio, ECG. Si isquémico en ventana y sin contraindicaciones → trombólisis; si oclusión de gran vaso → trombectomía. La edad avanzada sola no contraindica.`],
[3,0,"Caso de mesa: paciente de 60 años, diabético, hipertenso y dislipémico, que se levantó con debilidad braquiocrural y glucemia de 500. ¿Qué tenés en cuenta?",
`• <b>ACV del despertar</b>: hora de inicio desconocida → se toma la última vez visto bien (fuera de ventana salvo RM con mismatch difusión-FLAIR).<br>
• <b>Glucemia 500</b>: puede causar o agravar el déficit (EHH puede dar focalidad) → corregir con insulina, buscar CAD/EHH; empeora el pronóstico del infarto.<br>
• Probable infarto lacunar o aterotrombótico por sus FR.<br>
• TAC urgente, no bajar la PA salvo &gt;220/120, AAS si no hay hemorragia.`]
]);

add("cef", [
[1,0,"Migraña: características clínicas (criterios ICHD-3).",
`≥5 ataques de <b>4–72 h</b> con ≥2 de: <b>unilateral</b>, <b>pulsátil</b>, moderada-severa, <b>empeora con la actividad física</b>; y ≥1 de: náuseas/vómitos o <b>fotofobia y fonofobia</b>.<br>
<b>Aura</b> (25–30 %): visual (escotoma centelleante, fortificación), sensitiva o del lenguaje, 5–60 min antes del dolor.<br>
Más en mujeres; desencadenantes: estrés, ayuno, sueño, menstruación, alcohol. Mecanismo: sistema trigeminovascular y CGRP.`],
[2,0,"Tratamiento agudo y preventivo de la migraña.",
`<b>Agudo</b>: AINE (ibuprofeno, naproxeno, AAS), paracetamol, antieméticos (metoclopramida), <b>triptanes</b> (sumatriptán; <span class="no">contraindicados en cardiopatía isquémica, ACV, HTA no controlada</span>). Guardia: metoclopramida EV + ketorolac, dexametasona para evitar recurrencia. Evitar el abuso de analgésicos (&gt;10–15 días/mes).<br>
<b>Preventivo</b> (≥4 días/mes o discapacitante): propranolol, amitriptilina, topiramato, flunarizina, candesartán, anticuerpos anti-CGRP, toxina botulínica (crónica).<br>
Migraña con aura: evitar ACO combinados (riesgo de ACV).`],
[1,0,"Banderas rojas de una cefalea.",
`Inicio <b>súbito "en trueno"</b> / la peor de la vida (HSA) · inicio &gt;50 años (arteritis temporal, tumor) · cambio de patrón o progresiva · <b>fiebre + rigidez de nuca</b> · signos focales, papiledema, alteración de conciencia · inmunosupresión o cáncer · desencadenada por tos/Valsalva/esfuerzo · postural · embarazo/puerperio · trauma · despierta de noche.`],
[2,0,"Encefalitis herpética: clínica, diagnóstico y tratamiento.",
`HSV-1, encefalitis necrotizante hemorrágica de <b>lóbulos temporales</b> y frontales inferiores.<br>
Fiebre + cefalea + <b>alteración de conducta/conciencia</b>, confusión, convulsiones, afasia, alucinaciones olfatorias.<br>
Dx: <b>PCR de HSV en LCR</b> (gold standard; puede ser negativa en las primeras 72 h → repetir); LCR linfocitario ± hematíes; <b>RM</b>: hiperintensidad temporal mesial; EEG: descargas periódicas temporales.<br>
Tto: <span class="d">aciclovir 10 mg/kg EV c/8 h × 14–21 días</span>, <b>empírico inmediato</b> ante la sospecha (mortalidad sin tto ~70 %); hidratar (nefrotoxicidad).`]
]);

add("gb", [
[1,0,"Síndrome de Guillain-Barré: fisiopatología y antecedentes.",
`Polirradiculoneuropatía aguda <b>autoinmune</b>, generalmente desmielinizante, <b>post-infecciosa</b> (2–4 semanas antes): <b>Campylobacter jejuni</b> (mimetismo molecular con gangliósidos → variante axonal), CMV, EBV, Mycoplasma, Zika, influenza; raro post-vacuna.`],
[1,0,"Clínica del Guillain-Barré.",
`<b>Debilidad simétrica ascendente</b> (empieza en MMII), <b>arreflexia/hiporreflexia</b>, parestesias distales, dolor lumbar, diplejía facial, <b>disautonomía</b> (arritmias, fluctuaciones de PA, íleo), <b>insuficiencia respiratoria</b> (~25 %). Nadir en 2–4 semanas.<br>
Sensibilidad relativamente conservada y <b>esfínteres respetados</b> (si hay nivel sensitivo o compromiso esfinteriano → pensar en mielopatía).<br>
Variante Miller Fisher: oftalmoplejía + ataxia + arreflexia (anti-GQ1b).`],
[2,0,"Diagnóstico del Guillain-Barré: LCR y EMG.",
`<b>LCR</b>: <mark>disociación albúmino-citológica</mark> = proteínas ↑ con células normales (&lt;10/mm³). Puede ser normal en la 1ª semana.<br>
<b>EMG/velocidades de conducción</b>: desmielinización (↓ velocidad, bloqueos de conducción, latencias distales y onda F prolongadas).`],
[2,0,"Tratamiento del Guillain-Barré y monitoreo.",
`<span class="d">IgIV 0,4 g/kg/día × 5 días</span> o <b>plasmaféresis</b> (5 sesiones), dentro de las 2–4 semanas; igual eficacia, no combinar. <span class="no">Los corticoides no sirven.</span><br>
Monitorear <b>capacidad vital</b> (IOT si &lt;20 ml/kg; regla 20/30/40), disautonomía, profilaxis de TVP, rehabilitación. 80 % se recupera; mortalidad ~5 %.`],
[2,0,"Otras neuropatías periféricas: causas y polineuropatía diabética.",
`Causas: <b>DBT</b> (la más frecuente), <b>alcohol</b>, <b>déficit de B12</b>, hipotiroidismo, IRC, fármacos (isoniacida, quimioterapia, metronidazol, amiodarona), HIV, lepra, paraproteinemias, vasculitis (mononeuritis múltiple), hereditarias.<br>
Polineuropatía diabética: sensitiva distal simétrica, dolor urente; tto: control glucémico + pregabalina/gabapentina, duloxetina o amitriptilina; cuidado del pie.`],
[3,0,"Caso de mesa: paciente con dolor urente, quemante, en los pies. ¿Qué pensás y qué pedís?",
`<b>Polineuropatía de fibra fina</b>. Pedir: glucemia/HbA1c (DBT o prediabetes), <b>B12</b>, TSH, función renal y hepática, alcohol, HIV, VDRL, proteinograma/inmunofijación, hemograma; <b>EMG</b> (puede ser normal en fibra fina).<br>
Examen: sensibilidad (monofilamento, vibración), reflejos aquilianos, pulsos, piel del pie.`]
]);

add("hsa", [
[1,0,"Hemorragia subaracnoidea: causa, clínica y diagnóstico.",
`80 % por rotura de <b>aneurisma sacular</b> del polígono de Willis (comunicante anterior) — aunque en general la causa más frecuente de HSA es el trauma.<br>
Clínica: <b>cefalea súbita "en trueno", la peor de su vida</b>, vómitos, rigidez de nuca, pérdida de conciencia, fotofobia; parálisis del III par (aneurisma de comunicante posterior).<br>
Dx: <b>TAC sin contraste</b> (sensibilidad ~100 % en las primeras 6 h); si es negativa y la sospecha alta → <b>PL</b>: <b>xantocromía</b> y GR que no disminuyen entre tubos. Luego angio-TC/arteriografía para el aneurisma.`],
[2,0,"Complicaciones de la HSA y su prevención.",
`<b>Resangrado</b> (primeras 24 h) → tratar el aneurisma precoz (<b>embolización con coils</b> o clipaje), PAS &lt;160 hasta entonces.<br>
<b>Vasoespasmo</b> (días 3–14 → isquemia diferida) → <span class="d">nimodipina 60 mg VO c/4 h × 21 días</span>, euvolemia, Doppler transcraneal.<br>
<b>Hidrocefalia</b> → drenaje ventricular. <b>Hiponatremia</b> (SIADH o cerebro perdedor de sal), convulsiones, arritmias.`],
[1,0,"Hematoma subdural vs epidural.",
`<table class="t"><tr><th></th><th>Subdural</th><th>Epidural</th></tr>
<tr><td>Vaso</td><td><b>Venas puente</b></td><td><b>Arteria meníngea media</b> (fractura temporal)</td></tr>
<tr><td>Paciente</td><td>Ancianos, alcohólicos, anticoagulados; trauma menor</td><td>Jóvenes, trauma importante</td></tr>
<tr><td>TAC</td><td><b>Semiluna</b> (cóncava), cruza suturas</td><td><b>Biconvexa/lente</b>, no cruza suturas</td></tr>
<tr><td>Evolución</td><td>Agudo o <b>crónico</b> (semanas: cefalea, deterioro cognitivo fluctuante, hemiparesia)</td><td><b>Intervalo lúcido</b> → deterioro rápido</td></tr>
<tr><td>Tto</td><td>Evacuación si sintomático/&gt;10 mm; revertir anticoagulación</td><td>Cirugía urgente</td></tr></table>
Subdural: hiperdenso agudo → isodenso (1–3 semanas) → hipodenso crónico.`]
]);

add("cir", [
[1,0,"Causas de cirrosis.",
`<b>Alcohol</b>, <b>hepatitis C</b>, <b>hepatitis B</b> (± D), <b>esteatohepatitis metabólica (MASH)</b>, hepatitis autoinmune, colangitis biliar primaria, colangitis esclerosante primaria, hemocromatosis, Wilson, déficit de α1-antitripsina, fármacos (metotrexato, amiodarona), congestiva (IC derecha), Budd-Chiari, criptogénica.`],
[1,0,"Semiología de la hepatopatía crónica.",
`<b>Insuficiencia hepatocelular</b>: ictericia, <b>arañas vasculares</b>, <b>eritema palmar</b>, ginecomastia, atrofia testicular, pérdida de vello, uñas de Terry, Dupuytren (alcohol), hipertrofia parotídea, <b>flapping</b>, fetor hepático, equimosis, sarcopenia.<br>
<b>Hipertensión portal</b>: <b>esplenomegalia</b>, <b>circulación colateral</b> (cabeza de medusa), <b>ascitis</b>, várices.<br>
Hígado: duro, nodular, borde cortante (puede estar pequeño).`],
[1,0,"Clasificación de Child-Pugh.",
`<table class="t"><tr><th></th><th>1 punto</th><th>2 puntos</th><th>3 puntos</th></tr>
<tr><td>Bilirrubina (mg/dl)</td><td>&lt;2</td><td>2–3</td><td>&gt;3</td></tr>
<tr><td>Albúmina (g/dl)</td><td>&gt;3,5</td><td>2,8–3,5</td><td>&lt;2,8</td></tr>
<tr><td>RIN (o TP %)</td><td>&lt;1,7 (&gt;50 %)</td><td>1,7–2,3</td><td>&gt;2,3 (&lt;30 %)</td></tr>
<tr><td>Ascitis</td><td>No</td><td>Leve/controlada</td><td>Moderada-grave</td></tr>
<tr><td>Encefalopatía</td><td>No</td><td>Grado 1–2</td><td>Grado 3–4</td></tr></table>
<b>A</b> 5–6 · <b>B</b> 7–9 · <b>C</b> 10–15 (sobrevida a 1 año ~100 / 80 / 45 %). Para trasplante se usa el <b>MELD</b> (bilirrubina, RIN, creatinina, Na).`],
[2,0,"¿Cuáles son los marcadores de insuficiencia hepática y por qué las transaminasas no lo son?",
`Función de <b>síntesis</b>: <b>TP/RIN</b> (factor VII de vida media corta → marcador agudo y pronóstico; <span class="ok">no corrige con vit K</span>, a diferencia de la colestasis), <b>albúmina</b> (vida media 20 días → crónico), colesterol y colinesterasa ↓, hipoglucemia (falla grave).<br>
Función de <b>excreción/detoxificación</b>: bilirrubina, amonio.<br>
Las <b>transaminasas</b> miden <b>necrosis/inflamación</b>, no función: pueden ser normales en una cirrosis avanzada.<br>
<b>Plaquetopenia</b> → marcador indirecto de HTP.`],
[1,0,"Causas de hipertensión portal: prehepáticas, hepáticas y posthepáticas.",
`<b>Prehepáticas</b>: trombosis de vena porta o esplénica, compresión extrínseca — función hepática conservada.<br>
<b>Intrahepáticas</b>: presinusoidal (esquistosomiasis, HTP idiopática, CBP inicial, sarcoidosis), <b>sinusoidal (cirrosis — la más frecuente)</b>, postsinusoidal (síndrome de obstrucción sinusoidal).<br>
<b>Posthepáticas</b>: <b>Budd-Chiari</b> (trombosis de suprahepáticas: hepatomegalia dolorosa + ascitis), obstrucción de la cava inferior, <b>IC derecha</b>, pericarditis constrictiva, insuficiencia tricuspídea.
<div class="fig">HTP_SVG</div>`],
[1,1,"Ascitis: ¿qué pedís en la paracentesis diagnóstica y cuándo la hacés?",
`Cuándo: toda ascitis nueva, todo cirrótico que se interna, y si hay fiebre, dolor abdominal, encefalopatía, deterioro renal o HDA.<br>
Pedir: <b>albúmina (para GASA)</b>, <b>proteínas totales</b>, <b>recuento celular con PMN</b>, <b>cultivo</b> (inocular en frascos de hemocultivo a la cabecera), Gram; según sospecha: amilasa, triglicéridos, citología, ADA, glucosa, LDH.`],
[1,1,"¿Qué es el índice GASA y cómo se interpreta?",
`GASA = albúmina sérica − albúmina del líquido ascítico (del mismo día).<br>
<b>≥1,1 g/dl → hipertensión portal</b>: cirrosis, IC, Budd-Chiari, metástasis hepáticas masivas, mixedema.<br>
&nbsp;&nbsp;– con proteínas &lt;2,5: <b>cirrosis</b> (↑ riesgo de PBE) · con proteínas ≥2,5: <b>cardíaca</b>, Budd-Chiari.<br>
<b>&lt;1,1 g/dl → sin HTP</b>: carcinomatosis peritoneal, <b>TBC peritoneal</b>, pancreatitis, síndrome nefrótico, serositis (LES).`],
[1,0,"Tratamiento de la ascitis cirrótica.",
`• <b>Restricción de sodio</b> (~2 g de Na / 5 g de sal por día); restricción hídrica solo si Na &lt;125<br>
• <b>Diuréticos</b>: <span class="d">espironolactona 100 mg + furosemida 40 mg</span> (relación 100:40, hasta 400:160); objetivo −0,5 kg/día (1 kg/día con edemas)<br>
• Suspender AINE e IECA/ARA II<br>
• Controlar Na, K, creatinina y encefalopatía.`],
[1,1,"¿Cuándo se hace paracentesis evacuadora y cuándo se repone albúmina?",
`Evacuadora: ascitis <b>a tensión (grado 3)</b>, <b>refractaria</b> a diuréticos, o que compromete la mecánica respiratoria.<br>
Albúmina: si se extraen <b>&gt;5 litros</b> → <span class="d">6–8 g de albúmina por cada litro extraído</span>.<br>
Por qué: sin albúmina se produce <b>disfunción circulatoria post-paracentesis</b> (↓ volumen efectivo → activación del SRAA → hiponatremia, <b>síndrome hepatorrenal</b>, recidiva rápida, ↑ mortalidad).`],
[1,1,"Peritonitis bacteriana espontánea: condiciones predisponentes y clínica.",
`Infección del líquido ascítico <b>sin foco intraabdominal quirúrgico</b>, por <b>translocación bacteriana</b> intestinal (E. coli, Klebsiella, estreptococos).<br>
Factores: ascitis con <b>proteínas bajas (&lt;1,5 g/dl)</b>, <b>HDA</b>, PBE previa, Child C/bilirrubina alta, IBP.<br>
Clínica: fiebre, dolor abdominal difuso, encefalopatía, deterioro renal, íleo, o <span class="no">asintomática</span> (por eso se punza a todo cirrótico internado).`],
[1,1,"Diagnóstico de PBE por el líquido ascítico.",
`<b>PMN ≥250/mm³</b> en el líquido ascítico (independientemente del cultivo; si sale, es monomicrobiano).<br>
<b>Bacterascitis</b>: PMN &lt;250 con cultivo + (tratar si síntomas).<br>
<b>Peritonitis secundaria</b> (perforación, absceso): cultivo <b>polimicrobiano</b> + criterios de Runyon (proteínas &gt;1 g/dl, glucosa &lt;50, LDH alta) → TAC y cirugía.`],
[1,1,"Tratamiento de la PBE.",
`• <span class="d">Cefotaxima 2 g c/8 h EV</span> o <span class="d">ceftriaxona 1–2 g/día</span> × 5–7 días (nosocomial: pip-tazo o carbapenem)<br>
• <b>Albúmina</b>: <span class="d">1,5 g/kg el día 1 y 1 g/kg el día 3</span> → ↓ síndrome hepatorrenal y mortalidad<br>
• Paracentesis de control a las 48 h (PMN deben ↓ ≥25 %)<br>
• Evitar nefrotóxicos (aminoglucósidos, AINE)<br>
• Profilaxis secundaria indefinida: norfloxacina 400 mg/día (o ciprofloxacina/TMP-SMX).`],
[1,0,"Várices esofágicas: profilaxis primaria y secundaria.",
`Screening con VEDA al diagnóstico de cirrosis.<br>
<b>Primaria</b> (várices medianas/grandes o pequeñas con signos rojos/Child C): <b>betabloqueantes no selectivos</b> (propranolol, nadolol, <b>carvedilol</b>) o ligadura endoscópica.<br>
Por qué BB no selectivos: β1 ↓ gasto cardíaco y β2 permite vasoconstricción esplácnica → ↓ flujo y presión portal.<br>
<b>Secundaria</b> (después de sangrar): <b>BB + ligadura</b>.`],
[1,1,"Tratamiento de la hemorragia digestiva por várices esofágicas.",
`• 2 vías gruesas, reanimación cuidadosa; transfusión <b>restrictiva (Hb 7–8)</b> — sobretransfundir ↑ la presión portal<br>
• <b>Vasoactivos ya</b>: <span class="d">terlipresina 2 mg c/4 h</span> u octreótido (50 µg bolo + 50 µg/h) × 2–5 días<br>
• <b>ATB profiláctico</b>: <span class="d">ceftriaxona 1 g/día × 7 días</span> (↓ infecciones, resangrado y mortalidad)<br>
• <b>VEDA en &lt;12 h con ligadura con bandas</b><br>
• Lactulosa (prevenir encefalopatía); IOT si hematemesis masiva o encefalopatía<br>
• Falla: balón de Sengstaken o stent esofágico como puente → <b>TIPS</b>.`],
[1,1,"Síndrome hepatorrenal: fisiopatología y criterios.",
`IRA <b>funcional</b> en cirrosis con ascitis: vasodilatación esplácnica (NO) → ↓ volumen arterial efectivo → SRAA, simpático y ADH → <b>vasoconstricción renal intensa</b>. Riñón histológicamente normal (se recupera con el trasplante).<br>
Criterios: cirrosis + ascitis; ↑ creatinina ≥0,3 mg/dl en 48 h o ≥50 %; <b>sin respuesta a 2 días</b> de suspender diuréticos y expandir con <b>albúmina 1 g/kg</b>; sin shock ni nefrotóxicos; sin daño estructural (proteinuria &lt;500 mg, sin hematuria, eco normal). Orina: Na &lt;10, FENa &lt;1 %.<br>
Desencadenantes: PBE, HDA, paracentesis sin albúmina, diuréticos, AINE.`],
[2,0,"Tratamiento del síndrome hepatorrenal.",
`<b>Terlipresina + albúmina</b> (20–40 g/día) — vasoconstricción esplácnica que mejora la perfusión renal. Alternativa: noradrenalina + albúmina (UTI). Diálisis como puente; <b>trasplante hepático</b> (definitivo).<br>
Prevención: albúmina en PBE y paracentesis grandes, evitar AINE.`],
[1,1,"Encefalopatía hepática: mecanismo, grados y flapping.",
`Shunt portosistémico + insuficiencia hepática → el <b>amonio</b> intestinal no se detoxifica → glutamina en astrocitos (edema) + falsos neurotransmisores/GABA.<br>
Grados (West Haven): 1 atención alterada, inversión del sueño · 2 letargia, desorientación, <b>flapping evidente</b> · 3 somnolencia/estupor · 4 coma.<br>
<b>Asterixis (flapping)</b>: con manos en dorsiflexión, pérdidas bruscas del tono → "aleteo". También en uremia, hipercapnia (EPOC), IC grave.`],
[1,0,"Desencadenantes y tratamiento de la encefalopatía hepática.",
`Desencadenantes (buscar siempre): <b>infecciones (PBE)</b>, <b>HDA</b>, constipación, hipopotasemia/alcalosis, diuréticos/deshidratación, <b>benzodiacepinas</b>, IRA, TIPS, incumplimiento.<br>
Tto: corregir el desencadenante + <span class="d">lactulosa 20–30 ml c/6–12 h</span> titulada a 2–3 deposiciones blandas/día (acidifica el colon: NH₃ → NH₄⁺ no absorbible) + <b>rifaximina</b> en recurrencias. <span class="no">No restringir proteínas</span> de forma prolongada (1,2–1,5 g/kg/día).`],
[3,0,"Caso de mesa: hombre de 70 años con distensión abdominal y depresión del sensorio. ¿Qué pensás y qué hacés?",
`Cirrosis con <b>ascitis + encefalopatía hepática</b>. Buscar el desencadenante: <b>PBE</b> (paracentesis diagnóstica obligatoria), HDA (tacto rectal, Hb, urea), hipopotasemia, deshidratación, sedantes, IRA/SHR.<br>
Diferenciales del sensorio: hipoglucemia, hematoma subdural (alcohólico, coagulopatía), Wernicke, intoxicación.<br>
Tto: lactulosa, ATB si PBE + albúmina.`],
[3,0,"Caso de mesa: hepatópata crónico alcohólico de 50 años con agudización. ¿Qué buscás?",
`Causas de descompensación: <b>hepatitis alcohólica</b> (ictericia, fiebre, hepatomegalia dolorosa, AST/ALT &gt;2; índice de Maddrey ≥32 → prednisolona), <b>PBE</b>, <b>HDA variceal</b>, infecciones, encefalopatía, SHR, trombosis portal, <b>hepatocarcinoma</b>, fármacos, abstinencia.<br>
Siempre: tiamina (Wernicke), paracentesis, hemocultivos, eco Doppler.`]
]);

add("hep", [
[1,1,"Hepatitis aguda: definición, clínica y patrón del hepatograma.",
`Inflamación hepática de &lt;6 meses. Pródromo (astenia, anorexia, náuseas, febrícula, artralgias) → fase ictérica (ictericia, <b>coluria</b>, acolia, hepatomegalia dolorosa); puede ser anictérica.<br>
Hepatograma <b>hepatocelular</b>: <b>transaminasas muy ↑</b> (ALT &gt; AST, a menudo &gt;10× o &gt;1000), FAL y GGT normales o poco ↑, bilirrubina ↑.<br>
Gravedad: la marca el <b>TP/RIN</b>, no las transaminasas. Falla hepática aguda: RIN ≥1,5 + encefalopatía sin hepatopatía previa → centro de trasplante.`],
[1,1,"Virus hepatotropos: características de cada uno.",
`<table class="t"><tr><th>Virus</th><th>Genoma</th><th>Transmisión</th><th>Cronifica</th><th>Vacuna</th></tr>
<tr><td>A</td><td>ARN</td><td>Fecal-oral</td><td class="ok">No</td><td>Sí</td></tr>
<tr><td>B</td><td><b>ADN</b></td><td>Sexual, parenteral, vertical</td><td>5–10 % adultos, 90 % neonatos</td><td>Sí</td></tr>
<tr><td>C</td><td>ARN</td><td>Parenteral (sexual/vertical baja)</td><td class="no">70–85 %</td><td class="no">No</td></tr>
<tr><td>D</td><td>ARN defectivo</td><td>Parenteral; requiere HBsAg</td><td>Sí (sobreinfección)</td><td>La de B</td></tr>
<tr><td>E</td><td>ARN</td><td>Fecal-oral (agua), cerdo</td><td>Solo inmunodeprimidos</td><td>No (en Arg.)</td></tr></table>
Hepatitis E: <b>grave en embarazadas</b> (fulminante).`],
[1,1,"¿Cómo se diagnostica la hepatitis A?",
`<b>IgM anti-VHA +</b> = infección aguda.<br>
IgG anti-VHA + = infección pasada o vacunación (inmunidad).`],
[1,1,"Marcadores de hepatitis B: qué significa cada uno.",
`<b>HBsAg</b>: infección presente (aguda o crónica; &gt;6 meses = crónica).<br>
<b>Anti-HBc IgM</b>: infección <b>aguda</b> (único marcador en el "período de ventana").<br>
<b>Anti-HBc IgG/total</b>: contacto con el virus (pasado o presente) — <span class="ok">la vacuna no lo da</span>.<br>
<b>Anti-HBs</b>: inmunidad (curación si anti-HBc +; vacuna si anti-HBc −).<br>
<b>HBeAg</b>: replicación activa, alta infectividad. <b>Anti-HBe</b>: seroconversión.<br>
<b>ADN-VHB</b>: carga viral (decide tratamiento).`],
[2,1,"Patrones serológicos de hepatitis B.",
`<table class="t"><tr><th>HBsAg</th><th>Anti-HBc</th><th>Anti-HBs</th><th>Interpretación</th></tr>
<tr><td class="no">+</td><td>IgM +</td><td>−</td><td>Hepatitis B <b>aguda</b></td></tr>
<tr><td class="no">+</td><td>IgG + (IgM −)</td><td>−</td><td><b>Crónica</b></td></tr>
<tr><td>−</td><td>+</td><td class="ok">+</td><td>Infección <b>resuelta</b></td></tr>
<tr><td>−</td><td>−</td><td class="ok">+</td><td><b>Vacunado</b></td></tr>
<tr><td>−</td><td>+ aislado</td><td>−</td><td>Ventana, resuelta antigua, oculta o falso +</td></tr></table>`],
[2,0,"Hepatitis C: transmisión, diagnóstico y diferencias con la B.",
`Transmisión <b>parenteral</b> (transfusiones previas a 1993, drogas EV, tatuajes, hemodiálisis); sexual y vertical bajas.<br>
Dx: <b>anti-VHC</b> (screening) → <b>ARN-VHC por PCR</b> (confirma infección activa).<br>
Diferencias con B: ARN (no se integra), <b>cronifica mucho más</b> (70–85 %), aguda casi siempre asintomática, <b>sin vacuna</b>, <b>curable</b> con antivirales (la B se controla, rara vez se cura), extrahepáticas (crioglobulinemia, GN membranoproliferativa, porfiria cutánea tarda, linfoma).`],
[1,0,"Tratamiento de la hepatitis C.",
`<b>Antivirales de acción directa</b> pangenotípicos: sofosbuvir/velpatasvir 12 semanas o glecaprevir/pibrentasvir 8 semanas.<br>
Curación = <b>respuesta viral sostenida</b> (ARN indetectable 12 semanas después) en <b>&gt;95 %</b>. Descartar HBV antes (riesgo de reactivación).`],
[1,0,"Hepatitis autoinmune: ¿qué anticuerpos pedís?",
`Mujeres, IgG ↑, respuesta a corticoides; histología: hepatitis de interfase con plasmocitos.<br>
<b>Tipo 1</b> (adultos, 80 %): <b>ANA</b> y/o <b>anti-músculo liso (ASMA, anti-actina)</b>; anti-SLA/LP (más específico).<br>
<b>Tipo 2</b> (niñas/jóvenes, más grave): <b>anti-LKM-1</b> y/o anti-LC1.<br>
Diferenciales: <b>colangitis biliar primaria → AMA (antimitocondriales)</b>, colestasis, FAL ↑; colangitis esclerosante → p-ANCA, asociada a colitis ulcerosa.<br>
Tto: prednisona ± azatioprina (budesonida si no hay cirrosis).`],
[2,0,"Hepatitis medicamentosa: fármacos y patrones.",
`<b>Hepatocelular</b>: <b>paracetamol</b> (dosis-dependiente; antídoto N-acetilcisteína), isoniacida, AINE, valproato, ketoconazol, nitrofurantoína.<br>
<b>Colestásica</b>: <b>amoxicilina-clavulánico</b> (la causa más frecuente de hepatitis idiosincrática), estrógenos/ACO, anabólicos, clorpromazina, eritromicina.<br>
<b>Mixta</b>: fenitoína, sulfas.<br>
Dx de exclusión con relación temporal y mejoría al suspender. Tto: suspender el fármaco.`],
[2,0,"Esteatohepatitis (MASLD/MASH): definición, diagnóstico y tratamiento.",
`Esteatosis &gt;5 % + ≥1 factor cardiometabólico, sin consumo significativo de alcohol. Espectro: esteatosis → <b>esteatohepatitis</b> (inflamación + balonización) → fibrosis → cirrosis → hepatocarcinoma. Causa más frecuente de ↑ leve de transaminasas (ALT &gt; AST).<br>
Dx: ecografía (hígado brillante), <b>FIB-4</b> → elastografía; biopsia para MASH.<br>
Tto: <b>descenso de peso 7–10 %</b>, ejercicio, dieta mediterránea, cero alcohol, aGLP-1/pioglitazona/iSGLT2 si DBT; estatinas son seguras. Principal causa de muerte: cardiovascular.`],
[2,0,"¿Qué causas dan transaminasas &gt;1000 y qué sugiere AST/ALT &gt;2?",
`&gt;1000: <b>hepatitis virales agudas</b>, <b>fármacos/tóxicos</b> (paracetamol), <b>hepatitis isquémica</b> ("hígado de shock": LDH muy alta, descenso rápido), autoinmune, migración de un cálculo (transitorio), Wilson.<br>
<b>AST/ALT &gt;2</b> (con valores &lt;300–400) → <b>alcohol</b> (déficit de B6, daño mitocondrial); suele acompañarse de GGT ↑ y VCM ↑.`]
]);

add("hd", [
[1,0,"Hemorragia digestiva alta vs baja: definición y formas de presentación.",
`<b>Alta</b>: proximal al ángulo de Treitz → <b>hematemesis</b> (roja o "borra de café") y/o <b>melena</b> (negra, alquitranada, pegajosa, fétida); hematoquecia si es masiva. Urea ↑ (digestión de la sangre).<br>
<b>Baja</b>: distal a Treitz → <b>hematoquecia/proctorragia</b> (roja); melena si colon derecho o delgado.<br>
Heces negras no pegajosas: hierro, bismuto, morcilla.`],
[1,0,"Causas de hemorragia digestiva alta y baja.",
`<b>Alta</b>: <b>úlcera péptica</b> (la más frecuente: H. pylori, AINE/AAS), <b>várices</b> (cirrosis), gastritis erosiva, esofagitis, <b>Mallory-Weiss</b> (tras vómitos), neoplasias, Dieulafoy, angiodisplasias.<br>
<b>Baja</b>: <b>enfermedad diverticular</b> (la más frecuente en adultos; indolora, abundante), <b>angiodisplasias</b> (ancianos), hemorroides/fisura (sangre roja sobre la materia fecal), <b>cáncer colorrectal</b>/pólipos, colitis isquémica (dolor + hematoquecia en anciano), EII, colitis infecciosa.`],
[1,0,"Manejo inicial de una hemorragia digestiva hasta que llegue el gastroenterólogo.",
`• ABC; evaluar gravedad (FC, PA, ortostatismo, perfusión, diuresis, conciencia)<br>
• <b>2 vías periféricas gruesas</b> (14–16 G), laboratorio (Hb — puede ser normal al inicio —, <b>grupo y factor, pruebas cruzadas</b>, coagulación, urea/creatinina)<br>
• Cristaloides; <b>transfusión restrictiva</b>: GR si Hb &lt;7 (objetivo 7–9; &lt;8 en coronarios)<br>
• Corregir coagulopatía; revisar anticoagulantes/antiagregantes<br>
• HDA: <span class="d">IBP EV (omeprazol/pantoprazol 80 mg bolo)</span> + eritromicina pre-endoscopía; <b>VEDA en &lt;24 h</b> (&lt;12 h si variceal o inestable)<br>
• Sospecha variceal: + terlipresina/octreótido + ceftriaxona<br>
• IOT si hematemesis masiva o alteración de conciencia.`],
[2,0,"Escalas en HDA: Glasgow-Blatchford y Forrest.",
`<b>Glasgow-Blatchford</b> (antes de la endoscopía): urea, Hb, PAS, FC, melena, síncope, hepatopatía, IC → <b>0–1: manejo ambulatorio</b>.<br>
<b>Forrest</b> (estigmas de la úlcera en la VEDA): <span class="no">Ia en chorro · Ib en napa · IIa vaso visible</span> → terapia endoscópica · IIb coágulo adherido (individualizar) · IIc base pigmentada · III fondo limpio → bajo riesgo.<br>
Después: test de <b>H. pylori</b> y erradicación, suspender AINE.`],
[2,0,"Hemorragia digestiva baja: estudio.",
`Primero descartar una HDA si hay hematoquecia con <b>inestabilidad</b> (10–15 % son altas → VEDA).<br>
Estable: <b>colonoscopía</b> con preparación (en 24 h). Sangrado activo/inestable: <b>angio-TC</b> → embolización por angiografía. Anoscopía/rectosigmoidoscopía para causas bajas. Cirugía si persiste.`],
[1,0,"Hematemesis vs hemoptisis: ¿cómo las diferenciás?",
`<table class="t"><tr><th></th><th>Hematemesis</th><th>Hemoptisis</th></tr>
<tr><td>Cómo sale</td><td>Con <b>vómito</b>, precedida de náuseas</td><td>Con la <b>tos</b></td></tr>
<tr><td>Aspecto</td><td>Oscura, "borra de café", con alimentos</td><td>Roja brillante, <b>espumosa</b>, con esputo</td></tr>
<tr><td>pH</td><td>Ácido</td><td>Alcalino</td></tr>
<tr><td>Antecedentes</td><td>Úlcera, AINE, cirrosis, alcohol</td><td>TBC, bronquiectasias, cáncer, tabaco, IC</td></tr>
<tr><td>Después</td><td><b>Melena</b></td><td>Esputo hemoptoico</td></tr></table>
Descartar sangrado nasofaríngeo (epistaxis posterior).`]
]);

add("cel", [
[1,0,"Enfermedad celíaca: definición y formas de presentación.",
`Enteropatía autoinmune por <b>intolerancia permanente al gluten</b> (trigo, avena, cebada, centeno — <b>TACC</b>) en predispuestos (<b>HLA-DQ2/DQ8</b>); ~1 % de la población.<br>
<b>Clásica</b>: diarrea crónica, esteatorrea, distensión, pérdida de peso.<br>
<b>No clásica</b> (más frecuente en adultos): <b>anemia ferropénica refractaria al hierro oral</b>, osteoporosis, ↑ transaminasas, aftas, infertilidad, dermatitis herpetiforme, neuropatía.<br>
Asociaciones: DBT1, tiroiditis autoinmune, <b>déficit de IgA</b>, Down; complicación: linfoma T.`],
[1,0,"Anticuerpos para el diagnóstico de celiaquía.",
`<b>IgA anti-transglutaminasa tisular (anti-tTG)</b>: screening de elección (sensible y específico).<br>
<b>IgA anti-endomisio (EMA)</b>: especificidad ~100 % (confirmatorio).<br>
<b>Anti-péptidos deamidados de gliadina (DGP) IgG</b>: útil en déficit de IgA y niños &lt;2 años.<br>
<div class="warn">Pedir siempre <b>IgA total</b>: el déficit de IgA da falsos negativos → usar anticuerpos IgG. Estudiar <b>con dieta con gluten</b>.</div>`],
[2,0,"Biopsia duodenal en celiaquía: clasificación de Marsh.",
`VEDA con ≥4–6 biopsias de 2ª porción + bulbo.<br>
<b>Marsh 0</b>: normal · <b>1</b> (infiltrativa): ↑ linfocitos intraepiteliales (&gt;25/100 enterocitos) · <b>2</b> (hiperplásica): + hiperplasia de criptas · <b>3</b> (destructiva): + <b>atrofia vellositaria</b> → 3a parcial, 3b subtotal, 3c total.<br>
Diagnóstico: serología + biopsia (Marsh ≥2–3). Diferenciales de atrofia: giardiasis, olmesartán, inmunodeficiencia común variable, Crohn.`],
[1,0,"Tratamiento y seguimiento de la celiaquía.",
`<b>Dieta libre de gluten estricta de por vida</b> (logo "Sin TACC"); suplementar hierro, folato, B12, calcio, vitamina D; densitometría; vacuna antineumocócica (hipoesplenismo).<br>
Seguimiento: anticuerpos deben <b>negativizarse en 6–12 meses</b> (marcador de adherencia). Sin respuesta → primero buscar <b>transgresiones</b> (la causa más frecuente); luego celiaquía refractaria (riesgo de linfoma).`],
[2,0,"¿Por qué la celiaquía produce anemia?",
`Afecta el <b>duodeno y yeyuno proximal</b>, donde se absorben el <b>hierro</b> y el <b>folato</b> → anemia <b>ferropénica</b> (la más frecuente; refractaria al hierro oral) y/o por déficit de folato; B12 solo si el compromiso es extenso (íleon). Puede ser <b>mixta</b> (VCM normal con <b>RDW muy alto</b>). También enfermedad crónica e hipoesplenismo (cuerpos de Howell-Jolly).`]
]);

add("ccr", [
[1,0,"Cáncer colorrectal: factores de riesgo.",
`Edad &gt;50 (en aumento en jóvenes), AF de CCR o pólipos, síndromes hereditarios (<b>PAF</b>, <b>Lynch</b>), <b>EII</b> de larga evolución, dieta rica en carnes rojas/procesadas y pobre en fibra, obesidad, sedentarismo, tabaco, alcohol, DBT, bacteriemia/endocarditis por <b>S. gallolyticus</b>. Secuencia adenoma → carcinoma (~10 años).`],
[1,0,"Clínica del cáncer colorrectal según la localización.",
`<b>Colon derecho</b>: <b>anemia ferropénica</b> por sangrado oculto, astenia, masa palpable, pérdida de peso (rara obstrucción).<br>
<b>Colon izquierdo/sigma</b>: <b>cambio del ritmo evacuatorio</b>, heces acintadas, dolor cólico, <b>obstrucción</b>, hematoquecia.<br>
<b>Recto</b>: <b>proctorragia</b>, tenesmo, pujo, evacuación incompleta.<br>
<div class="warn">Proctorragia en &gt;45–50 años o con alarmas: no atribuirla a hemorroides sin colonoscopía.</div>`],
[1,0,"Cáncer colorrectal: laboratorio, diagnóstico y screening.",
`Lab: hemograma (anemia microcítica), ferritina, hepatograma (metástasis hepáticas), <b>CEA</b> (pronóstico y seguimiento postoperatorio; <span class="no">no sirve para diagnosticar ni para screening</span>).<br>
Dx: <b>colonoscopía completa con biopsia</b>; estadificación con TAC tórax-abdomen-pelvis (recto: RM pélvica).<br>
Screening en riesgo promedio 45/50–75 años: <b>SOMF inmunoquímica</b> anual/bienal o colonoscopía c/10 años; AF de 1° grado: colonoscopía desde los 40 c/5 años.`],
[1,0,"Diverticulitis: clínica, diagnóstico y tratamiento.",
`"Apendicitis del lado izquierdo": <b>dolor en FII</b>, fiebre, leucocitosis, cambio del ritmo evacuatorio, masa palpable.<br>
Dx: <b>TAC con contraste</b> (engrosamiento, rarefacción de la grasa, absceso, perforación). <span class="no">No colonoscopía en la fase aguda</span> (hacerla a las 6–8 semanas para descartar cáncer).<br>
No complicada: ambulatoria, dieta líquida, analgesia; ATB no obligatorio en inmunocompetentes (amoxi-clav o cipro + metronidazol si se indica).<br>
Complicada (Hinchey): absceso &gt;3–4 cm → drenaje percutáneo; peritonitis → cirugía urgente; fístulas (colovesical: neumaturia).`],
[2,0,"Diagnóstico diferencial del dolor en fosa ilíaca izquierda.",
`Diverticulitis, colitis isquémica o infecciosa, EII, CCR complicado, constipación/fecaloma; ginecológicas (<b>embarazo ectópico</b>, quiste anexial, EPI, torsión); urológicas (cólico renal, pielonefritis); hernia.`]
]);

add("chc", [
[1,0,"Hepatocarcinoma: factores de riesgo y vigilancia.",
`<b>Cirrosis</b> de cualquier causa (80–90 %), <b>hepatitis B</b> (incluso sin cirrosis), hepatitis C, alcohol, MASH, aflatoxinas, hemocromatosis, tabaco.<br>
Vigilancia en cirróticos: <b>ecografía c/6 meses ± α-fetoproteína</b>.<br>
Clínica: descompensación de una cirrosis estable, dolor en hipocondrio derecho, pérdida de peso, trombosis portal, hemoperitoneo.`],
[1,0,"Hepatocarcinoma: diagnóstico y tratamiento.",
`<b>TAC o RM trifásica</b>: realce intenso en fase <b>arterial</b> + <b>lavado</b> en fase portal/tardía en un cirrótico → diagnóstico <b>sin biopsia</b> (LI-RADS 5).<br>
<b>AFP</b> &gt;400 ng/ml muy sugestiva (baja sensibilidad).<br>
Tto según BCLC: resección, ablación, <b>trasplante</b> (criterios de Milán: 1 nódulo ≤5 cm o hasta 3 ≤3 cm, sin invasión vascular), quimioembolización, sistémico (atezolizumab + bevacizumab).`],
[1,0,"Marcadores tumorales: cuál corresponde a cada tumor y para qué sirven.",
`<b>AFP</b>: hepatocarcinoma, tumores germinales no seminomatosos · <b>CEA</b>: colorrectal · <b>CA 19-9</b>: páncreas, vía biliar · <b>CA-125</b>: ovario · <b>PSA</b>: próstata · <b>β-hCG</b>: germinales, coriocarcinoma.<br>
Sirven para <b>seguimiento, respuesta al tratamiento y recurrencia</b>, <span class="no">no para screening ni diagnóstico</span> (excepto AFP en cirróticos; PSA discutido).<br>
Las metástasis hepáticas son más frecuentes que el tumor primario.`]
]);

add("pan", [
[1,0,"Pancreatitis aguda: criterios diagnósticos.",
`<b>2 de 3</b> (Atlanta revisada):<br>
1) Dolor abdominal típico (epigástrico intenso, <b>en cinturón</b>/a la espalda)<br>
2) <b>Amilasa y/o lipasa ≥3 veces</b> el límite superior (lipasa más específica y dura más)<br>
3) Imagen compatible (TAC con contraste, RM, eco)`],
[1,0,"Causas de pancreatitis aguda, incluidos los fármacos.",
`<b>Biliar</b> (la más frecuente) y <b>alcohol</b> (≈70–80 % juntas), <b>hipertrigliceridemia</b> (&gt;1000), post-CPRE, <b>hipercalcemia</b>, trauma, infecciones (parotiditis, CMV, HIV, áscaris), autoinmune (IgG4), tumores, páncreas divisum, genéticas, picadura de escorpión, idiopática.<br>
<b>Fármacos</b>: <b>azatioprina/6-mercaptopurina</b>, <b>ácido valproico</b>, estrógenos, <b>tiazidas</b>, furosemida, <b>sulfonamidas/TMP-SMX</b>, metronidazol, tetraciclinas, pentamidina, didanosina, L-asparaginasa, mesalazina, corticoides, IECA.`],
[2,0,"Pancreatitis aguda: gravedad y tratamiento.",
`Gravedad: leve (sin falla orgánica) · moderadamente grave (falla &lt;48 h o complicaciones locales) · grave (falla orgánica persistente &gt;48 h). Escalas: BISAP, Ranson, PCR &gt;150 a las 48 h.<br>
Tto: <b>hidratación precoz con Ringer lactato</b> moderada (evitar sobrecarga), analgesia (opioides permitidos), <b>alimentación oral precoz</b> o enteral; <span class="no">no ATB profilácticos</span> (solo necrosis infectada → carbapenem); CPRE urgente si colangitis; colecistectomía en la misma internación si biliar leve.`]
]);

add("eii", [
[1,0,"Enfermedad de Crohn vs colitis ulcerosa.",
`<table class="t"><tr><th></th><th>Crohn</th><th>Colitis ulcerosa</th></tr>
<tr><td>Localización</td><td>Boca a ano (íleon terminal + colon derecho)</td><td>Solo colon, <b>desde el recto</b></td></tr>
<tr><td>Distribución</td><td><b>Discontinua</b> (lesiones salteadas)</td><td><b>Continua</b></td></tr>
<tr><td>Profundidad</td><td><b>Transmural</b> (fístulas, abscesos, estenosis)</td><td>Mucosa/submucosa</td></tr>
<tr><td>Histología</td><td><b>Granulomas</b> no caseificantes, empedrado</td><td>Abscesos crípticos, pseudopólipos</td></tr>
<tr><td>Clínica</td><td>Diarrea, dolor en FID, pérdida de peso, enfermedad perianal</td><td><b>Diarrea con sangre</b>, pujo, tenesmo</td></tr>
<tr><td>Tabaco</td><td>Empeora</td><td>Protector</td></tr>
<tr><td>Anticuerpos</td><td><b>ASCA +</b></td><td><b>p-ANCA +</b></td></tr>
<tr><td>Complicaciones</td><td>Fístulas, estenosis, malabsorción (B12, litiasis)</td><td><b>Megacolon tóxico</b>, CCR, colangitis esclerosante</td></tr></table>`],
[1,0,"Manifestaciones extraintestinales y tratamiento de la EII.",
`Extraintestinales: artritis periférica y axial, <b>eritema nudoso</b>, pioderma gangrenoso, uveítis/epiescleritis, colangitis esclerosante (CU), ↑ riesgo de <b>trombosis venosa</b>, osteoporosis, anemia.<br>
Dx: colonoscopía con ileoscopia y biopsias, <b>calprotectina fecal</b>, entero-RM; descartar infecciones (C. difficile).<br>
Tto: mesalazina (CU leve), corticoides (brotes), azatioprina/metotrexato, biológicos (anti-TNF, vedolizumab, ustekinumab); cirugía (curativa en CU, no en Crohn).`]
]);

add("nef", [
[1,1,"Síndrome nefrótico: definición y clínica.",
`<b>Proteinuria &gt;3,5 g/24 h</b> (cociente proteína/creatinina &gt;3–3,5 g/g) + <b>hipoalbuminemia</b> (&lt;3 g/dl) + <b>edemas</b> + <b>hiperlipidemia/lipiduria</b> (cuerpos ovales grasos, cruz de malta).<br>
Lesión del <b>podocito</b>/barrera de filtración. Edema blando con fóvea, palpebral matinal → anasarca; <b>orina espumosa</b>; sedimento sin hematuria importante; PA y función renal habitualmente normales al inicio.`],
[1,1,"Síndrome nefrítico: definición y clínica.",
`Inflamación glomerular:<br>
• <b>Hematuria glomerular</b>: GR dismórficos (acantocitos) y <b>cilindros hemáticos</b> (patognomónicos)<br>
• Proteinuria &lt;3,5 g/día<br>
• <b>HTA</b> · <b>oliguria</b> · <b>edemas</b> (por retención de Na y agua, no por hipoalbuminemia)<br>
• ↓ TFG / ↑ creatinina<br>
GN rápidamente progresiva: pérdida de &gt;50 % de la función en días-semanas, semilunas → urgencia (pulsos de corticoides + ciclofosfamida/rituximab ± plasmaféresis).`],
[2,1,"Nefrótico vs nefrítico: cuadro comparativo.",
`<table class="t"><tr><th></th><th>Nefrótico</th><th>Nefrítico</th></tr>
<tr><td>Proteinuria</td><td class="no">&gt;3,5 g/día</td><td>&lt;3,5 g/día</td></tr>
<tr><td>Hematuria</td><td>Escasa/ausente</td><td class="no">Dismórfica + cilindros hemáticos</td></tr>
<tr><td>Albúmina</td><td>Muy baja</td><td>Normal o leve ↓</td></tr>
<tr><td>Edema</td><td>Por ↓ presión oncótica (+ retención)</td><td>Por retención de Na</td></tr>
<tr><td>PA</td><td>Normal</td><td>↑</td></tr>
<tr><td>Función renal</td><td>Normal (inicio)</td><td>↓, oliguria</td></tr>
<tr><td>Lípidos</td><td>↑</td><td>Normales</td></tr>
<tr><td>Lesión</td><td>Podocito</td><td>Inflamación/proliferación</td></tr></table>`],
[2,0,"Complicaciones del síndrome nefrótico y su mecanismo.",
`• <b>Trombosis</b> (vena renal, TVP, TEP): pérdida urinaria de <b>antitrombina III</b> + ↑ síntesis hepática de fibrinógeno y factores<br>
• <b>Infecciones</b> (peritonitis neumocócica, celulitis): pérdida de IgG y complemento<br>
• <b>Hiperlipidemia</b> → aterosclerosis (↑ síntesis hepática de lipoproteínas)<br>
• Desnutrición, hipocalcemia (pérdida de proteína transportadora de vit D), hipotiroidismo (pérdida de TBG), IRA.`],
[1,1,"Causas más frecuentes de síndrome nefrótico en adultos.",
`<b>Secundarias</b>: <b>nefropatía diabética</b> (la más frecuente en adultos), amiloidosis (mieloma, inflamación crónica), LES (clase V), infecciones (HBV, HCV, HIV, sífilis), neoplasias, fármacos (AINE).<br>
<b>Primarias</b>: <b>glomerulopatía membranosa</b> (anti-PLA2R; también secundaria a tumores, HBV, LES; la que más trombosa la vena renal), <b>GEFS</b> (también por HIV, obesidad, heroína), cambios mínimos (niños; en adultos por AINE, linfoma de Hodgkin), membranoproliferativa (HCV).`],
[1,1,"Causas más frecuentes de síndrome nefrítico en adultos y el valor del complemento.",
`• <b>Nefropatía por IgA</b> (la GN primaria más frecuente): hematuria 1–2 días después de una infección respiratoria — <b>C3 normal</b><br>
• <b>Postinfecciosa</b> (postestreptocócica 1–3 semanas tras faringitis): <b>C3 bajo transitorio</b>, ASTO ↑<br>
• <b>Nefritis lúpica III/IV</b>: <b>C3 y C4 bajos</b><br>
• Membranoproliferativa (HCV), crioglobulinemia, endocarditis: C3 bajo<br>
• <b>Vasculitis ANCA</b>, anti-MBG (Goodpasture), Schönlein-Henoch: complemento normal.`],
[2,0,"¿Qué estudios pedís ante un síndrome nefrótico o nefrítico?",
`Sedimento urinario, proteinuria de 24 h o cociente proteína/creatinina, creatinina, albúmina, lípidos, <b>C3/C4</b>, ANA, anti-dsDNA, ANCA, anti-MBG, anti-PLA2R, serologías HBV/HCV/HIV/VDRL, ASTO, crioglobulinas, proteinograma e inmunofijación + cadenas livianas (mieloma/amiloide), HbA1c, <b>fondo de ojo</b> (retinopatía apoya nefropatía diabética), ecografía renal; <b>biopsia renal</b> (salvo nefropatía diabética típica).`],
[1,0,"Tratamiento general del síndrome nefrótico.",
`<b>IECA/ARA II</b> (antiproteinúricos), restricción de sodio, diuréticos de asa, <b>estatinas</b>, anticoagulación profiláctica si albúmina muy baja (&lt;2–2,5 en membranosa) o trombosis, vacunas (neumococo, influenza) + tratamiento específico de la causa (corticoides en cambios mínimos, rituximab en membranosa, etc.).`],
[3,1,"Nefropatía diabética y nefritis lúpica en el contexto nefrótico/nefrítico: ¿cuándo sospechar otra causa en un diabético?",
`<b>Nefropatía diabética</b>: habitualmente nefrótica, de evolución lenta, con retinopatía. Sospechar otra causa (→ biopsia) si: instalación rápida de proteinuria o caída de la TFG, <b>ausencia de retinopatía</b> (DBT1), <b>hematuria activa/cilindros</b>, DBT de &lt;5 años (DBT1), signos de enfermedad sistémica, caída &gt;30 % de la TFG con IECA.<br>
<b>Nefritis lúpica</b>: clase III/IV → nefrítico; clase V → nefrótico.`],
[3,0,"Caso de mesa: mujer de 70 años con edemas, DBT2 mal controlada e HTA. ¿Qué pensás?",
`Lo más probable: <b>nefropatía diabética</b> con síndrome nefrótico (pedir proteinuria, albúmina, sedimento, creatinina, fondo de ojo).<br>
Pero a los 70 pensar también: <b>membranosa paraneoplásica</b>, <b>amiloidosis/mieloma</b> (proteinograma, cadenas livianas), IC, fármacos (<b>amlodipina</b>, AINE, glitazonas), hipotiroidismo.<br>
Tto: IECA/ARA II, iSGLT2, diuréticos, estatina, control glucémico y de PA.`]
]);

add("ede", [
[2,0,"¿Cuáles son los mecanismos de formación de edema (fuerzas de Starling)?",
`• <b>↑ presión hidrostática capilar</b>: IC, insuficiencia venosa, TVP, retención renal de Na, fármacos<br>
• <b>↓ presión oncótica</b>: hipoalbuminemia (nefrótico, cirrosis, desnutrición, enteropatía perdedora)<br>
• <b>↑ permeabilidad capilar</b>: inflamación, sepsis, quemaduras, angioedema<br>
• <b>Obstrucción linfática</b>: linfedema (sin fóvea, piel de naranja, signo de Stemmer).`],
[1,0,"Los grandes síndromes edematosos: cardíaco, hepático y renal.",
`<table class="t"><tr><th></th><th>Cardíaco</th><th>Hepático</th><th>Renal (nefrótico)</th></tr>
<tr><td>Distribución</td><td>Declive, <b>vespertino</b>, MMII</td><td>Predomina <b>ascitis</b></td><td><b>Palpebral matinal</b> → anasarca</td></tr>
<tr><td>Ingurgitación yugular</td><td class="no">Sí</td><td>No</td><td>No</td></tr>
<tr><td>Acompañantes</td><td>Disnea, ortopnea, R3, hepatomegalia</td><td>Estigmas de hepatopatía, circulación colateral</td><td>Orina espumosa, proteinuria</td></tr>
<tr><td>Laboratorio</td><td>BNP ↑</td><td>Albúmina ↓, TP ↑, plaquetas ↓</td><td>Proteinuria &gt;3,5 g, albúmina ↓↓</td></tr></table>
Otros: <b>hipotiroidismo</b> (mixedema sin fóvea), <b>fármacos</b> (amlodipina, AINE, corticoides, glitazonas, pregabalina), desnutrición, embarazo, idiopático cíclico.`],
[1,0,"Edema unilateral vs bilateral.",
`<b>Unilateral</b> → causa <b>local</b>: <span class="no">TVP (descartar siempre)</span>, celulitis/erisipela, quiste de Baker roto, insuficiencia venosa asimétrica, linfedema, trauma/hematoma, compresión pélvica.<br>
<b>Bilateral</b> → causa <b>sistémica</b> (cardíaca, hepática, renal, hipoalbuminemia, hipotiroidismo, fármacos) o local bilateral (insuficiencia venosa, obesidad, inmovilidad); TVP bilateral/cava es rara.`],
[3,0,"Caso de mesa: paciente de 70 años con edemas en MMII. ¿Cómo lo estudiás?",
`<b>Anamnesis</b>: disnea/ortopnea, alcohol/hepatopatía, orina espumosa, <b>fármacos</b> (amlodipina, AINE), hipotiroidismo, inmovilidad.<br>
<b>Examen</b>: uni o bilateral, fóvea, <b>ingurgitación yugular</b>, crepitantes, R3, ascitis, estigmas hepáticos, piel (estasis).<br>
<b>Lab</b>: creatinina, <b>orina con proteinuria</b>, albúmina, hepatograma, TP, TSH, BNP; eco abdominal, ecocardiograma; Doppler si unilateral.`]
]);

add("ira", [
[1,0,"Definición de insuficiencia renal aguda (KDIGO).",
`↑ creatinina <b>≥0,3 mg/dl en 48 h</b>, o <b>≥1,5 veces</b> el basal en 7 días, o diuresis <b>&lt;0,5 ml/kg/h por 6 h</b>. Estadios 1–3.`],
[1,0,"Causas de IRA prerrenal, renal y posrenal.",
`<b>Prerrenal</b> (la más frecuente): hipovolemia (vómitos, diarrea, hemorragia, diuréticos, tercer espacio), ↓ gasto cardíaco (IC), vasodilatación (sepsis, cirrosis/SHR), fármacos que alteran la autorregulación (<b>AINE</b>: contraen la aferente; <b>IECA/ARA II</b>: dilatan la eferente).<br>
<b>Renal</b>: <b>NTA</b> (isquémica o tóxica: aminoglucósidos, contraste, rabdomiólisis), nefritis intersticial aguda (betalactámicos, AINE, IBP), glomerular (GNRP), vascular (microangiopatía, ateroembolia).<br>
<b>Posrenal</b>: obstrucción bilateral (o en monorreno): <b>HBP</b>, tumores, litiasis, vejiga neurogénica, sonda obstruida, fármacos que retienen orina.`],
[2,0,"Índices urinarios para diferenciar IRA prerrenal de NTA (FENa, osmolaridad).",
`<table class="t"><tr><th></th><th>Prerrenal</th><th>NTA</th></tr>
<tr><td><b>FENa</b></td><td class="ok">&lt;1 %</td><td class="no">&gt;2 %</td></tr>
<tr><td>FE urea (si diuréticos)</td><td>&lt;35 %</td><td>&gt;50 %</td></tr>
<tr><td>Na urinario</td><td>&lt;20</td><td>&gt;40</td></tr>
<tr><td><b>Osm urinaria</b></td><td>&gt;500 (concentra)</td><td>&lt;350 (isostenuria)</td></tr>
<tr><td>Densidad</td><td>&gt;1020</td><td>~1010</td></tr>
<tr><td>Urea/creatinina</td><td>↑ (&gt;40)</td><td>&lt;20–30</td></tr>
<tr><td>Sedimento</td><td>Anodino, cilindros hialinos</td><td>Cilindros granulosos "pardo-fangosos"</td></tr></table>
FENa = (Na orina × Cr plasma) / (Na plasma × Cr orina) × 100. Por qué: el túbulo sano reabsorbe Na ávidamente; el túbulo necrótico no.<br>
FENa &lt;1 % sin ser prerrenal: SHR, GN aguda, contraste, rabdomiólisis temprana.`],
[1,0,"Indicaciones de diálisis urgente en la IRA.",
`<b>AEIOU</b>:<br>
<b>A</b>cidosis metabólica refractaria (pH &lt;7,1)<br>
<b>E</b>lectrolitos: hiperpotasemia &gt;6,5 o con cambios ECG refractaria<br>
<b>I</b>ntoxicaciones dializables (litio, metanol, etilenglicol, salicilatos)<br>
<b>O</b>verload: sobrecarga de volumen/EAP refractario<br>
<b>U</b>remia sintomática (encefalopatía, pericarditis, sangrado).`],
[2,0,"Rabdomiólisis: causas, mecanismo de la NTA y laboratorio.",
`Causas: trauma/aplastamiento, <b>inmovilidad prolongada</b> (coma, alcohol), ejercicio extenuante, convulsiones, golpe de calor, <b>fármacos (estatinas, sobre todo con fibratos)</b>, cocaína, hipopotasemia, infecciones.<br>
NTA: la <b>mioglobina</b> filtrada precipita en los túbulos (cilindros, orina ácida) + toxicidad del hierro hem + vasoconstricción + hipovolemia.<br>
Lab: <b>CPK &gt;5× LSN</b> (riesgo de IRA si &gt;15.000–20.000), orina oscura, <b>tira reactiva + para sangre sin GR en el sedimento</b>, <span class="no">hiperpotasemia</span>, hiperfosfatemia, hipocalcemia, hiperuricemia, acidosis con AG ↑.`],
[2,0,"Tratamiento de la rabdomiólisis.",
`<b>Hidratación precoz y agresiva</b> con SF para diuresis de <b>200–300 ml/h</b> hasta CPK &lt;5000; ECG y corrección de la <b>hiperpotasemia</b>; no corregir la hipocalcemia salvo sintomática (precipita); bicarbonato y manitol sin evidencia clara; fasciotomía si síndrome compartimental; diálisis si indicación.`],
[3,0,"Caso de mesa: paciente de 17 años con postoperatorio de apendicectomía de 72 h que no orina hace 48 h. ¿Qué hacés?",
`1) <b>Descartar posrenal primero</b>: globo vesical/retención urinaria (anestesia, opioides, dolor) → examen + <b>ecografía o sondaje vesical</b> (diagnóstico y terapéutico).<br>
2) <b>Prerrenal</b>: hipovolemia (ayuno, pérdidas, fiebre, sangrado, tercer espacio) → evaluar volemia, prueba de carga.<br>
3) <b>Renal</b>: NTA por sepsis (absceso/peritonitis), nefrotóxicos (aminoglucósidos, AINE, contraste).<br>
Lab urgente: creatinina, urea, <b>potasio</b>, gases, Na/osm/FENa urinarios, sedimento.`]
]);

add("cad", [
[3,0,"Caso de mesa: paciente de 21 años con DBT1 desde la infancia y deterioro del sensorio. ¿Qué hacés primero?",
`<b>Glucemia capilar inmediata</b> (todo deterioro del sensorio en un diabético es hipoglucemia hasta demostrar lo contrario).<br>
• Si &lt;70: <span class="d">dextrosa 25 g EV</span>; sin vía, <span class="d">glucagón 1 mg IM</span>. <span class="no">Nada por boca</span> si no está despierto. Al despertar: hidratos complejos y controles seriados.<br>
• Si está alta: pensar en <b>cetoacidosis</b> (gases, cetonas, iones).<br>
Buscar la causa: dosis de insulina, comida omitida, ejercicio, <b>alcohol</b>, hipoglucemia inadvertida (DBT de larga data). Diferenciales: intoxicación, convulsión, ACV, meningitis.`]
]);
add("iam", [
[3,0,"Caso de mesa: paciente de 65 años con HTA, DBT, dislipemia, obesidad, IAM previo y psoriasis, sin tratamiento. Solo te piden el tratamiento farmacológico.",
`• <b>AAS 100 mg/día</b> (prevención secundaria)<br>
• <b>Estatina de alta intensidad</b>: atorvastatina 40–80 mg o rosuvastatina 20–40 mg (LDL &lt;55; + ezetimibe si no llega)<br>
• <b>IECA o ARA II</b> (HTA + DBT + post-IAM, nefroprotección) ± BCC o tiazida hasta PA &lt;130/80<br>
• <b>Betabloqueante</b> (post-IAM)<br>
• DBT: <b>metformina + iSGLT2 o agonista GLP-1</b> con beneficio CV demostrado (el aGLP-1 además ayuda con el peso)<br>
<div class="warn">Los <b>betabloqueantes pueden empeorar la psoriasis</b> (igual que litio y antipalúdicos): igual están indicados post-IAM, pero vigilar. Si la psoriasis requiere sistémico, el metotrexato es hepatotóxico en un obeso con probable hígado graso. La psoriasis grave aumenta por sí sola el riesgo CV.</div>`]
]);
add("hd", [
[3,0,"Caso de mesa: paciente de 60 años con hematemesis (o mujer de 45 con heces oscuras). ¿Qué preguntás y qué hacés?",
`<b>Anamnesis</b>: <b>AINE/AAS</b>, anticoagulantes/antiagregantes, alcohol o hepatopatía (várices), vómitos previos (Mallory-Weiss), úlcera o H. pylori previos, pérdida de peso/disfagia (cáncer), hierro o bismuto (falsa melena), síncope o mareos.<br>
<b>Examen</b>: <b>signos vitales</b> (shock, ortostatismo), estigmas de hepatopatía, <b>tacto rectal</b> (melena).<br>
<b>Conducta</b>: 2 vías gruesas, laboratorio con grupo y factor, cristaloides, transfusión si Hb &lt;7, IBP EV, VEDA en &lt;24 h (si cirrosis: + terlipresina y ceftriaxona).`]
]);
add("men", [
[3,0,"Caso de mesa: hombre de 40 años con cefalea, rigidez de nuca, fiebre y vómitos. ¿Qué hacés, incluidos los contactos?",
`Meningitis bacteriana probable (a los 40: neumococo o meningococo).<br>
1) Hemocultivos → 2) <b>dexametasona + ceftriaxona 2 g c/12 h + vancomicina</b> (sin ampicilina si no hay FR para Listeria) → 3) TAC solo si hay criterio → 4) PL.<br>
<b>Aislamiento respiratorio</b> las primeras 24 h de ATB (meningococo).<br>
<b>Quimioprofilaxis</b> de contactos cercanos si es meningococo: <span class="d">rifampicina 600 mg c/12 h × 2 días</span>, ciprofloxacina 500 mg dosis única o ceftriaxona 250 mg IM. Notificación obligatoria.`]
]);
add("tep", [
[3,0,"Caso de mesa: paciente en el postoperatorio de cirugía de rodilla con disnea y dolor torácico de inicio súbito. ¿Qué preguntás sobre la profilaxis?",
`¿Recibió <b>tromboprofilaxis</b>? (HBPM, rivaroxabán, apixabán, compresión mecánica), ¿deambulación precoz?, ¿cuántos días? — la cirugía de rodilla/cadera es la de mayor riesgo y requiere profilaxis 10–35 días.<br>
Luego igual que todo TEP: estabilidad hemodinámica → Wells (probabilidad alta) → <b>anticoagular</b> y <b>angio-TC</b>. Diferenciales: IAM perioperatorio, neumonía/atelectasia, embolia grasa (fracturas), EAP por sobrecarga.`]
]);

// Preguntas de Roberto Parodi — "Clase de Consulta Abierta Clínica Médica" (YouTube, canal Alde Ciencias Médicas)
// Formato: [nivel, ★, pregunta, respuesta, subtema, segundo del video]
AREAS["Roberto Parodi (YT)"]="#8fd3ff";
TOPICS.unshift(["parodi","Preguntas de Roberto Parodi YT",118,"Roberto Parodi (YT)"]);
const PARODI_VIDEO="https://www.youtube.com/watch?v=yPatQQVcNB8";
add("parodi", [
// ---------- ACV ----------
[1,1,"¿Cuál es la presentación clínica más frecuente de un ACV isquémico aterotrombótico?",
`Se instala <b>más o menos progresivamente</b> (no tan súbito como el embólico o el hemorrágico — es orientativo, no absoluto).<br>
Pérdida de funciones neurológicas <b>focales</b> según el territorio: afasia, hemiplejía, amaurosis fugaz. <b>No es común que venga con alteración del sensorio o en coma</b>: para eso tendría que ser muy grande, con hipertensión endocraneana.`,"ACV",21],
[3,1,"Caso: se levantó a las 4 AM, se le cayó el vaso porque no tenía fuerza en la mano, debilidad de la pierna del mismo lado y desviación de la comisura labial. ¿Qué hacés?",
`1) <b>Signos vitales</b>, Glasgow, conciencia; oxígeno si hace falta.<br>
2) Definir con <b>imagen</b> si es isquémico o hemorrágico: "el tratamiento es diametralmente opuesto".<br>
3) <mark>Trasladarlo a un lugar con unidad de stroke</mark> (imágenes + capacidad de reperfusión). No dejarlo en la casa, ni en la salita, ni en un hospital de baja complejidad.<br>
4) Si llega en tiempo y es candidato → reperfusión.<br>
Las escalas de stroke son útiles para estratificar, pero no hace falta memorizarlas.`,"ACV",116],
[2,1,"ACV isquémico fuera de ventana (llega 20 h después): ¿antiagregás o anticoagulás? ¿Qué más le das?",
`<b>Antiagregar</b> (no es lo mismo que anticoagular): <b>aspirina o clopidogrel</b>, no ambos (no es como en el coronario).<br>
Diferencia aspirina vs clopidogrel: pequeño beneficio relativo del clopidogrel, muy estadístico; en el hospital prefiere <b>aspirina</b> (barata, el paciente la cumple).<br>
+ <b>Estatina temprano, sí o sí, de alta intensidad</b> (ya está en prevención secundaria): <span class="d">atorvastatina 80 mg</span> (40 puede ser opción, "no menos que eso"). <span class="no">No simvastatina 5 mg.</span>`,"ACV",254],
[3,1,"ACV cardioembólico: ¿cuándo se anticoagula?",
`<b>Conceptualmente no se anticoagula en agudo</b>: riesgo de <b>transformación hemorrágica</b> del tejido necrótico, y el paciente suele venir con la presión alta.<br>
Se empieza <b>después de la 1ª–2ª semana</b> si está estable (busca evitar una nueva embolia).<br>
Excepciones para plantearlo antes: está <b>sumando focos</b> en distintos territorios o en progresión. "No disparen el automático".`,"ACV",462],
[2,0,"¿Cómo se sospecha una fibrilación auricular como causa de un ACV?",
`Muchas veces la FA se diagnostica <b>en el momento del ACV</b>. Sospechala si en la RM o en las imágenes hay <b>focos previos en distintos territorios</b>. Como puede ser <b>paroxística</b> (estar en sinusal al internarse) → <b>Holter, a veces prolongado</b>, para pesquisar episodios.`,"ACV",593],
[1,1,"¿Qué estudios complementarios le hacés a un paciente con sospecha de ACV, además de la imagen cerebral?",
`Buscar la causa:<br>
• <b>Electrocardiograma</b> (casi siempre)<br>
• <b>Ecocardiograma</b> (casi siempre)<br>
• <b>Doppler de vasos de cuello</b>: si hay obstrucción carotídea importante y el foco no fue tan grande, puede requerir revascularización (endarterectomía o stent: decisión del especialista)<br>
• Laboratorio.`,"ACV",674],
[2,1,"¿Cómo manejás la presión arterial en la fase aguda del ACV isquémico?",
`Suelen llegar con <b>presión elevada</b> (hipertensos de base + autorregulación).<br>
<b>Salvo que esté muy alta, no se toca inicialmente</b>: no bajar por reflejo de 170/100 a 110/70.<br>
• Si va a <b>trombolíticos</b>: más controlada (↑ riesgo de sangrado).<br>
• Fuera de ventana: se tolera más alta las primeras <b>24–48 h</b>; hasta ~<b>180/110</b> se puede tolerar.<br>
• Si se baja, <b>de a poquito</b>. "Nadie busca normotensión".<br>
Error de guardia: bajarla de golpe → ↑ área de necrosis y secuelas.`,"ACV",738],
[2,1,"Pista: 'área de penumbra'. ¿Por qué no hay que bajar la presión en el ACV agudo?",
`<b>Core</b>: área necrótica, irreversible. <b>Penumbra</b>: periferia con neuronas que todavía reciben algo de irrigación por <b>colaterales</b> (y por la hipertensión) → es lo que querés salvar.<br>
<b>Presión de perfusión cerebral = PAM − presión intracraneana</b>. Con edema (citotóxico por isquemia; más en el hemorrágico) sube la PIC → necesitás <b>más PAM</b> para que llegue sangre al tejido "golpeado pero no necrótico".`,"ACV",866],
// ---------- MAPA ----------
[2,0,"¿Qué es la 'marea hipertensiva matutina' (morning surge) y por qué se relaciona con ACV?",
`Pico de presión <b>antes de despertar</b> por activación de neurotransmisores y aminas vasoactivas (adrenalina). Es fisiológico y no lo tienen todos. En un paciente con placas y lesiones, en ese horario se instalan con más frecuencia los eventos. En el MAPA es <b>un dato más</b>: no es la razón para pedirlo.`,"MAPA",1101],
[1,1,"¿Por qué pedirías un MAPA (monitoreo ambulatorio de presión de 24 h)?",
`Indicación más frecuente: <b>confirmar si es un verdadero hipertenso</b> o tiene <b>HTA de guardapolvo blanco</b> (muy frecuente: <b>20–30 %</b>).<br>
Otras fuertes: <b>hipertensión oculta</b> (enmascarada), detectar <b>hipotensiones</b>, ver si está <b>bien controlado</b>.<br>
Buscar variabilidad <b>no es el objetivo principal</b>.`,"MAPA",1183],
[1,1,"¿Cuáles son los datos más importantes a analizar en un MAPA?",
`1) <b>Promedio de presión de las 24 h</b>.<br>
2) <b>Promedios diurno y nocturno</b> y la relación entre ellos → <b>patrón</b>: dipper, non-dipper, dipper invertido (riser), hiperdipper.<br>
Lo demás (variabilidad, FC, cargas sistólica/diastólica) es información adicional menos validada. Más variabilidad = más riesgo, pero son "dos cosas distintas": patrón ≠ variabilidad.`,"MAPA",1260],
[2,0,"¿Por qué no se toman decisiones con un control aislado de presión?",
`La PA es <b>muy variable</b>: el mismo paciente puede tener 110/70 a la mañana y 160/95 a la tarde (normotenso o "grado 2" según la hora del turno).<br>
Hay que ver <b>tendencia con muchos controles, sobre todo fuera del consultorio</b> (MAPA, monitoreo domiciliario, enfermero, farmacéutico): la presión fuera del consultorio se correlaciona mejor con eventos y mortalidad.<br>
(La que más se correlaciona con riesgo sería la <b>presión aórtica central</b>, aún experimental.)`,"MAPA",1460],
// ---------- Crisis hipertensiva ----------
[1,1,"¿Cuál es la situación más frecuente de presiones muy altas en la guardia o la farmacia?",
`La <b>hipertensión severa aislada</b> (sin daño agudo de órgano): <mark>por lejos</mark> mucho más frecuente que la verdadera emergencia (estudio argentino <b>RENACE</b>).<br>
Tratarla como emergencia es un error: <b>se puede hacer más daño que beneficio</b> bajándola de golpe. Hay tendencia a dejar de llamarla urgencia y sacarla del escenario de guardia.`,"Crisis hipertensiva",1610],
[1,0,"¿Qué paciente tiene típicamente una hipertensión severa aislada?",
`Un <b>hipertenso no controlado o que no sabe que es hipertenso</b>, a veces ya con daño de órgano crónico (HVI, daño renal), que casualmente se tomó la presión en una farmacia: "vaya corriendo que tiene 180/110" — y capaz que hace tiempo que está con esa presión.`,"Crisis hipertensiva",1736],
[2,1,"¿Qué hacés con una hipertensión severa aislada en la guardia?",
`• <b>Buen interrogatorio y examen</b> (signos neurológicos, sensorio, rales, falla renal o cardíaca previa): "la presión es solo un dato en el contexto del paciente".<br>
• Buscar causas: dolor, estrés (choque, fractura).<br>
• <b>Reposo ~30 min y volver a tomar</b>: un porcentaje baja solo.<br>
• Si sigue muy alta: preferir <b>su fármaco habitual, vía oral</b> (no hay diferencias entre enalapril, amlodipina o bisoprolol).<br>
• Derivar al médico de cabecera, controles en la semana. No hace falta normotensarlo ni diagnosticarlo ahí.`,"Crisis hipertensiva",1790],
[2,1,"¿Se usa nifedipina sublingual o furosemida IM en la guardia para bajar la presión?",
`<span class="no">No.</span> <b>Nifedipina</b> (cápsula pinchada debajo de la lengua): baja de golpe, dejó de usarse hace al menos 15 años; "no uses ningún fármaco de acción rápida y bajada fuerte".<br>
<b>Furosemida IM</b>: sin ningún trabajo que la avale y <b>antifisiopatológica</b>: el hipertenso severo suele tener <b>volemia baja</b> (natriuresis por presión) → el diurético baja la presión de golpe, ↓ flujo plasmático renal, activa <b>simpático y renina-angiotensina-aldosterona</b> → rebote con más presión.`,"Crisis hipertensiva",2034],
[1,1,"¿Cuáles son las verdaderas emergencias hipertensivas?",
`Hipertensión con <b>daño agudo de órgano blanco</b>: <b>edema agudo de pulmón</b>/IC, <b>disección aórtica</b>, <b>encefalopatía hipertensiva</b>, <b>insuficiencia renal aguda</b>, (ACV, SCA).<br>
Pistas: convulsiones, depresión del sensorio, disnea, dolor de pecho, crepitantes. Condiciones de riesgo: <b>embarazada</b>, o un paciente con alto riesgo de hacerlo (ej. IC crónica con 180) → no mandarlo a su casa.<br>
Mucho menos frecuentes, pero está en juego la vida o un órgano.`,"Crisis hipertensiva",1802],
[2,1,"En una verdadera emergencia hipertensiva, ¿dónde se trata y qué características tiene la droga ideal?",
`En <b>terapia intensiva con monitoreo continuo</b> de la presión arterial (media).<br>
Droga <b>endovenosa</b>, de <b>latencia de acción corta</b> y <b>vida media corta</b>: se puede <b>titular</b> y, si te pasás, la cortás y el efecto se va.<br>
Bajar ~<b>20 %</b> inicialmente.<br>
Para el examen de clínica no pide memorizar la droga de cada emergencia ("con un smartphone lo tenés"): pide <b>diferenciar la verdadera emergencia</b>.`,"Crisis hipertensiva",1932],
[3,0,"¿Cuándo es mandatorio el fondo de ojo en un hipertenso severo? ¿Y los vómitos?",
`<b>Fondo de ojo</b>: mandatorio en la sospecha de <b>encefalopatía hipertensiva</b>. Es muy raro un edema de papila sin clínica: suele venir con el "paquete" (200/120 + obnubilación + vómitos + bradicardia). Si podés hacerlo, es simple y accesible.<br>
<b>Vómitos</b>: si son <b>en chorro</b> con cefalea y presión muy severa → sospechar encefalopatía hipertensiva. Si vomita por una colecistitis o gastritis, es otro tema. En la HTE los vómitos suelen ser <b>tardíos</b> y acompañados de otros síntomas.`,"Crisis hipertensiva",2380],
// ---------- Arritmias / FA ----------
[1,1,"¿Qué tiene que saber de arritmias un médico de atención primaria?",
`Reconocer las <b>arritmias más importantes en el ECG</b>, identificar las que ponen en <b>riesgo la vida</b>, y sobre todo el manejo de la más frecuente en consultorio: la <b>fibrilación auricular</b> (pacientes añosos con FR).<br>
No toma tratamiento de arritmias complejas (Wolff-Parkinson-White, bloqueos, indicación de marcapasos). La FV es paro → RCP.`,"Fibrilación auricular",2624],
[1,1,"¿Cómo identificás una fibrilación auricular en un electrocardiograma?",
`• <b>Ausencia de onda P</b><br>
• <b>Fibrilación (ondulación) de la línea de base</b> — no es un "serrucho" regular (eso es aleteo)<br>
• <b>QRS angosto</b> (el problema está en la aurícula; salvo bloqueo de rama o hipertrofia)<br>
• <b>Ritmo irregular</b><br>
Clínica: "<b>delirium cordis</b>" (corazón loco), ritmo irregular a la auscultación.`,"Fibrilación auricular",2725],
[2,1,"¿Cuándo se plantea la cardioversión en la FA?",
`Cuando tiene <b>menos de 48 horas</b> de evolución. Ej.: internado para cirugía, en sinusal, hace fiebre/sepsis con mucho estímulo simpático, fibrila y se <b>descompensa hemodinámicamente</b> → cardioversión.`,"Fibrilación auricular",2862],
[3,1,"Paciente de 70 años, hipertenso y diabético, con FA en el consultorio: ¿por qué en general NO lo cardiovertís?",
`Razón principal: con una <b>aurícula izquierda muy dilatada</b> y una FA <b>crónica</b> (&gt;48 h, a veces &gt;1 año) y muchos FR, las chances de que vuelva a fibrilar son altísimas → la cardioversión sirve "para un rato"; ya están las condiciones electrofisiológicas y anatómicas.<br>
Además: riesgo embólico (habría que descartar trombo con eco transesofágico o anticoagular antes).<br>
Objetivo: <b>anticoagular + controlar la frecuencia</b>.`,"Fibrilación auricular",2930],
[2,1,"¿Se anticoagula la fibrilación auricular?",
`Pensalo al revés: <mark>la mayoría de las FA se anticoagulan</mark>, salvo excepciones (pacientes jóvenes sin otros FR — score bajo — o con mucho riesgo de sangrado). Se balancea con los scores (CHA₂DS₂-VASc). La FA es el escenario de mayor uso de anticoagulantes.`,"Fibrilación auricular",3252],
[2,1,"¿Qué fármacos usás para controlar la frecuencia en la FA y cuándo cada uno?",
`<b>Betabloqueantes</b> (de elección en general), <b>digoxina</b>, <b>bloqueantes cálcicos no dihidropiridínicos</b> (verapamilo, diltiazem).<br>
• <b>FEy baja</b> con respuesta ventricular rápida → <b>digoxina</b> (indicación fuerte): para controlar la frecuencia necesitás dosis altas de BB, que tienen efecto <b>inotrópico negativo</b>. Si usás BB: dosis bajas, selectivos (carvedilol, metoprolol, nebivolol).<br>
• <b>Contraindicación a BB</b> (ej. <b>asmático</b>) sin FEy baja → <b>verapamilo/diltiazem</b>.<br>
• A veces se combinan si cuesta controlarla. Amiodarona es más para cardiovertir.`,"Fibrilación auricular",3312],
[2,1,"Anticoagulación oral en la FA: acenocumarol vs nuevos anticoagulantes (DOAC). Ventajas y desventajas.",
`Es <b>tratamiento oral ambulatorio</b> (no heparina).<br>
<b>DOAC</b> (dabigatrán, rivaroxabán, apixabán): <span class="ok">no requieren control de RIN</span>, más predecibles, menos interacciones, algunos con menos sangrado; en la medicina privada ~90 % los usa.<br>
<span class="no">Desventajas</span>: <b>costo</b> mucho mayor (en la clase: 20–30 mil pesos/mes vs ~2–4 mil el Sintrom), cuidado en <b>insuficiencia renal</b>, muchos <b>no tienen antídoto</b> o es carísimo.<br>
Elegís según riesgo de sangrado, acceso, cobertura, posibilidad de hacer los controles. <b>Acenocumarol</b>: si el RIN se mantiene estable y cumple, no hace falta cambiarlo; si el RIN oscila mucho, pasarlo a un DOAC.`,"Fibrilación auricular",3528],
[1,1,"¿Qué RIN se busca con acenocumarol en la fibrilación auricular?",
`<b>Entre 2 y 3</b>.`,"Fibrilación auricular",4203],
[3,1,"Paciente con acenocumarol y un sangrado importante: ¿le das vitamina K?",
`<b>Vitamina K sola no alcanza en urgencia</b>: hay que esperar que se sinteticen factores nuevos (los ya bloqueados siguen bloqueados).<br>
• RIN fuera de rango sin sangrado → ajustar dosis.<br>
• RIN alto con sangrado menor (gingival, epistaxis mínima) → <b>vitamina K</b> + suspender/ajustar.<br>
• <b>Sangrado mayor</b> → <b>plasma fresco congelado</b> (reponer factores ya). Las plaquetas no son el problema.`,"Fibrilación auricular",3660],
[3,0,"¿Hay un DOAC de primera elección? Si comparás anticoagulantes en un estudio, ¿cuáles son los puntos finales?",
`<b>No hay un DOAC preferido</b>: no hay estudios comparativos cabeza a cabeza (los estudios compararon cada uno con warfarina/Sintrom); puede influir la comodidad (1 o 2 tomas).<br>
Puntos finales: <b>eficacia</b> = disminuir <b>eventos embólicos</b> (sobre todo el <b>ACV</b>) y <b>seguridad</b> = no aumentar los <b>sangrados</b> (el efecto adverso más común). Es muy difícil ver diferencias de mortalidad.<br>
Ej. el estudio de dabigatrán vs warfarina (según la clase): dosis baja con menos sangrado; 150 mg c/12 h con igual sangrado y menos eventos embólicos.`,"Fibrilación auricular",3843],
// ---------- Estatinas / dislipemia ----------
[1,1,"¿Cuáles son los 4 grupos que tienen indicación de estatinas?",
`1) <b>Prevención secundaria</b> (ACV, infarto, arteriopatía periférica, stent): estatina de <b>alta intensidad</b>.<br>
2) <b>LDL ≥190 mg/dl</b>.<br>
3) <b>Diabéticos</b>.<br>
4) Los que no están en ninguno de los anteriores con <b>LDL 70–189</b> y <b>riesgo cardiovascular calculado ≥7,5 % a 10 años</b> (score — ej. pooled cohort del ACC/AHA): riesgo moderado para arriba.<br>
El punto más discutido es el 4° (los scores pueden sobreestimar el riesgo; un estudio vascular de placa puede ayudar a definir).`,"Estatinas y dislipemia",4290],
[2,1,"¿Cuál es el objetivo número uno de dar una estatina?",
`<b>No es que la cifra de colesterol esté "más linda"</b>: es <mark>bajar el riesgo cardiovascular y la mortalidad</mark> — que se muera menos el paciente, que tenga menos ACV y menos infarto. Las estatinas tienen evidencia tremenda de ↓ mortalidad cardiovascular (además estabilizan la placa, efectos pleiotrópicos).`,"Estatinas y dislipemia",4797],
[2,1,"¿Por qué no reemplazar la estatina por omega-3 si los dos bajan el colesterol?",
`El omega-3 (chía, cápsulas) <b>baja el colesterol pero no baja el riesgo cardiovascular</b>. Con igual descenso de LDL (ej. 180 → 160), el que recibió estatina tiene con los años menos placa, menos infarto, menos ACV y menor mortalidad → importan los <b>efectos pleiotrópicos</b>, no solo la cifra. "No se confunda con 'prefiero algo natural'".`,"Estatinas y dislipemia",4896],
[3,1,"Dislipemia mixta (triglicéridos altos, HDL bajo) en un paciente de alto riesgo: ¿estatina o fibrato?",
`<b>Priorizar la estatina</b>: es la que baja el riesgo. Error frecuente: ver los triglicéridos altos (síndrome metabólico) e ir "de cabeza" a los fibratos sin estatina → "ir atrás del número y no del riesgo".<br>
En el síndrome metabólico el LDL puede no ser tan alto (LDL pequeñas y densas, muy aterogénicas) → medir <b>colesterol no-HDL</b>.<br>
<b>Fibrato solo</b>: hipertrigliceridemia familiar sin otros FR con colesterol normal, o TG muy altos (&gt;400; ej. &gt;800–2000 para <b>evitar pancreatitis</b>).<br>
Combinar estatina + fibrato en riesgo residual alto.`,"Estatinas y dislipemia",4970],
[2,1,"Si combinás estatina + fibrato, ¿qué fibrato usás y qué controlás?",
`<b>Fenofibrato o ciprofibrato</b>. <span class="no">No gemfibrozil</span> con estatina: aumenta mucho la toxicidad.<br>
Se acostumbra separarlos (uno a la mañana y otro a la noche) y controlar más de cerca: <b>compromiso muscular</b> (enzimas musculares/CPK) y <b>hepático</b>.`,"Estatinas y dislipemia",5025],
[2,0,"¿Qué hace el ezetimibe y para qué lo usarías?",
`Potencia la acción de las estatinas sobre el <b>colesterol</b> (no baja triglicéridos: "los dos van dirigidos al colesterol"). Solo, no está claro que baje mucho el riesgo. Útil en quien <b>no tolera dosis altas de estatina</b>: combinados logran más descenso de LDL (y menor LDL se correlaciona con más protección). <b>Muy bien tolerado</b>: no da hepatotoxicidad ni miositis. Se puede combinar estatina + ezetimibe + fibrato.`,"Estatinas y dislipemia",5208],
// ---------- Cardiopatía isquémica / IC ----------
[1,1,"¿Cómo se trata la angina estable?",
`• <b>Betabloqueantes</b> o <b>bloqueantes cálcicos</b> (↓ consumo de O₂)<br>
• <b>Antiagregación</b> (aspirina)<br>
• <b>Estatina</b><br>
• <b>Nitratos sublinguales de rescate</b> (Isordil) para el dolor o antes de un esfuerzo que sabe que se lo desencadena — no de forma crónica<br>
Hoy la mayoría se <b>revasculariza</b>; quedan con tratamiento médico los que no pueden (anatomía, añosos, contraindicación). La angina inestable está más cerca del síndrome coronario agudo → cardiólogo.`,"Cardiopatía isquémica",5365],
[2,0,"Parche de nitroglicerina: ¿cómo se usa y por qué?",
`Si lo anterior no alcanza. Solo <b>12 horas</b> (ej. ponerlo al acostarse y sacarlo durante el día): hay que dejar un intervalo libre porque genera <b>tolerancia (resistencia al tratamiento)</b>.<br>
En la clase también se mencionó para la <b>angina variante de Prinzmetal</b> (vasoespástica, nocturna).`,"Cardiopatía isquémica",5460],
[1,1,"Infarto: ¿qué es lo más importante del manejo inicial?",
`Podés dar oxígeno, morfina, nitratos (si no tomó sildenafil) y <b>aspirina 300 mg</b>, pero <mark>lo más importante es la reperfusión</mark>: <b>trasladarlo rápidamente</b> a un centro con capacidad de reperfusión. <span class="no">Lo que no te podés permitir es perder tiempo</span> (ej. en un hospital de pueblo "a ver si se le pasa el dolor" → se pierde la hora para reperfundir, más mortalidad y secuelas).`,"Cardiopatía isquémica",5600],
[1,1,"¿Con qué fármacos se va de alta un paciente después de un infarto?",
`Los mismos que en la angina estable más IECA: <b>aspirina</b>, <b>estatina</b> (alta intensidad), <b>betabloqueante</b> e <b>IECA</b> (o ARA II).`,"Cardiopatía isquémica",5670],
[1,1,"Insuficiencia cardíaca crónica: ¿qué tenés que saber para el consultorio?",
`Se toma: tratamiento de la IC con <b>fracción de eyección preservada y disminuida</b>, qué conducta adoptar y <b>cuáles fármacos disminuyen la mortalidad</b> <br><span class="mutp">Complemento de las guías (no lo detalla en la clase): en FEy reducida bajan mortalidad IECA/ARNI, betabloqueantes, antagonistas mineralocorticoides e iSGLT2; los diuréticos solo alivian síntomas.</span>`,"Cardiopatía isquémica",5580],
// ---------- Asma ----------
[1,0,"Crisis asmática moderada/severa: ¿broncodilatador con aerocámara o nebulizado?",
`<b>Lo que tengas disponible</b> (salbutamol + ipratropio). Hay alguna evidencia de que la aerocámara puede ser un poco mejor, pero si estás en la guardia con una crisis severa y tenés nebulizador, nebulizá.`,"Asma",4687],
[3,0,"¿Qué se discute sobre el asma 'leve intermitente'?",
`Que está <b>sobrediagnosticada</b>: muchos asmáticos de larga data tienen <b>remodelado y obstrucción de base</b> a la que están acostumbrados, y solo perciben las crisis. Con espirometría se ve la obstrucción → requieren <b>corticoide inhalatorio</b>. La verdadera leve intermitente (sin obstrucción entre crisis, solo rescate) hoy es la excepción.`,"Asma",4703],
// ---------- Infecto ----------
[2,1,"Neutropénico febril: ¿cuándo agregás vancomicina al esquema empírico?",
`<b>No de rutina</b> en todos: hay que tener criterios. Agrega cobertura de <b>cocos gram positivos resistentes</b> (estafilococo meticilino-resistente) sobre el antibiótico de amplio espectro antipseudomónico (piperacilina-tazobactam, cefepime o meropenem).<br>
Indicaciones: <b>infección de piel y partes blandas</b>, <b>infección asociada a catéter</b>, <b>sepsis/inestabilidad hemodinámica</b> y <b>neumonía según el medio</b> (en nuestro medio no hay neumococo resistente, así que no siempre).<br>
Más debatidas: profilaxis previa con quinolonas, mucositis severa, hemocultivo con cocos gram + antes de identificarlo.<br>
Todo esquema depende de la <b>bacteriología local</b> (ej. Klebsiella BLEE → meropenem).`,"Infectología",5719]
]);

const SVGS = {"INSULIN_SVG": "<svg viewBox=\"0 0 520 240\" role=\"img\" aria-label=\"Perfiles de acción de las insulinas\">\n<line x1=\"40\" y1=\"180\" x2=\"505\" y2=\"180\" stroke=\"var(--mut)\"/><line x1=\"40.0\" y1=\"180\" x2=\"40.0\" y2=\"185\" stroke=\"var(--mut)\"/><text x=\"40.0\" y=\"198\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--mut)\">0 h</text><line x1=\"116.66666666666667\" y1=\"180\" x2=\"116.66666666666667\" y2=\"185\" stroke=\"var(--mut)\"/><text x=\"116.66666666666667\" y=\"198\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--mut)\">4 h</text><line x1=\"193.33333333333334\" y1=\"180\" x2=\"193.33333333333334\" y2=\"185\" stroke=\"var(--mut)\"/><text x=\"193.33333333333334\" y=\"198\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--mut)\">8 h</text><line x1=\"270.0\" y1=\"180\" x2=\"270.0\" y2=\"185\" stroke=\"var(--mut)\"/><text x=\"270.0\" y=\"198\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--mut)\">12 h</text><line x1=\"346.6666666666667\" y1=\"180\" x2=\"346.6666666666667\" y2=\"185\" stroke=\"var(--mut)\"/><text x=\"346.6666666666667\" y=\"198\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--mut)\">16 h</text><line x1=\"423.3333333333333\" y1=\"180\" x2=\"423.3333333333333\" y2=\"185\" stroke=\"var(--mut)\"/><text x=\"423.3333333333333\" y=\"198\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--mut)\">20 h</text><line x1=\"500.0\" y1=\"180\" x2=\"500.0\" y2=\"185\" stroke=\"var(--mut)\"/><text x=\"500.0\" y=\"198\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--mut)\">24 h</text>\n<path d=\"M40,180 C55,180 60,55 68.75,55 C85,55 110,176 135.83333333333331,180\" fill=\"none\" stroke=\"#ff8f86\" stroke-width=\"3\"/>\n<path d=\"M40,180 C62,180 80,88 97.5,88 C120,88 160,178 174.16666666666666,180\" fill=\"none\" stroke=\"#ffb27a\" stroke-width=\"3\"/>\n<path d=\"M40,180 C80,180 118,108 155.0,108 C200,108 285,178 346.6666666666667,180\" fill=\"none\" stroke=\"#6cc4f5\" stroke-width=\"3\"/>\n<path d=\"M40,180 C55,180 62,140 82,140 L480.8333333333333,140 C485,140 492,176 500.0,180\" fill=\"none\" stroke=\"#7fdc9a\" stroke-width=\"3\"/>\n<g font-size=\"12\" font-weight=\"600\"><text x=\"74.75\" y=\"50\" fill=\"#ff8f86\">Ultrarrápida</text>\n<text x=\"105.5\" y=\"84\" fill=\"#ffb27a\">Regular</text>\n<text x=\"163.0\" y=\"103\" fill=\"#6cc4f5\">NPH</text>\n<text x=\"308.3333333333333\" y=\"134\" fill=\"#7fdc9a\">Glargina (sin pico)</text></g>\n<text x=\"270\" y=\"225\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--mut)\">Tiempo desde la inyección (esquemático)</text></svg>", "FA_SVG": "<svg viewBox=\"0 0 560 210\" role=\"img\" aria-label=\"ECG ritmo sinusal vs fibrilación auricular\"><line x1=\"10\" y1=\"10\" x2=\"10\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"30\" y1=\"10\" x2=\"30\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"50\" y1=\"10\" x2=\"50\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"70\" y1=\"10\" x2=\"70\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"90\" y1=\"10\" x2=\"90\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"110\" y1=\"10\" x2=\"110\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"130\" y1=\"10\" x2=\"130\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"150\" y1=\"10\" x2=\"150\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"170\" y1=\"10\" x2=\"170\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"190\" y1=\"10\" x2=\"190\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"210\" y1=\"10\" x2=\"210\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"230\" y1=\"10\" x2=\"230\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"250\" y1=\"10\" x2=\"250\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"270\" y1=\"10\" x2=\"270\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"290\" y1=\"10\" x2=\"290\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"310\" y1=\"10\" x2=\"310\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"330\" y1=\"10\" x2=\"330\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"350\" y1=\"10\" x2=\"350\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"370\" y1=\"10\" x2=\"370\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"390\" y1=\"10\" x2=\"390\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"410\" y1=\"10\" x2=\"410\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"430\" y1=\"10\" x2=\"430\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"450\" y1=\"10\" x2=\"450\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"470\" y1=\"10\" x2=\"470\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"490\" y1=\"10\" x2=\"490\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"510\" y1=\"10\" x2=\"510\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"530\" y1=\"10\" x2=\"530\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/><line x1=\"550\" y1=\"10\" x2=\"550\" y2=\"200\" stroke=\"#fca5a5\" stroke-opacity=\".25\"/>\n<text x=\"12\" y=\"22\" font-size=\"12\" font-weight=\"600\" fill=\"#7fdc9a\">Ritmo sinusal: onda P antes de cada QRS, RR regular</text>\n<path d=\"M10,60 L10.0,60.0 L16.0,54.0 L22.0,60.0 L30.0,60.0 L33.0,64.0 L37.0,22.0 L41.0,70.0 L44.0,60.0 L56.0,60.0 L64.0,50.0 L72.0,60.0 L75.0,60.0 L78.0,60.0 L81.0,60.0 L84.0,60.0 L87.0,60.0 L88.0,60.0 L94.0,54.0 L100.0,60.0 L108.0,60.0 L111.0,64.0 L115.0,22.0 L119.0,70.0 L122.0,60.0 L134.0,60.0 L142.0,50.0 L150.0,60.0 L153.0,60.0 L156.0,60.0 L159.0,60.0 L162.0,60.0 L165.0,60.0 L166.0,60.0 L172.0,54.0 L178.0,60.0 L186.0,60.0 L189.0,64.0 L193.0,22.0 L197.0,70.0 L200.0,60.0 L212.0,60.0 L220.0,50.0 L228.0,60.0 L231.0,60.0 L234.0,60.0 L237.0,60.0 L240.0,60.0 L243.0,60.0 L244.0,60.0 L250.0,54.0 L256.0,60.0 L264.0,60.0 L267.0,64.0 L271.0,22.0 L275.0,70.0 L278.0,60.0 L290.0,60.0 L298.0,50.0 L306.0,60.0 L309.0,60.0 L312.0,60.0 L315.0,60.0 L318.0,60.0 L321.0,60.0 L322.0,60.0 L328.0,54.0 L334.0,60.0 L342.0,60.0 L345.0,64.0 L349.0,22.0 L353.0,70.0 L356.0,60.0 L368.0,60.0 L376.0,50.0 L384.0,60.0 L387.0,60.0 L390.0,60.0 L393.0,60.0 L396.0,60.0 L399.0,60.0 L400.0,60.0 L406.0,54.0 L412.0,60.0 L420.0,60.0 L423.0,64.0 L427.0,22.0 L431.0,70.0 L434.0,60.0 L446.0,60.0 L454.0,50.0 L462.0,60.0 L465.0,60.0 L468.0,60.0 L471.0,60.0 L474.0,60.0 L477.0,60.0 L478.0,60.0 L484.0,54.0 L490.0,60.0 L498.0,60.0 L501.0,64.0 L505.0,22.0 L509.0,70.0 L512.0,60.0 L524.0,60.0 L532.0,50.0 L540.0,60.0 L543.0,60.0 L546.0,60.0 L549.0,60.0 L552.0,60.0 L555.0,60.0\" fill=\"none\" stroke=\"var(--fg)\" stroke-width=\"1.8\"/>\n<text x=\"12\" y=\"122\" font-size=\"12\" font-weight=\"600\" fill=\"#ff8f86\">FA: sin P, línea basal fibrilatoria (ondas f), RR irregularmente irregular</text>\n<path d=\"M10,160 L13.0,158.4 L16.0,160.3 L19.0,159.2 L22.0,160.6 L25.0,160.8 L28.0,157.4 L31.0,157.1 L30.0,160.0 L33.0,164.0 L37.0,122.0 L41.0,170.0 L44.0,160.0 L56.0,160.0 L64.0,150.0 L72.0,160.0 L65.0,162.0 L68.0,158.6 L71.0,158.4 L74.0,163.0 L77.0,159.8 L80.0,162.0 L83.0,159.9 L82.0,160.0 L85.0,164.0 L89.0,122.0 L93.0,170.0 L96.0,160.0 L108.0,160.0 L116.0,150.0 L124.0,160.0 L127.0,160.8 L130.0,157.9 L133.0,160.8 L136.0,162.2 L139.0,160.1 L142.0,161.4 L145.0,161.0 L148.0,157.4 L151.0,161.5 L154.0,160.5 L157.0,158.8 L161.0,157.2 L164.0,162.2 L167.0,159.8 L170.0,161.3 L173.0,162.3 L176.0,161.3 L179.0,162.5 L178.0,160.0 L181.0,164.0 L185.0,122.0 L189.0,170.0 L192.0,160.0 L204.0,160.0 L212.0,150.0 L220.0,160.0 L225.0,159.4 L228.0,161.8 L231.0,159.7 L234.0,162.6 L237.0,162.3 L240.0,157.6 L243.0,157.8 L242.0,160.0 L245.0,164.0 L249.0,122.0 L253.0,170.0 L256.0,160.0 L268.0,160.0 L276.0,150.0 L284.0,160.0 L287.0,158.3 L290.0,162.8 L293.0,159.6 L296.0,160.8 L299.0,158.8 L302.0,160.0 L305.0,159.3 L308.0,159.1 L311.0,160.5 L314.0,160.5 L317.0,162.4 L320.0,161.1 L323.0,162.6 L326.0,162.1 L329.0,162.9 L335.0,161.0 L338.0,158.0 L341.0,162.2 L344.0,162.8 L347.0,162.4 L350.0,160.4 L353.0,161.3 L352.0,160.0 L355.0,164.0 L359.0,122.0 L363.0,170.0 L366.0,160.0 L378.0,160.0 L386.0,150.0 L394.0,160.0 L393.0,158.3 L396.0,162.0 L399.0,160.4 L402.0,158.7 L405.0,157.4 L408.0,162.1 L411.0,162.9 L410.0,160.0 L413.0,164.0 L417.0,122.0 L421.0,170.0 L424.0,160.0 L436.0,160.0 L444.0,150.0 L452.0,160.0 L455.0,157.5 L458.0,161.8 L461.0,159.5 L464.0,157.9 L467.0,158.8 L470.0,161.6 L473.0,162.2 L477.0,157.3 L480.0,160.7 L483.0,157.3 L486.0,161.3 L489.0,159.0 L492.0,162.3 L495.0,162.9 L494.0,160.0 L497.0,164.0 L501.0,122.0 L505.0,170.0 L508.0,160.0 L520.0,160.0 L528.0,150.0 L536.0,160.0 L539.0,160.0 L542.0,163.0\" fill=\"none\" stroke=\"var(--fg)\" stroke-width=\"1.8\"/></svg>", "CASCADE_SVG": "<svg viewBox=\"0 0 560 330\" role=\"img\" aria-label=\"Cascada de la coagulación\"><defs><marker id=\"ah\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8z\" fill=\"var(--mut)\"/></marker></defs><text x=\"20\" y=\"20\" font-size=\"12\" font-weight=\"700\" fill=\"#ffb27a\">VÍA INTRÍNSECA (KPTT)</text><rect x=\"20\" y=\"30\" width=\"64\" height=\"30\" rx=\"7\" fill=\"var(--card2)\" stroke=\"var(--mut)\" stroke-width=\"1\"/><text x=\"52.0\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">XII</text><line x1=\"86\" y1=\"45\" x2=\"108\" y2=\"45\" stroke=\"var(--mut)\" stroke-width=\"1.6\" marker-end=\"url(#ah)\"/><rect x=\"110\" y=\"30\" width=\"64\" height=\"30\" rx=\"7\" fill=\"var(--card2)\" stroke=\"var(--mut)\" stroke-width=\"1\"/><text x=\"142.0\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">XI</text><line x1=\"176\" y1=\"45\" x2=\"198\" y2=\"45\" stroke=\"var(--mut)\" stroke-width=\"1.6\" marker-end=\"url(#ah)\"/><rect x=\"200\" y=\"30\" width=\"64\" height=\"30\" rx=\"7\" fill=\"var(--card2)\" stroke=\"#b9a2ff\" stroke-width=\"2.5\"/><text x=\"232.0\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">IX</text><text x=\"270\" y=\"40\" font-size=\"11\" fill=\"var(--mut)\">+ VIII</text><text x=\"380\" y=\"20\" font-size=\"12\" font-weight=\"700\" fill=\"#6cc4f5\">VÍA EXTRÍNSECA (TP)</text><rect x=\"370\" y=\"30\" width=\"50\" height=\"30\" rx=\"7\" fill=\"var(--card2)\" stroke=\"var(--mut)\" stroke-width=\"1\"/><text x=\"395.0\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">FT</text><rect x=\"430\" y=\"30\" width=\"64\" height=\"30\" rx=\"7\" fill=\"var(--card2)\" stroke=\"#b9a2ff\" stroke-width=\"2.5\"/><text x=\"462.0\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">VII</text><line x1=\"232\" y1=\"62\" x2=\"268\" y2=\"120\" stroke=\"var(--mut)\" stroke-width=\"1.6\" marker-end=\"url(#ah)\"/><line x1=\"460\" y1=\"62\" x2=\"300\" y2=\"120\" stroke=\"var(--mut)\" stroke-width=\"1.6\" marker-end=\"url(#ah)\"/><text x=\"20\" y=\"112\" font-size=\"12\" font-weight=\"700\" fill=\"#7fdc9a\">VÍA COMÚN (TP y KPTT)</text><rect x=\"250\" y=\"120\" width=\"64\" height=\"30\" rx=\"7\" fill=\"var(--card2)\" stroke=\"#b9a2ff\" stroke-width=\"2.5\"/><text x=\"282.0\" y=\"140\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">X</text><text x=\"330\" y=\"140\" font-size=\"11\" fill=\"var(--mut)\">+ V (protrombinasa)</text><line x1=\"282\" y1=\"152\" x2=\"282\" y2=\"178\" stroke=\"var(--mut)\" stroke-width=\"1.6\" marker-end=\"url(#ah)\"/><rect x=\"232\" y=\"180\" width=\"100\" height=\"30\" rx=\"7\" fill=\"var(--card2)\" stroke=\"#b9a2ff\" stroke-width=\"2.5\"/><text x=\"282.0\" y=\"200\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">II → IIa</text><text x=\"345\" y=\"200\" font-size=\"11\" fill=\"var(--mut)\">protrombina → <tspan font-weight=\"700\">trombina</tspan></text><line x1=\"282\" y1=\"212\" x2=\"282\" y2=\"238\" stroke=\"var(--mut)\" stroke-width=\"1.6\" marker-end=\"url(#ah)\"/><rect x=\"222\" y=\"240\" width=\"120\" height=\"30\" rx=\"7\" fill=\"var(--card2)\" stroke=\"var(--mut)\" stroke-width=\"1\"/><text x=\"282.0\" y=\"260\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">I → Fibrina</text><text x=\"352\" y=\"260\" font-size=\"11\" fill=\"var(--mut)\">+ XIII estabiliza</text><rect x=\"20\" y=\"290\" width=\"16\" height=\"14\" rx=\"3\" fill=\"none\" stroke=\"#b9a2ff\" stroke-width=\"2.5\"/><text x=\"42\" y=\"301\" font-size=\"11\" fill=\"var(--fg)\">Factores vitamina K dependientes (II, VII, IX, X) — los bloquean acenocumarol/warfarina</text><text x=\"20\" y=\"322\" font-size=\"11\" fill=\"var(--mut)\">Heparina + antitrombina → inhibe IIa y Xa · DOAC: dabigatrán (IIa), rivaroxabán/apixabán (Xa)</text></svg>", "HTP_SVG": "<svg viewBox=\"0 0 600 210\" role=\"img\" aria-label=\"Sitios de la hipertensión portal\"><defs><marker id=\"ah2\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8z\" fill=\"var(--mut)\"/></marker></defs><rect x=\"10\" y=\"30\" width=\"105\" height=\"46\" rx=\"9\" fill=\"var(--card2)\" stroke=\"var(--mut)\"/><text x=\"62\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">Bazo /</text><text x=\"62\" y=\"66\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">intestino</text><rect x=\"120\" y=\"30\" width=\"105\" height=\"46\" rx=\"9\" fill=\"var(--card2)\" stroke=\"var(--mut)\"/><text x=\"172\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">Vena</text><text x=\"172\" y=\"66\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">porta</text><rect x=\"240\" y=\"30\" width=\"105\" height=\"46\" rx=\"9\" fill=\"var(--card2)\" stroke=\"var(--mut)\"/><text x=\"292\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">Sinusoides</text><text x=\"292\" y=\"66\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">hepáticos</text><rect x=\"360\" y=\"30\" width=\"105\" height=\"46\" rx=\"9\" fill=\"var(--card2)\" stroke=\"var(--mut)\"/><text x=\"412\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">Venas</text><text x=\"412\" y=\"66\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">suprahep.</text><rect x=\"480\" y=\"30\" width=\"105\" height=\"46\" rx=\"9\" fill=\"var(--card2)\" stroke=\"var(--mut)\"/><text x=\"532\" y=\"50\" font-size=\"12\" text-anchor=\"middle\" fill=\"var(--fg)\" font-weight=\"600\">Cava → AD</text><line x1=\"115\" y1=\"53\" x2=\"120\" y2=\"53\" stroke=\"var(--mut)\" marker-end=\"url(#ah2)\"/><line x1=\"235\" y1=\"53\" x2=\"240\" y2=\"53\" stroke=\"var(--mut)\" marker-end=\"url(#ah2)\"/><line x1=\"355\" y1=\"53\" x2=\"360\" y2=\"53\" stroke=\"var(--mut)\" marker-end=\"url(#ah2)\"/><line x1=\"475\" y1=\"53\" x2=\"480\" y2=\"53\" stroke=\"var(--mut)\" marker-end=\"url(#ah2)\"/><path d=\"M30,95 L30,103 L215,103 L215,95\" fill=\"none\" stroke=\"#6cc4f5\" stroke-width=\"2.5\"/><text x=\"122.5\" y=\"121\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#6cc4f5\">PREHEPÁTICA</text><text x=\"122.5\" y=\"137\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"var(--fg)\">Trombosis portal</text><text x=\"122.5\" y=\"151\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"var(--fg)\">o esplénica</text><path d=\"M232,95 L232,103 L350,103 L350,95\" fill=\"none\" stroke=\"#ff8f86\" stroke-width=\"2.5\"/><text x=\"291.0\" y=\"121\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#ff8f86\">INTRAHEPÁTICA</text><text x=\"291.0\" y=\"137\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"var(--fg)\">Pre: esquistosomiasis</text><text x=\"291.0\" y=\"151\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"var(--fg)\">Sinusoidal: CIRROSIS</text><text x=\"291.0\" y=\"165\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"var(--fg)\">Post: SOS</text><path d=\"M365,95 L365,103 L590,103 L590,95\" fill=\"none\" stroke=\"#b9a2ff\" stroke-width=\"2.5\"/><text x=\"477.5\" y=\"121\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#b9a2ff\">POSTHEPÁTICA</text><text x=\"477.5\" y=\"137\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"var(--fg)\">Budd-Chiari, cava inferior,</text><text x=\"477.5\" y=\"151\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"var(--fg)\">IC derecha, pericarditis</text><text x=\"477.5\" y=\"165\" font-size=\"10.5\" text-anchor=\"middle\" fill=\"var(--fg)\">constrictiva</text></svg>", "ANEMIA_SVG": "<svg viewBox=\"0 0 600 250\" role=\"img\" aria-label=\"Clasificación de anemias por VCM\"><rect x=\"245\" y=\"8\" width=\"110\" height=\"32\" rx=\"8\" fill=\"var(--card2)\" stroke=\"var(--mut)\"/><text x=\"300\" y=\"29\" font-size=\"13\" text-anchor=\"middle\" font-weight=\"700\" fill=\"var(--fg)\">ANEMIA → VCM</text><line x1=\"300\" y1=\"40\" x2=\"105\" y2=\"70\" stroke=\"var(--mut)\"/><rect x=\"20\" y=\"70\" width=\"170\" height=\"30\" rx=\"8\" fill=\"#b9a2ff\"/><text x=\"105\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#fff\">MICROCÍTICA <80</text><text x=\"26\" y=\"122\" font-size=\"11.5\" fill=\"var(--fg)\">• Ferropénica</text><text x=\"26\" y=\"140\" font-size=\"11.5\" fill=\"var(--fg)\">• Talasemia</text><text x=\"26\" y=\"158\" font-size=\"11.5\" fill=\"var(--fg)\">• Enf. crónica</text><text x=\"26\" y=\"176\" font-size=\"11.5\" fill=\"var(--fg)\">• Sideroblástica</text><line x1=\"300\" y1=\"40\" x2=\"300\" y2=\"70\" stroke=\"var(--mut)\"/><rect x=\"215\" y=\"70\" width=\"170\" height=\"30\" rx=\"8\" fill=\"#6cc4f5\"/><text x=\"300\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#fff\">NORMOCÍTICA 80–100</text><text x=\"221\" y=\"122\" font-size=\"11.5\" fill=\"var(--fg)\">• Reticulocitos ↑: hemólisis,</text><text x=\"231\" y=\"140\" font-size=\"11.5\" fill=\"var(--fg)\">hemorragia aguda</text><text x=\"221\" y=\"158\" font-size=\"11.5\" fill=\"var(--fg)\">• Reticulocitos ↓: enf. crónica,</text><text x=\"231\" y=\"176\" font-size=\"11.5\" fill=\"var(--fg)\">IRC, aplasia, infiltración</text><line x1=\"300\" y1=\"40\" x2=\"495\" y2=\"70\" stroke=\"var(--mut)\"/><rect x=\"410\" y=\"70\" width=\"170\" height=\"30\" rx=\"8\" fill=\"#ffb27a\"/><text x=\"495\" y=\"90\" font-size=\"12\" text-anchor=\"middle\" font-weight=\"700\" fill=\"#fff\">MACROCÍTICA >100</text><text x=\"416\" y=\"122\" font-size=\"11.5\" fill=\"var(--fg)\">• Megaloblástica: B12, folato,</text><text x=\"426\" y=\"140\" font-size=\"11.5\" fill=\"var(--fg)\">fármacos (MTX)</text><text x=\"416\" y=\"158\" font-size=\"11.5\" fill=\"var(--fg)\">• No megalobl.: alcohol, hígado,</text><text x=\"426\" y=\"176\" font-size=\"11.5\" fill=\"var(--fg)\">hipotiroidismo, SMD</text><text x=\"300\" y=\"240\" font-size=\"11\" text-anchor=\"middle\" fill=\"var(--mut)\">Después: reticulocitos (regenerativa vs arregenerativa) + perfil de hierro / B12 / hemólisis</text></svg>"};

{
const TMAP={}; TOPICS.forEach(([id,name,n,area])=>{TMAP[id]={id,name,n,area,cat:n>=12?"CAE MUCHO":(n>=5?"Frecuente":"Raro")}});
const LV={1:["L1 · Recuerdo","var(--l1)"],2:["L2 · Comprensión","var(--l2)"],3:["L3 · Razonamiento","var(--l3)"]};
function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0)}
CARDS.forEach((c,i)=>{c.h=hash(c.t+"|"+c.q); c.id=c.t+"-"+c.h.toString(36); c.ord=i;
  c.a=c.a.replace(/<div class="fig">(\w+)<\/div>/g,(m,k)=>'<div class="fig">'+(SVGS[k]||"")+'</div>')});
const TOP10=new Set(["dbt","cad","hta","tep","coa","nac","icc","acv","fa","men","iam","dtx","les","nef","cir"]);
const TOP10_PARODI=new Set(["ACV","MAPA","Crisis hipertensiva","Fibrilación auricular","Cardiopatía isquémica"]);
function inTop10(c){return TOP10.has(c.t)||(c.t==="parodi"&&TOP10_PARODI.has(c.sub))}
const BYID={}; CARDS.forEach(c=>BYID[c.id]=c);
host.querySelector("#tot").textContent=CARDS.length;
const $=s=>host.querySelector(s), $$=s=>Array.from(host.querySelectorAll(s));

/* ---------- time helpers (day starts at 4 AM, like Anki) ---------- */
const MIN=60000, DAY=86400000;
function dayStart(ms){const d=new Date(ms-4*3600000);d.setHours(0,0,0,0);return d.getTime()+4*3600000}
function dayKey(ms){const d=new Date(dayStart(ms));return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function fmt(ms){ if(ms<MIN) return "<1 min"; if(ms<3600000) return Math.round(ms/MIN)+" min";
  if(ms<DAY) return Math.round(ms/3600000)+" h"; const d=ms/DAY;
  if(d<30) return Math.round(d)+" d"; if(d<365) return (d/30).toFixed(d<60?1:0).replace(".0","").replace(".",",")+" mes"+(d>=60?"es":"");
  return (d/365).toFixed(1).replace(".",",")+" a" }

/* ---------- SM-2 scheduler (Anki defaults) ---------- */
const LEARN=[1,10], RELEARN=[10], GRAD=1, EASY_GRAD=4;
function cap(){return +META.maxIvl||730}
function effDue(st){return st.t==="review" ? Math.min(st.d, dayStart(st.u||st.d)+cap()*DAY) : st.d}
function schedule(st,g,now,card){
  st = st ? {...st} : {t:"new",s:0,i:0,e:2.5,r:0,l:0};
  const fuzz=1+((card.h%11)-5)/100;
  if(st.t==="new") {st.t="learn"; st.s=0}
  st.r=(st.r||0)+1; st.u=now; st.last=g;
  if(st.t==="learn"||st.t==="relearn"){
    const steps= st.t==="learn"?LEARN:RELEARN;
    if(g===1){st.s=0; st.d=now+steps[0]*MIN}
    else if(g===2){const dl= steps.length>1&&st.s===0 ? (steps[0]+steps[1])/2 : (steps.length===1? steps[0]*1.5 : steps[st.s]); st.d=now+dl*MIN}
    else if(g===3){ if(st.s+1<steps.length){st.s++; st.d=now+steps[st.s]*MIN}
      else { st.i = Math.min(cap(), st.t==="learn"?GRAD:Math.max(1,st.i)); st.t="review"; st.s=0; st.d=dayStart(now)+st.i*DAY } }
    else { st.i = Math.min(cap(), st.t==="learn"?EASY_GRAD:Math.max(1,st.i)+1); st.t="review"; st.s=0; st.d=dayStart(now)+st.i*DAY }
    return st;
  }
  // review
  const i=st.i||1, e=st.e||2.5;
  if(g===1){ st.l=(st.l||0)+1; st.e=Math.max(1.3,e-0.2); st.i=1; st.t="relearn"; st.s=0; st.d=now+RELEARN[0]*MIN; return st }
  const MAXIVL=cap(); const hard=Math.min(MAXIVL,Math.max(i+1,Math.round(i*1.2*fuzz)));
  const good=Math.min(MAXIVL,Math.max(Math.min(hard+1,MAXIVL),Math.round(i*e*fuzz)));
  const easy=Math.min(MAXIVL,Math.max(Math.min(good+1,MAXIVL),Math.round(i*e*1.3*fuzz)));
  if(g===2){st.i=hard; st.e=Math.max(1.3,e-0.15)}
  else if(g===3){st.i=good}
  else {st.i=easy; st.e=e+0.15}
  st.d=dayStart(now)+st.i*DAY;
  return st;
}

/* ---------- persistence: localStorage cache + db in the user's account ---------- */
const LKEY="cm_mesa_srs";
let S={}, META={day:"",newDone:0,extra:0,newLimit:20,maxIvl:1};
try{const o=JSON.parse(localStorage.getItem(LKEY)||"{}"); S=o.S||{}; if(o.M) META={...META,...o.M}}catch(e){}
function saveLocal(){try{localStorage.setItem(LKEY,JSON.stringify({S,M:META}))}catch(e){}}
let col=null, syncOK=false;
const chains={};
function queueWrite(id,data){ if(!col) return;
  chains[id]=(chains[id]||Promise.resolve()).then(()=>col.doc(id).set(data)).then(()=>{setSync("ok")}).catch(err=>{
    if(err&&err.code==="unavailable"){return new Promise(r=>setTimeout(r,800+Math.random()*800)).then(()=>col&&col.doc(id).set(data)).catch(()=>setSync("err"))}
    setSync(err&&err.code==="quota_exceeded"?"quota":"err"); if(err&&(err.code==="invalid_argument"||err.code==="revoked")) col=null });
}
function setSync(k){const el=$("#sync"); if(!el) return;
  el.textContent = k==="ok"?"Progreso guardado en tu cuenta":k==="loading"?"Cargando tu progreso…":k==="slow"?"Tu progreso guardado tarda en llegar; seguís en este navegador":k==="quota"?"No hay más espacio para guardar progreso":k==="err"?"No se pudo guardar en tu cuenta; queda en este navegador":"Progreso guardado solo en este navegador";
  syncOK = k==="ok" }
function rollDay(){const k=dayKey(Date.now()); if(META.day!==k){META.day=k;META.newDone=0;META.extra=0}}
function saveMeta(){saveLocal(); queueWrite("meta",{...META})}
function saveCard(id){saveLocal(); queueWrite(id,{...S[id]})}
setSync("local");
/* ---------- filters ---------- */
const areaSel=$("#area"), topicSel=$("#topic"), qIn=$("#q");
Object.keys(AREAS).forEach(a=>areaSel.insertAdjacentHTML("beforeend",`<option>${a}</option>`));
function fillTopics(){
  const a=areaSel.value, cur=topicSel.value;
  topicSel.innerHTML='<option value="">Todos los temas</option><option value="top10">Top 10 para hoy ('+CARDS.filter(inTop10).length+')</option>';
  TOPICS.filter(t=>!a||t[3]===a).forEach(([id,name,n])=>{const cnt=CARDS.filter(c=>c.t===id).length;
    topicSel.insertAdjacentHTML("beforeend",`<option value="${id}">${id==="parodi"?""+name+" ("+cnt+")":name+" — "+n+" mesas ("+cnt+")"}</option>`)});
  if([...topicSel.options].some(o=>o.value===cur)) topicSel.value=cur;
}
fillTopics();
$("#legend").innerHTML=Object.entries(AREAS).map(([a,c])=>`<span><i style="background:${c}"></i>${a}</span>`).join("");
$("#newLimit").value=String(META.newLimit); $("#maxIvl").value=String(META.maxIvl);
function filtered(){
  const lv=$$(".chip[data-lv]").filter(b=>b.getAttribute("aria-pressed")==="true").map(b=>+b.dataset.lv);
  const cats=$$(".chip[data-cat]").filter(b=>b.getAttribute("aria-pressed")==="true").map(b=>b.dataset.cat);
  const star=$("#onlyStar").getAttribute("aria-pressed")==="true";
  const lap=$("#onlyLapsed").getAttribute("aria-pressed")==="true";
  const q=qIn.value.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
  return CARDS.filter(c=>{const t=TMAP[c.t];
    if(areaSel.value&&topicSel.value!=="top10"&&t.area!==areaSel.value) return false;
    if(topicSel.value==="top10"){ if(!inTop10(c)) return false }
    else if(topicSel.value&&c.t!==topicSel.value) return false;
    if(!lv.includes(c.l)||!cats.includes(t.cat)) return false;
    if(star&&!c.s) return false;
    if(lap&&!(S[c.id]&&(S[c.id].l>0||S[c.id].last===1))) return false;
    if(q){const h=(c.q+" "+c.a.replace(/<[^>]+>/g," ")+" "+t.name).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""); if(!h.includes(q)) return false}
    return true})
}

/* ---------- queue ---------- */
const T10ORD=["dbt","cad","hta","tep","coa","nac","icc","acv","fa","men","iam","dtx","les","nef","cir"];
function newOrder(a,b){return TMAP[b.t].n-TMAP[a.t].n || (b.s-a.s) || a.l-b.l || a.ord-b.ord}
function buildQueue(cards,now){
  rollDay();
  const lrn=[],rev=[],nw=[]; let nextLrn=null;
  cards.forEach(c=>{const st=S[c.id];
    if(!st) nw.push(c);
    else if(st.t==="learn"||st.t==="relearn"){ if(st.d<=now) lrn.push(c); else if(!nextLrn||st.d<S[nextLrn.id].d) nextLrn=c }
    else if(st.t==="review"&&effDue(st)<=now) rev.push(c)});
  lrn.sort((a,b)=>S[a.id].d-S[b.id].d); rev.sort((a,b)=>effDue(S[a.id])-effDue(S[b.id])); nw.sort(newOrder);
  const left=Math.max(0,(+META.newLimit)+(META.extra||0)-META.newDone);
  return {lrn,rev,nw:nw.slice(0,left),nwAll:nw.length,nextLrn,left};
}
let mode="srs", order=null, idx=0, cur=null, flipped=false, confirmReset=false;
function tsLink(c){ if(c.ts==null) return ""; const m=Math.floor(c.ts/60), s=c.ts%60, h=Math.floor(m/60); const lab=(h?h+":"+String(m%60).padStart(2,"0"):m)+":"+String(s).padStart(2,"0");
  return `<a class="ts" href="${PARODI_VIDEO}&t=${c.ts}s" target="_blank" rel="noopener" onclick="event.stopPropagation()">▶ ${lab} en el video</a>` }
function cardMeta(c){const t=TMAP[c.t], col=AREAS[t.area];
  return `<span class="tag area" style="--area:${col}">${t.area}</span><span class="tag">${t.name}</span>`+
  `<span class="tag lv" style="--c:${LV[c.l][1]}">${LV[c.l][0]}</span>`+(c.s?(c.t==="parodi"?'<span class="tag star">★ lo remarca en la clase</span>':'<span class="tag star">★ se repite en la mesa</span>'):'')+
  (c.t==="parodi" ? `<span class="tag">${c.sub}</span>`+tsLink(c) : `<span class="tag" title="Mesas en que apareció el tema">${t.n}/118 · ${t.cat}</span>`)}
function srsTag(c,now){const st=S[c.id];
  if(!st) return '<span class="srsTag" style="color:var(--l1)">Nueva</span>';
  if(st.t!=="review") return '<span class="srsTag" style="color:var(--sig)">Aprendiendo</span>';
  const ed=effDue(st), due=ed-now; const dd=Math.round((dayStart(ed)-dayStart(now))/DAY); return `<span class="srsTag" style="color:var(--ok)">${due<=0?"Vence hoy":dd<=1?"Vuelve mañana":"Vuelve en "+fmt(dd*DAY)} · facilidad ${Math.round(st.e*100)} %</span>`}
function renderStats(cards,now){
  const seen=cards.filter(c=>S[c.id]).length, mature=cards.filter(c=>S[c.id]&&S[c.id].t==="review"&&S[c.id].i>=21).length;
  $("#prog").style.width=cards.length?(100*seen/cards.length)+"%":"0";
  $("#known").textContent=`${seen} vistas · ${mature} maduras (≥21 d) de ${cards.length}`;
  const resetBtn=$("#reset"); resetBtn.textContent=confirmReset?"¿Seguro? Tocá de nuevo para borrar todo":"Reiniciar progreso"; resetBtn.classList.toggle("danger",confirmReset);
}
function render(){
  const now=Date.now(), cards=filtered(), v=$("#view");
  $$(".tab").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.mode==="top10"?(mode==="srs"&&topicSel.value==="top10"):(b.dataset.mode===mode&&!(mode==="srs"&&topicSel.value==="top10")))));
  $$(".exo").forEach(e=>e.classList.toggle("hide",mode!=="explore"));
  const Q=buildQueue(cards,now);
  $("#cNew").textContent=Q.nw.length; $("#cLrn").textContent=Q.lrn.length; $("#cRev").textContent=Q.rev.length;
  renderStats(cards,now);
  if(!cards.length&&mode!=="parodi"){v.innerHTML='<div class="empty">No hay tarjetas con estos filtros.</div>';$("#pos").textContent="0 tarjetas";return}
  if(mode==="parodi") return renderParodi(now,v);
  if(mode==="list") return renderList(cards,now,v);
  if(mode==="explore") return renderExplore(cards,now,v);
  // SRS
  let c=null;
  // keep the card on screen until it is answered: background refreshes must never swap it
  if(cur && cards.includes(cur)) c=cur;
  else { c = Q.lrn[0]||Q.rev[0]||Q.nw[0]||null;
    if(!c&&Q.nextLrn&&S[Q.nextLrn.id].d-now<20*MIN) c=Q.nextLrn; } // learn ahead, like Anki
  if(cur!==c){flipped=false} cur=c;
  $("#pos").textContent = c ? "Repaso de hoy" : "";
  if(!c) return renderDone(cards,now,Q,v);
  const t=TMAP[c.t], st=S[c.id];
  let grade="";
  if(flipped){ grade='<div class="grade">'+[[1,"Otra vez","g1"],[2,"Difícil","g2"],[3,"Medio","g3"],[4,"Fácil","g4"]].map(([g,l,k])=>{
      const ns=schedule(st,g,now,c); const lab= ns.t==="review" ? fmt(ns.i*DAY) : fmt(ns.d-now); return `<button class="${k}" data-g="${g}"><b>${l}</b><small>${lab}</small></button>`}).join("")+'</div>' }
  else grade='<button class="btn p show" id="showA">Mostrar respuesta</button>';
  v.innerHTML=`<div class="fc${flipped?" flipped":""}" id="fc" style="--area:${AREAS[t.area]}">
    <div class="meta">${cardMeta(c)}${srsTag(c,now)}</div><div class="q">${c.q}</div>
    <div class="hint">Pensá la respuesta y después mostrala</div><div class="a">${c.a}</div></div>${grade}
    <div class="kbd"><kbd>Espacio</kbd> ${flipped?"Medio":"mostrar respuesta"} · <kbd>1</kbd> Otra vez · <kbd>2</kbd> Difícil · <kbd>3</kbd> Medio · <kbd>4</kbd> Fácil</div>`;
  const sa=$("#showA"); if(sa) sa.onclick=()=>{flipped=true;render()};
  if(!flipped){const fc=$("#fc"); fc.style.cursor="pointer"; fc.onclick=()=>{flipped=true;render()}}
  $$(".grade button").forEach(b=>b.onclick=()=>answer(+b.dataset.g));
}
function answer(g){ if(!cur||!flipped) return; const now=Date.now(); const wasNew=!S[cur.id];
  S[cur.id]=schedule(S[cur.id],g,now,cur); if(wasNew){rollDay();META.newDone++;saveMeta()}
  saveCard(cur.id); flipped=false; cur=null; render(); {const y=$("#view").getBoundingClientRect().top+window.scrollY-24; if(window.scrollY>y) window.scrollTo({top:y,behavior:"smooth"})} }
function renderDone(cards,now,Q,v){
  const tomorrow=dayStart(now)+DAY;
  const dueTom=cards.filter(c=>S[c.id]&&S[c.id].t==="review"&&effDue(S[c.id])<=tomorrow).length;
  const lrnLater=Q.nextLrn?`<p>Hay una tarjeta en aprendizaje que vuelve en <b>${fmt(S[Q.nextLrn.id].d-now)}</b>.</p>`:"";
  const moreNew=Q.nwAll>0?`<button class="btn p" id="more">Estudiar 10 nuevas más hoy</button>`:"";
  v.innerHTML=`<div class="done"><h2>¡Terminaste por hoy!</h2>
  <p>Mañana te esperan <b>${dueTom}</b> repasos${Q.nwAll?` y quedan <b>${Q.nwAll}</b> tarjetas nuevas sin ver en esta selección`:""}.</p>${lrnLater}
  <div class="row">${moreNew}<button class="btn" id="goEx">Explorar libre</button></div></div>`;
  const m=$("#more"); if(m) m.onclick=()=>{rollDay();META.extra=(META.extra||0)+10;saveMeta();render()};
  $("#goEx").onclick=()=>{mode="explore";render()};
}
function renderExplore(cards,now,v){
  let seq=cards; if(order){const ids=new Set(cards.map(c=>c.id)); seq=order.filter(c=>ids.has(c.id)); if(seq.length!==cards.length){order=null;seq=cards}}
  if(idx>=seq.length) idx=0; if(idx<0) idx=seq.length-1;
  const c=seq[idx], t=TMAP[c.t];
  $("#pos").textContent=`Tarjeta ${idx+1} de ${seq.length}`;
  v.innerHTML=`<div class="fc" id="fc" tabindex="0" role="button" aria-label="Tarjeta: tocá para ver la respuesta" style="--area:${AREAS[t.area]};cursor:pointer">
  <div class="meta">${cardMeta(c)}${srsTag(c,now)}</div><div class="q">${c.q}</div>
  <div class="hint">Tocá la tarjeta (o espacio) para ver la respuesta</div><div class="a">${c.a}</div></div>
  <div class="nav"><button class="btn" id="prev">← Anterior</button><button class="btn p" id="next">Siguiente →</button></div>
  <div class="kbd">Explorar no cambia tu repetición espaciada · <kbd>Espacio</kbd> girar · <kbd>←</kbd> <kbd>→</kbd> navegar</div>`;
  const fc=$("#fc"); fc.onclick=()=>fc.classList.toggle("flipped");
  $("#prev").onclick=()=>{idx--;render()}; $("#next").onclick=()=>{idx++;render()};
}
function renderParodi(now,v){
  const pc=CARDS.filter(c=>c.t==="parodi");
  $("#pos").textContent=pc.length+" preguntas";
  let html=`<div class="phead"><h2>Preguntas de Roberto Parodi (YouTube)</h2>
  <p>Sacadas de la <a href="${PARODI_VIDEO}" target="_blank" rel="noopener">Clase de Consulta Abierta de Clínica Médica</a> (1 h 40 min). Son las preguntas que él hace a los alumnos, con la respuesta que da o valida en la clase. Tocá ▶ para ir a ese minuto del video.</p>
  <p>En la clase dice qué le importa: lo <b>conceptual</b> (diferenciar la verdadera emergencia, no memorizar drogas), el manejo de la <b>fibrilación auricular</b> y los <b>fármacos que bajan mortalidad</b>.</p>
  <div class="row"><button class="btn p" id="studyP">Estudiar estas con repetición espaciada</button><button class="btn" id="openAll">Abrir todas</button></div></div><div class="list">`;
  let last=null;
  pc.forEach(c=>{ if(c.sub!==last){html+=`<h2><span class="tag area" style="--area:#8fd3ff">${c.sub}</span></h2>`;last=c.sub}
    html+=`<details style="--area:#8fd3ff"><summary><span class="tag lv" style="--c:${LV[c.l][1]}">L${c.l}</span>${c.s?'<span class="tag star">★</span>':''}<span>${c.q}</span> ${tsLink(c)} ${srsTag(c,now)}</summary><div class="a">${c.a}</div></details>`});
  v.innerHTML=html+'</div>';
  $("#studyP").onclick=()=>{areaSel.value="";fillTopics();topicSel.value="parodi";qIn.value="";$$(".chip[data-lv],.chip[data-cat]").forEach(b=>b.setAttribute("aria-pressed","true"));$("#onlyStar").setAttribute("aria-pressed","false");$("#onlyLapsed").setAttribute("aria-pressed","false");mode="srs";cur=null;render();window.scrollTo({top:0,behavior:"smooth"})};
  $("#openAll").onclick=()=>$$(".list details").forEach(d=>d.open=true);
}
function renderList(cards,now,v){
  const TI={}; TOPICS.forEach((t,i)=>TI[t[0]]=i); cards=cards.slice().sort((x,y)=>(TI[x.t]-TI[y.t])||(x.ord-y.ord));
  $("#pos").textContent=cards.length+" tarjetas";
  let html='<div class="list">', last=null;
  cards.forEach(c=>{const t=TMAP[c.t];
    if(c.t!==last){html+=`<h2><span class="tag area" style="--area:${AREAS[t.area]}">${t.area}</span>${t.name} <span class="tag">${t.n}/118</span></h2>`;last=c.t}
    html+=`<details style="--area:${AREAS[t.area]}"><summary><span class="tag lv" style="--c:${LV[c.l][1]}">L${c.l}</span>${c.s?'<span class="tag star">★</span>':''}<span>${c.q}</span> ${srsTag(c,now)}</summary><div class="a">${c.a}</div></details>`});
  v.innerHTML=html+'</div>';
}
document.addEventListener("keydown",e=>{
  if(!host.isConnected) return;
  if(e.target.matches("input,select,textarea")||e.metaKey||e.ctrlKey||e.altKey) return;
  if(e.repeat){ if(e.key===" ") e.preventDefault(); return }   // holding the key must not skip cards
  if((e.key===" "||e.key==="Enter")&&e.target.matches("button,summary,a")&&e.target.closest(".controls,.tabs,.deckbar,.stats,.help")) e.target.blur(); // a focused filter button must not also toggle
  if(mode==="srs"&&cur){
    if(!flipped&&(e.key===" "||e.key==="Enter")){e.preventDefault();flipped=true;render()}
    else if(flipped&&(e.key===" "||e.key==="Enter")){e.preventDefault();answer(3)}
    else if(flipped&&["1","2","3","4"].includes(e.key)){answer(+e.key)}
  } else if(mode==="explore"){const fc=$("#fc"); if(!fc) return;
    if(e.key===" "||e.key==="Enter"){e.preventDefault();fc.classList.toggle("flipped")}
    else if(e.key==="ArrowRight"){idx++;render()} else if(e.key==="ArrowLeft"){idx--;render()} }
});
$$(".tab").forEach(b=>b.onclick=()=>{ if(b.dataset.mode==="top10"){areaSel.value="";fillTopics();topicSel.value="top10";qIn.value="";$$(".chip[data-lv],.chip[data-cat]").forEach(x=>x.setAttribute("aria-pressed","true"));$("#onlyStar").setAttribute("aria-pressed","false");$("#onlyLapsed").setAttribute("aria-pressed","false");mode="srs";cur=null;confirmReset=false;render();return}
  mode=b.dataset.mode;confirmReset=false;render()});
$$(".chip[data-lv],.chip[data-cat],#onlyStar,#onlyLapsed").forEach(b=>b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")==="true"?"false":"true");idx=0;cur=null;render()});
areaSel.onchange=()=>{fillTopics();idx=0;order=null;cur=null;render()};
topicSel.onchange=()=>{idx=0;order=null;cur=null;render()};
qIn.oninput=()=>{idx=0;cur=null;render()};
$("#newLimit").onchange=e=>{META.newLimit=+e.target.value;saveMeta();render()};
$("#maxIvl").onchange=e=>{META.maxIvl=+e.target.value;saveMeta();render()};
$("#shuffle").onclick=()=>{const a=filtered().slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}order=a;idx=0;render()};
$("#weighted").onclick=()=>{order=filtered().map(c=>({c,k:Math.pow(Math.random(),1/Math.max(1,TMAP[c.t].n))})).sort((x,y)=>y.k-x.k).map(x=>x.c);idx=0;render()};
$("#reset").onclick=()=>{ if(!confirmReset){confirmReset=true;render();setTimeout(()=>{if(confirmReset){confirmReset=false;render()}},5000);return}
  confirmReset=false; const ids=Object.keys(S); S={}; META={...META,newDone:0,extra:0}; saveLocal();
  (async()=>{ if(!col) return; for(const id of ids){ try{ await (chains[id]||Promise.resolve()); chains[id]=col.doc(id).delete() ; await chains[id]}catch(e){} } saveMeta() })();
  cur=null; render() };
setInterval(()=>{ if(host.isConnected&&mode==="srs"&&!flipped) render() }, 30000); // learning cards come back on time
document.addEventListener("click",e=>{const b=e.target.closest("#mesa button"); if(b&&e.detail>0) b.blur()},true);
render();
$("#ftog").onclick=()=>{const o=host.classList.toggle("fo");$("#ftog").setAttribute("aria-expanded",o);$("#ftog").textContent=o?"Ocultar filtros":"Filtros y ajustes"};
}
return{host,show:m=>host.querySelector(`[data-mode="${m}"]`).click()}})();
