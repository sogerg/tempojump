import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Lecture et écriture qui ne perdent rien.
 *
 * Avant le 29/12/2026, une lecture refusée par le téléphone laissait l'écran vide, et le premier
 * ajout (monture, séance, plan) écrivait une liste d'un seul élément par-dessus la vraie.
 *  - lecture refusée : signalée (écran « Réessayer ») et toute écriture sur cette clé est refusée ;
 *  - contenu abîmé : copié sous `<clé>.abime` avant de repartir à vide ;
 *  - écritures l'une après l'autre ; un échec est signalé, jamais avalé.
 */
export type Probleme = 'lecture' | 'ecriture';

const abonnes = new Set<(p: Probleme) => void>();
const illisibles = new Set<string>();

export function surProbleme(f: (p: Probleme) => void): () => void {
  abonnes.add(f);
  return () => {
    abonnes.delete(f);
  };
}

function signaler(p: Probleme): void {
  abonnes.forEach((f) => f(p));
}

export async function lireTexte(cle: string): Promise<string | null> {
  try {
    const brut = await AsyncStorage.getItem(cle);
    illisibles.delete(cle);
    return brut;
  } catch (e) {
    illisibles.add(cle);
    signaler('lecture');
    throw e;
  }
}

/** `preparer` retouche le texte avant lecture (adresses des photos après une mise à jour iPhone). */
export async function lireJson<T>(cle: string, defaut: T, preparer: (s: string | null) => string | null = (s) => s): Promise<T> {
  const brut = await lireTexte(cle);
  if (!brut) return defaut;
  try {
    const v = JSON.parse(preparer(brut) ?? brut) as T | null;
    if (v !== null && typeof v === 'object' && Array.isArray(v) === Array.isArray(defaut)) return v;
  } catch {
    // mis de côté ci-dessous
  }
  try {
    await AsyncStorage.setItem(`${cle}.abime`, brut);
  } catch (e) {
    illisibles.add(cle);
    signaler('lecture');
    throw e;
  }
  return defaut;
}

let file: Promise<unknown> = Promise.resolve();

/** Une opération à la fois : deux « lire puis écrire » croisés perdaient la première. */
export function enFile<T>(action: () => Promise<T>): Promise<T> {
  const suite = file.then(action, action);
  file = suite.catch(() => undefined);
  return suite;
}

/** À appeler seul, ou dans une action déjà mise en file. */
export async function ecrireTexte(cle: string, valeur: string): Promise<void> {
  if (illisibles.has(cle)) {
    signaler('lecture');
    throw new Error(`lecture ratée, écriture refusée : ${cle}`);
  }
  try {
    await AsyncStorage.setItem(cle, valeur);
  } catch (e) {
    signaler('ecriture');
    throw e;
  }
}

export const ecrireJson = (cle: string, valeur: unknown): Promise<void> => enFile(() => ecrireTexte(cle, JSON.stringify(valeur)));
