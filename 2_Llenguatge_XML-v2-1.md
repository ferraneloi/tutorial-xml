DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

# **Índex** 

2. Llenguatge XML 

   - 2.1 Origen. Definició. Eines d’edició 

   - 2.2 Concepte d’element, etiqueta/marca i contingut 

   - 2.3 Regles de construcció dels elements XML. Document XML ben format 2.4 Declaració XML i concepte d’atribut 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.1. Llenguatge XML → Origen 

**1969** 

IBM crea el llenguatge **GML** ( _Generalized Markup Language /_ Llenguaje de marques generalitzat) per donar format als seus documents. 

**1986** 

A partir de GML, l'ISO ( _International Organization For Standardization_ ) crea **SGML** ( _Standard Generalized Markup Language_ ) [ISO 8879] per definir llenguatges generalitzats de marques per a documents. És un metallenguatge. IBM la va fer servir molt. Avantatge: molt potent. Inconvenient: molt complex. 

**1989** <mark>| |</mark> 

La W3C ( _World Wide Web Consortium_ ) crea el **llenguatge HTML** ( _HyperText Markup Language_ / Llenguatge de marques d'hipertext), que és una derivació de l'SGML, però més simple i amb únic propòsit: publicar i compartir informació al web. S'ocupa de representar i presentar (estètica) la informació. 



<!-- Start of picture text -->
<html> <! —DOCTYPEcreated htmi>2010-01-01 --> ;<br><head><br><title>sample</title><br></head><br><body><br><p>Voluptatem accusantium<br>totam rem aperiam.</p><br></body><br></htm|><br><!-- End of picture text -->

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.1. Llenguatge XML → Origen 

**1998** <mark>iz</mark> 

**2000** <mark>||</mark> 

La W3C crea **XML** ( _eXtensible Markup Language_ / Llenguatge de marques extensible) com estàndard (metallenguatge) de llenguatge de marques de propòsit general. Es tracta de fet d'un conjunt simplificat d’SGML. 

La W3C crea **XHTML** ( _eXtensible HyperText Markup Language_ / Llenguatge de marques extensible d'hipertext), que és bàsicament HTML expressat com XML vàlid (més estricte a nivell tècnic) 



<!-- Start of picture text -->
< ?xmlquiz>version="1.0"2> > ><br><qanda seq="1"> N<br><question><br>Who was the forty-second<br>president of the U.S.A.?<br></question><br><answer><br></answer><br></ganda>William Jefferson Clinton<br><!-- Note: We need to add<br>more questions later.--><br></quiz><br><!-- End of picture text -->



<!-- Start of picture text -->
XML<br>HTML<br>SGML<br><!-- End of picture text -->

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.1. Llenguatge XML → Definició 

El “llenguatge” XML ( _Extensible Markup Language_ / Llenguatge d’etiquetatge extensible) és en realitat un estàndard o una especificació de propòsit general, creat per W3C, per al disseny de llenguatges de marques, que permet la definició d’etiquetes (o marques) personalitzades per a la descripció i estructuració de les dades. 

Per tant: 

- No és un llenguatge pròpiament dit, sinó que és un metallenguatge en què “inspirar-se” per dissenyar altres llenguatges de marques. Alguns dels llenguatges derivats de l’XML tenen com a funció: 

   - ✔ L'intercanvi d’informació (emmagatzemar i transportar) en sistemes distribuïts, amb SO i/o plataformes diferents, garantint la seva portabilitat/compartició. 

   - ✔ La creació de pàgines web amb l’objectiu de publicar informació (XHTML) 

- Serveix per representar i transportar informació, però “NO FA RES” 

- És molt senzill. No es preocupa de la presentació (estètica) de les dades, tot i que això se li pot associar amb un document CSS o XSL. 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.1. Llenguatge XML → Eines d'edició 

A l’hora de treballar amb diferents formats de fitxers, s’utilitzen diferents tipus d’editors, que són un programari que permet accedir al contingut del fitxer en qüestió, fer-lo visible i poder-lo modificar. 

- Editors de fitxers binaris: Ex.: **Hexplorer, Ghex...** (representació en hexadecimal) 

- Editors de fitxers de text: Ex. : **Pluma, Bloc de notes... OpenOffice** (Lliure) 

- Editors de fitxers de marques: Ex.: **XML Copy Editor** , tot i que n'hi ha d'altres ( _Bluefish_ , etc.) i a més es podria fer servir el bloc de notes (Windows), Pluma (Linux, . 

- Ubuntu...), etc 



<!-- Start of picture text -->
ral Documentol - XML Copy Editor<br>Fichero Editar Ver Insertar XML Herramientas Ayuda<br>DeEHa6VVevV=<br>Documentol ><br>21 i‘ Panlversion="1.0"encoding="'UTF-B'?><br><!-- End of picture text -->

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.2. Llenguatge XML → Concepte d'element, etiqueta/marca i contingut 

XML estableix una sèrie de regles per poder definir un conjunt d'etiquetes i atributs i les <mark>relacions entre aquestes etiquetes.</mark> 

Estructura 

Vocabulari 

**<u>Element</u>** <u>: és la base d'XML</u> 

Etiqueta Contingut de Etiqueta inicial l'etiqueta final 

<llibre>Hamlet</llibre> 

Pot ser un _text_ o altres elements 

Etiqueta Etiqueta Contingut de Etiqueta Etiqueta inicial 1 inicial 2 l'etiqueta final 2 final 1 

<llibre><autor>William Shakespeare</autor><titol>Hamlet</titol></llibre> 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML 

**NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.2. Llenguatge XML → Concepte d'element, etiqueta/marca i contingut 

<llibre><autor>William Shakespeare</autor><titol>Hamlet</titol></llibre> 

o 

<llibre> 

<autor>William Shakespeare</autor> <titol>Hamlet</titol> 

</llibre> 

<llibres> 

<llibre> 

<autor>William Shakespeare</autor> <titol>Hamlet</titol> 

</llibre> 

<llibre> 

<autor>Miguel de Cervantes</autor> <titol>El Quixot</titol> 

Què s'observa en l'exemple? 

- El nom de les etiquetes és autoexplicatiu: fàcilment interpretables per les persones. 

- Ús de sagnats/tabuladors 

</llibre> 

</llibres> 

- Hi ha un ordre i unes regles a seguir 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.2. Llenguatge XML → Concepte d'element, etiqueta/marca i contingut 

## **<u>Etiqueta</u>** <u>:</u> 

- El nom de l'etiqueta ha de començar per una lletra de l'alfabet o el caràcter de subratllat. Els 2 punts també estan acceptats, però es recomana no fer-lo servir per estar reservat per a altres funcions. 

- Majúscules i minúscules són diferents. 

- No hi pot haver espais enmig del nom. 

- No poden començar pel text _xml_ 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

2.2. Llenguatge XML → Concepte d'element, etiqueta/marca i contingut 

**<u>Contingut</u>** <u>: és el que hi ha entre una etiqueta d'obertura i la corresponent de tancament.</u> 

- Hi pot haver elements sense contingut. I en aquest cas es representa de qualsevol de les dues maneres següents: 

<etiqueta></etiqueta> 

o 

<etiqueta/> 

- El contingut d'un element pot ser: 

a) Un text 

<llibre>Hamlet</llibre> 

b) Altres elements 

<llibre> 

c) Totes dues possibilitats (element de **contingut mixt** ) 

<persona> Maria <edat>18</edat> </persona> 

<autor>William Shakespeare</autor> <titol>Hamlet</titol> 

</llibre> 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.2. Llenguatge XML → Concepte d'element, etiqueta/marca i contingut 

No hi ha restriccions a l'hora de definir el contingut dels elements.el que hi ha entre una etiqueta d'obertura i la corresponent de tancament. 

- Qualsevol caràcter és representable. 

- No hi ha límit en la llargada del contingut. 

- Pot estar en qualsevol idioma. 

- Hi pot haver espais en blanc i salts de línia. 



<!-- Start of picture text -->
dT<br>Fichero Editar Ver Insertar XML Herramientas Ayuda ee<br>DeWéVvvevVv=<br>| Provaixml |<br>1 <?xml-version="1.0".encoding="UTF-8"?><br>2 Ei<poblacio><br>3 | | SantViceng-dels-Horts<br>4 | | <comarca>Baix Llobregat</comarca><br>5 | | <codipostal>08620</codipostal><br>6 | <clima><br>7? _) SantVicen¢-dels-Horts-té-un-clima-mediterrani. Els-hiverns-s6n-curts, frescos:i-relativamenthumits-amb-possibilitats-<br>89 || || de-glacer-Als-mesos-d'hivern-lesprovoca-la-sequera-estival-propia-del-clima-mediterrani-A-'ambittemperatures -ronden-els-6-"C:i-els-mesos-c'estiu-son-calorés:-secs,de-les-muntanyes,-emmarcades-dins-les-Serres-de-l'Ordalla qual-cosa:<br>1011 || |||) les-oscillacionsmentre-que-ala-vall-del-Llobregatilleres-de-les-rieres-principals-son-més-suaus.térmiques diaries entre-el-diailanitson-més-acusades:a cause-d'una:situaciéPel-que fa-al-égim-de topogréfica precipitacions,-és-més elevada,-<br>1213 | |||| moltsemblant-al-que-es-registra-a-tote-lafagana-mediterrania-de-Catalunya--Els-maxims-pluviométrics-es-produeixen-a-la-primavera: especialment.a-latardor,-mentre-que-els-‘minims-s6n-al'estiu-El-régim-de-vents-més freqlientde-la-zonaés-<br>14 - el-garbi-que-ve-reescalfat del-sud-oest.<br>15 + | <jclima><br>16 | </poblacio><br><!-- End of picture text -->

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.2. Llenguatge XML → Concepte d'element, etiqueta/marca i contingut 

### **COMPTE** 

**1** Ús d'entitats &lt; &gt; &quot; &apos; &amp; 

Quan calgui representar símbols com 

< > “ ' & 



<!-- Start of picture text -->
[BF Prova. xml - XML Copy Editor [as<br>OeBbSB8vveVv=<br>| provacamt x err em<br>1 <?xml-version="1.0" encoding="UTF-8"?><br>2 G<numeros><br>3 | [Etnimero2-és:chue-elnumerad<br>4 ‘</numeros><br>« (ag »<br>a x<br>oO Error at line 3, column 21: not well-formed (invalid token)<br><!-- End of picture text -->

Llavors, hi haurà dues opcions per fer-ho: 



<!-- Start of picture text -->
1% Proval.xml - XML Copy Editor (cs= )<br>Fichero Editar Ver Insertar XML Herramientas Ayuda<br>Oeee&vvev=<br>Provaixml x | =) Insertar Elem... ><<br>1 <?xml-version="1.0" encoding="UTF-8"?><br>2 Ei<numeros><br>34 |L cinumaros>[Elndmero-2-és-8lt-que-el-nimero-4<br>lama 0<br>‘Informacén x<br>@  Provat xml es bienformado =<br><!-- End of picture text -->

- **2** Ús de secció CDATA ( **_C_** _haracter_ **_DATA_** ), que funciona com una etiqueta normal. <![CDATA[ Contingut ]]> 



<!-- Start of picture text -->
[BF Provalxml - XML Copy Editor l/s<br>Fichero= Editar Ver Insertar==XMi-~= Herramientas Ayuda<br>OeBeévvev=<br>provaioal><] | |Insertareiem... x<br>1 <?xml-version="1.0"-encoding="UTF-8"?><br>23 Eicnumeros>| | Elnimero2-és-<I[CDATAt<]}>-que-el-ndmero-4<br>4 L <jnumeros><br>anal ,<br>Informacion: x<br>(°) Prova xml es bien-formado a<br><!-- End of picture text -->

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.2. Llenguatge XML → Concepte d'element, etiqueta/marca i contingut 

- **1** Ús d'entitats &lt; &gt; &quot; &apos; &amp; 



<!-- Start of picture text -->
1% Provai.xml - XML Copy Editor x<br>Fichero Editar Ver Insertar XML Herramientas Ayuda<br>ODeebavvev=<br>1 <?xmiversion="1.0" encoding="UTF-8"?><br>2 EXcnumeros><br>3 ll [Elndmero-2-és-8lt-que-el-nimero-4<br>4 | </numeros><br>‘Go ,<br>Tnformacén *<br>1?) Provat_xml es bien-formado<br><!-- End of picture text -->

És més fàcil interpretar l'opció 2 que l'opció 1. És a dir, és més fàcil llegir: 

<regla> 

<![CDATA[ 

Una etiqueta té la forma <nom> ]] 

</regla> 

**2** Ús de secció CDATA ( **_C_** _haracter_ **_DATA_** ), que funciona com una etiqueta normal. <![CDATA[ Contingut ]]> 

que llegir: 

<regla>Una etiqueta té la forma &lt;nom&gt;</regla> 



<!-- Start of picture text -->
[B% Provai.xml - XML Copy Editor roa—_.x<br>Fichero Editar Ver Insertar XML Herramientas Ayuda<br>OSeBbS8VvVe"V=<br>ree x<br>1 <?xmb-version="1.0"encading="UTF-8"?><br>2 E<numeros><br>3 ll | Elnumero-2-és-<I[CDATA[<]]>-que-el-numero-4<br>4 © </numeros><br>‘a ,<br>Informacién x<br>(°) Provat.xml es bien-formado a<br><!-- End of picture text -->

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.2. Llenguatge XML → Concepte d'element, etiqueta/marca i contingut 

L'avantatge de CDATA és que el seu contingut no serà sotmés a les regles de contingut. És a dir, hi ha llibertat per fer-hi el que vulguem. En general, el CDATA s'utilitza per: 

- Posar-hi text que d'una manera o una altra requeriria utilitzar moltes entitats. 

- Incloure contingut en altres llenguatges (HTML, Javascript...) En aquest cas, l'ús d'entitats seria inviable. 

- Si s'hi vol incloure contingut que no està ben format, és a dir, que no compleix les restriccions d'XML. 

<u>Exemple: com s'hauria de representar en XML el contingut següent?</u> 

<A<B & B>A> 

Solucions: 

o <![CDATA[<A<B & B>A>]]> &lt;A&lt;B &amp; B&gt;A&gt; 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.2. Llenguatge XML → Concepte d'element, etiqueta/marca i contingut **<u>Exercicis – XML: representació de símbols amb entitats</u>** 

Representeu les següents expressions incorrectes fent servir entitats: 

|Sintaxi incorrecta|Entitat|Solució correcta|
|---|---|---|
|1<br><ordre>1**<**2</ordre>|**&lt;**|<ordre>a**&lt;**b</ordre>|
|2<br><ordre>3**>**2</ordre>|**&gt;**|<ordre>a**&gt;**b</ordre>|
|3<br><condicio>a=1**&&**b=2</condicio>|**&amp;**|<condicio>a=1**&amp;&amp;**b=2</condicio>|
|4<br><dada valor="cometa doble(**"**)"/>|**&quot;**|<dada valor="cometa doble(**&quot;**)"/>|
|5<br><dada valor="cometa simple(**‘**)"/>|**&apos;**|<dada valor="cometa simple(**&apos;**)"/>|



DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.3. Llenguatge XML → Regles de construcció dels elements 

Les principals regles de construcció dels elements són: 

- Per a cada element, hi ha etiqueta d'obertura i una altra de tancament. Tota etiqueta que s'obri, s'ha de tancar **SEMPRE** . 

<etiqueta> 



<!-- Start of picture text -->
WV)<br><!-- End of picture text -->

   - </etiqueta> 

- Les etiquetes van entre els símbols **<** i **>** 

<etiqueta > </etiqueta > 

- L'etiqueta de tancament comença amb **</** i acaba amb **>** 

- <etiqueta <etiqueta 

   - 

> 

- El nom de l'etiqueta no ve definit per l'estàndard XML, sinó que és l'usuari qui el defineix. D'aquesta manera no cal conèixer cap etiqueta per poder començar a treballar. 

- Es poden incloure espais en blanc o salts de línia **únicament** darrere del nom de l'etiqueta, **NO** abans ni al mig. 



<!-- Start of picture text -->
o<br><!-- End of picture text -->

< etiqueta> </ etiqueta> 

</ etiqueta> 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.3. Llenguatge XML → Regles de construcció dels elements **<u>Exercicis Sèrie 1 – XML: errors en elements i etiquetes</u>** 

Els següents documents tenen errors que impedeixen que es puguin representar en un navegador. Busqueu els errors i corregiu-los. Editeu el codi amb el **<u>Bloc de notes i deseu amb extensió .xml</u>** 

**Exercici 1: llibres** 

#### **Exercici 3: Europa** 

#### **Exercici 5: olimpiades** 

<llibre> 

<titol>Don Quijote de la Macha</titol> <autor>Miguel de Cervantes</autor> 

</llibre> <llibre> 

<autor>Jaime Gil de Biedma</autor> <titol>Las personas del verbo</titol> </llibre> 

<llibre> 

<titol>El lazarillo de Tormes</titol> <autor />Anònim</autor> </llibre> 

#### **Exercici 2: músics** 

<musics> <music> <segle XVIII /> <nom>J.S. Bach</nom> <music> <segle XX /> <nom>Leonard Cohen</nom> </music> </musics> 

<olimpiades> 

<paisos europeus> 

<olimpiada> <ciutat >"Barcelona" /> <1992 /> 

<pais> 

<pais>Alemanya</pais> 

<capital>Berlín</capital > 

</olimpiada> 

</pais> 

< /olimpiades> 

</paisos europeus> 

#### **Exercici 6: països 2** 

#### **Exercici 4: països** 

<paisos> 

<paisos> <paisos> <pais> <Europa > Hongria <capital> <pais > Budapest </capital> Alemanya 

Alemanya <capital>Berlín< /capital > 

< /pais> <pais> Portugal <Capital> Lisboa </ Capital> 

</pais> </Europa> </paisos> 

</pais> 

</paisos> 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.3. Llenguatge XML → Regles de construcció dels elements 

## **<u>Exercicis Sèrie 1 – XML: errors en elements i etiquetes</u>** 

Els següents documents tenen errors que impedeixen que es puguin representar en un navegador. Busqueu els errors i corregiu-los. Editeu el codi amb el **<u>Bloc de notes i deseu amb extensió .xml</u>** 

Modifiqueu l'exercici anterior i afegiu-hi un altre element <pais> amb les dades de _França._ Visualitzeu el document en _Firefox_ 

**Exercici 6: països 2** 

<paisos> <pais> Hongria <paisos> <capital> <pais> Budapest Hongria </capital> <capital> < /pais> Budapest <pais> </capital> Portugal < /pais> <Capital> <pais> Lisboa Portugal </ Capital> <Capital> </pais> Lisboa </paisos> </ Capital> </pais> <pais> França <Capital> París </ Capital> </pais> </paisos> 



<!-- Start of picture text -->
= SSS<br>file:///C:/Users/PC/Desktop/Talle * LS? |<br>€ ) © file:///C:/Users/PC/Desktop/Taller_M04/Paisos.xml © || QBuscar wv<br>Error de lectura XML: mal formado<br>Ubicacion: file:///C:/Users/PC/Desktop/Taller_M04/Paisos.xml<br>Numero de linea 15, columna 13:<br>Franfla<br><!-- End of picture text -->

Per què apareix aquest error? - Perquè el document .xml s'ha desat amb codificació ANSI 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.3. Llenguatge XML → Document XML ben format 

Quan un document XML compleix totes les regles anteriors, llavors es diu que el document està **ben format** , és a dir, el document és correcte segons la sintaxi d'XML. Si un document XML no està ben format, no es podrà llegir per cap navegador. 

Hi ha programes específics que ens permeten crear, editar documents XML i comprovar que estan ben formats. Són els processadors XML. N'hi ha molts, locals i web, de pagament i gratuïts. D'aquests últims utilitzarem _XML Copy Editor_ , però n'hi ha altres, con _Editix_ . 



<!-- Start of picture text -->
4 SF Proval xml - XML Copy Edito =r= Ses<br>Sedna Nee erreer( 00m) steven tye<br>Oeeev\vov= ——<br>1 a<br>2 El<numeros><?xml-version="1.0"-encoding="UTF-8"?><br>Ea) [ 'Elndmero-2-és-&ltAaltB-&amp; BagtAagt-que-el'nd<br>4 '</numeros>|<br>Talal ;<br>ofa ce<br>oe) Prova1.xml es bien-formado<br>Ln4 Col11<br><!-- End of picture text -->



<!-- Start of picture text -->
cp or) =|<br>Vv Comprobar Bien-Formado F2<br>x Validar ><br>version="1.0"-e1 sme<br>DTD -> Schema...<br>2ros>|ros>a 2es-€lt, — C<br>XSL Transformacién... FB<br>Evaluar XPath... Fo<br><!-- End of picture text -->

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.4. Llenguatge XML → Declaració XML i concepte d'atribut 

**<u>Declaració XML</u>** <u>: és la manera de definir que el document en qüestió és XML.</u> 

<?xml ?> 

- Aquesta declaració és opcional, però es considera molt recomanable, perquè té atributs que ajuden als programes a conèixer característiques del document (versió, codificació de caràcters...) 

version=”1.0” 

encoding=”UTF-8” 

- Si s'hi posa, ha d'estar en la primera línia del document. I en el primer caràcter del document. 

standalone=”yes” 

- Ha de tenir obligatòriament l'atribut _version_ ( **“1.0”** o “1.1”). 

Indica si el document XML és autònom (“yes”) o necessita d'algun altre document (p.e. un DTD) per poder funcionar. 

- L'atribut _standalone_ també és optatiu. Però si s'hi posa ha d'anar al final de la llista d'atributs. Per defecte, el seu valor és “no” 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.4. Llenguatge XML → Declaració XML i concepte d'atribut 

**<u>Atribut</u>** <u>: és una altra manera d'introduir contingut a un element.</u> 

Etiqueta inicial Contingut Etiqueta + **atribut** de l'etiqueta final 

<pais **capital=”Roma”** >Itàlia</pais> 

<alumne delegat **=”sí”** >Joan Puig</alumne> 

- Sintaxi: nom_atribut=”valor_atribut” 

- L'atribut només apareix en l'etiqueta d'obertura. 

- S'hi poden afegir tants atributs com vulguem i l'ordre d'aparició no és significatiu. 

- El nom de l'atribut no es pot repetir dins del mateix element. 

- Tots els atributs han de tenir un valor, que anirà entre cometes simples o dobles. 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML 

**NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.4. Llenguatge XML → Declaració XML i concepte d'atribut 

Noms vàlids per als atributs: les mateixes regles que per a les etiquetes. 

- El nom de l'etiqueta ha de començar per una lletra de l'alfabet o el caràcter de subratllat. Els 2 punts també estan acceptats, però es recomana no fer-lo servir per estar reservat per a altres funcions. 

- Majúscules i minúscules són diferents. 

- No hi pot haver espais enmig del nom. 

- No poden començar pel text _xml_ 

**<u>Comentari</u>** <u>: és un text que ajuda a entendre el document i el que s'està fent..</u> 

<!---> 

Text del comentari 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.4. Llenguatge XML → Declaració XML i concepte d'atribut 

## **<u>Exercicis Sèrie 2 – XML: errors en elements, etiquetes, atributs...</u>** 

Els següents documents tenen errors que impedeixen que es puguin representar en un navegador. Busqueu els errors i corregiu-los. Editeu el codi amb un editor XML (p.e. **_<u>XML Copy Editor</u>_** <u>)</u> 

#### **Exercici 1: llibres** 

<?xml version="1.0" encoding="UTF-8"?> 

<text> 

<Titol>XML per a dummies</titol> 

- <paràgraf>El llenguatge<abreviatura>XML</abreviatura> permet crear llenguatges de marques a mida</paràgraf> <paràgraf>Les <subratllat>marques s'afegeixen al text per tal d'afegir informació sobre el seu significat</paràgraf> <http://>http://www.xml.org</http://> 

</text> 

#### **Exercici 2: sistemes operatius** 

#### **Exercici 3: conservació** 

<?xml version="1.0" encoding="UTF-8"?> 

<SistemesOperatius> 

<so nom="Linux" llicència="GPL" /> 

<so nom="FreeBSD" nom="Berkeley Software Distribution" llicència="GPL" /> <so nom="Windows" llicència=propietària /> 

<?xml version="1.0" encoding="UTF-8"?> <rangs> 

<rang condició Temperatura="t > -10 ºC"> <rang condició Temperatura="t <= -10 ºC"> </rangs> 

</SistemesOperatius> 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.4. Llenguatge XML → Declaració XML i concepte d'atribut 

## **<u>Exercicis Sèrie 3 – XML: errors en elements, etiquetes, atributs...</u>** 

Els següents documents tenen errors que impedeixen que es puguin representar en un navegador. Busqueu els errors i corregiu-los. Editeu el codi amb un editor XML (p.e. **_<u>XML Copy Editor</u>_** <u>)</u> 

**Exercici 1: fruites Exercici 3: figures geomètriques** <?xml version="1.0" encoding="UTF-8"> <?xml version="1.0" encoding="UTF-8"?> < fruites > <figures> < fruita > <figura plana> < nom >poma< nom \> <nom>quadrat</nom> < fruita \> </costats 4> < fruita > </figura> < nom >taronja< nom \> <figura plana> < fruita \> <nom>triangle</nom> < fruites \> </costats 3> </figura> <figura tridimensional> **Exercici 2: mitjans de transports** <nom>cub</nom> <!-- Document XML amb errors de sintaxi. --> </aristes 12> <? xml versión="1.0" encoding = "UTF-8" > </cares 6> <terrestres> </figura> <vehicle>moto<vehicle> </figures> <vehicle>cotxe<vehicle> <vehicle>bicicleta<vehicle> **Exercici 4: triangles** <aquatics> <vehicle>vaixell<vehicle> <?Xml version="1,0" encoding="UTF8"?> <aeris> <triangle base="7"alcada="5"> <triangle base="2"alcada="6"> <vehicle>helicòpter<vehicle> <vehicle>avió<vehicle> <triangle base="3"alcada="3"> 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.4. Llenguatge XML → Declaració XML i concepte d'atribut 

## **<u>Exercicis Sèrie 3 – XML: errors en elements, etiquetes, atributs...</u>** 

Els següents documents tenen errors que impedeixen que es puguin representar en un navegador. Busqueu els errors i corregiu-los. Editeu el codi amb un editor XML (p.e. **_<u>XML Copy Editor</u>_** <u>)</u> 

#### **Exercici 5: productes** 

#### **Exercici 7: entitats** 

- <?xml version="1.0" encoding="UTF-8"?> 

   - <?xml version="1.0" encoding="UTF-8"?> 

- <productes> <nom_preu="12.56&#8364;">Llibre< /nom> <nom_preu="159.99&#x20AC;">Taula</nom> 

- </productes 

   - <entitats> 

- <nom_preu="12.56&#8364;">Llibre< /nom> <menor_que>&lt;</menor_que> <nom_preu="159.99&#x20AC;">Taula</nom> <major_que >&gt;</major_que > 

- </productes <cometa_doble>&quot</cometa_doble> > <cometa_simple>&_apos;</cometa_simple> < ampersand>&amp;< /ampersand> 

- </entitats> 

#### **Exercici 6: persones** 

- <?xml version="1.0" encoding="UTF-8"?> <persona professió="cantant"> 

   - <nom>Montserrat Caballé<\nom> <dona/> 

   - <data_de_naixement> 

   - <dia>12</dia> 

   - <mes>4</mes > 

   - <any>1933</any> 

   - </data de naixement> 

<ciutat>Pamplona< /ciutat> 

- </persona> 

DAM.M04.Llenguatge de marques i sistemes de gestió d’informació UF1.Programació amb XML **NF1.Reconeixement de les característiques de llenguatges de marques** 

## 2.4. Llenguatge XML → Declaració XML i concepte d'atribut 

El contingut d'un document XML es pot representar com un arbre jeràrquic invertit. 

<?xml version="1.0" encoding="UTF-8"?> <grups> grups <grup> <professor tutor="sí"> <nom>Manel</nom> <cognom>García</cognom> ... grup </professor> <alumnes> <alumne delegat="sí"> <nom>Maria</nom> <cognoms>Pérez</cognoms> professor ... alumnes </alumne> <alumne delegat="no"> <nom>Joan</nom> <cognom>Puig</cognom> nom cognom alumne ... alumne </alumne> </alumnes> </grup> </grups> nom cognom nom cognom 

