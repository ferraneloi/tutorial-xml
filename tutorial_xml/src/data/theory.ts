export interface TheorySection {
  title_ca: string;
  title_es: string;
  content_ca: string;
  content_es: string;
}

export interface ChapterTheory {
  chapterId: string;
  sections: TheorySection[];
}

export const THEORY: ChapterTheory[] = [
  {
    chapterId: 'ch1',
    sections: [
      {
        title_ca: 'Origen de XML',
        title_es: 'Origen de XML',
        content_ca: `<p><strong>XML (eXtensible Markup Language)</strong> és un estàndard creat el <strong>1998</strong> pel W3C (World Wide Web Consortium) per definir llenguatges de marques personalitzats.</p>
<p>La seva evolució va ser:</p>
<ul>
  <li><strong>1969</strong> → IBM crea <strong>GML</strong> (Generalized Markup Language)</li>
  <li><strong>1986</strong> → L'ISO crea <strong>SGML</strong> (Standard Generalized Markup Language) [ISO 8879]</li>
  <li><strong>1989</strong> → El W3C crea <strong>HTML</strong>, derivat de SGML, per publicar al web</li>
  <li><strong>1998</strong> → El W3C crea <strong>XML</strong>, versió simplificada i de propòsit general de SGML</li>
  <li><strong>2000</strong> → El W3C crea <strong>XHTML</strong>, que és HTML expressat com XML vàlid</li>
</ul>`,
        content_es: `<p><strong>XML (eXtensible Markup Language)</strong> es un estándar creado en <strong>1998</strong> por el W3C (World Wide Web Consortium) para definir lenguajes de marcas personalizados.</p>
<p>Su evolución fue:</p>
<ul>
  <li><strong>1969</strong> → IBM crea <strong>GML</strong> (Generalized Markup Language)</li>
  <li><strong>1986</strong> → La ISO crea <strong>SGML</strong> (Standard Generalized Markup Language) [ISO 8879]</li>
  <li><strong>1989</strong> → El W3C crea <strong>HTML</strong>, derivado de SGML, para publicar en la web</li>
  <li><strong>1998</strong> → El W3C crea <strong>XML</strong>, versión simplificada y de propósito general de SGML</li>
  <li><strong>2000</strong> → El W3C crea <strong>XHTML</strong>, que es HTML expresado como XML válido</li>
</ul>`,
      },
      {
        title_ca: 'Definició de XML',
        title_es: 'Definición de XML',
        content_ca: `<p>XML <strong>no és un llenguatge pròpiament dit</strong>, sinó un <strong>metallenguatge</strong>: un estàndard per crear altres llenguatges de marques.</p>
<div class="theory-code">
<pre><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;quiz&gt;
  &lt;pregunta&gt;
    &lt;text&gt;Qui va crear XML?&lt;/text&gt;
    &lt;resposta&gt;W3C&lt;/resposta&gt;
  &lt;/pregunta&gt;
&lt;/quiz&gt;</code></pre>
</div>
<p>Característiques principals:</p>
<ul>
  <li>✅ <strong>Extensible</strong>: pots crear les teves pròpies etiquetes</li>
  <li>✅ <strong>Separa contingut de presentació</strong>: les dades no depenen de com es mostren</li>
  <li>✅ <strong>Interoperable</strong>: funciona en qualsevol sistema operatiu i plataforma</li>
  <li>✅ <strong>Llegible per humans i màquines</strong></li>
  <li>❌ <strong>No fa res per si sol</strong>: cal un programa per processar-lo</li>
</ul>`,
        content_es: `<p>XML <strong>no es un lenguaje propiamente dicho</strong>, sino un <strong>metalenguaje</strong>: un estándar para crear otros lenguajes de marcas.</p>
<div class="theory-code">
<pre><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;quiz&gt;
  &lt;pregunta&gt;
    &lt;text&gt;¿Quién creó XML?&lt;/text&gt;
    &lt;resposta&gt;W3C&lt;/resposta&gt;
  &lt;/pregunta&gt;
&lt;/quiz&gt;</code></pre>
</div>
<p>Características principales:</p>
<ul>
  <li>✅ <strong>Extensible</strong>: puedes crear tus propias etiquetas</li>
  <li>✅ <strong>Separa contenido de presentación</strong>: los datos no dependen de cómo se muestran</li>
  <li>✅ <strong>Interoperable</strong>: funciona en cualquier sistema operativo y plataforma</li>
  <li>✅ <strong>Legible por humanos y máquinas</strong></li>
  <li>❌ <strong>No hace nada por sí solo</strong>: necesita un programa para procesarlo</li>
</ul>`,
      },
    ],
  },
  {
    chapterId: 'ch2',
    sections: [
      {
        title_ca: 'L\'element XML',
        title_es: 'El elemento XML',
        content_ca: `<p>L'<strong>element</strong> és la unitat bàsica d'XML. Està format per:</p>
<div class="theory-code">
<pre><code>&lt;etiqueta&gt;contingut&lt;/etiqueta&gt;
    ↑                  ↑
 obertura            tancament</code></pre>
</div>
<p>Exemple pràctic:</p>
<div class="theory-code">
<pre><code>&lt;llibre&gt;
  &lt;autor&gt;William Shakespeare&lt;/autor&gt;
  &lt;titol&gt;Hamlet&lt;/titol&gt;
&lt;/llibre&gt;</code></pre>
</div>
<p>Un element pot contenir:</p>
<ul>
  <li><strong>Text</strong>: <code>&lt;nom&gt;Anna&lt;/nom&gt;</code></li>
  <li><strong>Altres elements</strong>: <code>&lt;persona&gt;&lt;nom&gt;Anna&lt;/nom&gt;&lt;/persona&gt;</code></li>
  <li><strong>Contingut mixt</strong>: <code>&lt;persona&gt;Anna &lt;edat&gt;25&lt;/edat&gt;&lt;/persona&gt;</code></li>
  <li><strong>Res (element buit)</strong>: <code>&lt;buit/&gt;</code> o <code>&lt;buit&gt;&lt;/buit&gt;</code></li>
</ul>`,
        content_es: `<p>El <strong>elemento</strong> es la unidad básica de XML. Está formado por:</p>
<div class="theory-code">
<pre><code>&lt;etiqueta&gt;contenido&lt;/etiqueta&gt;
    ↑                  ↑
 apertura            cierre</code></pre>
</div>
<p>Ejemplo práctico:</p>
<div class="theory-code">
<pre><code>&lt;llibre&gt;
  &lt;autor&gt;William Shakespeare&lt;/autor&gt;
  &lt;titol&gt;Hamlet&lt;/titol&gt;
&lt;/llibre&gt;</code></pre>
</div>
<p>Un elemento puede contener:</p>
<ul>
  <li><strong>Texto</strong>: <code>&lt;nom&gt;Anna&lt;/nom&gt;</code></li>
  <li><strong>Otros elementos</strong>: <code>&lt;persona&gt;&lt;nom&gt;Anna&lt;/nom&gt;&lt;/persona&gt;</code></li>
  <li><strong>Contenido mixto</strong>: <code>&lt;persona&gt;Anna &lt;edat&gt;25&lt;/edat&gt;&lt;/persona&gt;</code></li>
  <li><strong>Nada (elemento vacío)</strong>: <code>&lt;buit/&gt;</code> o <code>&lt;buit&gt;&lt;/buit&gt;</code></li>
</ul>`,
      },
      {
        title_ca: 'Regles dels noms d\'etiquetes',
        title_es: 'Reglas de los nombres de etiquetas',
        content_ca: `<p>Els noms de les etiquetes han de seguir aquestes regles:</p>
<table class="theory-table">
  <tr><th>Regla</th><th>Exemple ✅</th><th>Exemple ❌</th></tr>
  <tr><td>Comença per lletra o _</td><td>&lt;nom&gt;, &lt;_dada&gt;</td><td>&lt;1element&gt;</td></tr>
  <tr><td>Sensible a majúscules</td><td>&lt;Nom&gt; ≠ &lt;nom&gt;</td><td>barrejar-los</td></tr>
  <tr><td>Sense espais</td><td>&lt;nom_complet&gt;</td><td>&lt;nom complet&gt;</td></tr>
  <tr><td>No pot começar per "xml"</td><td>&lt;myXml&gt;</td><td>&lt;xml-dada&gt;</td></tr>
</table>`,
        content_es: `<p>Los nombres de las etiquetas deben seguir estas reglas:</p>
<table class="theory-table">
  <tr><th>Regla</th><th>Ejemplo ✅</th><th>Ejemplo ❌</th></tr>
  <tr><td>Empieza por letra o _</td><td>&lt;nom&gt;, &lt;_dada&gt;</td><td>&lt;1element&gt;</td></tr>
  <tr><td>Sensible a mayúsculas</td><td>&lt;Nom&gt; ≠ &lt;nom&gt;</td><td>mezclarlos</td></tr>
  <tr><td>Sin espacios</td><td>&lt;nom_complet&gt;</td><td>&lt;nom complet&gt;</td></tr>
  <tr><td>No puede empezar por "xml"</td><td>&lt;myXml&gt;</td><td>&lt;xml-dada&gt;</td></tr>
</table>`,
      },
    ],
  },
  {
    chapterId: 'ch3',
    sections: [
      {
        title_ca: 'Entitats predefinides',
        title_es: 'Entidades predefinidas',
        content_ca: `<p>Alguns caràcters no es poden posar directament en XML perquè el parser els interpretaria com a part de l'estructura. XML defineix <strong>5 entitats predefinides</strong>:</p>
<table class="theory-table">
  <tr><th>Símbol</th><th>Entitat</th><th>Nom</th></tr>
  <tr><td>&lt;</td><td><code>&amp;lt;</code></td><td>less than</td></tr>
  <tr><td>&gt;</td><td><code>&amp;gt;</code></td><td>greater than</td></tr>
  <tr><td>&amp;</td><td><code>&amp;amp;</code></td><td>ampersand</td></tr>
  <tr><td>"</td><td><code>&amp;quot;</code></td><td>quotation mark</td></tr>
  <tr><td>'</td><td><code>&amp;apos;</code></td><td>apostrophe</td></tr>
</table>
<p>Exemple:</p>
<div class="theory-code">
<pre><code>&lt;!-- MAL: --&gt;
&lt;condicio&gt;x &lt; y &amp; y &gt; 0&lt;/condicio&gt;

&lt;!-- BÉ: --&gt;
&lt;condicio&gt;x &amp;lt; y &amp;amp; y &amp;gt; 0&lt;/condicio&gt;</code></pre>
</div>`,
        content_es: `<p>Algunos caracteres no se pueden poner directamente en XML porque el parser los interpretaría como parte de la estructura. XML define <strong>5 entidades predefinidas</strong>:</p>
<table class="theory-table">
  <tr><th>Símbolo</th><th>Entidad</th><th>Nombre</th></tr>
  <tr><td>&lt;</td><td><code>&amp;lt;</code></td><td>less than</td></tr>
  <tr><td>&gt;</td><td><code>&amp;gt;</code></td><td>greater than</td></tr>
  <tr><td>&amp;</td><td><code>&amp;amp;</code></td><td>ampersand</td></tr>
  <tr><td>"</td><td><code>&amp;quot;</code></td><td>quotation mark</td></tr>
  <tr><td>'</td><td><code>&amp;apos;</code></td><td>apostrophe</td></tr>
</table>
<p>Ejemplo:</p>
<div class="theory-code">
<pre><code>&lt;!-- MAL: --&gt;
&lt;condicio&gt;x &lt; y &amp; y &gt; 0&lt;/condicio&gt;

&lt;!-- BIEN: --&gt;
&lt;condicio&gt;x &amp;lt; y &amp;amp; y &amp;gt; 0&lt;/condicio&gt;</code></pre>
</div>`,
      },
      {
        title_ca: 'Seccions CDATA',
        title_es: 'Secciones CDATA',
        content_ca: `<p>Quan cal incloure molt text amb caràcters especials (com codi HTML o JavaScript), s'utilitzen les <strong>seccions CDATA</strong>. El contingut d'una secció CDATA no serà interpretat pel parser XML.</p>
<div class="theory-code">
<pre><code>&lt;codi&gt;&lt;![CDATA[
  if (x &lt; y &amp;&amp; y &gt; 0) {
    alert("Correcte!");
  }
]]&gt;&lt;/codi&gt;</code></pre>
</div>
<p>Sintaxi:</p>
<ul>
  <li>Inici: <code>&lt;![CDATA[</code></li>
  <li>Fi: <code>]]&gt;</code></li>
</ul>
<p>S'utilitza quan:</p>
<ul>
  <li>Hi ha molts caràcters que requeririen entitats</li>
  <li>S'inclouen fragments de codi (HTML, JS...)</li>
  <li>El contingut no necessita estar ben format</li>
</ul>`,
        content_es: `<p>Cuando hay que incluir mucho texto con caracteres especiales (como código HTML o JavaScript), se utilizan las <strong>secciones CDATA</strong>. El contenido de una sección CDATA no será interpretado por el parser XML.</p>
<div class="theory-code">
<pre><code>&lt;codi&gt;&lt;![CDATA[
  if (x &lt; y &amp;&amp; y &gt; 0) {
    alert("Correcto!");
  }
]]&gt;&lt;/codi&gt;</code></pre>
</div>
<p>Sintaxis:</p>
<ul>
  <li>Inicio: <code>&lt;![CDATA[</code></li>
  <li>Fin: <code>]]&gt;</code></li>
</ul>
<p>Se utiliza cuando:</p>
<ul>
  <li>Hay muchos caracteres que requerirían entidades</li>
  <li>Se incluyen fragmentos de código (HTML, JS...)</li>
  <li>El contenido no necesita estar bien formado</li>
</ul>`,
      },
    ],
  },
  {
    chapterId: 'ch4',
    sections: [
      {
        title_ca: 'Els atributs XML',
        title_es: 'Los atributos XML',
        content_ca: `<p>Els <strong>atributs</strong> proporcionen informació addicional sobre un element. Apareixen sempre a l'etiqueta d'obertura.</p>
<div class="theory-code">
<pre><code>&lt;pais capital="Madrid"&gt;Espanya&lt;/pais&gt;
       ↑       ↑
    nom    valor (entre cometes!)</code></pre>
</div>
<p>Regles dels atributs:</p>
<ul>
  <li>✅ Sempre a l'etiqueta d'<strong>obertura</strong></li>
  <li>✅ Valor <strong>sempre entre cometes</strong> (dobles o simples)</li>
  <li>✅ Pot haver-n'hi <strong>tants com calgui</strong></li>
  <li>✅ L'<strong>ordre no importa</strong></li>
  <li>❌ <strong>No es pot repetir</strong> el nom del mateix atribut en un element</li>
</ul>
<div class="theory-code">
<pre><code>&lt;!-- ✅ Correcte --&gt;
&lt;alumne nom="Joan" edat="20" delegat="si"&gt;&lt;/alumne&gt;

&lt;!-- ❌ Incorrecte: valor sense cometes --&gt;
&lt;alumne edat=20&gt;&lt;/alumne&gt;

&lt;!-- ❌ Incorrecte: atribut repetit --&gt;
&lt;alumne nom="Joan" nom="Puig"&gt;&lt;/alumne&gt;</code></pre>
</div>`,
        content_es: `<p>Los <strong>atributos</strong> proporcionan información adicional sobre un elemento. Aparecen siempre en la etiqueta de apertura.</p>
<div class="theory-code">
<pre><code>&lt;pais capital="Madrid"&gt;España&lt;/pais&gt;
       ↑       ↑
    nombre  valor (¡entre comillas!)</code></pre>
</div>
<p>Reglas de los atributos:</p>
<ul>
  <li>✅ Siempre en la etiqueta de <strong>apertura</strong></li>
  <li>✅ Valor <strong>siempre entre comillas</strong> (dobles o simples)</li>
  <li>✅ Puede haber <strong>tantos como se necesiten</strong></li>
  <li>✅ El <strong>orden no importa</strong></li>
  <li>❌ <strong>No se puede repetir</strong> el nombre del mismo atributo en un elemento</li>
</ul>
<div class="theory-code">
<pre><code>&lt;!-- ✅ Correcto --&gt;
&lt;alumne nom="Joan" edat="20" delegat="si"&gt;&lt;/alumne&gt;

&lt;!-- ❌ Incorrecto: valor sin comillas --&gt;
&lt;alumne edat=20&gt;&lt;/alumne&gt;

&lt;!-- ❌ Incorrecto: atributo repetido --&gt;
&lt;alumne nom="Joan" nom="Puig"&gt;&lt;/alumne&gt;</code></pre>
</div>`,
      },
      {
        title_ca: 'Comentaris en XML',
        title_es: 'Comentarios en XML',
        content_ca: `<p>Els <strong>comentaris</strong> permeten afegir text explicatiu que serà ignorat pel parser XML.</p>
<div class="theory-code">
<pre><code>&lt;!-- Això és un comentari --&gt;

&lt;alumnes&gt;
  &lt;!-- Llista d'alumnes del curs 2024 --&gt;
  &lt;alumne&gt;Joan Garcia&lt;/alumne&gt;
  &lt;alumne&gt;Maria López&lt;/alumne&gt;
&lt;/alumnes&gt;</code></pre>
</div>
<p>Restriccions dels comentaris:</p>
<ul>
  <li>No poden estar dins d'una etiqueta</li>
  <li>No poden contenir la seqüència "--" (doble guió) dins</li>
</ul>`,
        content_es: `<p>Los <strong>comentarios</strong> permiten añadir texto explicativo que será ignorado por el parser XML.</p>
<div class="theory-code">
<pre><code>&lt;!-- Esto es un comentario --&gt;

&lt;alumnes&gt;
  &lt;!-- Lista de alumnos del curso 2024 --&gt;
  &lt;alumne&gt;Joan Garcia&lt;/alumne&gt;
  &lt;alumne&gt;Maria López&lt;/alumne&gt;
&lt;/alumnes&gt;</code></pre>
</div>
<p>Restricciones de los comentarios:</p>
<ul>
  <li>No pueden estar dentro de una etiqueta</li>
  <li>No pueden contener la secuencia "--" (doble guión) dentro</li>
</ul>`,
      },
    ],
  },
  {
    chapterId: 'ch5',
    sections: [
      {
        title_ca: 'Document ben format',
        title_es: 'Documento bien formado',
        content_ca: `<p>Un document XML s'anomena <strong>"ben format"</strong> quan compleix totes les regles sintàctiques d'XML. Si no ho és, cap navegador ni programa podrà llegir-lo.</p>
<p>Les 5 regles fonamentals:</p>
<ol>
  <li><strong>Un sol element arrel</strong>: tot el document ha d'estar dins d'un únic element</li>
  <li><strong>Etiquetes tancades</strong>: tota etiqueta oberta s'ha de tancar</li>
  <li><strong>Imbricació correcta</strong>: les etiquetes s'han de tancar en ordre invers</li>
  <li><strong>Noms vàlids</strong>: les etiquetes i atributs han de tenir noms correctes</li>
  <li><strong>Valors d'atributs entre cometes</strong>: sempre cometes, fins i tot per a valors numèrics</li>
</ol>
<div class="theory-code">
<pre><code>&lt;!-- ❌ Dos elements arrel: MAL --&gt;
&lt;persona&gt;&lt;nom&gt;Joan&lt;/nom&gt;&lt;/persona&gt;
&lt;gos&gt;&lt;nom&gt;Rex&lt;/nom&gt;&lt;/gos&gt;

&lt;!-- ✅ Un sol element arrel: BÉ --&gt;
&lt;document&gt;
  &lt;persona&gt;&lt;nom&gt;Joan&lt;/nom&gt;&lt;/persona&gt;
  &lt;gos&gt;&lt;nom&gt;Rex&lt;/nom&gt;&lt;/gos&gt;
&lt;/document&gt;</code></pre>
</div>`,
        content_es: `<p>Un documento XML se llama <strong>"bien formado"</strong> cuando cumple todas las reglas sintácticas de XML. Si no lo es, ningún navegador ni programa podrá leerlo.</p>
<p>Las 5 reglas fundamentales:</p>
<ol>
  <li><strong>Un solo elemento raíz</strong>: todo el documento debe estar dentro de un único elemento</li>
  <li><strong>Etiquetas cerradas</strong>: toda etiqueta abierta se debe cerrar</li>
  <li><strong>Anidamiento correcto</strong>: las etiquetas se deben cerrar en orden inverso</li>
  <li><strong>Nombres válidos</strong>: las etiquetas y atributos deben tener nombres correctos</li>
  <li><strong>Valores de atributos entre comillas</strong>: siempre comillas, incluso para valores numéricos</li>
</ol>
<div class="theory-code">
<pre><code>&lt;!-- ❌ Dos elementos raíz: MAL --&gt;
&lt;persona&gt;&lt;nom&gt;Joan&lt;/nom&gt;&lt;/persona&gt;
&lt;gos&gt;&lt;nom&gt;Rex&lt;/nom&gt;&lt;/gos&gt;

&lt;!-- ✅ Un solo elemento raíz: BIEN --&gt;
&lt;document&gt;
  &lt;persona&gt;&lt;nom&gt;Joan&lt;/nom&gt;&lt;/persona&gt;
  &lt;gos&gt;&lt;nom&gt;Rex&lt;/nom&gt;&lt;/gos&gt;
&lt;/document&gt;</code></pre>
</div>`,
      },
      {
        title_ca: 'Imbricació correcta',
        title_es: 'Anidamiento correcto',
        content_ca: `<p>Les etiquetes s'han de tancar en ordre <strong>LIFO</strong> (Last In, First Out): la última oberta és la primera que es tanca.</p>
<div class="theory-code">
<pre><code>&lt;!-- ✅ Imbricació correcta --&gt;
&lt;persona&gt;
  &lt;nom&gt;Pere&lt;/nom&gt;
&lt;/persona&gt;

&lt;!-- ❌ Imbricació incorrecta --&gt;
&lt;persona&gt;&lt;nom&gt;Pere&lt;/persona&gt;&lt;/nom&gt;</code></pre>
</div>
<p><strong>Consell</strong>: fes servir la sagnia (indentació) per veure fàcilment si les etiquetes estan ben imbricades.</p>`,
        content_es: `<p>Las etiquetas se deben cerrar en orden <strong>LIFO</strong> (Last In, First Out): la última abierta es la primera que se cierra.</p>
<div class="theory-code">
<pre><code>&lt;!-- ✅ Anidamiento correcto --&gt;
&lt;persona&gt;
  &lt;nom&gt;Pere&lt;/nom&gt;
&lt;/persona&gt;

&lt;!-- ❌ Anidamiento incorrecto --&gt;
&lt;persona&gt;&lt;nom&gt;Pere&lt;/persona&gt;&lt;/nom&gt;</code></pre>
</div>
<p><strong>Consejo</strong>: usa la sangría (indentación) para ver fácilmente si las etiquetas están bien anidadas.</p>`,
      },
    ],
  },
  {
    chapterId: 'ch6',
    sections: [
      {
        title_ca: 'La declaració XML',
        title_es: 'La declaración XML',
        content_ca: `<p>La <strong>declaració XML</strong> és una línia especial que indica que el document és XML. És <em>opcional</em> però molt recomanable.</p>
<div class="theory-code">
<pre><code>&lt;?xml version="1.0" encoding="UTF-8" standalone="yes"?&gt;
        ↑                  ↑                 ↑
    obligatori           opcional           opcional</code></pre>
</div>
<p>Atributs de la declaració:</p>
<table class="theory-table">
  <tr><th>Atribut</th><th>Obligatori?</th><th>Valors</th></tr>
  <tr><td><code>version</code></td><td>✅ Sí</td><td>"1.0" o "1.1"</td></tr>
  <tr><td><code>encoding</code></td><td>❌ No</td><td>"UTF-8", "ISO-8859-1"...</td></tr>
  <tr><td><code>standalone</code></td><td>❌ No</td><td>"yes" o "no" (per defecte: "no")</td></tr>
</table>
<p><strong>Important</strong>: la declaració ha d'estar a la <strong>primera línia</strong> del document i al <strong>primer caràcter</strong>.</p>`,
        content_es: `<p>La <strong>declaración XML</strong> es una línea especial que indica que el documento es XML. Es <em>opcional</em> pero muy recomendable.</p>
<div class="theory-code">
<pre><code>&lt;?xml version="1.0" encoding="UTF-8" standalone="yes"?&gt;
        ↑                  ↑                 ↑
    obligatorio          opcional           opcional</code></pre>
</div>
<p>Atributos de la declaración:</p>
<table class="theory-table">
  <tr><th>Atributo</th><th>¿Obligatorio?</th><th>Valores</th></tr>
  <tr><td><code>version</code></td><td>✅ Sí</td><td>"1.0" o "1.1"</td></tr>
  <tr><td><code>encoding</code></td><td>❌ No</td><td>"UTF-8", "ISO-8859-1"...</td></tr>
  <tr><td><code>standalone</code></td><td>❌ No</td><td>"yes" o "no" (por defecto: "no")</td></tr>
</table>
<p><strong>Importante</strong>: la declaración debe estar en la <strong>primera línea</strong> del documento y en el <strong>primer carácter</strong>.</p>`,
      },
      {
        title_ca: 'Estructura en arbre',
        title_es: 'Estructura en árbol',
        content_ca: `<p>Un document XML té una estructura <strong>jeràrquica en arbre</strong>. L'element arrel és la rel de l'arbre i els elements fills pengen d'ell.</p>
<div class="theory-code">
<pre><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;grups&gt;
  &lt;grup&gt;
    &lt;professor tutor="si"&gt;
      &lt;nom&gt;Manel&lt;/nom&gt;
      &lt;cognom&gt;García&lt;/cognom&gt;
    &lt;/professor&gt;
    &lt;alumnes&gt;
      &lt;alumne delegat="si"&gt;
        &lt;nom&gt;Maria&lt;/nom&gt;
      &lt;/alumne&gt;
    &lt;/alumnes&gt;
  &lt;/grup&gt;
&lt;/grups&gt;</code></pre>
</div>
<p>Terminologia:</p>
<ul>
  <li><strong>Element arrel</strong>: el primer element (sense pare)</li>
  <li><strong>Element fill</strong>: element contingut dins d'un altre</li>
  <li><strong>Element pare</strong>: element que conté altres elements</li>
  <li><strong>Germans</strong>: elements al mateix nivell jeràrquic</li>
</ul>`,
        content_es: `<p>Un documento XML tiene una estructura <strong>jerárquica en árbol</strong>. El elemento raíz es la raíz del árbol y los elementos hijo cuelgan de él.</p>
<div class="theory-code">
<pre><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;grups&gt;
  &lt;grup&gt;
    &lt;professor tutor="si"&gt;
      &lt;nom&gt;Manel&lt;/nom&gt;
      &lt;cognom&gt;García&lt;/cognom&gt;
    &lt;/professor&gt;
    &lt;alumnes&gt;
      &lt;alumne delegat="si"&gt;
        &lt;nom&gt;Maria&lt;/nom&gt;
      &lt;/alumne&gt;
    &lt;/alumnes&gt;
  &lt;/grup&gt;
&lt;/grups&gt;</code></pre>
</div>
<p>Terminología:</p>
<ul>
  <li><strong>Elemento raíz</strong>: el primer elemento (sin padre)</li>
  <li><strong>Elemento hijo</strong>: elemento contenido dentro de otro</li>
  <li><strong>Elemento padre</strong>: elemento que contiene otros elementos</li>
  <li><strong>Hermanos</strong>: elementos al mismo nivel jerárquico</li>
</ul>`,
      },
    ],
  },
];

export function getChapterTheory(chapterId: string): ChapterTheory | undefined {
  return THEORY.find((t) => t.chapterId === chapterId);
}
