import * as Localization from 'expo-localization';
import i18n from '../i18n';

export type UnitSystem = 'metric' | 'imperial';

/**
 * Un nombre dans la langue de l'utilisateur. ⚠️ Jamais `toFixed` pour afficher : il écrit
 * toujours un point décimal, faux en français et dans la majorité des 25 langues — défaut déjà
 * payé sur quatre apps du portefeuille, trouvé ici par le balayage du 20/09/2026.
 * `Intl.NumberFormat` fonctionne sous Hermes ; le repli ne sert que si la langue est inconnue.
 */
export function formatNumber(value: number, decimals: number): string {
  try {
    return new Intl.NumberFormat(`${i18n.language || 'en'}-u-nu-latn`, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);
  } catch {
    return value.toFixed(decimals);  // audit-ok: repli si la langue est inconnue, le point decimal est le moindre mal
  }
}

/** Déduit le système d'unités par défaut à partir de la région de l'appareil. */
export function detectDeviceUnitSystem(): UnitSystem {
  const measurementSystem = Localization.getLocales()[0]?.measurementSystem;
  return measurementSystem === 'metric' || measurementSystem === null ? 'metric' : 'imperial';
}

const METERS_PER_FOOT = 0.3048;
const INCHES_PER_METER = 39.3700787;

/** Convertit une valeur saisie par l'utilisateur (dans son système d'unités) en mètres. */
export function toMeters(value: number, unitSystem: UnitSystem): number {
  return unitSystem === 'imperial' ? value * METERS_PER_FOOT : value;
}

/** Convertit des mètres vers la valeur à afficher dans le champ de saisie (m ou ft décimal). */
export function fromMeters(meters: number, unitSystem: UnitSystem): number {
  return unitSystem === 'imperial' ? meters / METERS_PER_FOOT : meters;
}

/**
 * Valeur de départ d'un champ de hauteur, dans l'unité du champ (m ou ft) et avec le séparateur
 * décimal de la langue. Écrite en dur, « 1.10 » s'affichait avec un point en français et valait
 * 1,10 PIED en impérial (S24 17/10/2026). Chiffres latins, sans séparateur de milliers : le champ
 * doit se relire tel quel (lecture : virgule ou point).
 */
export function hauteurInitiale(meters: number, unitSystem: UnitSystem): string {
  const valeur = fromMeters(meters, unitSystem);
  const decimales = unitSystem === 'imperial' ? 1 : 2;
  try {
    return new Intl.NumberFormat(`${i18n.language || 'en'}-u-nu-latn`, {
      minimumFractionDigits: decimales,
      maximumFractionDigits: decimales,
      useGrouping: false,
    }).format(valeur);
  } catch {
    return valeur.toFixed(decimales);  // audit-ok: repli si la langue est inconnue
  }
}

export function inputUnitSuffix(unitSystem: UnitSystem): string {
  return unitSystem === 'imperial' ? 'ft' : 'm';
}

/** Formate une longueur en mètres pour l'affichage, dans le système d'unités choisi. */
export function formatLength(meters: number, unitSystem: UnitSystem): string {
  if (unitSystem === 'metric') {
    if (meters !== 0 && Math.abs(meters) < 1) return `${formatNumber(meters * 100, 0)}\u00A0cm`;
    return `${formatNumber(meters, 2)}\u00A0m`;
  }

  const totalInches = meters * INCHES_PER_METER;
  const feet = Math.trunc(totalInches / 12);
  const inches = Math.abs(totalInches - feet * 12);
  if (feet === 0) return `${formatNumber(totalInches, 1)}\u00A0in`;
  return `${feet}\u00A0ft\u00A0${formatNumber(inches, 1)}\u00A0in`;
}

const YARDS_PER_METER = 1.0936133;

/** Convertit une vitesse saisie par l'utilisateur (dans son système d'unités) en m/min. */
export function speedToMetersPerMinute(value: number, unitSystem: UnitSystem): number {
  return unitSystem === 'imperial' ? value / YARDS_PER_METER : value;
}

/** Convertit une vitesse en m/min vers la valeur à afficher (m/min ou yd/min). */
export function speedFromMetersPerMinute(metersPerMinute: number, unitSystem: UnitSystem): number {
  return unitSystem === 'imperial' ? metersPerMinute * YARDS_PER_METER : metersPerMinute;
}

export function speedUnitSuffix(unitSystem: UnitSystem): string {
  return unitSystem === 'imperial' ? 'yd/min' : 'm/min';
}

/** Formate une vitesse (m/min) pour affichage, arrondie à l'entier, avec son unité. */
export function formatSpeed(metersPerMinute: number, unitSystem: UnitSystem): string {
  const value = Math.round(speedFromMetersPerMinute(metersPerMinute, unitSystem));
  return `${value}\u00A0${speedUnitSuffix(unitSystem)}`;
}

const CHIFFRES_ARABES_INDIENS = '٠١٢٣٤٥٦٧٨٩';
const CHIFFRES_PERSANS = '۰۱۲۳۴۵۶۷۸۹';

/**
 * Lit un nombre tapé par l'utilisateur, quelle que soit sa langue : virgule ou point décimal
 * (« 1,10 » comme « 1.10 »), séparateur décimal arabe « ٫ », chiffres arabo-indiens, espaces.
 * Rend NaN si le texte est vide ou illisible — jamais une valeur tronquée en silence comme
 * parseFloat(« 1,10 ») = 1 (défaut connu, audit « saisie-sans-virgule »).
 */
export function lireNombre(texte: string): number {
  const normalise = texte
    .trim()
    .replace(/[\s  ]/g, '')
    .replace(/[٠-٩]/g, (c) => String(CHIFFRES_ARABES_INDIENS.indexOf(c)))
    .replace(/[۰-۹]/g, (c) => String(CHIFFRES_PERSANS.indexOf(c)))
    .replace(/[٫,]/g, '.');
  if (normalise === '' || !/^[-+]?(\d+\.?\d*|\.\d+)$/.test(normalise)) return NaN;
  return Number(normalise);
}
