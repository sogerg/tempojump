export interface ThemeColors {
  background: string;
  barBackground: string;
  surface: string;
  card: string;
  cardBorder: string;
  text: string;
  textMuted: string;
  border: string;
  primary: string;
  primaryText: string;
  segmentBackground: string;
  danger: string;
  placeholder: string;
  accentGold: string;
  iconGoldActive: string;
  /** Icône posée sur un fond `primary` (bouton vert) : l'or foncé y était illisible (13/12). */
  iconOnPrimary: string;
  /** Libellé d'un onglet inactif : or assombri, lisible sur la barre crème. */
  ongletInactif: string;
  introGradientStart: string;
  introGradientEnd: string;
  terrainPastelPlat: string;
  terrainPastelMontant: string;
  terrainPastelDescendant: string;
  terrainPastelLourd: string;
  speedPastelElite: string;
}

// Palette "cavalerie élégante" : beige cuir clair (presque blanc), rose
// poudré, vert olive, accents or brossé — inspirée de la maquette design
// (doc/maquette design elegante.png).
export const lightColors: ThemeColors = {
  background: '#FFFDF9',
  barBackground: '#F3EDE0',
  surface: '#FFFFFF',
  card: '#F0DFD8',
  cardBorder: '#D9BE98',
  text: '#3B2A20',
  textMuted: '#8A6F5C',
  border: '#DEC6A6',
  primary: '#6F8359',
  primaryText: '#FFFFFF',
  segmentBackground: '#EDE0D0',
  danger: '#B5675A',
  placeholder: '#B69C86',
  accentGold: '#C9A24B',
  iconGoldActive: '#6B4F24',
  iconOnPrimary: '#FBEFC9',
  ongletInactif: '#94742F',
  introGradientStart: '#F3D9CE',
  introGradientEnd: '#E1B7A9',
  terrainPastelPlat: '#DCE8E6',
  terrainPastelMontant: '#F0C289',
  terrainPastelDescendant: '#E3D9EA',
  terrainPastelLourd: '#DDD6BC',
  speedPastelElite: '#F0DFA8',
};

// Nuances or brossé extraites de assets/horse-head-icon.png (ombre -> reflet -> ombre),
// utilisées pour les contours dorés (bouton "Sélection", sélecteurs actifs).
export const GOLD_ICON_GRADIENT = ['#6B4F24', '#C9A24B', '#F5DFA0', '#C9A24B', '#6B4F24'] as const;

export const darkColors: ThemeColors = {
  background: '#211A14',
  barBackground: '#1A1510',
  surface: '#2B2119',
  card: '#3A2B27',
  cardBorder: '#6B4F35',
  text: '#F1E4D3',
  textMuted: '#B8A08C',
  border: '#5A4531',
  primary: '#7C9367',
  primaryText: '#0D1A12',
  segmentBackground: '#382C22',
  danger: '#C97A6C',
  placeholder: '#8A7460',
  accentGold: '#D4AF6A',
  iconGoldActive: '#F5DFA0',
  iconOnPrimary: '#0D1A12',
  ongletInactif: '#D4AF6A',
  introGradientStart: '#4A342E',
  introGradientEnd: '#37241F',
  terrainPastelPlat: '#31413F',
  terrainPastelMontant: '#5C4423',
  terrainPastelDescendant: '#3C3444',
  terrainPastelLourd: '#3A3826',
  speedPastelElite: '#4A3F22',
};
