import { Platform, type TextInputProps } from "react-native";

type EvenementFocus = Parameters<NonNullable<TextInputProps["onFocus"]>>[0];

/**
 * Sélectionner tout le contenu d'un champ à l'entrée. Sur Android, l'option `selectTextOnFocus` resélectionne aussi à la
 * première mise en page qui suit (RN 0.86) : le premier caractère tapé était alors écrasé par le deuxième (« 1200 » donnait
 * 200). On la réserve à l'iPhone ; sur Android la sélection se fait une seule fois, juste après le toucher.
 */
export const SELECTION_NATIVE = Platform.OS === "ios";

export function selectionAuFocus(e: EvenementFocus, texte: string): void {
  if (SELECTION_NATIVE || !texte) return;
  const champ = e.currentTarget as unknown as { setSelection?: (debut: number, fin: number) => void } | null;
  setTimeout(() => champ?.setSelection?.(0, texte.length), 60);
}
