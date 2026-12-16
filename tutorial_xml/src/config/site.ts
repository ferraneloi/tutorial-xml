/**
 * Course-specific settings used by the common BaseLayout.
 * The layout, shell.css and the overall look are identical in the four courses;
 * only what is in this file (and palette.css) changes.
 */
export interface NavItem { id: string; href: string; icon: string; ca: string; es: string }

export const SITE = {
  id: 'xml',
  brand: { ca: 'Aprèn XML', es: 'Aprende XML' },
  tagline: { ca: 'Curs interactiu', es: 'Curso interactivo' },
  description: { ca: "Plataforma interactiva per aprendre a escriure documents XML ben formats", es: "Plataforma interactiva para aprender a escribir documentos XML bien formados" },
  themeColor: '#16a34a',
  /** White glyph drawn on the brand gradient (sidebar, header, footer). */
  logo: '<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M33 28L13 50l20 22"/><path d="M67 28l20 22-20 22"/><path d="M57 20L43 80"/></g></svg>',
  nav: [
    {
      "id": "home",
      "href": "/",
      "icon": "home",
      "ca": "Inici",
      "es": "Inicio"
    },
    {
      "id": "chapters",
      "href": "/chapters",
      "icon": "book",
      "ca": "Capítols",
      "es": "Capítulos"
    },
    {
      "id": "validator",
      "href": "/validator",
      "icon": "check",
      "ca": "Validador XML",
      "es": "Validador XML"
    },
    {
      "id": "reference",
      "href": "/reference",
      "icon": "info",
      "ca": "Referència",
      "es": "Referencia"
    },
    {
      "id": "stats",
      "href": "/stats",
      "icon": "chart",
      "ca": "Estadístiques",
      "es": "Estadísticas"
    }
  ] as NavItem[],
};
