import { validateXml, type XmlError } from './xmlValidator';
import type { Exercise } from '../data/exercises';

export interface EvaluationResult {
  isCorrect: boolean;
  status: 'correct' | 'almost' | 'incorrect' | 'syntax_error';
  message_ca: string;
  message_es: string;
  syntaxErrors?: XmlError[];
  score: number;
}

export function evaluateXmlExercise(
  userXml: string,
  exercise: Exercise,
  selectedOptionId?: string
): EvaluationResult {
  // Case 1: Multiple choice
  if (exercise.type === 'multiple_choice') {
    if (!selectedOptionId) {
      return {
        isCorrect: false,
        status: 'incorrect',
        message_ca: 'Selecciona una opció abans de comprovar.',
        message_es: 'Selecciona una opción antes de comprobar.',
        score: 0,
      };
    }
    const correctOpt = exercise.options?.find((o) => o.isCorrect);
    const isCorrect = correctOpt ? correctOpt.id === selectedOptionId : selectedOptionId === exercise.solution;
    return {
      isCorrect,
      status: isCorrect ? 'correct' : 'incorrect',
      message_ca: isCorrect
        ? 'Molt bé! Resposta correcta.'
        : 'Resposta incorrecta. Revisa la teoria o consulta la pista.',
      message_es: isCorrect
        ? '¡Muy bien! Respuesta correcta.'
        : 'Respuesta incorrecta. Revisa la teoría o consulta la pista.',
      score: isCorrect ? exercise.points : 0,
    };
  }

  // Case 2: Code based exercises (write, fix_errors, complete)
  const trimmed = (userXml || '').trim();
  if (!trimmed) {
    return {
      isCorrect: false,
      status: 'incorrect',
      message_ca: 'Escriu o completa el codi XML abans de comprovar.',
      message_es: 'Escribe o completa el código XML antes de comprobar.',
      score: 0,
    };
  }

  // Step 2.0: Special case — solution is only an XML declaration (no root element)
  const target0 = (exercise.expectedXml || exercise.solution || '').trim();
  const isDeclarationOnly = /^<\?xml\b[^?]*\?>\s*$/.test(target0);
  if (isDeclarationOnly) {
    const normUser = trimmed.replace(/\s+/g, ' ').trim();
    const normTarget = target0.replace(/\s+/g, ' ').trim();
    const isCorrect = normUser === normTarget;
    return {
      isCorrect,
      status: isCorrect ? 'correct' : 'almost',
      message_ca: isCorrect
        ? 'Excel·lent! La declaració XML és completament correcta.'
        : 'La declaració no coincideix exactament. Comprova els atributs i el format.',
      message_es: isCorrect
        ? '¡Excelente! La declaración XML es completamente correcta.'
        : 'La declaración no coincide exactamente. Comprueba los atributos y el formato.',
      score: isCorrect ? exercise.points : 0,
    };
  }

  // Step 2.1: Check XML well-formedness
  const validation = validateXml(trimmed);
  if (!validation.valid) {
    const firstErr = validation.errors[0];
    return {
      isCorrect: false,
      status: 'syntax_error',
      message_ca: `Error de sintaxi XML: ${firstErr?.message || 'Document no ben format'}`,
      message_es: `Error de sintaxis XML: ${firstErr?.messageEs || 'Documento no bien formado'}`,
      syntaxErrors: validation.errors,
      score: 0,
    };
  }

  // Step 2.2: Compare with target
  const target = target0;
  if (!target) {
    // If no target given, well-formedness is sufficient
    return {
      isCorrect: true,
      status: 'correct',
      message_ca: 'Fantàstic! El document XML és ben format i vàlid.',
      message_es: '¡Fantástico! El documento XML está bien formado y es válido.',
      score: exercise.points,
    };
  }

  // Semantic DOM comparison
  const domComparison = compareXmlDoms(trimmed, target);
  if (domComparison.match) {
    return {
      isCorrect: true,
      status: 'correct',
      message_ca: 'Excel·lent! El codi XML és completament correcte.',
      message_es: '¡Excelente! El código XML es completamente correcto.',
      score: exercise.points,
    };
  }

  // Check tags in common
  return {
    isCorrect: false,
    status: domComparison.almost ? 'almost' : 'incorrect',
    message_ca: domComparison.difference_ca || 'El codi no coincideix amb el resultat esperat. Revisa els elements o valors.',
    message_es: domComparison.difference_es || 'El código no coincide con el resultado esperado. Revisa los elementos o valores.',
    score: domComparison.almost ? Math.floor(exercise.points * 0.5) : 0,
  };
}

interface DomComparisonResult {
  match: boolean;
  almost: boolean;
  difference_ca?: string;
  difference_es?: string;
}

function compareXmlDoms(userXml: string, targetXml: string): DomComparisonResult {
  try {
    const parser = new DOMParser();
    const userDoc = parser.parseFromString(userXml, 'application/xml');
    const targetDoc = parser.parseFromString(targetXml, 'application/xml');

    if (userDoc.querySelector('parsererror') || targetDoc.querySelector('parsererror')) {
      // Fallback to normalized string compare
      const normU = normalizeXmlString(userXml);
      const normT = normalizeXmlString(targetXml);
      return {
        match: normU === normT,
        almost: normU.length > 0 && Math.abs(normU.length - normT.length) < 15,
      };
    }

    const uRoot = userDoc.documentElement;
    const tRoot = targetDoc.documentElement;

    if (!uRoot || !tRoot) {
      return { match: false, almost: false };
    }

    return compareElements(uRoot, tRoot);
  } catch {
    const normU = normalizeXmlString(userXml);
    const normT = normalizeXmlString(targetXml);
    return { match: normU === normT, almost: false };
  }
}

function compareElements(u: Element, t: Element): DomComparisonResult {
  if (u.nodeName !== t.nodeName) {
    return {
      match: false,
      almost: false,
      difference_ca: `S'esperava l'element <${t.nodeName}> però s'ha trobat <${u.nodeName}>.`,
      difference_es: `Se esperaba el elemento <${t.nodeName}> pero se ha encontrado <${u.nodeName}>.`,
    };
  }

  // Compare attributes: check all expected attrs exist with correct values
  const tAttrs = Array.from(t.attributes);
  for (const attr of tAttrs) {
    const uVal = u.getAttribute(attr.name);
    if (uVal === null) {
      return {
        match: false,
        almost: true,
        difference_ca: `Falta l'atribut "${attr.name}" a l'element <${u.nodeName}>.`,
        difference_es: `Falta el atributo "${attr.name}" en el elemento <${u.nodeName}>.`,
      };
    }
    if (uVal.trim() !== attr.value.trim()) {
      return {
        match: false,
        almost: true,
        difference_ca: `El valor de l'atribut "${attr.name}" hauria de ser "${attr.value}", però és "${uVal}".`,
        difference_es: `El valor del atributo "${attr.name}" debería ser "${attr.value}", pero es "${uVal}".`,
      };
    }
  }

  // Check user has no extra attributes beyond what's expected
  const uAttrs = Array.from(u.attributes);
  const tAttrNames = new Set(tAttrs.map((a) => a.name));
  for (const attr of uAttrs) {
    if (!tAttrNames.has(attr.name)) {
      return {
        match: false,
        almost: true,
        difference_ca: `L'element <${u.nodeName}> té un atribut extra "${attr.name}" que no s'esperava.`,
        difference_es: `El elemento <${u.nodeName}> tiene un atributo extra "${attr.name}" que no se esperaba.`,
      };
    }
  }

  // Compare children
  const uChildren = Array.from(u.children);
  const tChildren = Array.from(t.children);

  if (tChildren.length === 0 && uChildren.length === 0) {
    // Compare text
    const uText = (u.textContent || '').trim().replace(/\s+/g, ' ');
    const tText = (t.textContent || '').trim().replace(/\s+/g, ' ');
    if (uText !== tText) {
      return {
        match: false,
        almost: true,
        difference_ca: `El contingut de text de <${u.nodeName}> hauria de ser "${tText}", però és "${uText}".`,
        difference_es: `El contenido de texto de <${u.nodeName}> debería ser "${tText}", pero es "${uText}".`,
      };
    }
    return { match: true, almost: false };
  }

  if (uChildren.length !== tChildren.length) {
    return {
      match: false,
      almost: true,
      difference_ca: `L'element <${u.nodeName}> hauria de tenir ${tChildren.length} elements fills, però en té ${uChildren.length}.`,
      difference_es: `El elemento <${u.nodeName}> debería tener ${tChildren.length} elementos hijos, pero tiene ${uChildren.length}.`,
    };
  }

  for (let i = 0; i < tChildren.length; i++) {
    const childRes = compareElements(uChildren[i], tChildren[i]);
    if (!childRes.match) {
      return childRes;
    }
  }

  return { match: true, almost: false };
}

function normalizeXmlString(str: string): string {
  return str
    .replace(/<\?xml[^>]*\?>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\s+/g, ' ')
    .replace(/>\s+</g, '><')
    .trim();
}
