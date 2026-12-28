"use strict";
/* Electrocardiograma: dibujos y bloques de los capítulos de teoría. Los textos llegan del banco (ECG.teoria). */
window.ECGTEORIA=(()=>{
const TINTA="#07291F",MARCA="#1B7A55",PAPEL="#F3F7EE";
/* negrita con **…**, después de escapar */
const f=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
const svg=(w,h,t,c)=>`<svg class="ec-fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${t}">${c}</svg>`;
const tx=(x,y,s,o="")=>`<text x="${x}" y="${y}" text-anchor="middle" ${o}>${s}</text>`;
function ondas(){
  const{y,sr}=TRAZOS.forma({q:-.12,s:-.22}),X=t=>40+(t-.2)*800,B=190;let d="";
  for(let i=Math.round(.2*sr);i<=.92*sr;i++)d+=(d?"L":"M")+X(i/sr).toFixed(1)+" "+(B-y[i]*125).toFixed(1);
  let g="";for(let x=0;x<=640;x+=32)g+=`M${x} 0V350`;for(let y=30;y<350;y+=32)g+=`M0 ${y}H640`;
  const lla=(a,b,y,n)=>`<path d="M${a} ${y-6}V${y+6}M${a} ${y}H${b}M${b} ${y-6}V${y+6}" stroke="${MARCA}" stroke-width="2" fill="none"/>${tx((a+b)/2,y+20,n,`fill="${MARCA}"`)}`;
  return svg(640,350,"Un latido con el nombre de cada onda, segmento e intervalo",`<rect width="640" height="350" fill="${PAPEL}"/><path d="${g}" stroke="#DCEADF"/><path d="M0 ${B}H640" stroke="#86A596" stroke-dasharray="5 6"/><path d="${d}" fill="none" stroke="${TINTA}" stroke-width="3.5" stroke-linejoin="round"/>
  <g font-weight="700" font-size="21" fill="${TINTA}">${tx(160,156,"P")}${tx(303,60,"R")}${tx(252,226,"Q")}${tx(304,240,"S")}${tx(494,144,"T")}</g>
  <circle cx="324" cy="${B}" r="6" fill="${MARCA}"/><g font-size="16" font-weight="600">${tx(350,172,"Punto J",`fill="${MARCA}"`)}${lla(124,252,262,"Intervalo PR")}${lla(326,428,262,"Segmento ST")}${lla(252,543,308,"Intervalo QT")}</g>`)}
function qrs(){
  const F=[["qRs","0,0 8,0 12,8 20,-46 28,12 33,0 44,0"],["R","0,0 12,0 21,-46 30,0 44,0"],["qR","0,0 8,0 13,12 22,-46 31,0 44,0"],["rS","0,0 9,0 14,-14 23,34 31,0 44,0"],["RS","0,0 9,0 16,-34 26,34 32,0 44,0"],["QS","0,0 9,0 21,40 32,0 44,0"],["QR","0,0 7,0 14,30 24,-34 32,0 44,0"],["rSR′","0,0 6,0 10,-14 17,26 26,-40 34,0 44,0"]];
  return`<div class="ec-qrs">${F.map(([n,p])=>`<figure><svg viewBox="-3 -52 50 96" aria-hidden="true"><polyline points="${p}" fill="none" stroke="${TINTA}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg><figcaption>${n}</figcaption></figure>`).join("")}</div>`}
const calib=()=>`<div class="ec-qrs tres">${[["Correcta","M4 60H24V14H66V60H86"],["Amortiguada","M4 60H22C26 26 34 16 50 16C62 17 66 40 72 54C75 59 79 60 86 60"],["Exagerada","M4 60H24V4L28 14H66V70L70 60H86"]].map(([n,p])=>`<figure><svg viewBox="0 -2 90 78" aria-hidden="true"><path d="${p}" fill="none" stroke="${TINTA}" stroke-width="2.6" stroke-linejoin="round"/></svg><figcaption>${n}</figcaption></figure>`).join("")}</div>`;
function eje(){
  const c=210,r=150,P=(a,k=r)=>[c+k*Math.cos(a*Math.PI/180),c+k*Math.sin(a*Math.PI/180)].map(v=>v.toFixed(1)).join(" ");
  const s=(a,b,col)=>`<path d="M${c} ${c}L${P(a)}A${r} ${r} 0 0 1 ${P(b)}Z" fill="${col}"/>`,t=(a,k,n,o="")=>{const[x,y]=P(a,k).split(" ");return tx(x,+y+6,n,o)};
  return svg(420,450,"Eje del QRS: normal de menos 30 a más 90 grados",`${s(-30,90,"#C6F432")}${s(-90,-30,"#8fd6ff")}${s(90,180,"#ffd27a")}${s(180,270,"#ffb3a1")}
  ${[[0,"DI","0°"],[60,"DII","+60°"],[90,"aVF","+90°"],[120,"DIII","+120°"],[-150,"aVR","−150°"],[-30,"aVL","−30°"]].map(([a,n,g])=>`<path d="M${c} ${c}L${P(a)}" stroke="${TINTA}" stroke-width="1.6"/><g fill="#F3F7EE" font-size="16" font-weight="600">${t(a,r+32,n)}</g><g fill="#D5E3D9" font-size="13">${(([x,y])=>tx(x,+y+22,g))(P(a,r+32).split(" "))}</g>`).join("")}
  <g font-size="17" font-weight="700" fill="${TINTA}">${t(32,78,"Normal")}${t(-60,92,"Izquierda")}${t(148,86,"Derecha")}${t(236,92,"Extremo")}</g>`)}
function torax(){
  const co=[0,1,2,3,4,5].map(i=>{const y=112+i*34;return`<path d="M238 ${y}C190 ${y-22} 120 ${y-6} 98 ${y+52}M272 ${y}C320 ${y-22} 390 ${y-6} 412 ${y+52}"/>`}).join(""),e=[["V1",226,231],["V2",284,231],["V3",318,250],["V4",352,268],["V5",394,268],["V6",428,268]];
  return svg(510,390,"Posición de los electrodos V1 a V6 en el tórax",`<path d="M176 20C172 50 150 58 104 68C66 78 56 110 60 150L70 190M334 20C338 50 360 58 406 68C444 78 454 110 450 150L440 190M84 130C76 200 84 260 90 325M426 130C434 200 426 260 420 325" fill="none" stroke="#D5E3D9" stroke-width="3" stroke-linecap="round"/>
  <g fill="none" stroke="#86ad9c" stroke-width="7" stroke-linecap="round" opacity=".5">${co}</g><path d="M236 84H274L268 118L272 290L255 316L238 290L242 118Z" fill="#a9c7b9"/><path d="M232 88C196 76 160 78 128 84M278 88C314 76 350 78 382 84" fill="none" stroke="#a9c7b9" stroke-width="9" stroke-linecap="round"/>
  <g stroke="#C6F432" stroke-width="2" stroke-dasharray="6 6"><path d="M352 92V340M394 130V340M428 150V340"/></g><g fill="#F3F7EE" font-size="12.500" font-weight="600">${tx(326,360,"Medio-")}${tx(326,375,"clavicular")}${tx(392,360,"Axilar")}${tx(392,375,"anterior")}${tx(448,360,"Axilar")}${tx(448,375,"media")}</g>
  <text x="18" y="236" fill="#D5E3D9" font-size="13" font-weight="600">4.º espacio</text><path d="M94 231H206" stroke="#D5E3D9" stroke-dasharray="2 5"/>
  ${e.map(([n,x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="#F3F7EE" stroke="#07291F" stroke-width="2"/>${tx(x,y+5,n,`fill="${TINTA}" font-size="13" font-weight="700"`)}`).join("")}`)}
const caras=()=>{const M={i:"Inferior",s:"Septal",a:"Anterior",l:"Lateral",c:"Cavidad"};return`<div class="ec-caras" role="img" aria-label="Las 12 derivaciones como salen en el papel, con la cara que mira cada una">${[["DI","l"],["aVR","c"],["V1","s"],["V4","a"],["DII","i"],["aVL","l"],["V2","s"],["V5","l"],["DIII","i"],["aVF","i"],["V3","a"],["V6","l"]].map(([n,k])=>`<span class="${k}"><b>${n}</b>${M[k]}</span>`).join("")}</div>`};
const FIG={ondas,qrs,calib,eje,torax,caras};
/* tarjeta de un trazado, con una muestra dibujada por ecg.js */
const tarjeta=id=>{const c=ECG.casos.find(c=>c.id===id);return`<a class="ec-tar" href="#ecg/c-${id}"><canvas class="ec-mini" data-id="${id}" aria-hidden="true"></canvas><span>${esc(c.n)}</span></a>`};
const bloque=b=>typeof b==="string"?`<p>${f(b)}</p>`:b.l||b.o?(t=>`<${t}>${(b.l||b.o).map(x=>`<li>${f(x)}</li>`).join("")}</${t}>`)(b.l?"ul":"ol"):
  b.t?`<div class="ec-tab" tabindex="0" role="region" aria-label="Tabla"><table><thead><tr>${b.t[0].map(x=>x?`<th scope="col">${f(x)}</th>`:"<td></td>").join("")}</tr></thead><tbody>${b.t.slice(1).map(r=>`<tr>${r.map((x,i)=>i?`<td>${f(x)}</td>`:`<th scope="row">${f(x)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`:
  b.n?`<p class="ec-ojo">${f(b.n)}</p>`:b.f?`<div class="ec-dib">${FIG[b.f]()}</div>`:b.v?`<div class="ec-tars">${b.v.map(tarjeta).join("")}</div>`:
  b.b?`<div class="ec-lats">${b.b.map(([n,o])=>`<figure><canvas class="ec-lat" data-o='${esc(JSON.stringify(o))}' role="img" aria-label="${esc(n)}"></canvas><figcaption>${esc(n)}</figcaption></figure>`).join("")}</div>`:"";
return{f,bloque,tarjeta,FIG}})();
