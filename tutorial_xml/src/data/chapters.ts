export interface Chapter {
  id: string;
  number: number;
  title_ca: string;
  title_es: string;
  description_ca: string;
  description_es: string;
  objective_ca: string;
  objective_es: string;
  icon: string;
  color: string;
  exerciseCount: number;
  unlockedByDefault: boolean;
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'ch1',
    number: 1,
    title_ca: 'Introducció a XML',
    title_es: 'Introducción a XML',
    description_ca: 'Origen, evolució i conceptes fonamentals del llenguatge XML.',
    description_es: 'Origen, evolución y conceptos fundamentales del lenguaje XML.',
    objective_ca: 'Entendre què és XML, el seu origen i per a què serveix.',
    objective_es: 'Entender qué es XML, su origen y para qué sirve.',
    icon: '🌐',
    color: '#16a34a',
    exerciseCount: 5,
    unlockedByDefault: true,
  },
  {
    id: 'ch2',
    number: 2,
    title_ca: 'Elements i etiquetes',
    title_es: 'Elementos y etiquetas',
    description_ca: 'Concepte d\'element, etiqueta, contingut i regles de noms vàlids.',
    description_es: 'Concepto de elemento, etiqueta, contenido y reglas de nombres válidos.',
    objective_ca: 'Crear elements XML correctament i aplicar les regles de noms.',
    objective_es: 'Crear elementos XML correctamente y aplicar las reglas de nombres.',
    icon: '🏷️',
    color: '#059669',
    exerciseCount: 5,
    unlockedByDefault: false,
  },
  {
    id: 'ch3',
    number: 3,
    title_ca: 'Contingut i entitats',
    title_es: 'Contenido y entidades',
    description_ca: 'Tipus de contingut, entitats predefinides i seccions CDATA.',
    description_es: 'Tipos de contenido, entidades predefinidas y secciones CDATA.',
    objective_ca: 'Representar correctament caràcters especials i contingut mixt en XML.',
    objective_es: 'Representar correctamente caracteres especiales y contenido mixto en XML.',
    icon: '📝',
    color: '#d97706',
    exerciseCount: 5,
    unlockedByDefault: false,
  },
  {
    id: 'ch4',
    number: 4,
    title_ca: 'Atributs i comentaris',
    title_es: 'Atributos y comentarios',
    description_ca: 'Definició d\'atributs, noms vàlids, comentaris i instruccions de procés.',
    description_es: 'Definición de atributos, nombres válidos, comentarios e instrucciones de proceso.',
    objective_ca: 'Afegir atributs i comentaris correctament als elements XML.',
    objective_es: 'Añadir atributos y comentarios correctamente a los elementos XML.',
    icon: '🔖',
    color: '#b45309',
    exerciseCount: 5,
    unlockedByDefault: false,
  },
  {
    id: 'ch5',
    number: 5,
    title_ca: 'Document ben format',
    title_es: 'Documento bien formado',
    description_ca: 'Regles de correctesa: element arrel, imbricació, etiquetes correctes.',
    description_es: 'Reglas de corrección: elemento raíz, anidamiento, etiquetas correctas.',
    objective_ca: 'Identificar i corregir errors en documents XML per assegurar que estan ben formats.',
    objective_es: 'Identificar y corregir errores en documentos XML para asegurar que están bien formados.',
    icon: '✅',
    color: '#0891b2',
    exerciseCount: 5,
    unlockedByDefault: false,
  },
  {
    id: 'ch6',
    number: 6,
    title_ca: 'Declaració XML',
    title_es: 'Declaración XML',
    description_ca: 'La declaració XML, atributs version/encoding/standalone i estructura jeràrquica.',
    description_es: 'La declaración XML, atributos version/encoding/standalone y estructura jerárquica.',
    objective_ca: 'Escriure la declaració XML correctament i entendre l\'estructura en arbre dels documents.',
    objective_es: 'Escribir la declaración XML correctamente y entender la estructura en árbol de los documentos.',
    icon: '📋',
    color: '#7c3aed',
    exerciseCount: 5,
    unlockedByDefault: false,
  },
];

export function getChapter(id: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.id === id);
}

export function getNextChapter(id: string): Chapter | undefined {
  const idx = CHAPTERS.findIndex((c) => c.id === id);
  return idx >= 0 && idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : undefined;
}
