"use strict";
/* Capas de las carpetas de Resúmenes por UP. CAPA.de("cyd-1","ana") devuelve el dibujo de la carpeta.
   "a:x" es una vista del atlas (atlas/laminas/x.webp); "f:x" una foto o "l:x" una lámina (laminas/x.webp), con el encuadre después de "@"; lo demás es un dibujo de DIB. */
const CAPA=(()=>{
const L="#C6F432",V="#5fd0a8",R="#ff8f78",A="#ffd166",N="#8cc7ff",B="#F3F7EE";
const pt=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n)).map(([x,y],i)=>(i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)).join("");
const li=(d,c=L,w=3,o=1,x="")=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}" ${x}/>`;
const ci=(x,y,r,c=L,o=1)=>`<circle cx="${x.toFixed?x.toFixed(1):x}" cy="${y.toFixed?y.toFixed(1):y}" r="${r}" fill="${c}" opacity="${o}"/>`;
const an=(x,y,r,c=L,w=3,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
const re=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const eje=li("M50 22V136H352",B,2,.45);
const hex=(x,y,r)=>pt(6,t=>[x+r*Math.sin(t*2*Math.PI),y-r*Math.cos(t*2*Math.PI)])+"Z";
const flecha=(x1,y1,x2,y2,c=B,o=.8)=>{const a=Math.atan2(y2-y1,x2-x1),k=s=>`${(x2-11*Math.cos(a+s)).toFixed(1)} ${(y2-11*Math.sin(a+s)).toFixed(1)}`;return li(`M${x1} ${y1}L${x2} ${y2}M${k(.5)}L${x2} ${y2}L${k(-.5)}`,c,3,o)};
const persona=(x,y,k,c,o=1)=>`<g transform="translate(${x} ${y}) scale(${k})" fill="${c}" opacity="${o}"><circle cy="-34" r="15"/><path d="M-27 34V10a27 27 0 0 1 54 0v24z"/></g>`;
const DIB={
/* sociedad: un grupo */
soc:()=>persona(110,96,.95,V,.55)+persona(290,96,.95,V,.55)+persona(155,100,1.1,N,.8)+persona(245,100,1.1,A,.8)+persona(200,104,1.3,L),
/* salud mental: dos personas que conversan */
sal:()=>persona(120,112,1.25,V)+persona(280,112,1.25,A)+`<path d="M150 28h62a13 13 0 0 1 13 13v14a13 13 0 0 1-13 13h-38l-14 13v-13h-10a13 13 0 0 1-13-13V41a13 13 0 0 1 13-13z" fill="${L}"/>`+[160,181,202].map(x=>ci(x,48,4,"#0B3D2E")).join(""),
/* homeostasis: una variable que oscila alrededor de su valor */
fsl:()=>`<rect x="40" y="52" width="320" height="56" rx="8" fill="${V}" opacity=".2"/>`+li("M40 80H360",B,2,.5,'stroke-dasharray="6 8"')+li(pt(120,t=>[40+320*t,80-58*Math.exp(-2.6*t)*Math.sin(t*7*Math.PI)]),L,4),
/* potencial de acción */
pot:()=>eje+li("M50 104H352",B,2,.35,'stroke-dasharray="5 8"')+li("M50 118H130Q152 118 160 100Q172 28 184 28Q196 28 206 112Q212 132 236 128Q262 120 290 118H352",L,4)+ci(184,28,6,A),
/* neurona y sinapsis */
sin:()=>li("M46 34L92 66M38 82L88 82M52 132L92 98M92 66L88 82L92 98",V,5)+ci(108,82,26,V)+ci(108,82,9,"#0B3D2E")+li("M134 82H262",V,7)+re(4,i=>`<rect x="${146+i*29}" y="72" width="22" height="20" rx="8" fill="${B}" opacity=".85"/>`)+li("M262 82L292 52M262 82L298 82M262 82L292 112",V,6)+[[298,48],[304,82],[298,116]].map(([x,y])=>ci(x,y,9,A)).join("")+re(9,i=>ci(318+i%3*7,46+i*9,3,L))+li("M350 26Q336 80 350 138",N,7),
/* reflejo: estímulo, médula, respuesta */
ref:()=>`<ellipse cx="290" cy="80" rx="58" ry="50" fill="${V}" opacity=".3" stroke="${V}" stroke-width="3"/><path d="M290 80q-12-34-30-26q4 20 12 26q-12 10-14 30q22 6 32-30q10 36 32 30q-2-20-14-30q8-6 12-26q-18-8-30 26z" fill="${V}"/>`+li("M66 50H200Q240 46 268 62",N,4)+ci(214,44,9,N)+li("M268 104Q230 122 190 118H66",R,4)+ci(66,50,8,A)+`<rect x="36" y="106" width="52" height="24" rx="12" fill="${R}"/>`+flecha(120,50,150,49,N,1)+flecha(150,118,118,118,R,1),
/* hormona que viaja por la sangre hasta su receptor */
hor:()=>`<rect x="30" y="56" width="340" height="50" rx="25" fill="${R}" opacity=".28"/>`+[[60,80],[118,72],[176,90],[238,74],[300,88]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="17" ry="11" fill="${R}" opacity=".7"/>`).join("")+[[88,92],[146,82],[208,72],[268,94]].map(([x,y])=>`<path d="${hex(x,y,8)}" fill="${L}"/>`).join("")+li("M318 152Q346 126 374 152",N,6)+li("M346 134V122M334 108Q334 122 346 122Q358 122 358 108",A,5)+`<path d="${hex(346,110,8)}" fill="${L}"/>`+ci(60,28,11,A)+ci(82,24,11,A)+ci(72,40,11,A),
/* curva de crecimiento con sus percentilos */
cyd:()=>eje+[[.62,.35,V],[.76,.6,V],[1,1,L],[.88,.6,V]].map(([k,o,c])=>li(pt(40,t=>[58+286*t,130-104*k*(1-Math.exp(-2.4*t))/.91]),c,c===L?4:2.5,o)).join("")+[.12,.32,.55,.8].map(t=>ci(58+286*t,130-104*.88*(1-Math.exp(-2.4*t))/.91,6,A)).join(""),
/* física: difusión de mayor a menor concentración */
fis:()=>li("M200 20V46M200 60V100M200 114V140",B,5,.7)+re(26,i=>ci(52+(i*53)%134,28+(i*37)%104,6,L,.95))+re(7,i=>ci(222+(i*47)%130,34+(i*41)%96,6,L,.6))+flecha(168,53,236,53)+flecha(168,107,236,107),
/* lente convergente */
len:()=>li("M30 80H370",B,2,.4)+`<path d="M170 18Q206 80 170 142Q134 80 170 18z" fill="${N}" opacity=".45" stroke="${N}" stroke-width="3"/>`+[34,57,103,126].map(y=>li(`M30 ${y}H170L300 80L${300+44} ${80+(80-y)*.34}`,A,3)).join("")+li("M30 80H344",A,3)+li("M300 28Q328 80 300 132",R,6)+ci(300,80,6,L),
/* onda de sonido */
son:()=>re(29,i=>{const x=42+i*11.3,h=8+52*Math.abs(Math.sin(i*.55))*Math.exp(-Math.pow((i-14)/11,2));return`<rect x="${x.toFixed(1)}" y="${(80-h).toFixed(1)}" width="5.6" height="${(2*h).toFixed(1)}" rx="2.8" fill="${i%5?L:V}"/>`}),
/* caracol y su onda */
oid:()=>li(pt(150,t=>{const a=t*5*Math.PI,r=62*(1-t*.86);return[130+r*Math.cos(a),82+r*.95*Math.sin(a)]}),V,11,.45)+li(pt(150,t=>{const a=t*5*Math.PI,r=62*(1-t*.86);return[130+r*Math.cos(a),82+r*.95*Math.sin(a)]}),L,3)+li(pt(90,t=>[222+140*t,80-34*Math.sin(t*9*Math.PI)*Math.exp(-Math.pow((t-.55)*3.1,2))]),A,4)+li("M222 80H362",B,2,.4),
/* oreja, conducto, tímpano y caracol */
ore:()=>`<path d="M112 138C96 146 78 134 84 112C70 96 58 70 72 44C88 14 136 14 146 50C152 76 128 84 126 106C124 122 122 134 112 138z" fill="${A}" opacity=".85"/>`+li("M88 62C92 36 128 34 130 58C130 76 110 74 108 92C106 102 98 98 98 90",'#0B3D2E',4,.6)+li("M124 72H214M122 96H214",B,3,.55)+li("M216 64L208 104",R,6)+li("M216 82L236 72L250 86L266 82",B,5)+li(pt(90,t=>{const a=Math.PI+t*4.4*Math.PI,r=36*(1-t*.85);return[304+r*Math.cos(a),84+r*Math.sin(a)]}),L,8)+[0,1,2].map(i=>li(`M${46-i*12} ${66-i*8}Q${34-i*14} 84 ${46-i*12} ${102+i*8}`,V,3,.9-i*.25)).join(""),
/* molécula de agua y anillo */
qui:()=>`<path d="${hex(128,82,38)}" fill="${V}" fill-opacity=".22" stroke="${V}" stroke-width="4"/>`+li("M161 63L196 43M95 63L66 46M128 120V144",V,4)+ci(200,41,11,R)+ci(62,44,8,B)+li("M296 66L262 100M296 66L332 98",B,5,.7)+ci(296,64,24,R)+ci(260,102,14,B)+ci(334,100,14,B),
/* proteína: hélice y hoja */
pro:()=>li(pt(140,t=>[40+168*t,80+34*Math.sin(t*9*Math.PI)]),L,9)+li("M208 80Q222 80 228 52",B,4,.6)+[236,308].map(x=>`<path d="M${x} 38h16v60h9l-17 24-17-24h9z" fill="${A}"/>`).join("")+`<path d="M272 122h16v-60h9l-17-24-17 24h9z" fill="${N}"/>`+li("M244 122Q262 142 280 122M280 38Q298 18 316 38",B,4,.6)+li("M316 122Q340 142 352 112",B,4,.6),
/* enzima, sustrato y curva */
enz:()=>`<path d="M72 34a50 50 0 1 0 52 82l-20-18 22-18-22-18 20-16a50 50 0 0 0-52-12z" fill="${V}"/><path d="M116 80l22-18 26 18-26 18z" fill="${A}"/>`+li("M222 24V132H362",B,2,.45)+li(pt(50,t=>[224+134*t,130-96*t*5/(1+t*5)*1.15]),L,4)+li("M222 38H362",B,2,.4,'stroke-dasharray="5 7"'),
/* ADN */
nuc:()=>re(22,i=>{const t=i/21,x=40+320*t,y=42*Math.sin(t*4*Math.PI);return Math.abs(y)<6?"":li(`M${x.toFixed(1)} ${(80-y).toFixed(1)}V80`,[A,N,R,V][i%4],4)+li(`M${x.toFixed(1)} 80V${(80+y).toFixed(1)}`,[N,A,V,R][i%4],4)})+li(pt(120,t=>[40+320*t,80-42*Math.sin(t*4*Math.PI)]),L,6)+li(pt(120,t=>[40+320*t,80+42*Math.sin(t*4*Math.PI)]),B,6,.85),
/* ribosoma que lee un ARNm */
exp:()=>`<ellipse cx="200" cy="62" rx="58" ry="38" fill="${V}" opacity=".85"/><ellipse cx="200" cy="112" rx="50" ry="17" fill="${V}" opacity=".55"/>`+li("M30 98H370",A,5)+re(28,i=>li(`M${38+i*12} 98v10`,[L,N,R,A][i*7%4],4))+[[200,62],[212,42],[232,30],[256,28],[278,38],[300,34],[322,24]].map(([x,y],i)=>ci(x,y,10,[L,N,R,A][i%4])).join(""),
/* bicapa lipídica con un canal */
mem:()=>re(22,i=>{const x=40+i*15.2;return x>176&&x<228?"":li(`M${x-3} 54V76M${x+3} 54V76M${x-3} 106V84M${x+3} 106V84`,A,2.4,.8)+ci(x,48,6.4,L)+ci(x,112,6.4,L)})+`<path d="M182 34q14 46 0 92h14V34zM222 34q-14 46 0 92h-14V34z" fill="${V}"/>`+[[202,18],[202,80],[202,142]].map(([x,y])=>ci(x,y,5,R)).join(""),
/* anticuerpo */
ac:()=>li("M196 144V84L150 34M204 144V84L250 34",N,10)+li("M176 88L132 40M224 88L268 40",A,10)+li("M138 22L150 34M122 28L132 40M262 22L250 34M278 28L268 40",L,10)+li("M196 100H204M196 114H204",B,4)+ci(116,14,10,R)+ci(284,14,10,R)+[[60,50],[336,60],[70,120],[330,124]].map(([x,y])=>an(x,y,12,V,3,.5)).join(""),
/* árbol evolutivo / familia */
bio:()=>li("M200 140V108M110 108H290M110 108V72M290 108V72M70 72H150M250 72H330M70 72V40M150 72V40M250 72V40M330 72V40",B,3,.6)+[[70,30,V],[150,30,L],[250,30,L],[330,30,A]].map(([x,y,c])=>ci(x,y,14,c)).join("")+ci(200,108,8,R),
/* genealogía */
gen:()=>li("M146 38H254M200 38V84M90 84H310M90 84V104M200 84V104M310 84V104",B,3,.6)+`<rect x="118" y="20" width="36" height="36" fill="${N}"/>`+ci(262,38,19,A)+ci(90,120,18,A)+`<rect x="182" y="102" width="36" height="36" fill="${L}"/>`+`<path d="M310 102a18 18 0 0 1 0 36z" fill="${L}"/>`+an(310,120,18,L,3),
/* percentilos: distribución normal */
nor:()=>eje+`<path d="${pt(60,t=>[56+290*t,134-106*Math.exp(-Math.pow((t-.5)*5,2)/1.6)])}L346 134L56 134z" fill="${V}" opacity=".35"/>`+li(pt(60,t=>[56+290*t,134-106*Math.exp(-Math.pow((t-.5)*5,2)/1.6)]),L,4)+[.32,.5,.68].map(t=>li(`M${56+290*t} 134V${134-106*Math.exp(-Math.pow((t-.5)*5,2)/1.6)}`,B,2,.7,'stroke-dasharray="5 6"')).join(""),
/* vacuna */
vac:()=>`<g transform="rotate(-14 200 80)"><rect x="110" y="60" width="150" height="40" rx="6" fill="${N}" opacity=".35" stroke="${B}" stroke-width="3"/><rect x="172" y="63" width="85" height="34" rx="3" fill="${L}"/>${li("M260 80H336",B,4)}${li("M110 80H62M62 60V100M118 48V112",B,6)}${li("M150 60v12M190 60v12M230 60v12","#0B3D2E",3)}</g>`+ci(350,52,5,L)+ci(362,68,3.5,L),
/* integrar: ideas unidas */
auto:()=>li("M200 80L104 42M200 80L296 42M200 80L88 116M200 80L312 116M104 42L88 116M296 42L312 116M104 42H296",B,3,.4)+ci(104,42,16,V)+ci(296,42,16,A)+ci(88,116,16,N)+ci(312,116,16,R)+ci(200,80,26,L)+li("M189 81l8 8 15-17","#0B3D2E",5),
/* TyTL: fuerza, trabajo, vaso, latido, flujo, respiración, documento, hemo, día y noche */
fza:()=>`<rect x="150" y="44" width="70" height="60" rx="5" fill="${A}"/>`+li("M60 120H340",B,4,.6)+li("M185 104V120",B,4,.6)+flecha(230,74,330,74,L,1)+li("M60 60H132M60 80H120",V,5,.7),
tra:()=>an(150,80,42,L,8)+re(8,i=>{const a=i*Math.PI/4;return li(`M${150+46*Math.cos(a)} ${80+46*Math.sin(a)}L${150+58*Math.cos(a)} ${80+58*Math.sin(a)}`,L,12)})+an(270,80,50,B,5)+li("M270 80V46M270 80L294 94",A,6),
vas:()=>li("M30 50Q120 30 200 50T370 50M30 112Q120 92 200 112T370 112",R,8)+[[70,78],[126,66],[182,80],[240,86],[300,74],[344,84]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="17" ry="10" fill="${R}" opacity=".85"/>`).join("")+flecha(120,136,280,136,L,1),
ecg:()=>re(9,i=>li(`M${40+i*40} 16V144`,V,1,.35))+re(4,i=>li(`M30 ${28+i*36}H370`,V,1,.35))+li("M30 90H80Q92 70 104 90H120L128 98L142 24L156 122L164 90H190Q210 62 230 90H250Q262 70 274 90H288L296 98L310 24L324 122L332 90H370",L,4),
flu:()=>li("M30 30H370M30 130H370",B,6,.7)+[46,63,80,97,114].map((y,i)=>flecha(46,y,46+[90,190,270,190,90][i],y,i===2?L:V,1)).join(""),
res:()=>eje+li(pt(120,t=>[56+290*t,t<.55?92-14*Math.sin(t*40):t<.68?92-14*Math.sin(22)-62*Math.sin((t-.55)/.13*Math.PI/2):t<.84?16+(t-.68)/.16*112:128-(t-.84)/.16*36]),L,4),
doc:()=>`<rect x="128" y="14" width="112" height="134" rx="8" fill="${B}"/>`+li("M146 44H220M146 64H220M146 84H200","#0B3D2E",5,.6)+an(214,118,18,R,5)+li("M262 128L330 38",A,12)+li("M262 128L254 142",L,6)+li("M150 122q10-14 18 0t18 0","#0B3D2E",3),
hem:()=>`<path d="M200 20l52 22 22 38-22 38-52 22-52-22-22-38 22-38z" fill="${R}" opacity=".3" stroke="${R}" stroke-width="4"/>`+[[200,38],[242,80],[200,122],[158,80]].map(([x,y])=>`<path d="${hex(x,y,16)}" fill="${N}"/>`+li(`M${x} ${y}L200 80`,B,3)).join("")+ci(200,80,17,L),
cir:()=>`<path d="M200 80m-60 0a60 60 0 0 1 60-60v120a60 60 0 0 1-60-60z" fill="${A}"/><path d="M200 20a60 60 0 0 1 0 120z" fill="${N}" opacity=".6"/>`+an(200,80,60,B,4)+li("M200 80L236 50",R,6)+ci(200,80,6,B)+li("M96 80H112M112 36l12 10M112 124l12-10",A,5)+ci(300,54,3,B)+ci(326,86,3,B)+ci(296,112,3,B),
/* nutrición: glúcido, lípido, plato, balance */
glu:()=>`<path d="${hex(130,80,40)}" fill="${A}" fill-opacity=".25" stroke="${A}" stroke-width="5"/><path d="${hex(262,80,40)}" fill="${L}" fill-opacity=".2" stroke="${L}" stroke-width="5"/>`+li("M165 100L196 116L227 100",B,5,.8)+ci(196,116,10,R)+[[130,40],[262,40]].map(([x,y])=>ci(x,y,9,R)).join(""),
lip:()=>`<rect x="60" y="28" width="16" height="104" rx="8" fill="${V}"/>`+[40,80,120].map((y,j)=>ci(88,y,9,R)+li(pt(13,t=>[100+240*t,y+(Math.round(t*13)%2?-8:8)]),[A,L,N][j],5)).join(""),
nut:()=>ci(200,80,62,B,.12)+an(200,80,62,B,4,.7)+`<path d="M200 80V30a50 50 0 0 1 43 75z" fill="${L}"/><path d="M200 80l43 25a50 50 0 0 1-86 0z" fill="${A}"/><path d="M200 80l-43 25a50 50 0 0 1 43-75z" fill="${R}"/>`+li("M96 26V54Q96 66 106 66V136M106 26V52M116 26V54Q116 66 106 66M300 136V26Q320 40 316 82H300",B,5,.8)};
const G={"cyd-1":{ana:"l:cuerpo-frente@50% 3%",col:"l:dorso@50% 30%",cra:"a:huesos-craneo",bio:"f:craneos@50% 45%",his:"f:cilios@50% 40%"},
"cyd-2":{bio:"gen",his:"f:mitosis@50% 50%",act:"f:cromosomas@80% 40%"},
"cyd-3":{fsl:"mem",his:"f:epitelio-ciliado@50% 30%",inm:"f:sangre-barrido-2@50% 30%"},
"cyd-4":{cyd:"f:embrion@50% 45%",ana:"a:genital",sn:"a:medial",his:"f:tubulo-seminifero@50% 45%",fis:"pot",fsl:"hor"},
"cyd-5":{ana:"a:nucleos",his:"f:neurona@40% 60%",fsl:"sin"},
"cyd-6":{ana:"a:encefalo",his:"f:mielina@50% 45%"},
"cyd-7":{ana:"a:tronco",fsl:"pot",som:"f:meissner@50% 40%"},
"cyd-8":{ana:"a:medial",bio:"nor",fsl:"hor",his:"f:tiroides@50% 50%",act:"nor"},
"cyd-9":{cyd:"vac",his:"f:frotis@50% 55%",inn:"f:sangre-barrido@50% 50%",adq:"f:peyer@50% 45%",qui:"ac"},
"cyd-10":{ana:"a:carpo",mus:"a:hombro",vas:"l:ms-plexo@50% 12%",fsl:"sin",his:"f:musculo-esqueletico@50% 50%"},
"cyd-11":{ana:"a:rodilla",mus:"a:gluteos",vas:"l:mi-gluteos@50% 28%",fsl:"ref",his:"f:osteon@50% 50%"},
"cyd-12":{ana:"a:ojo",aud:"ore",fis:"len",son:"son",vis:"f:retina@50% 40%",oid:"oid",his:"f:coclea@40% 60%"},
"nutricion-1":{bio:"bio",fis:"fis"},"nutricion-2":{ana:"a:masticacion",his:"f:acino@60% 60%",fsl:"hor"},"nutricion-3":{fsl:"hor",his:"f:adiposo@50% 50%"},"nutricion-4":{ana:"a:abdomen"},
"nutricion-5":{ana:"a:celiaco",his:"f:caliciforme@50% 40%",fis:"mem",gen:"soc"},"nutricion-6":{ana:"a:porta",his:"f:islote@50% 45%"},"nutricion-7":{fsl:"hor",fos:"f:hueso-medula@50% 50%",his:"f:embrion@50% 45%",ana:"l:abdomen-frente@50% 60%"},"nutricion-8":{ana:"a:digestivo"},
"tytl-1":{ana:"a:caja",his:"f:musculo-esqueletico@50% 50%",fsl:"pot",fis:"fza",tra:"tra"},"tytl-2":{fsl:"ref"},"tytl-3":{ana:"a:corazon",his:"f:arteria-vena@50% 50%",cir:"vas",cor:"ecg",fis:"flu",inf:"soc",men:"sal"},
"tytl-4":{ana:"a:pulmones",his:"f:epitelio-ciliado@50% 40%",fsl:"res",fis:"flu",pre:"doc"},"tytl-5":{his:"f:frotis@50% 50%",fsl:"res",fis:"fis",qui:"hem"},
"tytl-6":{ana:"a:mediastino",emb:"f:embrion@50% 45%",fsl:"vas",ecg:"ecg",tem:"fsl",fis:"flu",qui:"glu",sem:"ecg",tra:"tra",soc:"soc"},"tytl-7":{ana:"a:nervioso",his:"f:suprarrenal@50% 50%",est:"fsl",aut:"sin",sup:"hor",qui:"enz",tra:"tra"},
"tytl-8":{ana:"a:mediastino",eje:"res",rit:"cir",hor:"hor",qui:"glu",soc:"soc"},"tytl-9":{fsl:"vas",fis:"fsl",tra:"doc"},
"sgyr-1":{ana:"a:pelvis",par:"a:pared",rep:"f:mitosis@50% 50%",det:"f:cariotipo@50% 40%",sal:"sal",sgr:"soc",gro:"soc",pre:"doc"},
"sgyr-2":{ana:"a:genital",hif:"gen",him:"f:tubulo-seminifero@50% 50%",fsl:"hor",gon:"hor",sgr:"nor",sal:"sal",gro:"soc",soc:"soc",act:"doc"},"sgyr-3":{ana:"a:genital",mam:"a:linfatico",emb:"f:placenta@50% 50%",cic:"hor",ges:"gen",sgr:"nor",sal:"sal",gro:"doc",soc:"soc",act:"a:pelvis"},"sgyr-4":{ana:"a:arterial",fsl:"hor",sal:"sal",gro:"doc",soc:"soc",act:"doc"}};
const VAR={act:"auto",inm:"ac",inn:"ac",adq:"ac",inf:"soc",men:"sal",tra:"tra",pre:"doc",cor:"ecg",aut:"sin",est:"fsl",som:"sin",vis:"len",aud:"ore",ana:"auto",his:"auto",mus:"auto",vas:"auto",sn:"sin"};
const de=(up,id)=>{const c=G[up]?.[id]||(DIB[id]?id:VAR[id])||"auto",[,t,n,p]=c.match(/^([afl]):([\w-]+)(?:@(.+))?$/)||[];
  if(!t)return`<div class="rs-tapa" aria-hidden="true"><svg viewBox="0 0 400 160">${DIB[c]()}</svg></div>`;
  return`<div class="rs-tapa ${t==="a"?"vista":""}" aria-hidden="true"><img src="${t==="a"?"../atlas/laminas/":"resumenes/laminas/"+(t==="f"?"foto-":"")}${n}.webp" alt="" loading="lazy" decoding="async"${p?` style="object-position:${p}"`:""}></div>`};
/* crédito de la foto o del modelo 3D que sirve de capa */
const foto=(up,id)=>{const m=(G[up]?.[id]||"").match(/^f:([\w-]+)/);return m?window.LAMINAS?.["foto-"+m[1]]?.c||"":""},atlas=(up,id)=>/^[al]:/.test(G[up]?.[id]||"");
return{de,foto,atlas}})();
