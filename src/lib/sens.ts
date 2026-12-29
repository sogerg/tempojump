import { I18nManager } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { reloadAppAsync } from 'expo';

const DROITE_A_GAUCHE = ['ar', 'he', 'fa', 'ur'];

const CLE_RELANCE = 'sens.relance';

/**
 * Sens d'écriture de la langue de l'APP. React Native ne regarde que la langue du téléphone : l'arabe choisi dans les réglages
 * traduisait les textes et laissait la page de gauche à droite. Le sens est figé au démarrage : l'affichage est relancé quand il
 * change (`choix` : langue touchée dans les réglages). À l'ouverture, une seule relance par langue, pour ne jamais tourner en boucle.
 */
export async function appliquerSens(langue: string, choix = false): Promise<void> {
  const voulu = DROITE_A_GAUCHE.includes(langue);
  I18nManager.allowRTL(voulu);
  I18nManager.forceRTL(voulu);
  try {
    if (voulu === I18nManager.isRTL) return await AsyncStorage.removeItem(CLE_RELANCE);
    if (!choix) {
      if ((await AsyncStorage.getItem(CLE_RELANCE)) === langue) return;
      await AsyncStorage.setItem(CLE_RELANCE, langue);
    }
    await reloadAppAsync('sens');
  } catch {
    // Relance impossible : le sens sera juste à la prochaine ouverture.
  }
}
