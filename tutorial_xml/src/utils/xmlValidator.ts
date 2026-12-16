export interface XmlError {
  line: number;
  column: number;
  message: string;
  messageEs: string;
  type: 'error' | 'warning';
  category: 'declaracio' | 'element-arrel' | 'etiqueta' | 'imbricacio' | 'atribut' | 'entitat' | 'comentari' | 'codificacio' | 'general' | 'buit';
}

export interface ValidationResult {
  valid: boolean;
  errors: XmlError[];
  rootElement?: string;
  elementCount?: number;
  attributeCount?: number;
}

export interface XmlTreeNode {
  name: string;
  attributes: Record<string, string>;
  children: XmlTreeNode[];
  text?: string;
}

/**
 * Validates XML using both heuristic pre-checks and the browser's DOMParser,
 * providing accurate line numbers and user-friendly error diagnostics in Catalan and Spanish.
 */
export function validateXml(xmlText: string): ValidationResult {
  const trimmed = xmlText.trim();
  if (!trimmed) {
    return {
      valid: false,
      errors: [{
        line: 1,
        column: 1,
        message: 'El document XML és buit. Cal incloure almenys un element arrel.',
        messageEs: 'El documento XML está vacío. Debe incluir al menos un elemento raíz.',
        type: 'error',
        category: 'buit',
      }],
    };
  }

  // Pre-check 1: XML declaration position
  const xmlDeclMatch = xmlText.match(/<\?xml\b/i);
  if (xmlDeclMatch && xmlDeclMatch.index !== undefined && xmlDeclMatch.index > 0) {
    const beforeDecl = xmlText.slice(0, xmlDeclMatch.index);
    if (beforeDecl.trim().length > 0) {
      const linesBefore = beforeDecl.split('\n').length;
      return {
        valid: false,
        errors: [{
          line: linesBefore,
          column: 1,
          message: 'La declaració XML <?xml ...?> ha d\'estar a la primera línia i primera columna (posició 0), sense espais ni salts de línia previs.',
          messageEs: 'La declaración XML <?xml ...?> debe estar en la primera línea y primera columna (posición 0), sin espacios ni saltos de línea previos.',
          type: 'error',
          category: 'declaracio',
        }],
      };
    }
  }

  // Pre-check 2: Comments containing '--'
  const lines = xmlText.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const lineStr = lines[i];
    // Check if line has comment with interior '--'
    const commentMatch = lineStr.match(/<!--(.*?)-->/g);
    if (commentMatch) {
      for (const cm of commentMatch) {
        const inner = cm.slice(4, -3);
        if (inner.includes('--')) {
          return {
            valid: false,
            errors: [{
              line: i + 1,
              column: lineStr.indexOf(cm) + 1,
              message: 'Línia ' + (i + 1) + ': Els comentaris XML no poden contenir dos guions consecutius "--" dins del seu text.',
              messageEs: 'Línea ' + (i + 1) + ': Los comentarios XML no pueden contener dos guiones consecutivos "--" dentro de su texto.',
              type: 'error',
              category: 'comentari',
            }],
          };
        }
      }
    }
  }

  if (typeof DOMParser === 'undefined') {
    return { valid: true, errors: [] };
  }

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'application/xml');
    const parserError = doc.querySelector('parsererror');

    if (!parserError) {
      // Extra checks
      const extraErrors = performExtraChecks(xmlText, doc);
      if (extraErrors.length > 0) {
        return { valid: false, errors: extraErrors };
      }

      // Calculate stats
      let elementCount = 0;
      let attributeCount = 0;
      function countNodes(node: Element) {
        elementCount++;
        attributeCount += node.attributes.length;
        for (const child of Array.from(node.children)) {
          countNodes(child);
        }
      }
      if (doc.documentElement) {
        countNodes(doc.documentElement);
      }

      return {
        valid: true,
        errors: [],
        rootElement: doc.documentElement ? doc.documentElement.nodeName : undefined,
        elementCount,
        attributeCount,
      };
    }

    const errorText = parserError.textContent || '';
    const errors = parseErrors(errorText, xmlText);
    return { valid: false, errors };
  } catch (e) {
    return {
      valid: false,
      errors: [{
        line: 1,
        column: 1,
        message: 'Error inesperat al processar el document XML.',
        messageEs: 'Error inesperado al procesar el documento XML.',
        type: 'error',
        category: 'general',
      }],
    };
  }
}

function parseErrors(errorText: string, xmlText: string): XmlError[] {
  const errors: XmlError[] = [];

  // Strip browser-injected URL/Location line (Firefox adds "Location: http://...")
  const cleanedText = errorText
    .split('\n')
    .filter(l => !/^\s*(location|ubicaci[oó]n?)\s*:/i.test(l) && !/^\s*https?:\/\//i.test(l))
    .join('\n')
    .trim();

  // Extract line and column from browser error string
  // Chrome: "error on line 3 at column 12: ..."
  // Firefox: "XML Parsing Error: ... Line Number 3, Column 5:"
  const lineMatch = cleanedText.match(/line\s+(\d+)|l[ií]nia\s+(\d+)|linea\s+(\d+)|row\s+(\d+)/i);
  const colMatch = cleanedText.match(/col(?:umn)?\s+(\d+)|columna\s+(\d+)/i);

  const line = lineMatch ? parseInt(lineMatch[1] || lineMatch[2] || lineMatch[3] || lineMatch[4] || '1', 10) : 1;
  const col = colMatch ? parseInt(colMatch[1] || colMatch[2] || '1', 10) : 1;

  const categorized = categorizeError(cleanedText, xmlText, line);
  errors.push({ line, column: col, ...categorized, type: 'error' });

  return errors;
}

function categorizeError(errorText: string, xmlText: string, line: number): Omit<XmlError, 'line' | 'column' | 'type'> {
  const lower = errorText.toLowerCase();
  const lines = xmlText.split('\n');
  const lineContent = lines[line - 1] || '';

  if (lower.includes('mismatched tag') || lower.includes('etiqueta no coincide') || lower.includes('expected: </')) {
    // Try to extract expected tag name
    const matchTag = errorText.match(/expected:\s*<\/([^>]+)>/i) || errorText.match(/opening and ending tag mismatch:\s*([^\s]+)\s+and\s+([^\s]+)/i);
    const detail = matchTag ? ` (s'esperava tancar </${matchTag[1]}>)` : '';
    return {
      message: `Línia ${line}: Error d'imbricació o etiqueta no coincident${detail}. L'etiqueta de tancament no correspon a la d'obertura activa.`,
      messageEs: `Línea ${line}: Error de anidamiento o etiqueta no coincidente${detail}. La etiqueta de cierre no corresponde a la de apertura activa.`,
      category: 'imbricacio',
    };
  }

  if (lower.includes('extra content at the end of the document') || lower.includes('junk after document element') || lower.includes('contingut extra')) {
    return {
      message: `Línia ${line}: Hi ha més d'un element arrel o contingut fora de l'arrel. Tot document XML només pot tenir UN únic element arrel.`,
      messageEs: `Línea ${line}: Hay más de un elemento raíz o contenido fuera de la raíz. Todo documento XML solo puede tener UN único elemento raíz.`,
      category: 'element-arrel',
    };
  }

  if (lower.includes('no element found') || (lower.includes('syntax error') && xmlText.trim().length === 0)) {
    return {
      message: `El document no conté cap element. Ha de tenir com a mínim un element arrel.`,
      messageEs: `El documento no contiene ningún elemento. Debe tener al menos un elemento raíz.`,
      category: 'element-arrel',
    };
  }

  if (lower.includes('unclosed') || lower.includes('not finished') || lower.includes('no s\'ha tancat') || lower.includes('premature end of data')) {
    return {
      message: `Línia ${line}: Etiqueta no tancada o document incomplet. Totes les etiquetes obertes han de tancar-se abans del final del document.`,
      messageEs: `Línea ${line}: Etiqueta no cerrada o documento incompleto. Todas las etiquetas abiertas deben cerrarse antes del final del documento.`,
      category: 'etiqueta',
    };
  }

  if (lower.includes('attribute') && (lower.includes('duplicate') || lower.includes('duplicat') || lower.includes('redefined'))) {
    return {
      message: `Línia ${line}: Atribut duplicat. Un mateix element no pot tenir dos atributs amb el mateix nom.`,
      messageEs: `Línea ${line}: Atributo duplicado. Un mismo elemento no puede tener dos atributos con el mismo nombre.`,
      category: 'atribut',
    };
  }

  if (lower.includes('attribute') || lower.includes('atribut') || lower.includes('specification must contain') || lower.includes('attvalue')) {
    return {
      message: `Línia ${line}: Error en un atribut. Comprova que el valor té cometes d'obertura i tancament (e.g. atribut="valor").`,
      messageEs: `Línea ${line}: Error en un atributo. Comprueba que el valor tiene comillas de apertura y cierre (e.g. atributo="valor").`,
      category: 'atribut',
    };
  }

  if (lineContent.includes('&') && !lineContent.match(/&(lt|gt|amp|quot|apos|#\d+|#x[0-9a-f]+);/i)) {
    return {
      message: `Línia ${line}: Caràcter "&" sense escapar. A XML el símbol "&" s'ha d'escriure com l'entitat &amp;.`,
      messageEs: `Línea ${line}: Carácter "&" sin escapar. En XML el símbolo "&" se debe escribir como la entidad &amp;.`,
      category: 'entitat',
    };
  }

  if (lower.includes('not well-formed') || lower.includes('invalid token') || lower.includes('mal formado')) {
    if (lineContent.includes('<') && lineContent.includes('>') && lineContent.indexOf('>') < lineContent.indexOf('<')) {
      return {
        message: `Línia ${line}: Ordre de caràcters d'etiqueta incorrecte. Comprova que cada etiqueta obre amb '<' i tanca amb '>'.`,
        messageEs: `Línea ${line}: Orden de caracteres de etiqueta incorrecto. Comprueba que cada etiqueta abre con '<' y cierra con '>'.`,
        category: 'etiqueta',
      };
    }
    return {
      message: `Línia ${line}: Error de sintaxi XML. Revisa la formació d'etiquetes, caràcters especials o cometes en aquesta línia.`,
      messageEs: `Línea ${line}: Error de sintaxis XML. Revisa la formación de etiquetas, caracteres especiales o comillas en esta línea.`,
      category: 'general',
    };
  }

  // Fallback: show a cleaned version of the raw browser error
  const shortError = cleanedText
    .replace(/^error on line \d+ at column \d+:\s*/i, '')
    .replace(/^xml parsing error:\s*/i, '')
    .replace(/line number \d+, column \d+:?\s*/gi, '')
    .trim()
    .slice(0, 120);
  return {
    message: `Línia ${line}: Error de sintaxi XML: ${shortError}`,
    messageEs: `Línea ${line}: Error de sintaxis XML: ${shortError}`,
    category: 'general',
  };
}

function performExtraChecks(xmlText: string, doc: Document): XmlError[] {
  const errors: XmlError[] = [];

  const rootChildren = Array.from(doc.childNodes).filter((n) => n.nodeType === 1);
  if (rootChildren.length > 1) {
    errors.push({
      line: 1,
      column: 1,
      message: 'El document té més d\'un element arrel. Un document XML només pot tenir UN element arrel.',
      messageEs: 'El documento tiene más de un elemento raíz. Un documento XML solo puede tener UN elemento raíz.',
      type: 'error',
      category: 'element-arrel',
    });
  }

  return errors;
}

/**
 * Formats/indents XML cleanly with 2 spaces per indentation level.
 * Handles tags on the same line, mixed content, comments, CDATA, declarations, and self-closing tags.
 */
export function formatXml(xml: string): string {
  if (!xml || typeof xml !== 'string' || !xml.trim()) return '';

  const PADDING = '  ';

  // Tokenize XML into comments, CDATA, PIs/declarations, doctype, tags, and text
  const tokenRegex = /(<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?[\s\S]*?\?>|<!DOCTYPE[\s\S]*?>|<\/[a-zA-Z0-9_:.-]+\s*>|<[a-zA-Z0-9_:.-]+(?:[^>"/]|"[^"]*"|'[^']*')*\/?>|[^<]+)/g;

  const rawTokens = xml.match(tokenRegex) || [];

  interface XmlToken {
    type: 'decl' | 'comment' | 'cdata' | 'doctype' | 'open' | 'close' | 'self_close' | 'text';
    value: string;
    tagName?: string;
  }

  const tokens: XmlToken[] = [];

  for (let i = 0; i < rawTokens.length; i++) {
    const raw = rawTokens[i];
    if (raw.startsWith('<!--')) {
      tokens.push({ type: 'comment', value: raw.trim() });
    } else if (raw.startsWith('<![CDATA[')) {
      tokens.push({ type: 'cdata', value: raw });
    } else if (raw.startsWith('<?')) {
      tokens.push({ type: 'decl', value: raw.trim() });
    } else if (raw.startsWith('<!DOCTYPE') || raw.startsWith('<!doctype')) {
      tokens.push({ type: 'doctype', value: raw.trim() });
    } else if (raw.startsWith('</')) {
      const match = raw.match(/^<\/\s*([a-zA-Z0-9_:.-]+)/);
      tokens.push({ type: 'close', value: raw.trim(), tagName: match ? match[1] : '' });
    } else if (raw.startsWith('<')) {
      const isSelfClose = /\/\s*>$/.test(raw);
      const match = raw.match(/^<\s*([a-zA-Z0-9_:.-]+)/);
      const tagName = match ? match[1] : '';
      if (isSelfClose) {
        tokens.push({ type: 'self_close', value: raw.trim(), tagName });
      } else {
        tokens.push({ type: 'open', value: raw.trim(), tagName });
      }
    } else {
      const text = raw.trim();
      if (text.length > 0) {
        tokens.push({ type: 'text', value: text });
      }
    }
  }

  const lines: string[] = [];
  let depth = 0;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    if (token.type === 'decl' || token.type === 'doctype') {
      lines.push(PADDING.repeat(depth) + token.value);
    } else if (token.type === 'comment' || token.type === 'cdata' || token.type === 'self_close') {
      lines.push(PADDING.repeat(depth) + token.value);
    } else if (token.type === 'open') {
      const nextToken = tokens[i + 1];
      const nextNextToken = tokens[i + 2];

      // Case: <tag></tag> (empty element)
      if (nextToken && nextToken.type === 'close' && nextToken.tagName === token.tagName) {
        lines.push(PADDING.repeat(depth) + token.value + nextToken.value);
        i++;
        continue;
      }

      // Case: <tag>text</tag> (leaf element with simple text)
      if (
        nextToken && nextToken.type === 'text' &&
        nextNextToken && nextNextToken.type === 'close' &&
        nextNextToken.tagName === token.tagName
      ) {
        lines.push(PADDING.repeat(depth) + token.value + nextToken.value + nextNextToken.value);
        i += 2;
        continue;
      }

      // Parent element opening
      lines.push(PADDING.repeat(depth) + token.value);
      depth++;
    } else if (token.type === 'close') {
      if (depth > 0) depth--;
      lines.push(PADDING.repeat(depth) + token.value);
    } else if (token.type === 'text') {
      lines.push(PADDING.repeat(depth) + token.value);
    }
  }

  return lines.join('\n');
}

/**
 * Converts an XML string into a tree structure for hierarchical visualization.
 */
export function xmlToTree(xmlText: string): XmlTreeNode | null {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, 'application/xml');
    if (doc.querySelector('parsererror') || !doc.documentElement) return null;

    function buildNode(element: Element): XmlTreeNode {
      const attributes: Record<string, string> = {};
      for (const attr of Array.from(element.attributes)) {
        attributes[attr.name] = attr.value;
      }

      const children: XmlTreeNode[] = [];
      let textContent = '';

      for (const child of Array.from(element.childNodes)) {
        if (child.nodeType === Node.ELEMENT_NODE) {
          children.push(buildNode(child as Element));
        } else if (child.nodeType === Node.TEXT_NODE) {
          const t = child.textContent?.trim() || '';
          if (t) textContent += (textContent ? ' ' : '') + t;
        }
      }

      return {
        name: element.nodeName,
        attributes,
        children,
        text: textContent || undefined,
      };
    }

    return buildNode(doc.documentElement);
  } catch {
    return null;
  }
}
