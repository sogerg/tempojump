import i18n from '../i18n';

/**
 * Une étiquette suivie de ses deux-points, à la façon de la langue affichée : espace insécable
 * devant en français, deux-points pleine chasse en chinois et en japonais, collés ailleurs.
 * Le « : » à la française était écrit en dur dans les 25 langues (tour du 13/12/2026).
 */
export function avecDeuxPoints(etiquette: string, langue: string = i18n.language): string {
  if (langue?.startsWith('fr')) return `${etiquette}\u00A0: `;
  if (/^(zh|ja)/.test(langue ?? '')) return `${etiquette}：`;
  return `${etiquette}: `;
}
