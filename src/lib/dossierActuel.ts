import { Paths } from 'expo-file-system';

/**
 * Sur iPhone, le dossier de l'app change d'adresse à chaque mise à jour ou restauration
 * (…/Application/<identifiant>/Documents/). Une photo enregistrée avec son adresse complète
 * deviendrait introuvable. On réécrit donc cette adresse à la LECTURE, ce qui répare aussi ce qui a
 * été enregistré par les versions précédentes. Les adresses Android et les autres textes ne changent pas.
 */
const ANCIEN = /file:\/\/[^"\\\s]*?\/Application\/[0-9A-Fa-f-]{36}\/Documents\//g;

export function dossierActuel<T extends string | null | undefined>(texte: T, documents: string = Paths.document.uri): T {
  return (texte ? texte.replace(ANCIEN, () => documents.replace(/\/*$/, "/")) : texte) as T;
}
