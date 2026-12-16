/**
 * Lightweight XML syntax highlighter.
 * Returns an HTML string with inline colour spans.
 * Designed for the dark editor background (#0f1117).
 *
 * Colour scheme (VS Code Dark+ inspired):
 *   Tags / brackets     #569cd6  (blue)
 *   Tag names           #4ec9b0  (teal/cyan)
 *   Attribute names     #9cdcfe  (light blue)
 *   Attribute values    #ce9178  (orange/brown)
 *   Processing instr.   #c586c0  (purple)
 *   Comments            #6a9955  (green, italic)
 *   CDATA               #d7ba7d  (gold)
 *   Plain text          #d4d4d4  (light grey)
 */

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function colourAttrContent(content: string): string {
  let i = 0;
  let out = '';
  while (i < content.length) {
    const ch = content[i];
    if (/\s/.test(ch)) { out += ch; i++; continue; }
    const attrStart = i;
    while (i < content.length && !/[\s=\/?>/]/.test(content[i])) i++;
    if (i > attrStart) {
      out += `<span style="color:#9cdcfe;">${esc(content.slice(attrStart, i))}</span>`;
    } else {
      // No progress made and not a special char — escape to avoid infinite loop
      out += esc(content[i]);
      i++;
      continue;
    }
    if (content[i] === '=') {
      out += '<span style="color:#d4d4d4;">=</span>';
      i++;
      if (i < content.length && (content[i] === '"' || content[i] === "'")) {
        const q = content[i];
        const valStart = i;
        i++;
        while (i < content.length && content[i] !== q) i++;
        if (i < content.length) i++;
        out += `<span style="color:#ce9178;">${esc(content.slice(valStart, i))}</span>`;
      }
    }
  }
  return out;
}

function colourPI(token: string): string {
  const hasClose = token.endsWith('?>');
  let i = 2;
  let out = '<span style="color:#c586c0;">&lt;?</span>';
  let nameEnd = i;
  while (nameEnd < token.length && !/[\s?]/.test(token[nameEnd])) nameEnd++;
  if (nameEnd > i) {
    out += `<span style="color:#c586c0;">${esc(token.slice(i, nameEnd))}</span>`;
    i = nameEnd;
  }
  const attrPart = token.slice(i, hasClose ? -2 : token.length);
  if (attrPart.trim()) out += colourAttrContent(attrPart);
  if (hasClose) out += '<span style="color:#c586c0;">?&gt;</span>';
  return out;
}

function colourTag(token: string): string {
  const hasClose = token.endsWith('>');
  const isSelfClose = token.endsWith('/>');

  if (token.startsWith('</')) {
    const inner = token.slice(2);
    const nameEnd = inner.search(/[\s>]/);
    // If no '>' found, the whole inner string is the (partial) tag name
    const name = nameEnd === -1 ? inner : inner.slice(0, nameEnd);
    const rest = nameEnd === -1 ? '' : inner.slice(nameEnd);
    let out =
      '<span style="color:#569cd6;">&lt;/</span>' +
      `<span style="color:#4ec9b0;">${esc(name)}</span>`;
    if (rest || hasClose) {
      out += `<span style="color:#569cd6;">${esc(hasClose && !rest ? '>' : rest)}</span>`;
    }
    return out;
  }

  let i = 1;
  let out = '<span style="color:#569cd6;">&lt;</span>';
  let nameEnd = i;
  while (nameEnd < token.length && !/[\s\/>]/.test(token[nameEnd])) nameEnd++;
  if (nameEnd > i) {
    out += `<span style="color:#4ec9b0;">${esc(token.slice(i, nameEnd))}</span>`;
    i = nameEnd;
  }
  if (hasClose) {
    // Token has a real closing '>': extract attrs correctly
    const attrPart = isSelfClose ? token.slice(i, -2) : token.slice(i, -1);
    if (attrPart) out += colourAttrContent(attrPart);
    out += `<span style="color:#569cd6;">${isSelfClose ? '/&gt;' : '&gt;'}</span>`;
  } else {
    // Incomplete tag (user still typing): show attrs so far, no phantom '>'
    const attrPart = token.slice(i);
    if (attrPart) out += colourAttrContent(attrPart);
  }
  return out;
}

export function highlightXml(code: string): string {
  let out = '';
  let i = 0;
  const len = code.length;
  while (i < len) {
    if (code[i] !== '<') {
      let j = code.indexOf('<', i);
      if (j === -1) j = len;
      out += `<span style="color:#d4d4d4;">${esc(code.slice(i, j))}</span>`;
      i = j;
      continue;
    }
    if (code.startsWith('<!--', i)) {
      const end = code.indexOf('-->', i + 4);
      const endPos = end === -1 ? len : end + 3;
      out += `<span style="color:#6a9955;font-style:italic;">${esc(code.slice(i, endPos))}</span>`;
      i = endPos; continue;
    }
    if (code.startsWith('<![CDATA[', i)) {
      const end = code.indexOf(']]>', i + 9);
      const endPos = end === -1 ? len : end + 3;
      out += `<span style="color:#d7ba7d;">${esc(code.slice(i, endPos))}</span>`;
      i = endPos; continue;
    }
    if (code.startsWith('<?', i)) {
      const end = code.indexOf('?>', i + 2);
      const endPos = end === -1 ? len : end + 2;
      out += colourPI(code.slice(i, endPos));
      i = endPos; continue;
    }
    if (code.startsWith('<!', i)) {
      const end = code.indexOf('>', i + 2);
      const endPos = end === -1 ? len : end + 1;
      out += `<span style="color:#c586c0;">${esc(code.slice(i, endPos))}</span>`;
      i = endPos; continue;
    }
    {
      let j = i + 1;
      let inQuote = '';
      while (j < len) {
        if (inQuote) {
          if (code[j] === inQuote) inQuote = '';
        } else {
          if (code[j] === '"' || code[j] === "'") inQuote = code[j];
          else if (code[j] === '>') { j++; break; }
        }
        j++;
      }
      out += colourTag(code.slice(i, j));
      i = j;
    }
  }
  return out;
}
