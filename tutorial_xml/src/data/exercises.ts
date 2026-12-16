export type ExerciseType =
  | 'write'
  | 'fix_errors'
  | 'complete'
  | 'multiple_choice';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface MultipleChoiceOption {
  id: string;
  label_ca: string;
  label_es: string;
  isCorrect: boolean;
}

export interface Exercise {
  id: string;
  chapterId: string;
  number: number;
  type: ExerciseType;
  difficulty: Difficulty;
  title_ca: string;
  title_es: string;
  instruction_ca: string;
  instruction_es: string;
  /** XML shown as starter or broken code */
  starterXml?: string;
  /** Expected correct XML solution */
  expectedXml?: string;
  /** Multiple choice options */
  options?: MultipleChoiceOption[];
  hints_ca: string[];
  hints_es: string[];
  /** Full correct solution */
  solution: string;
  points: number;
  tags: string[];
}

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 1 — Introducció a XML
// ─────────────────────────────────────────────────────────────────────────────

const ch1: Exercise[] = [
  {
    id: 'ch1-ex1',
    chapterId: 'ch1',
    number: 1,
    type: 'multiple_choice',
    difficulty: 'easy',
    title_ca: 'Que és XML?',
    title_es: '¿Qué es XML?',
    instruction_ca: 'Selecciona la definició correcta de XML.',
    instruction_es: 'Selecciona la definición correcta de XML.',
    options: [
      { id: 'a', label_ca: 'Un llenguatge de programació per crear aplicacions web.', label_es: 'Un lenguaje de programación para crear aplicaciones web.', isCorrect: false },
      { id: 'b', label_ca: 'Un metallenguatge estàndard per definir altres llenguatges de marques.', label_es: 'Un metalenguaje estándar para definir otros lenguajes de marcas.', isCorrect: true },
      { id: 'c', label_ca: 'Un format de base de dades per emmagatzemar informació binària.', label_es: 'Un formato de base de datos para almacenar información binaria.', isCorrect: false },
      { id: 'd', label_ca: 'Una versió millorada d\'HTML per a pàgines web modernes.', label_es: 'Una versión mejorada de HTML para páginas web modernas.', isCorrect: false },
    ],
    hints_ca: [
      'XML significa "Extensible Markup Language".',
      'XML no defineix cap etiqueta concreta, sinó que permet que tu les defineixes.',
    ],
    hints_es: [
      'XML significa "Extensible Markup Language".',
      'XML no define ninguna etiqueta concreta, sino que te permite definirlas tú.',
    ],
    solution: 'b',
    points: 100,
    tags: ['definicio', 'metallenguatge'],
  },
  {
    id: 'ch1-ex2',
    chapterId: 'ch1',
    number: 2,
    type: 'multiple_choice',
    difficulty: 'easy',
    title_ca: 'Creació de l\'XML',
    title_es: 'Creación del XML',
    instruction_ca: 'En quin any va crear l\'organisme W3C l\'estàndard XML?',
    instruction_es: '¿En qué año creó el organismo W3C el estándar XML?',
    options: [
      { id: 'a', label_ca: '1969', label_es: '1969', isCorrect: false },
      { id: 'b', label_ca: '1989', label_es: '1989', isCorrect: false },
      { id: 'c', label_ca: '1998', label_es: '1998', isCorrect: true },
      { id: 'd', label_ca: '2005', label_es: '2005', isCorrect: false },
    ],
    hints_ca: [
      'XML va sorgir al final dels anys 90.',
      'Va ser creat per la W3C (World Wide Web Consortium).',
    ],
    hints_es: [
      'XML surgió a finales de los años 90.',
      'Fue creado por la W3C (World Wide Web Consortium).',
    ],
    solution: 'c',
    points: 100,
    tags: ['historia', 'w3c'],
  },
  {
    id: 'ch1-ex3',
    chapterId: 'ch1',
    number: 3,
    type: 'multiple_choice',
    difficulty: 'medium',
    title_ca: 'XML vs HTML',
    title_es: 'XML vs HTML',
    instruction_ca: 'Quina de les afirmacions següents sobre XML és CORRECTA?',
    instruction_es: '¿Cuál de las siguientes afirmaciones sobre XML es CORRECTA?',
    options: [
      { id: 'a', label_ca: 'XML defineix etiquetes fixes com <table>, <div>, etc.', label_es: 'XML define etiquetas fijas como <table>, <div>, etc.', isCorrect: false },
      { id: 'b', label_ca: 'XML es preocupa per la presentació visual de les dades.', label_es: 'XML se preocupa por la presentación visual de los datos.', isCorrect: false },
      { id: 'c', label_ca: 'XML permet crear etiquetes personalitzades i es centra en les dades.', label_es: 'XML permite crear etiquetas personalizadas y se centra en los datos.', isCorrect: true },
      { id: 'd', label_ca: 'XML és més fàcil d\'aprendre que HTML perquè té menys regles.', label_es: 'XML es más fácil de aprender que HTML porque tiene menos reglas.', isCorrect: false },
    ],
    hints_ca: [
      'XML no defineix etiquetes; ets tu qui les defineixes.',
      'HTML es preocupa per la presentació; XML es preocupa per les dades.',
    ],
    hints_es: [
      'XML no define etiquetas; eres tú quien las defines.',
      'HTML se preocupa por la presentación; XML se preocupa por los datos.',
    ],
    solution: 'c',
    points: 100,
    tags: ['xml-vs-html', 'caracteristiques'],
  },
  {
    id: 'ch1-ex4',
    chapterId: 'ch1',
    number: 4,
    type: 'multiple_choice',
    difficulty: 'medium',
    title_ca: 'SGML i XML',
    title_es: 'SGML y XML',
    instruction_ca: 'Quina és la relació entre SGML i XML?',
    instruction_es: '¿Cuál es la relación entre SGML y XML?',
    options: [
      { id: 'a', label_ca: 'XML és una versió simplificada i estandarditzada de l\'SGML.', label_es: 'XML es una versión simplificada y estandarizada del SGML.', isCorrect: true },
      { id: 'b', label_ca: 'SGML es va crear a partir de XML per fer-lo més complex.', label_es: 'SGML se creó a partir de XML para hacerlo más complejo.', isCorrect: false },
      { id: 'c', label_ca: 'SGML i XML no tenen cap relació entre ells.', label_es: 'SGML y XML no tienen ninguna relación entre ellos.', isCorrect: false },
      { id: 'd', label_ca: 'XML és una versió de SGML creada específicament per a bases de dades.', label_es: 'XML es una versión de SGML creada específicamente para bases de datos.', isCorrect: false },
    ],
    hints_ca: [
      'SGML va ser creat per l\'ISO el 1986.',
      'La W3C va simplificar SGML per crear XML.',
    ],
    hints_es: [
      'SGML fue creado por la ISO en 1986.',
      'La W3C simplificó SGML para crear XML.',
    ],
    solution: 'a',
    points: 100,
    tags: ['historia', 'sgml'],
  },
  {
    id: 'ch1-ex5',
    chapterId: 'ch1',
    number: 5,
    type: 'multiple_choice',
    difficulty: 'hard',
    title_ca: 'Usos de XML',
    title_es: 'Usos de XML',
    instruction_ca: 'Per a quines tasques s\'utilitza XML principalment? (Tria la resposta més completa)',
    instruction_es: '¿Para qué tareas se utiliza XML principalmente? (Elige la respuesta más completa)',
    options: [
      { id: 'a', label_ca: 'Únicament per a la creació de pàgines web.', label_es: 'Únicamente para la creación de páginas web.', isCorrect: false },
      { id: 'b', label_ca: 'Intercanvi de dades entre sistemes, emmagatzematge estructurat i creació de nous formats.', label_es: 'Intercambio de datos entre sistemas, almacenamiento estructurado y creación de nuevos formatos.', isCorrect: true },
      { id: 'c', label_ca: 'Únicament per programar aplicacions de servidor.', label_es: 'Únicamente para programar aplicaciones de servidor.', isCorrect: false },
      { id: 'd', label_ca: 'Representar dades binàries i imatges en sistemes encastats.', label_es: 'Representar datos binarios e imágenes en sistemas embebidos.', isCorrect: false },
    ],
    hints_ca: [
      'XML s\'utilitza molt en la integració de sistemes.',
      'XML pot definir nous llenguatges com SVG, MathML, XHTML...',
    ],
    hints_es: [
      'XML se utiliza mucho en la integración de sistemas.',
      'XML puede definir nuevos lenguajes como SVG, MathML, XHTML...',
    ],
    solution: 'b',
    points: 150,
    tags: ['usos', 'aplicacions'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 2 — Elements i etiquetes
// ─────────────────────────────────────────────────────────────────────────────

const ch2: Exercise[] = [
  {
    id: 'ch2-ex1',
    chapterId: 'ch2',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'El teu primer element',
    title_es: 'Tu primer elemento',
    instruction_ca: 'Escriu un element XML que contingui el text "Hola XML". Utilitza l\'etiqueta <missatge>.',
    instruction_es: 'Escribe un elemento XML que contenga el texto "Hola XML". Utiliza la etiqueta <missatge>.',
    hints_ca: [
      'Un element té una etiqueta d\'obertura i una de tancament.',
      'L\'etiqueta d\'obertura és <missatge> i la de tancament </missatge>.',
    ],
    hints_es: [
      'Un elemento tiene una etiqueta de apertura y una de cierre.',
      'La etiqueta de apertura es <missatge> y la de cierre </missatge>.',
    ],
    solution: '<missatge>Hola XML</missatge>',
    points: 100,
    tags: ['element', 'etiqueta'],
  },
  {
    id: 'ch2-ex2',
    chapterId: 'ch2',
    number: 2,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'Elements imbricats',
    title_es: 'Elementos anidados',
    instruction_ca: 'Crea un element <persona> que contingui dos elements fills: <nom> amb valor "Anna" i <edat> amb valor "25".',
    instruction_es: 'Crea un elemento <persona> que contenga dos elementos hijo: <nom> con valor "Anna" y <edat> con valor "25".',
    hints_ca: [
      'L\'element pare <persona> ha de contenir els dos elements fills.',
      'Tanca sempre cada etiqueta que obris.',
    ],
    hints_es: [
      'El elemento padre <persona> debe contener los dos elementos hijo.',
      'Cierra siempre cada etiqueta que abras.',
    ],
    solution: '<persona>\n  <nom>Anna</nom>\n  <edat>25</edat>\n</persona>',
    points: 100,
    tags: ['imbricacio', 'element-fill'],
  },
  {
    id: 'ch2-ex3',
    chapterId: 'ch2',
    number: 3,
    type: 'multiple_choice',
    difficulty: 'medium',
    title_ca: 'Noms d\'etiquetes vàlids',
    title_es: 'Nombres de etiquetas válidos',
    instruction_ca: 'Quina de les etiquetes següents és VÀLIDA en XML?',
    instruction_es: '¿Cuál de las siguientes etiquetas es VÁLIDA en XML?',
    options: [
      { id: 'a', label_ca: '<1element>', label_es: '<1element>', isCorrect: false },
      { id: 'b', label_ca: '<element nou>', label_es: '<element nou>', isCorrect: false },
      { id: 'c', label_ca: '<_element_1>', label_es: '<_element_1>', isCorrect: true },
      { id: 'd', label_ca: '<xml-dades>', label_es: '<xml-dades>', isCorrect: false },
    ],
    hints_ca: [
      'Els noms han de começar per lletra o caràcter de subratllat (_).',
      'No hi pot haver espais al nom.',
      'Els noms no poden começar per "xml" (en qualsevol capitalització).',
    ],
    hints_es: [
      'Los nombres deben empezar por letra o carácter de subrayado (_).',
      'No puede haber espacios en el nombre.',
      'Los nombres no pueden empezar por "xml" (en cualquier capitalización).',
    ],
    solution: 'c',
    points: 100,
    tags: ['noms-valids', 'etiquetes'],
  },
  {
    id: 'ch2-ex4',
    chapterId: 'ch2',
    number: 4,
    type: 'fix_errors',
    difficulty: 'medium',
    title_ca: 'Corregeix les etiquetes',
    title_es: 'Corrige las etiquetas',
    instruction_ca: 'El document XML següent conté errors en els noms de les etiquetes. Identifica\'ls i corregeix-los.',
    instruction_es: 'El siguiente documento XML contiene errores en los nombres de las etiquetas. Identifícalos y corrígelos.',
    starterXml: '<llista>\n  <1item>Primer element</1item>\n  <item nou>Segon element</item nou>\n  <_item3>Tercer element</_item3>\n</llista>',
    hints_ca: [
      'Un nom no pot começar per un dígit.',
      'No hi pot haver espais en el nom d\'una etiqueta.',
      'El tercer element és correcte.',
    ],
    hints_es: [
      'Un nombre no puede empezar por un dígito.',
      'No puede haber espacios en el nombre de una etiqueta.',
      'El tercer elemento es correcto.',
    ],
    solution: '<llista>\n  <item1>Primer element</item1>\n  <item_nou>Segon element</item_nou>\n  <_item3>Tercer element</_item3>\n</llista>',
    points: 150,
    tags: ['errors', 'noms-valids'],
  },
  {
    id: 'ch2-ex5',
    chapterId: 'ch2',
    number: 5,
    type: 'write',
    difficulty: 'hard',
    title_ca: 'Llista de productes',
    title_es: 'Lista de productos',
    instruction_ca: 'Crea un document XML amb un element arrel <productes> que contingui 2 elements <producte>, cadascun amb <nom> i <preu>. Omple\'ls amb dades inventades.',
    instruction_es: 'Crea un documento XML con un elemento raíz <productes> que contenga 2 elementos <producte>, cada uno con <nom> y <preu>. Rellénalos con datos inventados.',
    hints_ca: [
      'L\'element arrel és <productes> i conté tots els altres.',
      'Cada <producte> ha de tenir <nom> i <preu> dins.',
    ],
    hints_es: [
      'El elemento raíz es <productes> y contiene todos los demás.',
      'Cada <producte> debe tener <nom> y <preu> dentro.',
    ],
    solution: '<productes>\n  <producte>\n    <nom>Ordinador</nom>\n    <preu>599</preu>\n  </producte>\n  <producte>\n    <nom>Teclat</nom>\n    <preu>49</preu>\n  </producte>\n</productes>',
    points: 150,
    tags: ['estructura', 'element-arrel'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 3 — Contingut i entitats
// ─────────────────────────────────────────────────────────────────────────────

const ch3: Exercise[] = [
  {
    id: 'ch3-ex1',
    chapterId: 'ch3',
    number: 1,
    type: 'multiple_choice',
    difficulty: 'easy',
    title_ca: 'Les entitats XML',
    title_es: 'Las entidades XML',
    instruction_ca: 'Quin és el codi d\'entitat correcte per representar el símbol "<" (menys que) en XML?',
    instruction_es: '¿Cuál es el código de entidad correcto para representar el símbolo "<" (menor que) en XML?',
    options: [
      { id: 'a', label_ca: '&lt;', label_es: '&lt;', isCorrect: true },
      { id: 'b', label_ca: '&less;', label_es: '&less;', isCorrect: false },
      { id: 'c', label_ca: '&menor;', label_es: '&menor;', isCorrect: false },
      { id: 'd', label_ca: '&#60;', label_es: '&#60;', isCorrect: false },
    ],
    hints_ca: [
      'XML té 5 entitats predefinides.',
      '"lt" significa "less than" (menys que).',
    ],
    hints_es: [
      'XML tiene 5 entidades predefinidas.',
      '"lt" significa "less than" (menor que).',
    ],
    solution: 'a',
    points: 100,
    tags: ['entitats', 'caracters-especials'],
  },
  {
    id: 'ch3-ex2',
    chapterId: 'ch3',
    number: 2,
    type: 'fix_errors',
    difficulty: 'medium',
    title_ca: 'Símbols problemàtics',
    title_es: 'Símbolos problemáticos',
    instruction_ca: 'El document XML següent conté caràcters especials que no s\'han representat correctament. Corregeix-los usant entitats.',
    instruction_es: 'El siguiente documento XML contiene caracteres especiales que no se han representado correctamente. Corrígelos usando entidades.',
    starterXml: '<condicions>\n  <regla>x < y && y > 0</regla>\n  <titol>El "millor" exemple</titol>\n</condicions>',
    hints_ca: [
      'El signe "<" s\'ha de substituir per &lt;',
      'El signe ">" s\'ha de substituir per &gt;',
      'El signe "&" s\'ha de substituir per &amp;',
      'Les cometes dobles en atributs s\'han de substituir per &quot;',
    ],
    hints_es: [
      'El signo "<" se debe sustituir por &lt;',
      'El signo ">" se debe sustituir por &gt;',
      'El signo "&" se debe sustituir por &amp;',
      'Las comillas dobles en atributos se deben sustituir por &quot;',
    ],
    solution: '<condicions>\n  <regla>x &lt; y &amp;&amp; y &gt; 0</regla>\n  <titol>El &quot;millor&quot; exemple</titol>\n</condicions>',
    points: 150,
    tags: ['entitats', 'errors'],
  },
  {
    id: 'ch3-ex3',
    chapterId: 'ch3',
    number: 3,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'Secció CDATA',
    title_es: 'Sección CDATA',
    instruction_ca: 'Crea un element <codi> que contingui el text "if (x < y && y > 0)" usant una secció CDATA.',
    instruction_es: 'Crea un elemento <codi> que contenga el texto "if (x < y && y > 0)" usando una sección CDATA.',
    hints_ca: [
      'Una secció CDATA comença amb <![CDATA[',
      'Una secció CDATA acaba amb ]]>',
      'Dins d\'una secció CDATA els caràcters especials no cal escapar-los.',
    ],
    hints_es: [
      'Una sección CDATA comienza con <![CDATA[',
      'Una sección CDATA termina con ]]>',
      'Dentro de una sección CDATA los caracteres especiales no hace falta escaparlos.',
    ],
    solution: '<codi><![CDATA[if (x < y && y > 0)]]></codi>',
    points: 150,
    tags: ['cdata', 'contingut'],
  },
  {
    id: 'ch3-ex4',
    chapterId: 'ch3',
    number: 4,
    type: 'multiple_choice',
    difficulty: 'medium',
    title_ca: 'Contingut mixt',
    title_es: 'Contenido mixto',
    instruction_ca: 'Quin dels exemples mostra un element amb contingut MIXT (text i elements alhora)?',
    instruction_es: '¿Cuál de los ejemplos muestra un elemento con contenido MIXTO (texto y elementos a la vez)?',
    options: [
      { id: 'a', label_ca: '<persona><nom>Ana</nom></persona>', label_es: '<persona><nom>Ana</nom></persona>', isCorrect: false },
      { id: 'b', label_ca: '<persona>Ana García</persona>', label_es: '<persona>Ana García</persona>', isCorrect: false },
      { id: 'c', label_ca: '<persona>Ana <cognom>García</cognom></persona>', label_es: '<persona>Ana <cognom>García</cognom></persona>', isCorrect: true },
      { id: 'd', label_ca: '<persona/>', label_es: '<persona/>', isCorrect: false },
    ],
    hints_ca: [
      'El contingut mixt combina text i elements fills.',
      'Busca l\'opció que tingui tant text directe com un element fill.',
    ],
    hints_es: [
      'El contenido mixto combina texto y elementos hijo.',
      'Busca la opción que tenga tanto texto directo como un elemento hijo.',
    ],
    solution: 'c',
    points: 100,
    tags: ['contingut-mixt', 'contingut'],
  },
  {
    id: 'ch3-ex5',
    chapterId: 'ch3',
    number: 5,
    type: 'complete',
    difficulty: 'hard',
    title_ca: 'Taula d\'entitats',
    title_es: 'Tabla de entidades',
    instruction_ca: 'Completa el document XML substituint els caràcters entre claudàtors per les entitats correctes.',
    instruction_es: 'Completa el documento XML sustituyendo los caracteres entre corchetes por las entidades correctas.',
    starterXml: '<entitats>\n  <menor_que>[<]</menor_que>\n  <major_que>[>]</major_que>\n  <ampersand>[&]</ampersand>\n  <cometa_doble>["]</cometa_doble>\n  <cometa_simple>[&apos;]</cometa_simple>\n</entitats>',
    hints_ca: [
      'Les 5 entitats predefinides d\'XML són: &lt; &gt; &amp; &quot; &apos;',
      'Cada caràcter entre claudàtors ha de ser substituït per la seva entitat.',
    ],
    hints_es: [
      'Las 5 entidades predefinidas de XML son: &lt; &gt; &amp; &quot; &apos;',
      'Cada carácter entre corchetes debe ser sustituido por su entidad.',
    ],
    solution: '<entitats>\n  <menor_que>&lt;</menor_que>\n  <major_que>&gt;</major_que>\n  <ampersand>&amp;</ampersand>\n  <cometa_doble>&quot;</cometa_doble>\n  <cometa_simple>&apos;</cometa_simple>\n</entitats>',
    points: 200,
    tags: ['entitats', 'completar'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 4 — Atributs i comentaris
// ─────────────────────────────────────────────────────────────────────────────

const ch4: Exercise[] = [
  {
    id: 'ch4-ex1',
    chapterId: 'ch4',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'El teu primer atribut',
    title_es: 'Tu primer atributo',
    instruction_ca: 'Crea un element <alumne> amb un atribut "delegat" de valor "si" i contingut "Joan Puig".',
    instruction_es: 'Crea un elemento <alumne> con un atributo "delegat" de valor "si" y contenido "Joan Puig".',
    hints_ca: [
      'Els atributs es posen dins de l\'etiqueta d\'obertura.',
      'La sintaxi és: nom_atribut="valor"',
    ],
    hints_es: [
      'Los atributos se ponen dentro de la etiqueta de apertura.',
      'La sintaxis es: nombre_atributo="valor"',
    ],
    solution: '<alumne delegat="si">Joan Puig</alumne>',
    points: 100,
    tags: ['atributs', 'sintaxi'],
  },
  {
    id: 'ch4-ex2',
    chapterId: 'ch4',
    number: 2,
    type: 'fix_errors',
    difficulty: 'medium',
    title_ca: 'Errors en atributs',
    title_es: 'Errores en atributos',
    instruction_ca: 'El document XML següent té errors en la definició dels atributs. Identifica\'ls i corregeix-los.',
    instruction_es: 'El siguiente documento XML tiene errores en la definición de los atributos. Identifícalos y corrígelos.',
    starterXml: '<sistemes>\n  <so nom=Linux llicencia="GPL" />\n  <so nom="Windows" llicencia=propietaria />\n  <so nom="FreeBSD" nom="BSD" llicencia="GPL" />\n</sistemes>',
    hints_ca: [
      'Els valors dels atributs sempre han d\'anar entre cometes.',
      'No es pot repetir el nom d\'un atribut en el mateix element.',
    ],
    hints_es: [
      'Los valores de los atributos siempre deben ir entre comillas.',
      'No se puede repetir el nombre de un atributo en el mismo elemento.',
    ],
    solution: '<sistemes>\n  <so nom="Linux" llicencia="GPL" />\n  <so nom="Windows" llicencia="propietaria" />\n  <so nom="FreeBSD" llicencia="GPL" />\n</sistemes>',
    points: 150,
    tags: ['atributs', 'errors'],
  },
  {
    id: 'ch4-ex3',
    chapterId: 'ch4',
    number: 3,
    type: 'write',
    difficulty: 'medium',
    title_ca: 'Afegir comentaris',
    title_es: 'Añadir comentarios',
    instruction_ca: 'Crea un element <llista> amb un comentari XML que digui "Llista de alumnes" i dos elements <alumne> dins.',
    instruction_es: 'Crea un elemento <llista> con un comentario XML que diga "Llista de alumnes" y dos elementos <alumne> dentro.',
    hints_ca: [
      'Un comentari XML s\'escriu: <!-- text del comentari -->',
      'Els comentaris es poden posar en qualsevol lloc del document excepte dins d\'etiquetes.',
    ],
    hints_es: [
      'Un comentario XML se escribe: <!-- texto del comentario -->',
      'Los comentarios se pueden poner en cualquier lugar del documento excepto dentro de etiquetas.',
    ],
    solution: '<llista>\n  <!-- Llista de alumnes -->\n  <alumne>Pere Garcia</alumne>\n  <alumne>Maria López</alumne>\n</llista>',
    points: 100,
    tags: ['comentaris', 'sintaxi'],
  },
  {
    id: 'ch4-ex4',
    chapterId: 'ch4',
    number: 4,
    type: 'multiple_choice',
    difficulty: 'medium',
    title_ca: 'Atributs vs Elements',
    title_es: 'Atributos vs Elementos',
    instruction_ca: 'Quina afirmació sobre els atributs XML és CORRECTA?',
    instruction_es: '¿Qué afirmación sobre los atributos XML es CORRECTA?',
    options: [
      { id: 'a', label_ca: 'Els atributs poden aparèixer tant en l\'etiqueta d\'obertura com en la de tancament.', label_es: 'Los atributos pueden aparecer tanto en la etiqueta de apertura como en la de cierre.', isCorrect: false },
      { id: 'b', label_ca: 'L\'ordre dels atributs és important per a la interpretació del document.', label_es: 'El orden de los atributos es importante para la interpretación del documento.', isCorrect: false },
      { id: 'c', label_ca: 'Un atribut no pot tenir un valor buit (ha de tenir algun contingut).', label_es: 'Un atributo no puede tener un valor vacío (debe tener algún contenido).', isCorrect: false },
      { id: 'd', label_ca: 'No es pot repetir el nom d\'un atribut dins del mateix element.', label_es: 'No se puede repetir el nombre de un atributo dentro del mismo elemento.', isCorrect: true },
    ],
    hints_ca: [
      'Els atributs only apareixen en l\'etiqueta d\'obertura.',
      'L\'ordre d\'aparició dels atributs no té importància.',
      'Sí es pot tenir un atribut amb valor buit: atrib="".',
    ],
    hints_es: [
      'Los atributos solo aparecen en la etiqueta de apertura.',
      'El orden de aparición de los atributos no tiene importancia.',
      'Sí se puede tener un atributo con valor vacío: atrib="".',
    ],
    solution: 'd',
    points: 100,
    tags: ['atributs', 'regles'],
  },
  {
    id: 'ch4-ex5',
    chapterId: 'ch4',
    number: 5,
    type: 'complete',
    difficulty: 'hard',
    title_ca: 'Document complet amb atributs',
    title_es: 'Documento completo con atributos',
    instruction_ca: 'Completa el document XML afegint els atributs correctes en els llocs indicats amb [?].',
    instruction_es: 'Completa el documento XML añadiendo los atributos correctos en los lugares indicados con [?].',
    starterXml: '<classe curs=[?"DAM1"]>\n  <!-- Llista d\'alumnes -->\n  <alumne delegat=[?"si"]>Joan Puig</alumne>\n  <alumne delegat=[?"no"]>Maria Gil</alumne>\n</classe>',
    hints_ca: [
      'Els valors dels atributs han d\'anar entre cometes dobles o simples.',
      'Substitueix [?"valor"] per "valor".',
    ],
    hints_es: [
      'Los valores de los atributos deben ir entre comillas dobles o simples.',
      'Sustituye [?"valor"] por "valor".',
    ],
    solution: '<classe curs="DAM1">\n  <!-- Llista d\'alumnes -->\n  <alumne delegat="si">Joan Puig</alumne>\n  <alumne delegat="no">Maria Gil</alumne>\n</classe>',
    points: 150,
    tags: ['atributs', 'completar'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 5 — Document ben format
// ─────────────────────────────────────────────────────────────────────────────

const ch5: Exercise[] = [
  {
    id: 'ch5-ex1',
    chapterId: 'ch5',
    number: 1,
    type: 'multiple_choice',
    difficulty: 'easy',
    title_ca: 'Element arrel',
    title_es: 'Elemento raíz',
    instruction_ca: 'Quin error fa que el document XML no estigui ben format?',
    instruction_es: '¿Qué error hace que el documento XML no esté bien formado?',
    options: [
      { id: 'a', label_ca: '<persona><nom>Ana</nom></persona>', label_es: '<persona><nom>Ana</nom></persona>', isCorrect: false },
      { id: 'b', label_ca: '<persona><nom>Ana</nom></persona><gos><nom>Rex</nom></gos>', label_es: '<persona><nom>Ana</nom></persona><gos><nom>Rex</nom></gos>', isCorrect: true },
      { id: 'c', label_ca: '<dades><item>Un</item><item>Dos</item></dades>', label_es: '<dades><item>Un</item><item>Dos</item></dades>', isCorrect: false },
      { id: 'd', label_ca: '<llista/>', label_es: '<llista/>', isCorrect: false },
    ],
    hints_ca: [
      'Un document XML ben format només pot tenir UN element arrel.',
      'Un element arrel és l\'element que no té cap pare.',
    ],
    hints_es: [
      'Un documento XML bien formado solo puede tener UN elemento raíz.',
      'Un elemento raíz es el elemento que no tiene ningún padre.',
    ],
    solution: 'b',
    points: 100,
    tags: ['element-arrel', 'ben-format'],
  },
  {
    id: 'ch5-ex2',
    chapterId: 'ch5',
    number: 2,
    type: 'fix_errors',
    difficulty: 'easy',
    title_ca: 'Etiquetes sense tancar',
    title_es: 'Etiquetas sin cerrar',
    instruction_ca: 'El document XML següent té etiquetes que no estan tancades. Corregeix-les.',
    instruction_es: 'El siguiente documento XML tiene etiquetas que no están cerradas. Corrígelas.',
    starterXml: '<llibres>\n  <llibre>\n    <titol>Don Quijote\n    <autor>Cervantes</autor>\n  </llibre>\n  <llibre>\n    <titol>Hamlet</titol>\n    <autor>Shakespeare\n  </llibre>\n</llibres>',
    hints_ca: [
      'Totes les etiquetes d\'obertura han de tenir la seva etiqueta de tancament.',
      'Comprova <titol> i <autor> en tots els elements <llibre>.',
    ],
    hints_es: [
      'Todas las etiquetas de apertura deben tener su etiqueta de cierre.',
      'Comprueba <titol> y <autor> en todos los elementos <llibre>.',
    ],
    solution: '<llibres>\n  <llibre>\n    <titol>Don Quijote</titol>\n    <autor>Cervantes</autor>\n  </llibre>\n  <llibre>\n    <titol>Hamlet</titol>\n    <autor>Shakespeare</autor>\n  </llibre>\n</llibres>',
    points: 100,
    tags: ['etiquetes-obertura', 'errors'],
  },
  {
    id: 'ch5-ex3',
    chapterId: 'ch5',
    number: 3,
    type: 'fix_errors',
    difficulty: 'medium',
    title_ca: 'Imbricació incorrecta',
    title_es: 'Anidamiento incorrecto',
    instruction_ca: 'El document XML té etiquetes que no es tanquen en l\'ordre correcte. Corregeix l\'imbricació.',
    instruction_es: 'El documento XML tiene etiquetas que no se cierran en el orden correcto. Corrige el anidamiento.',
    starterXml: '<document>\n  <paragraf><negreta>Text important</paragraf></negreta>\n  <paragraf><cursiva>Altre text</cursiva></paragraf>\n</document>',
    hints_ca: [
      'Les etiquetes han de tancar-se en ordre invers al que s\'han obert (LIFO).',
      'L\'última etiqueta oberta és la primera que s\'ha de tancar.',
    ],
    hints_es: [
      'Las etiquetas deben cerrarse en orden inverso al que se han abierto (LIFO).',
      'La última etiqueta abierta es la primera que se debe cerrar.',
    ],
    solution: '<document>\n  <paragraf><negreta>Text important</negreta></paragraf>\n  <paragraf><cursiva>Altre text</cursiva></paragraf>\n</document>',
    points: 150,
    tags: ['imbricacio', 'errors'],
  },
  {
    id: 'ch5-ex4',
    chapterId: 'ch5',
    number: 4,
    type: 'fix_errors',
    difficulty: 'hard',
    title_ca: 'Múltiples errors',
    title_es: 'Múltiples errores',
    instruction_ca: 'El document XML conté diversos tipus d\'errors. Localitza\'ls tots i corregeix-los.',
    instruction_es: 'El documento XML contiene varios tipos de errores. Localízalos todos y corrígelos.',
    starterXml: '<olimpiades>\n  <pais capital=Barcelona>\n    <nom>Espanya</nom>\n    <olimpiada>\n      <ciutat>"Barcelona"</ciutat>\n      <any>1992</any>\n    </pais>\n  </olimpiada>\n</olimpiades>',
    hints_ca: [
      'Comprova si els valors dels atributs van entre cometes.',
      'Comprova si les etiquetes estan imbricades correctament.',
      'Compte amb les cometes dins del contingut dels elements.',
    ],
    hints_es: [
      'Comprueba si los valores de los atributos van entre comillas.',
      'Comprueba si las etiquetas están anidadas correctamente.',
      'Cuidado con las comillas dentro del contenido de los elementos.',
    ],
    solution: '<olimpiades>\n  <pais capital="Barcelona">\n    <nom>Espanya</nom>\n    <olimpiada>\n      <ciutat>Barcelona</ciutat>\n      <any>1992</any>\n    </olimpiada>\n  </pais>\n</olimpiades>',
    points: 200,
    tags: ['multiples-errors', 'ben-format'],
  },
  {
    id: 'ch5-ex5',
    chapterId: 'ch5',
    number: 5,
    type: 'multiple_choice',
    difficulty: 'hard',
    title_ca: 'Regles del document ben format',
    title_es: 'Reglas del documento bien formado',
    instruction_ca: 'Quantes de les regles següents són necessàries perquè un document XML estigui ben format?<br>1) Element arrel únic<br>2) Etiquetes tancades<br>3) Imbricació correcta<br>4) Noms d\'etiquetes vàlids<br>5) Valors d\'atributs entre cometes',
    instruction_es: '¿Cuántas de las siguientes reglas son necesarias para que un documento XML esté bien formado?<br>1) Elemento raíz único<br>2) Etiquetas cerradas<br>3) Anidamiento correcto<br>4) Nombres de etiquetas válidos<br>5) Valores de atributos entre comillas',
    options: [
      { id: 'a', label_ca: 'Només les 3 primeres (1, 2, 3).', label_es: 'Solo las 3 primeras (1, 2, 3).', isCorrect: false },
      { id: 'b', label_ca: 'Les primeres 4 (1, 2, 3, 4).', label_es: 'Las primeras 4 (1, 2, 3, 4).', isCorrect: false },
      { id: 'c', label_ca: 'Totes 5 (1, 2, 3, 4, 5).', label_es: 'Todas 5 (1, 2, 3, 4, 5).', isCorrect: true },
      { id: 'd', label_ca: 'Cap d\'elles; XML no té regles estrictes.', label_es: 'Ninguna de ellas; XML no tiene reglas estrictas.', isCorrect: false },
    ],
    hints_ca: [
      'Un document ben format ha de complir TOTES les regles de sintaxi XML.',
      'Recorda: "ben format" significa que compleix les regles sintàctiques.',
    ],
    hints_es: [
      'Un documento bien formado debe cumplir TODAS las reglas de sintaxis XML.',
      'Recuerda: "bien formado" significa que cumple las reglas sintácticas.',
    ],
    solution: 'c',
    points: 150,
    tags: ['ben-format', 'regles'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CHAPTER 6 — Declaració XML
// ─────────────────────────────────────────────────────────────────────────────

const ch6: Exercise[] = [
  {
    id: 'ch6-ex1',
    chapterId: 'ch6',
    number: 1,
    type: 'write',
    difficulty: 'easy',
    title_ca: 'La declaració XML',
    title_es: 'La declaración XML',
    instruction_ca: 'Escriu la declaració XML estàndard amb versió "1.0" i codificació "UTF-8".',
    instruction_es: 'Escribe la declaración XML estándar con versión "1.0" y codificación "UTF-8".',
    hints_ca: [
      'La declaració XML comença amb <?xml i acaba amb ?>',
      'Ha de tenir l\'atribut version i encoding.',
      'Ha d\'anar en la primera línia del document.',
    ],
    hints_es: [
      'La declaración XML comienza con <?xml y termina con ?>',
      'Debe tener el atributo version y encoding.',
      'Debe ir en la primera línea del documento.',
    ],
    solution: '<?xml version="1.0" encoding="UTF-8"?>',
    points: 100,
    tags: ['declaracio', 'sintaxi'],
  },
  {
    id: 'ch6-ex2',
    chapterId: 'ch6',
    number: 2,
    type: 'multiple_choice',
    difficulty: 'easy',
    title_ca: 'Atributs de la declaració',
    title_es: 'Atributos de la declaración',
    instruction_ca: 'Quin atribut de la declaració XML és OBLIGATORI si la declaració és present?',
    instruction_es: '¿Qué atributo de la declaración XML es OBLIGATORIO si la declaración está presente?',
    options: [
      { id: 'a', label_ca: 'encoding', label_es: 'encoding', isCorrect: false },
      { id: 'b', label_ca: 'version', label_es: 'version', isCorrect: true },
      { id: 'c', label_ca: 'standalone', label_es: 'standalone', isCorrect: false },
      { id: 'd', label_ca: 'charset', label_es: 'charset', isCorrect: false },
    ],
    hints_ca: [
      'La declaració XML pot tenir fins a 3 atributs.',
      'Només un d\'ells és obligatori.',
      '"encoding" i "standalone" són opcionals.',
    ],
    hints_es: [
      'La declaración XML puede tener hasta 3 atributos.',
      'Solo uno de ellos es obligatorio.',
      '"encoding" y "standalone" son opcionales.',
    ],
    solution: 'b',
    points: 100,
    tags: ['declaracio', 'atributs'],
  },
  {
    id: 'ch6-ex3',
    chapterId: 'ch6',
    number: 3,
    type: 'fix_errors',
    difficulty: 'medium',
    title_ca: 'Declaració incorrecta',
    title_es: 'Declaración incorrecta',
    instruction_ca: 'La declaració XML del document té errors. Identifica\'ls i corregeix-los.',
    instruction_es: 'La declaración XML del documento tiene errores. Identifícalos y corrígelos.',
    starterXml: '\n<?xml version=1.0 encoding="UTF-8"?>\n<dades>\n  <element>Valor</element>\n</dades>',
    hints_ca: [
      'La declaració ha d\'estar en la PRIMERA línia del document.',
      'El valor de "version" ha d\'anar entre cometes.',
    ],
    hints_es: [
      'La declaración debe estar en la PRIMERA línea del documento.',
      'El valor de "version" debe ir entre comillas.',
    ],
    solution: '<?xml version="1.0" encoding="UTF-8"?>\n<dades>\n  <element>Valor</element>\n</dades>',
    points: 150,
    tags: ['declaracio', 'errors'],
  },
  {
    id: 'ch6-ex4',
    chapterId: 'ch6',
    number: 4,
    type: 'write',
    difficulty: 'hard',
    title_ca: 'Document XML complet',
    title_es: 'Documento XML completo',
    instruction_ca: 'Crea un document XML complet (amb declaració) que representi un catàleg de 2 llibres. Cada llibre ha de tenir: títol, autor, any i un atribut "idioma" en l\'element llibre.',
    instruction_es: 'Crea un documento XML completo (con declaración) que represente un catálogo de 2 libros. Cada libro debe tener: título, autor, año y un atributo "idioma" en el elemento libro.',
    hints_ca: [
      'Comença amb la declaració XML.',
      'Crea un element arrel <cataleg> o similar.',
      'Cada <llibre> ha de tenir l\'atribut idioma i els elements fills.',
    ],
    hints_es: [
      'Empieza con la declaración XML.',
      'Crea un elemento raíz <cataleg> o similar.',
      'Cada <llibre> debe tener el atributo idioma y los elementos hijo.',
    ],
    solution: '<?xml version="1.0" encoding="UTF-8"?>\n<cataleg>\n  <llibre idioma="es">\n    <titol>Don Quijote</titol>\n    <autor>Miguel de Cervantes</autor>\n    <any>1605</any>\n  </llibre>\n  <llibre idioma="ca">\n    <titol>Tirant lo Blanc</titol>\n    <autor>Joanot Martorell</autor>\n    <any>1490</any>\n  </llibre>\n</cataleg>',
    points: 200,
    tags: ['document-complet', 'declaracio'],
  },
  {
    id: 'ch6-ex5',
    chapterId: 'ch6',
    number: 5,
    type: 'multiple_choice',
    difficulty: 'hard',
    title_ca: 'L\'atribut standalone',
    title_es: 'El atributo standalone',
    instruction_ca: 'Quin és el valor per defecte de l\'atribut "standalone" quan no s\'especifica?',
    instruction_es: '¿Cuál es el valor por defecto del atributo "standalone" cuando no se especifica?',
    options: [
      { id: 'a', label_ca: '"yes" — el document és autònom.', label_es: '"yes" — el documento es autónomo.', isCorrect: false },
      { id: 'b', label_ca: '"no" — el document pot dependre d\'altres documents.', label_es: '"no" — el documento puede depender de otros documentos.', isCorrect: true },
      { id: 'c', label_ca: '"auto" — es detecta automàticament.', label_es: '"auto" — se detecta automáticamente.', isCorrect: false },
      { id: 'd', label_ca: 'No té valor per defecte, és obligatori especificar-lo.', label_es: 'No tiene valor por defecto, es obligatorio especificarlo.', isCorrect: false },
    ],
    hints_ca: [
      'L\'atribut "standalone" és opcional.',
      'Si no s\'especifica, es considera que el document pot necessitar altres fitxers.',
    ],
    hints_es: [
      'El atributo "standalone" es opcional.',
      'Si no se especifica, se considera que el documento puede necesitar otros ficheros.',
    ],
    solution: 'b',
    points: 150,
    tags: ['declaracio', 'standalone'],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// ALL EXERCISES
// ─────────────────────────────────────────────────────────────────────────────

export const ALL_EXERCISES: Exercise[] = [
  ...ch1, ...ch2, ...ch3, ...ch4, ...ch5, ...ch6,
];

export function getExercisesByChapter(chapterId: string): Exercise[] {
  return ALL_EXERCISES.filter((e) => e.chapterId === chapterId);
}

export function getExercise(id: string): Exercise | undefined {
  return ALL_EXERCISES.find((e) => e.id === id);
}

export function getNextExercise(id: string): Exercise | undefined {
  const idx = ALL_EXERCISES.findIndex((e) => e.id === id);
  return idx >= 0 && idx < ALL_EXERCISES.length - 1 ? ALL_EXERCISES[idx + 1] : undefined;
}
