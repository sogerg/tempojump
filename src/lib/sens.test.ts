jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18nManager } from 'react-native';
import { reloadAppAsync } from 'expo';
import { appliquerSens } from './sens';

jest.mock('expo', () => ({ reloadAppAsync: jest.fn(() => Promise.resolve()) }));

describe('sens de lecture', () => {
  beforeEach(async () => { jest.clearAllMocks(); await AsyncStorage.clear(); });

  it('ouverture en arabe : une seule relance, jamais en boucle', async () => {
    const force = jest.spyOn(I18nManager, 'forceRTL');
    await appliquerSens('ar');
    await appliquerSens('ar'); // la page est toujours de gauche à droite : on n'insiste pas
    expect(force).toHaveBeenLastCalledWith(true);
    expect(reloadAppAsync).toHaveBeenCalledTimes(1);
  });

  it('choix de la langue arabe : relance ; choix de langue du même sens : rien', async () => {
    await appliquerSens('ar', true);
    expect(reloadAppAsync).toHaveBeenCalledTimes(1);
    await appliquerSens('de', true);
    expect(reloadAppAsync).toHaveBeenCalledTimes(1);
  });
});
