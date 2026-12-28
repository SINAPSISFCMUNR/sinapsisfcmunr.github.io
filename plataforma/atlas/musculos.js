/* Origen | inserción | inervación | acción de cada músculo. Textos propios de SINAPSIS sobre anatomía estándar; las variantes no figuran. */
"use strict";
window.MUSCULOS=(()=>{
const T=`
Músculo frontal|Aponeurosis epicraneal|Piel de las cejas y de la raíz de la nariz|Nervio facial (VII), ramas temporales|Eleva las cejas y arruga la frente
Músculo occipital|Línea nucal superior y apófisis mastoides|Aponeurosis epicraneal|Nervio facial (VII), nervio auricular posterior|Tira del cuero cabelludo hacia atrás
Músculo temporoparietal|Fascia temporal, por encima de la oreja|Aponeurosis epicraneal|Nervio facial (VII), ramas temporales|Tensa el cuero cabelludo
Buccinador|Procesos alveolares del maxilar y de la mandíbula, y rafe pterigomandibular|Ángulo de la boca y labios|Nervio facial (VII), ramas bucales|Aprieta la mejilla contra los dientes al masticar y al soplar
Depresor del labio inferior|Línea oblicua de la mandíbula|Piel del labio inferior|Nervio facial (VII), rama marginal mandibular|Baja el labio inferior
Depresor del septo nasal|Maxilar, sobre el incisivo medial|Septo nasal|Nervio facial (VII)|Baja la punta de la nariz
Depresor del ángulo oral|Línea oblicua de la mandíbula|Ángulo de la boca|Nervio facial (VII), rama marginal mandibular|Baja el ángulo de la boca
Elevador del labio superior|Borde infraorbitario del maxilar|Piel del labio superior|Nervio facial (VII)|Eleva el labio superior
Elevador del ángulo de la boca|Fosa canina del maxilar|Ángulo de la boca|Nervio facial (VII)|Eleva el ángulo de la boca
Elevador nasolabial|Proceso frontal del maxilar|Ala de la nariz y labio superior|Nervio facial (VII)|Eleva el labio superior y abre la narina
Músculo cigomático mayor|Hueso cigomático|Ángulo de la boca|Nervio facial (VII)|Lleva el ángulo de la boca hacia arriba y afuera, como en la sonrisa
Músculo cigomático menor|Hueso cigomático|Labio superior|Nervio facial (VII)|Eleva el labio superior
Músculo corrugador del supercilio|Extremo medial del arco superciliar|Piel de la ceja|Nervio facial (VII), ramas temporales|Junta las cejas y forma arrugas verticales
Músculo mental|Fosa incisiva de la mandíbula|Piel del mentón|Nervio facial (VII), rama marginal mandibular|Eleva la piel del mentón y adelanta el labio inferior
Músculo nasal|Maxilar, junto a la narina|Dorso y ala de la nariz|Nervio facial (VII)|Cierra y abre las narinas
Músculo orbicular de la boca|Maxilar, mandíbula y músculos vecinos de la boca|Piel y mucosa de los labios|Nervio facial (VII)|Cierra y adelanta los labios
Músculo prócero|Hueso nasal|Piel entre las cejas|Nervio facial (VII)|Baja el extremo medial de las cejas
Músculo risorio|Fascia parotídea|Ángulo de la boca|Nervio facial (VII)|Lleva el ángulo de la boca hacia afuera
Parte palpebral del músculo orbicular del ojo|Ligamento palpebral medial|Rafe palpebral lateral|Nervio facial (VII), ramas temporales y cigomáticas|Cierra los párpados con suavidad, como en el parpadeo
Porción orbitaria del músculo orbicular del ojo|Borde medial de la órbita y ligamento palpebral medial|Forma un anillo alrededor de la órbita|Nervio facial (VII), ramas temporales y cigomáticas|Cierra los párpados con fuerza
Elevador del párpado superior|Ala menor del esfenoides|Tarso y piel del párpado superior|Nervio oculomotor (III); el músculo tarsal superior recibe fibras simpáticas|Eleva el párpado superior
Músculo oblicuo inferior del globo ocular|Piso de la órbita, en el maxilar|Esclera, cara posterior y lateral|Nervio oculomotor (III)|Eleva, abduce y rota el ojo hacia afuera
Músculo oblicuo superior del globo ocular|Cuerpo del esfenoides; pasa por la tróclea|Esclera, cara posterior y superior|Nervio troclear (IV)|Rota el ojo hacia adentro, lo baja y lo abduce
Músculo recto inferior|Anillo tendinoso común|Esclera, cara inferior|Nervio oculomotor (III)|Baja, aduce y rota el ojo hacia afuera
Músculo recto lateral|Anillo tendinoso común|Esclera, cara lateral|Nervio abducens (VI)|Abduce el ojo
Músculo recto medial|Anillo tendinoso común|Esclera, cara medial|Nervio oculomotor (III)|Aduce el ojo
Músculo recto superior|Anillo tendinoso común|Esclera, cara superior|Nervio oculomotor (III)|Eleva, aduce y rota el ojo hacia adentro
Cabeza inferior del músculo pterigoideo lateral|Cara lateral de la lámina lateral del proceso pterigoides|Fóvea pterigoidea del cóndilo mandibular|Nervio mandibular (V3)|Adelanta la mandíbula y abre la boca; de un solo lado, la lleva al lado opuesto
Cabeza superior del músculo pterigoideo lateral|Cara infratemporal del ala mayor del esfenoides|Cápsula y disco de la articulación temporomandibular, y fóvea pterigoidea|Nervio mandibular (V3)|Estabiliza el disco articular durante el cierre de la boca
Músculo pterigoideo medial|Cara medial de la lámina lateral del proceso pterigoides y tuberosidad del maxilar|Cara medial del ángulo de la mandíbula|Nervio mandibular (V3)|Cierra la boca y adelanta la mandíbula
Músculo temporal|Fosa temporal y fascia temporal|Proceso coronoides y rama de la mandíbula|Nervio mandibular (V3), nervios temporales profundos|Cierra la boca; las fibras posteriores retraen la mandíbula
Porción profunda del masétero|Cara interna y borde inferior del arco cigomático|Rama de la mandíbula|Nervio mandibular (V3), nervio masetérico|Cierra la boca
Porción superficial del masétero|Borde inferior del arco cigomático, en sus dos tercios anteriores|Ángulo y cara lateral de la rama de la mandíbula|Nervio mandibular (V3), nervio masetérico|Cierra la boca y ayuda a adelantar la mandíbula
Músculo geniogloso|Espina mentoniana superior de la mandíbula|Dorso de la lengua y hueso hioides|Nervio hipogloso (XII)|Saca la lengua y baja su parte central
Músculo hiogloso|Cuerpo y asta mayor del hioides|Cara lateral de la lengua|Nervio hipogloso (XII)|Baja la lengua
Músculo palatofaríngeo|Paladar duro y aponeurosis palatina|Pared de la faringe y cartílago tiroides|Nervio vago (X), por el plexo faríngeo|Eleva la faringe al tragar y acerca los arcos palatofaríngeos
Músculo escaleno anterior|Procesos transversos de C3 a C6|Tubérculo escaleno de la primera costilla|Ramos anteriores de C4 a C6|Eleva la primera costilla e inclina el cuello
Músculo escaleno medio|Procesos transversos de las vértebras cervicales, sobre todo de C3 a C7|Primera costilla, detrás del surco de la arteria subclavia|Ramos anteriores de los nervios cervicales|Eleva la primera costilla e inclina el cuello
Músculo escaleno posterior|Procesos transversos de C4 a C6|Segunda costilla|Ramos anteriores de los nervios cervicales inferiores|Eleva la segunda costilla e inclina el cuello
Músculo esternocleidomastoideo|Manubrio del esternón y tercio medial de la clavícula|Apófisis mastoides y línea nucal superior|Nervio accesorio (XI) y ramos de C2 y C3|De un lado, inclina la cabeza hacia ese lado y rota la cara al opuesto; ambos flexionan el cuello
Músculo largo de la cabeza|Procesos transversos de C3 a C6|Porción basilar del occipital|Ramos anteriores de C1 a C3|Flexiona la cabeza
Músculo largo del cuello|Cuerpos vertebrales de C5 a T3 y procesos transversos de C3 a C5|Atlas, cuerpos de C2 a C4 y procesos transversos de C5 y C6|Ramos anteriores de C2 a C6|Flexiona el cuello
Músculo recto anterior de la cabeza|Masa lateral del atlas|Porción basilar del occipital|Ramos anteriores de C1 y C2|Flexiona la cabeza
Músculo recto lateral de la cabeza|Proceso transverso del atlas|Proceso yugular del occipital|Ramos anteriores de C1 y C2|Inclina la cabeza hacia su lado
Músculo constrictor inferior de la faringe|Cartílagos tiroides y cricoides|Rafe faríngeo|Nervio vago (X), por el plexo faríngeo y los nervios laríngeos|Estrecha la faringe al tragar
Músculo constrictor medio de la faringe|Astas del hioides y ligamento estilohioideo|Rafe faríngeo|Nervio vago (X), por el plexo faríngeo|Estrecha la faringe al tragar
Músculo constrictor superior de la faringe|Gancho pterigoideo, rafe pterigomandibular y mandíbula|Rafe faríngeo y tubérculo faríngeo del occipital|Nervio vago (X), por el plexo faríngeo|Estrecha la faringe al tragar
Músculo estilofaríngeo|Proceso estiloides del temporal|Pared de la faringe y cartílago tiroides|Nervio glosofaríngeo (IX)|Eleva la faringe y la laringe
Músculo esternohioideo|Manubrio del esternón y extremo medial de la clavícula|Cuerpo del hioides|Asa cervical (C1 a C3)|Baja el hioides
Músculo esternotiroideo|Cara posterior del manubrio y primer cartílago costal|Línea oblicua del cartílago tiroides|Asa cervical (C1 a C3)|Baja la laringe
Músculo omohioideo|Borde superior de la escápula|Cuerpo del hioides|Asa cervical (C1 a C3)|Baja y retrae el hioides
Músculo tirohioideo|Línea oblicua del cartílago tiroides|Cuerpo y asta mayor del hioides|C1, por el nervio hipogloso|Baja el hioides o eleva la laringe
Músculo aritenoideo transverso|Cara posterior de un cartílago aritenoides|Cara posterior del aritenoides opuesto|Nervio laríngeo recurrente, rama del vago (X)|Cierra la parte posterior de la glotis
Músculo crico-aritenoideo posterior|Lámina del cartílago cricoides|Proceso muscular del aritenoides|Nervio laríngeo recurrente, rama del vago (X)|Abduce las cuerdas vocales: es el único que abre la glotis
Músculo cricoaritenoideo lateral|Arco del cartílago cricoides|Proceso muscular del aritenoides|Nervio laríngeo recurrente, rama del vago (X)|Aduce las cuerdas vocales
Porción ariepiglótica del músculo aritenoideo oblicuo|Vértice del cartílago aritenoides|Borde de la epiglotis|Nervio laríngeo recurrente, rama del vago (X)|Estrecha la entrada de la laringe
Porción externa del músculo tiroaritenoideo|Cara interna del cartílago tiroides|Cara anterolateral del aritenoides|Nervio laríngeo recurrente, rama del vago (X)|Relaja y aduce las cuerdas vocales
Porción tiroepiglótica del músculo tiroaritenoideo|Cara interna del cartílago tiroides|Borde de la epiglotis|Nervio laríngeo recurrente, rama del vago (X)|Ensancha la entrada de la laringe
Porción oblicua del músculo cricotiroideo|Arco del cartílago cricoides|Asta inferior del cartílago tiroides|Ramo externo del nervio laríngeo superior, rama del vago (X)|Tensa las cuerdas vocales
Porción recta del músculo cricotiroideo|Arco del cartílago cricoides|Borde inferior del cartílago tiroides|Ramo externo del nervio laríngeo superior, rama del vago (X)|Tensa las cuerdas vocales
Músculo digástrico|Vientre anterior: fosa digástrica de la mandíbula. Vientre posterior: incisura mastoidea del temporal|Tendón intermedio, unido al hioides|Vientre anterior: nervio mandibular (V3). Vientre posterior: nervio facial (VII)|Eleva el hioides y ayuda a abrir la boca
Vientre anterior del músculo digástrico|Fosa digástrica de la mandíbula|Tendón intermedio, unido al hioides|Nervio mandibular (V3), nervio milohioideo|Eleva el hioides y ayuda a abrir la boca
Vientre posterior del músculo digástrico|Incisura mastoidea del temporal|Tendón intermedio, unido al hioides|Nervio facial (VII)|Eleva y retrae el hioides
Músculo estilohioideo|Proceso estiloides del temporal|Cuerpo del hioides|Nervio facial (VII)|Eleva y retrae el hioides
Músculo geniohioideo|Espina mentoniana inferior de la mandíbula|Cuerpo del hioides|C1, por el nervio hipogloso|Lleva el hioides hacia adelante y arriba
Músculo milohioideo|Línea milohioidea de la mandíbula|Rafe milohioideo y cuerpo del hioides|Nervio mandibular (V3), nervio milohioideo|Forma el piso de la boca; eleva el hioides y la lengua
Platisma|Fascia de la región pectoral y deltoidea|Borde inferior de la mandíbula y piel de la cara inferior|Nervio facial (VII), rama cervical|Tensa la piel del cuello y baja el ángulo de la boca
Músculo oblicuo inferior de la cabeza|Proceso espinoso del axis|Proceso transverso del atlas|Nervio suboccipital (C1)|Rota la cabeza hacia su lado
Músculo oblicuo superior de la cabeza|Proceso transverso del atlas|Occipital, entre las líneas nucales|Nervio suboccipital (C1)|Extiende la cabeza y la inclina hacia su lado
Músculo recto posterior mayor de la cabeza|Proceso espinoso del axis|Línea nucal inferior, parte lateral|Nervio suboccipital (C1)|Extiende la cabeza y la rota hacia su lado
Músculo recto posterior menor de la cabeza|Tubérculo posterior del atlas|Línea nucal inferior, parte medial|Nervio suboccipital (C1)|Extiende la cabeza
Músculo esplenio de la cabeza|Ligamento nucal y procesos espinosos de C7 a T3|Apófisis mastoides y línea nucal superior|Ramos posteriores de los nervios cervicales|Extiende la cabeza y la rota hacia su lado
Músculo esplenio del cuello|Procesos espinosos de T3 a T6|Procesos transversos de las primeras vértebras cervicales|Ramos posteriores de los nervios cervicales inferiores|Extiende el cuello y lo rota hacia su lado
Músculo espinal de la cabeza|Procesos espinosos cervicales inferiores y torácicos superiores|Occipital, junto con el semiespinoso de la cabeza|Ramos posteriores de los nervios espinales|Extiende la cabeza
Músculo espinal del cuello|Ligamento nucal y procesos espinosos de C7 a T2|Procesos espinosos cervicales superiores|Ramos posteriores de los nervios espinales|Extiende el cuello
Músculo espinal del tórax|Procesos espinosos de T11 a L2|Procesos espinosos torácicos superiores|Ramos posteriores de los nervios espinales|Extiende la columna
Músculo longísimo de la cabeza|Procesos transversos de T1 a T5 y articulares cervicales inferiores|Apófisis mastoides|Ramos posteriores de los nervios espinales|Extiende la cabeza y la rota hacia su lado
Músculo longísimo del cuello|Procesos transversos de T1 a T5|Procesos transversos de C2 a C6|Ramos posteriores de los nervios espinales|Extiende e inclina el cuello
Músculo longísimo del tórax|Sacro, cresta ilíaca y procesos espinosos y transversos lumbares|Procesos transversos torácicos y costillas inferiores|Ramos posteriores de los nervios espinales|Extiende e inclina la columna
Músculo iliocostal del cuello|Ángulos de las costillas 3 a 6|Procesos transversos de C4 a C6|Ramos posteriores de los nervios espinales|Extiende e inclina el cuello
Músculo iliocostal del tórax|Ángulos de las seis costillas inferiores|Ángulos de las seis costillas superiores y proceso transverso de C7|Ramos posteriores de los nervios espinales|Extiende e inclina la columna
Músculo iliocostal lumbar|Sacro, cresta ilíaca y fascia toracolumbar|Ángulos de las costillas inferiores|Ramos posteriores de los nervios espinales|Extiende e inclina la columna
Músculos interespinosos del cuello|Proceso espinoso de una vértebra|Proceso espinoso de la vértebra vecina|Ramos posteriores de los nervios espinales|Ayudan a extender la columna
Músculos interespinosos del tórax|=Músculos interespinosos del cuello
Músculos interespinosos lumbares|=Músculos interespinosos del cuello
Músculo semiespinoso del cuello|Procesos transversos de T1 a T6|Procesos espinosos de C2 a C5|Ramos posteriores de los nervios espinales|Extiende el cuello y lo rota al lado opuesto
Músculo semiespinoso del tórax|Procesos transversos de T6 a T10|Procesos espinosos de C6 a T4|Ramos posteriores de los nervios espinales|Extiende el tórax y lo rota al lado opuesto
Músculo multífido del cuello|Procesos articulares de C4 a C7|Procesos espinosos, dos a cuatro vértebras más arriba|Ramos posteriores de los nervios espinales|Estabiliza las vértebras y extiende la columna
Músculo multífido del tórax|Procesos transversos torácicos|Procesos espinosos, dos a cuatro vértebras más arriba|Ramos posteriores de los nervios espinales|Estabiliza las vértebras y extiende la columna
Músculo multífido lumbar|Sacro, cresta ilíaca y procesos mamilares lumbares|Procesos espinosos, dos a cuatro vértebras más arriba|Ramos posteriores de los nervios espinales|Estabiliza las vértebras y extiende la columna
Rotadores|Procesos transversos de las vértebras|Láminas y procesos espinosos, una o dos vértebras más arriba|Ramos posteriores de los nervios espinales|Estabilizan las vértebras y ayudan a rotarlas
Elevador de la escápula|Procesos transversos de C1 a C4|Ángulo superior y borde medial de la escápula|Nervio dorsal de la escápula (C5) y ramos de C3 y C4|Eleva la escápula
Músculo latísimo del dorso|Procesos espinosos de T7 a L5, sacro, cresta ilíaca y costillas inferiores|Piso del surco intertubercular del húmero|Nervio toracodorsal (C6 a C8)|Extiende, aduce y rota el brazo hacia adentro
Músculo romboides mayor|Procesos espinosos de T2 a T5|Borde medial de la escápula, debajo de la espina|Nervio dorsal de la escápula (C4 y C5)|Retrae la escápula y la rota hacia abajo
Músculo romboides menor|Ligamento nucal y procesos espinosos de C7 y T1|Borde medial de la escápula, a la altura de la espina|Nervio dorsal de la escápula (C4 y C5)|Retrae la escápula y la rota hacia abajo
Músculo serrato posterior inferior|Procesos espinosos de T11 a L2|Costillas 9 a 12|Ramos anteriores de T9 a T12|Baja las costillas inferiores
Músculo serrato posterior superior|Ligamento nucal y procesos espinosos de C7 a T3|Costillas 2 a 5|Ramos anteriores de T2 a T5|Eleva las costillas superiores
Músculo trapecio|Línea nucal superior, protuberancia occipital externa, ligamento nucal y procesos espinosos de C7 a T12|Tercio lateral de la clavícula, acromion y espina de la escápula|Nervio accesorio (XI) y ramos de C3 y C4|Eleva, retrae y baja la escápula, y la rota al levantar el brazo
Porción descendente del músculo trapecio|Línea nucal superior, protuberancia occipital externa y ligamento nucal|Tercio lateral de la clavícula|Nervio accesorio (XI) y ramos de C3 y C4|Eleva la escápula y la rota hacia arriba
Porción transversa del músculo trapecio|Procesos espinosos de C7 a T3, aproximadamente|Acromion y espina de la escápula|Nervio accesorio (XI) y ramos de C3 y C4|Retrae la escápula
Porción ascendente del músculo trapecio|Procesos espinosos de T4 a T12, aproximadamente|Extremo medial de la espina de la escápula|Nervio accesorio (XI) y ramos de C3 y C4|Baja la escápula y la rota hacia arriba
Partes dorsales de los músculos lumbares intertransversarios laterales|Procesos transversos lumbares|Proceso transverso de la vértebra vecina|Ramos anteriores de los nervios lumbares|Inclinan y estabilizan la columna lumbar
Partes ventrales de los músculos lumbares intertransversarios laterales|=Partes dorsales de los músculos lumbares intertransversarios laterales
Diafragma|Proceso xifoides, seis últimos cartílagos costales y vértebras L1 a L3|Centro tendinoso|Nervio frénico (C3 a C5)|Es el principal músculo de la inspiración: baja y agranda el tórax
Elevadores cortos de las costillas|Procesos transversos de C7 a T11|Costilla de abajo|Ramos posteriores de C8 a T11|Elevan las costillas
Elevadores largos de las costillas|Procesos transversos de las vértebras torácicas inferiores|Segunda costilla por debajo de su origen|Ramos posteriores de los nervios torácicos|Elevan las costillas
Músculo pectoral mayor|Mitad medial de la clavícula, esternón, cartílagos costales 1 a 6 y vaina del recto del abdomen|Cresta del tubérculo mayor del húmero|Nervios pectorales medial y lateral (C5 a T1)|Aduce y rota el brazo hacia adentro; la porción clavicular lo flexiona
Porción abdominal del músculo pectoral mayor (inconstante)|Vaina del recto del abdomen|Cresta del tubérculo mayor del húmero|Nervios pectorales medial y lateral|Aduce y baja el brazo
Porción clavicular del músculo pectoral mayor|Mitad medial de la clavícula|Cresta del tubérculo mayor del húmero|Nervio pectoral lateral (C5 a C7)|Flexiona, aduce y rota el brazo hacia adentro
Porción esternocostal del músculo pectoral mayor|Esternón y cartílagos costales 1 a 6|Cresta del tubérculo mayor del húmero|Nervios pectorales medial y lateral|Aduce y rota el brazo hacia adentro
Músculo pectoral menor|Costillas 3 a 5|Proceso coracoides de la escápula|Nervio pectoral medial (C8 y T1)|Lleva la escápula hacia adelante y abajo
Músculo serrato anterior|Cara externa de las costillas 1 a 8 o 9|Borde medial de la escápula, cara costal|Nervio torácico largo (C5 a C7)|Lleva la escápula hacia adelante, la fija al tórax y la rota al levantar el brazo
Músculo subclavio|Primera costilla y su cartílago|Cara inferior de la clavícula|Nervio subclavio (C5 y C6)|Baja y fija la clavícula
Músculo transverso del tórax|Cara posterior de la parte inferior del esternón y proceso xifoides|Cartílagos costales 2 a 6|Nervios intercostales|Baja las costillas
Músculos intercostales externos|Borde inferior de una costilla|Borde superior de la costilla de abajo|Nervios intercostales|Elevan las costillas en la inspiración
Músculos intercostales internos|Borde superior de una costilla|Borde inferior de la costilla de arriba|Nervios intercostales|Bajan las costillas en la espiración forzada
Músculos intercostales íntimos|=Músculos intercostales internos
Músculo deltoides|Tercio lateral de la clavícula, acromion y espina de la escápula|Tuberosidad deltoidea del húmero|Nervio axilar (C5 y C6)|Abduce el brazo; la parte anterior lo flexiona y la posterior lo extiende
Porción acromial del músculo deltoides|Acromion|Tuberosidad deltoidea del húmero|Nervio axilar (C5 y C6)|Abduce el brazo
Porción clavicular del músculo deltoides|Tercio lateral de la clavícula|Tuberosidad deltoidea del húmero|Nervio axilar (C5 y C6)|Flexiona y rota el brazo hacia adentro
Porción espinal escapular del músculo deltoides|Espina de la escápula|Tuberosidad deltoidea del húmero|Nervio axilar (C5 y C6)|Extiende y rota el brazo hacia afuera
Músculo redondo mayor|Ángulo inferior de la escápula, cara posterior|Cresta del tubérculo menor del húmero|Nervio subescapular inferior (C5 a C7)|Aduce, extiende y rota el brazo hacia adentro
Músculo infraespinoso|Fosa infraespinosa de la escápula|Tubérculo mayor del húmero, carilla media|Nervio supraescapular (C5 y C6)|Rota el brazo hacia afuera y estabiliza el hombro
Músculo redondo menor|Borde lateral de la escápula|Tubérculo mayor del húmero, carilla inferior|Nervio axilar (C5 y C6)|Rota el brazo hacia afuera y estabiliza el hombro
Músculo subescapular|Fosa subescapular|Tubérculo menor del húmero|Nervios subescapulares superior e inferior (C5 y C6)|Rota el brazo hacia adentro y estabiliza el hombro
Músculo supraespinoso|Fosa supraespinosa de la escápula|Tubérculo mayor del húmero, carilla superior|Nervio supraescapular (C5 y C6)|Inicia la abducción del brazo y estabiliza el hombro
Músculo braquial|Mitad inferior de la cara anterior del húmero|Tuberosidad de la ulna y proceso coronoides|Nervio musculocutáneo (C5 y C6)|Flexiona el codo: es su principal flexor
Músculo bíceps braquial|Cabeza larga: tubérculo supraglenoideo. Cabeza corta: proceso coracoides|Tuberosidad del radio y aponeurosis bicipital|Nervio musculocutáneo (C5 y C6)|Supina el antebrazo y flexiona el codo
Cabeza corta del músculo bíceps braquial|Proceso coracoides de la escápula|Tuberosidad del radio y aponeurosis bicipital|Nervio musculocutáneo (C5 y C6)|Supina el antebrazo y flexiona el codo
Cabeza larga del músculo bíceps braquial|Tubérculo supraglenoideo de la escápula|Tuberosidad del radio y aponeurosis bicipital|Nervio musculocutáneo (C5 y C6)|Supina el antebrazo, flexiona el codo y estabiliza el hombro
Músculo coracobraquial|Proceso coracoides de la escápula|Parte media de la cara medial del húmero|Nervio musculocutáneo (C5 a C7)|Flexiona y aduce el brazo
Cabeza larga del músculo tríceps braquial|Tubérculo infraglenoideo de la escápula|Olécranon de la ulna|Nervio radial (C6 a C8)|Extiende el codo y ayuda a extender y aducir el brazo
Cabeza lateral del músculo tríceps braquial|Cara posterior del húmero, por encima del surco del nervio radial|Olécranon de la ulna|Nervio radial (C6 a C8)|Extiende el codo
Cabeza medial del músculo tríceps braquial|Cara posterior del húmero, por debajo del surco del nervio radial|Olécranon de la ulna|Nervio radial (C6 a C8)|Extiende el codo
Cabeza humeral del extensor ulnar del carpo|Epicóndilo lateral del húmero|Base del quinto metacarpiano|Nervio radial, ramo profundo (C7 y C8)|Extiende y aduce la mano
Cabeza ulnar del extensor ulnar del carpo|Borde posterior de la ulna|Base del quinto metacarpiano|Nervio radial, ramo profundo (C7 y C8)|Extiende y aduce la mano
Extensor de los dedos|Epicóndilo lateral del húmero|Aponeurosis dorsal de los dedos 2 a 5|Nervio radial, ramo profundo (C7 y C8)|Extiende los dedos 2 a 5 y la muñeca
Extensor del dedo mínimo|Epicóndilo lateral del húmero|Aponeurosis dorsal del dedo mínimo|Nervio radial, ramo profundo (C7 y C8)|Extiende el dedo mínimo
Extensor radial corto del carpo|Epicóndilo lateral del húmero|Base del tercer metacarpiano|Nervio radial, ramo profundo (C7 y C8)|Extiende y abduce la mano
Extensor radial largo del carpo|Cresta supracondílea lateral del húmero|Base del segundo metacarpiano|Nervio radial (C6 y C7)|Extiende y abduce la mano
Músculo ancóneo|Epicóndilo lateral del húmero|Olécranon y cara posterior de la ulna|Nervio radial (C7 y C8)|Ayuda a extender el codo
Músculo braquiorradial|Cresta supracondílea lateral del húmero|Proceso estiloides del radio|Nervio radial (C5 a C7)|Flexiona el codo, sobre todo con el antebrazo en posición neutra
Abductor largo del pulgar|Cara posterior de la ulna, del radio y de la membrana interósea|Base del primer metacarpiano|Nervio interóseo posterior, del radial (C7 y C8)|Abduce y extiende el pulgar
Extensor corto del pulgar|Cara posterior del radio y membrana interósea|Falange proximal del pulgar|Nervio interóseo posterior, del radial (C7 y C8)|Extiende la falange proximal del pulgar
Extensor del índice|Cara posterior de la ulna y membrana interósea|Aponeurosis dorsal del índice|Nervio interóseo posterior, del radial (C7 y C8)|Extiende el índice
Extensor largo del pulgar|Cara posterior de la ulna y membrana interósea|Falange distal del pulgar|Nervio interóseo posterior, del radial (C7 y C8)|Extiende la falange distal del pulgar
Supinador|Epicóndilo lateral del húmero y cresta del supinador de la ulna|Tercio proximal del radio|Nervio radial, ramo profundo (C6 y C7)|Supina el antebrazo
Cabeza humeral del flexor ulnar del carpo|Epicóndilo medial del húmero|Pisiforme, gancho del hamatal y quinto metacarpiano|Nervio ulnar (C7 a T1)|Flexiona y aduce la mano
Cabeza ulnar del flexor ulnar del carpo|Olécranon y borde posterior de la ulna|Pisiforme, gancho del hamatal y quinto metacarpiano|Nervio ulnar (C7 a T1)|Flexiona y aduce la mano
Cabeza humeroulnar del flexor superficial de los dedos|Epicóndilo medial del húmero y proceso coronoides de la ulna|Falanges medias de los dedos 2 a 5|Nervio mediano (C8 y T1)|Flexiona las falanges medias de los dedos 2 a 5
Cabeza radial del flexor superficial de los dedos|Cara anterior del radio|Falanges medias de los dedos 2 a 5|Nervio mediano (C8 y T1)|Flexiona las falanges medias de los dedos 2 a 5
Cabeza profunda del pronador redondo|Proceso coronoides de la ulna|Parte media de la cara lateral del radio|Nervio mediano (C6 y C7)|Prona el antebrazo y ayuda a flexionar el codo
Cabeza superficial del pronador redondo|Epicóndilo medial del húmero|Parte media de la cara lateral del radio|Nervio mediano (C6 y C7)|Prona el antebrazo y ayuda a flexionar el codo
Flexor radial del carpo|Epicóndilo medial del húmero|Base del segundo metacarpiano|Nervio mediano (C6 y C7)|Flexiona y abduce la mano
Músculo palmar largo|Epicóndilo medial del húmero|Aponeurosis palmar y retináculo de los flexores|Nervio mediano (C7 y C8)|Flexiona la mano y tensa la aponeurosis palmar; puede faltar
Flexor largo del pulgar|Cara anterior del radio y membrana interósea|Falange distal del pulgar|Nervio interóseo anterior, del mediano (C8 y T1)|Flexiona la falange distal del pulgar
Flexor profundo de los dedos|Caras anterior y medial de la ulna, y membrana interósea|Falanges distales de los dedos 2 a 5|Mitad lateral: nervio interóseo anterior, del mediano. Mitad medial: nervio ulnar|Flexiona las falanges distales de los dedos 2 a 5
Pronador cuadrado|Cuarto distal de la cara anterior de la ulna|Cuarto distal de la cara anterior del radio|Nervio interóseo anterior, del mediano (C8 y T1)|Prona el antebrazo
Abductor corto del pulgar|Retináculo de los flexores, escafoides y trapecio|Falange proximal del pulgar, lado lateral|Nervio mediano, ramo recurrente (C8 y T1)|Abduce el pulgar
Abductor del dedo mínimo de la mano|Pisiforme|Falange proximal del dedo mínimo, lado medial|Nervio ulnar, ramo profundo (C8 y T1)|Abduce el dedo mínimo
Cabeza oblicua del aductor del pulgar|Capitado y bases del segundo y tercer metacarpianos|Falange proximal del pulgar, lado medial|Nervio ulnar, ramo profundo (C8 y T1)|Aduce el pulgar
Cabeza transversa del aductor del pulgar|Cara palmar del tercer metacarpiano|Falange proximal del pulgar, lado medial|Nervio ulnar, ramo profundo (C8 y T1)|Aduce el pulgar
Cabeza profunda del flexor corto del pulgar|Trapezoide y capitado|Falange proximal del pulgar|Nervio ulnar, ramo profundo (C8 y T1)|Flexiona la falange proximal del pulgar
Cabeza superficial del flexor corto del pulgar|Retináculo de los flexores y trapecio|Falange proximal del pulgar, lado lateral|Nervio mediano, ramo recurrente (C8 y T1)|Flexiona la falange proximal del pulgar
Flexor del dedo mínimo de la mano|Gancho del hamatal y retináculo de los flexores|Falange proximal del dedo mínimo|Nervio ulnar, ramo profundo (C8 y T1)|Flexiona la falange proximal del dedo mínimo
Músculo oponente del dedo mínimo de la mano|Gancho del hamatal y retináculo de los flexores|Borde medial del quinto metacarpiano|Nervio ulnar, ramo profundo (C8 y T1)|Lleva el dedo mínimo hacia el pulgar
Músculo oponente del pulgar|Trapecio y retináculo de los flexores|Borde lateral del primer metacarpiano|Nervio mediano, ramo recurrente (C8 y T1)|Opone el pulgar a los demás dedos
Músculos interóseos dorsales de la mano|Caras vecinas de dos metacarpianos|Falanges proximales y aponeurosis dorsal de los dedos 2 a 4|Nervio ulnar, ramo profundo (C8 y T1)|Separan los dedos; flexionan las metacarpofalángicas y extienden las interfalángicas
Músculos interóseos palmares|Metacarpianos segundo, cuarto y quinto|Falanges proximales y aponeurosis dorsal de los mismos dedos|Nervio ulnar, ramo profundo (C8 y T1)|Juntan los dedos hacia el dedo medio
Músculos lumbricales de la mano|Tendones del flexor profundo de los dedos|Aponeurosis dorsal de los dedos 2 a 5|Primero y segundo: nervio mediano. Tercero y cuarto: nervio ulnar|Flexionan las metacarpofalángicas y extienden las interfalángicas
Músculo cuadrado lumbar|Cresta ilíaca y ligamento iliolumbar|Duodécima costilla y procesos transversos lumbares|Nervio subcostal y ramos anteriores de L1 a L4|Inclina el tronco y fija la duodécima costilla
Músculo oblicuo externo del abdomen|Cara externa de las costillas 5 a 12|Línea alba, tubérculo del pubis y cresta ilíaca|Nervios toracoabdominales y subcostal (T7 a T12)|Flexiona el tronco y lo rota al lado opuesto; comprime el abdomen
Músculo oblicuo interno del abdomen|Fascia toracolumbar, cresta ilíaca y ligamento inguinal|Costillas 10 a 12, línea alba y pubis|Nervios toracoabdominales, subcostal y L1|Flexiona el tronco y lo rota hacia su lado; comprime el abdomen
Músculo piramidal|Pubis, delante del recto del abdomen|Línea alba|Nervio subcostal (T12)|Tensa la línea alba; puede faltar
Músculo recto del abdomen|Sínfisis y cresta del pubis|Proceso xifoides y cartílagos costales 5 a 7|Nervios toracoabdominales y subcostal (T7 a T12)|Flexiona el tronco y comprime el abdomen
Músculo transverso del abdomen|Cartílagos costales 7 a 12, fascia toracolumbar, cresta ilíaca y ligamento inguinal|Línea alba, cresta del pubis y pecten del pubis|Nervios toracoabdominales, subcostal y L1|Comprime y sostiene las vísceras del abdomen
Músculo coccígeo|Espina isquiática|Borde lateral del sacro y del cóccix|Ramos anteriores de S4 y S5|Sostiene las vísceras de la pelvis
Músculo elevador del ano|Pubis, arco tendinoso y espina isquiática|Cóccix, ligamento anococcígeo y paredes del canal anal|Nervio para el elevador del ano (S4) y nervio pudendo|Sostiene las vísceras de la pelvis y ayuda a la continencia
Músculo iliococcígeo|Arco tendinoso del elevador del ano y espina isquiática|Cóccix y ligamento anococcígeo|Nervio para el elevador del ano (S4)|Sostiene las vísceras de la pelvis
Músculo puboanal|Cara posterior del pubis|Pared del canal anal|Nervio para el elevador del ano (S4)|Eleva el canal anal
Músculo pubococcígeo|Cara posterior del pubis|Cóccix y ligamento anococcígeo|Nervio para el elevador del ano (S4)|Sostiene las vísceras de la pelvis
Esfínter anal externo|Ligamento anococcígeo y cóccix|Cuerpo perineal; rodea el canal anal|Nervio pudendo (S2 a S4), nervios rectales inferiores|Cierra el ano de forma voluntaria
Iliopsoas|Fosa ilíaca (ilíaco) y vértebras T12 a L5 (psoas mayor)|Trocánter menor del fémur|Nervio femoral y ramos de L1 a L3|Flexiona la cadera: es su principal flexor
Músculo ilíaco|Fosa ilíaca|Trocánter menor del fémur|Nervio femoral (L2 y L3)|Flexiona la cadera
Psoas mayor|Cuerpos y procesos transversos de T12 a L5|Trocánter menor del fémur|Ramos anteriores de L1 a L3|Flexiona la cadera y el tronco
Músculo glúteo medio|Cara externa del ilion, entre las líneas glúteas anterior y posterior|Cara lateral del trocánter mayor|Nervio glúteo superior (L4 a S1)|Abduce el muslo y mantiene la pelvis nivelada al caminar
Músculo glúteo máximo|Ilion detrás de la línea glútea posterior, sacro, cóccix y ligamento sacrotuberoso|Tracto iliotibial y tuberosidad glútea del fémur|Nervio glúteo inferior (L5 a S2)|Extiende y rota el muslo hacia afuera
Músculo glúteo mínimo|Cara externa del ilion, entre las líneas glúteas anterior e inferior|Cara anterior del trocánter mayor|Nervio glúteo superior (L4 a S1)|Abduce y rota el muslo hacia adentro
Tensor de la fascia lata|Espina ilíaca anterosuperior|Tracto iliotibial, que llega al cóndilo lateral de la tibia|Nervio glúteo superior (L4 a S1)|Flexiona, abduce y rota el muslo hacia adentro
Músculo cuadrado femoral|Borde lateral de la tuberosidad isquiática|Cresta intertrocantérica del fémur|Nervio para el cuadrado femoral (L5 y S1)|Rota el muslo hacia afuera
Músculo gemelo inferior|Tuberosidad isquiática|Trocánter mayor, junto al obturador interno|Nervio para el cuadrado femoral (L5 y S1)|Rota el muslo hacia afuera
Músculo gemelo superior|Espina isquiática|Trocánter mayor, junto al obturador interno|Nervio para el obturador interno (L5 y S1)|Rota el muslo hacia afuera
Músculo piriforme|Cara anterior del sacro|Borde superior del trocánter mayor|Nervio para el piriforme (S1 y S2)|Rota el muslo hacia afuera y lo abduce con la cadera flexionada
Obturador interno|Cara interna de la membrana obturatriz y huesos vecinos|Cara medial del trocánter mayor|Nervio para el obturador interno (L5 y S1)|Rota el muslo hacia afuera
Obturador externo|Cara externa de la membrana obturatriz y huesos vecinos|Fosa trocantérica del fémur|Nervio obturador (L3 y L4)|Rota el muslo hacia afuera
Aductor corto|Cuerpo y rama inferior del pubis|Línea pectínea y parte proximal de la línea áspera|Nervio obturador (L2 a L4)|Aduce el muslo
Aductor largo|Cuerpo del pubis, debajo de la cresta|Tercio medio de la línea áspera|Nervio obturador (L2 a L4)|Aduce el muslo
Aductor mayor|Rama inferior del pubis, rama del isquion y tuberosidad isquiática|Línea áspera y tubérculo aductor del fémur|Nervio obturador y parte tibial del nervio ciático|Aduce el muslo; la parte isquiotibial lo extiende
Aductor mínimo (inconstante)|Rama inferior del pubis|Parte proximal de la línea áspera|Nervio obturador|Aduce el muslo
Músculo grácil|Cuerpo y rama inferior del pubis|Cara medial de la tibia, en la pata de ganso|Nervio obturador (L2 y L3)|Aduce el muslo y flexiona la rodilla
Músculo pectíneo|Pecten del pubis|Línea pectínea del fémur|Nervio femoral (L2 y L3); a veces también el obturador|Aduce y flexiona el muslo
Cabeza corta del músculo bíceps femoral|Línea áspera del fémur, labio lateral|Cabeza de la fíbula|Nervio ciático, parte fibular común (L5 a S2)|Flexiona la rodilla y rota la pierna hacia afuera
Cabeza larga del músculo bíceps femoral|Tuberosidad isquiática|Cabeza de la fíbula|Nervio ciático, parte tibial (L5 a S2)|Flexiona la rodilla y extiende el muslo
Músculo semimembranoso|Tuberosidad isquiática|Cóndilo medial de la tibia, cara posterior|Nervio ciático, parte tibial (L5 a S2)|Extiende el muslo, flexiona la rodilla y rota la pierna hacia adentro
Músculo semitendinoso|Tuberosidad isquiática|Cara medial de la tibia, en la pata de ganso|Nervio ciático, parte tibial (L5 a S2)|Extiende el muslo, flexiona la rodilla y rota la pierna hacia adentro
Músculo recto femoral|Espina ilíaca anteroinferior y borde superior del acetábulo|Base de la patela y, por el ligamento patelar, tuberosidad de la tibia|Nervio femoral (L2 a L4)|Extiende la rodilla y flexiona la cadera
Músculo sartorio|Espina ilíaca anterosuperior|Cara medial de la tibia, en la pata de ganso|Nervio femoral (L2 y L3)|Flexiona, abduce y rota el muslo hacia afuera; flexiona la rodilla
Músculo vasto intermedio|Caras anterior y lateral del cuerpo del fémur|Base de la patela y, por el ligamento patelar, tuberosidad de la tibia|Nervio femoral (L2 a L4)|Extiende la rodilla
Músculo vasto lateral|Trocánter mayor y labio lateral de la línea áspera|Patela y, por el ligamento patelar, tuberosidad de la tibia|Nervio femoral (L2 a L4)|Extiende la rodilla
Músculo vasto medial|Línea intertrocantérica y labio medial de la línea áspera|Patela y, por el ligamento patelar, tuberosidad de la tibia|Nervio femoral (L2 a L4)|Extiende la rodilla
Cabeza lateral del músculo gastrocnemio|Cóndilo lateral del fémur|Tuberosidad del calcáneo, por el tendón calcáneo|Nervio tibial (S1 y S2)|Flexión plantar del pie; ayuda a flexionar la rodilla
Cabeza medial del músculo gastrocnemio|Cara poplítea del fémur, sobre el cóndilo medial|Tuberosidad del calcáneo, por el tendón calcáneo|Nervio tibial (S1 y S2)|Flexión plantar del pie; ayuda a flexionar la rodilla
Músculo plantar|Línea supracondílea lateral del fémur|Tuberosidad del calcáneo|Nervio tibial (S1 y S2)|Ayuda débilmente al gastrocnemio; puede faltar
Músculo sóleo|Cabeza y cara posterior de la fíbula, y línea del sóleo de la tibia|Tuberosidad del calcáneo, por el tendón calcáneo|Nervio tibial (S1 y S2)|Flexión plantar del pie; mantiene la postura de pie
Tendón calcáneo|Músculos gastrocnemio y sóleo|Tuberosidad del calcáneo|Nervio tibial, que inerva a sus músculos|Transmite la fuerza de la flexión plantar. También se lo llama tendón de Aquiles
Flexor largo del hállux|Dos tercios inferiores de la cara posterior de la fíbula|Falange distal del hállux|Nervio tibial (S2 y S3)|Flexiona el hállux y ayuda en la flexión plantar
Músculo flexor largo de los dedos|Cara posterior de la tibia|Falanges distales de los dedos 2 a 5|Nervio tibial (S2 y S3)|Flexiona los dedos 2 a 5 y ayuda en la flexión plantar
Músculo poplíteo|Cóndilo lateral del fémur|Cara posterior de la tibia, por encima de la línea del sóleo|Nervio tibial (L4 a S1)|Destraba la rodilla extendida y ayuda a flexionarla
Músculo tibial posterior|Tibia, fíbula y membrana interósea, cara posterior|Tuberosidad del navicular, cuneiformes y metatarsianos 2 a 4|Nervio tibial (L4 y L5)|Flexión plantar e inversión del pie; sostiene el arco medial
Músculo fibular corto|Dos tercios inferiores de la cara lateral de la fíbula|Tuberosidad del quinto metatarsiano|Nervio fibular superficial (L5 a S2)|Eversión y flexión plantar del pie
Músculo fibular largo|Cabeza y dos tercios superiores de la cara lateral de la fíbula|Cuneiforme medial y base del primer metatarsiano, cara plantar|Nervio fibular superficial (L5 a S2)|Eversión y flexión plantar del pie; sostiene el arco transverso
Extensor largo de los dedos|Cóndilo lateral de la tibia y cara medial de la fíbula|Falanges medias y distales de los dedos 2 a 5|Nervio fibular profundo (L5 y S1)|Extiende los dedos 2 a 5 y hace dorsiflexión del pie
Tendón del extensor largo de los dedos|=Extensor largo de los dedos
Extensor largo del hállux|Parte media de la cara anterior de la fíbula y membrana interósea|Falange distal del hállux|Nervio fibular profundo (L5 y S1)|Extiende el hállux y hace dorsiflexión del pie
Músculo fibular tercero|Tercio inferior de la cara anterior de la fíbula|Base del quinto metatarsiano|Nervio fibular profundo (L5 y S1)|Dorsiflexión y eversión del pie; puede faltar
Músculo tibial anterior|Cóndilo lateral y mitad superior de la cara lateral de la tibia|Cuneiforme medial y base del primer metatarsiano|Nervio fibular profundo (L4 y L5)|Dorsiflexión e inversión del pie
Abductor del dedo mínimo del pie|Tuberosidad del calcáneo|Falange proximal del quinto dedo, lado lateral|Nervio plantar lateral (S1 a S3)|Abduce y flexiona el quinto dedo
Abductor del hállux|Tuberosidad del calcáneo y retináculo de los flexores|Falange proximal del hállux, lado medial|Nervio plantar medial (S2 y S3)|Abduce y flexiona el hállux
Aductor del hállux|Bases de los metatarsianos 2 a 4 (cabeza oblicua) y ligamentos metatarsofalángicos de los dedos 3 a 5 (cabeza transversa)|Falange proximal del hállux, lado lateral|Nervio plantar lateral, ramo profundo (S2 y S3)|Aduce el hállux y sostiene el arco transverso
Cabeza oblicua del aductor del hállux|Bases de los metatarsianos 2 a 4|Falange proximal del hállux, lado lateral|Nervio plantar lateral, ramo profundo (S2 y S3)|Aduce el hállux
Cabeza transversa del aductor del hállux|Ligamentos metatarsofalángicos de los dedos 3 a 5|Falange proximal del hállux, lado lateral|Nervio plantar lateral, ramo profundo (S2 y S3)|Aduce el hállux y sostiene el arco transverso
Extensor corto de los dedos|Cara superior del calcáneo|Tendones del extensor largo de los dedos 2 a 4|Nervio fibular profundo (L5 y S1)|Extiende los dedos 2 a 4
Extensor corto del hállux|Cara superior del calcáneo|Falange proximal del hállux|Nervio fibular profundo (L5 y S1)|Extiende el hállux
Flexor corto de los dedos|Tuberosidad del calcáneo y aponeurosis plantar|Falanges medias de los dedos 2 a 5|Nervio plantar medial (S2 y S3)|Flexiona los dedos 2 a 5
Flexor corto del hállux|Cuboides y cuneiforme lateral|Falange proximal del hállux, a ambos lados, con los sesamoideos|Nervio plantar medial (S1 y S2)|Flexiona la falange proximal del hállux
Cabeza lateral del flexor corto del hállux|Cuboides y cuneiforme lateral|Falange proximal del hállux, lado lateral, con el sesamoideo|Nervio plantar medial (S1 y S2)|Flexiona la falange proximal del hállux
Cabeza medial del flexor corto del hállux|Cuboides y cuneiforme lateral|Falange proximal del hállux, lado medial, con el sesamoideo|Nervio plantar medial (S1 y S2)|Flexiona la falange proximal del hállux
Flexor del dedo mínimo del pie|Base del quinto metatarsiano|Falange proximal del quinto dedo|Nervio plantar lateral (S2 y S3)|Flexiona la falange proximal del quinto dedo
Músculo cuadrado plantar|Caras medial y lateral del calcáneo|Tendón del flexor largo de los dedos|Nervio plantar lateral (S1 a S3)|Ayuda al flexor largo a flexionar los dedos 2 a 5
Músculos interóseos dorsales del pie|Caras vecinas de dos metatarsianos|Falanges proximales de los dedos 2 a 4|Nervio plantar lateral (S2 y S3)|Separan los dedos
Músculos interóseos plantares|Metatarsianos 3 a 5, lado medial|Falanges proximales de los dedos 3 a 5, lado medial|Nervio plantar lateral (S2 y S3)|Juntan los dedos hacia el segundo
Músculos lumbricales del pie|Tendones del flexor largo de los dedos|Aponeurosis dorsal de los dedos 2 a 5|Primero: nervio plantar medial. Los demás: nervio plantar lateral|Flexionan las metatarsofalángicas y extienden las interfalángicas
`;
const M={};for(const l of T.trim().split("\n")){const [k,...v]=l.split("|");M[k]=v}
for(const k in M)if(M[k][0][0]==="=")M[k]=M[M[k][0].slice(1)];
return M})();
