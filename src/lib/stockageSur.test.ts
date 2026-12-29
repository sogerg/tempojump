import AsyncStorage from '@react-native-async-storage/async-storage';

jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));
import { ecrireJson, enFile, lireJson, surProbleme, type Probleme } from './stockageSur';

const getItem = AsyncStorage.getItem as jest.Mock;
const setItem = AsyncStorage.setItem as jest.Mock;

describe('stockage sûr', () => {
  it('lecture refusée : signalée, et rien ne s’écrit par-dessus tant qu’elle n’a pas réussi', async () => {
    await ecrireJson('k', ['a']);
    const vus: Probleme[] = [];
    const fin = surProbleme((p) => vus.push(p));
    getItem.mockRejectedValueOnce(new Error('disque'));
    await expect(lireJson('k', [])).rejects.toThrow();
    await expect(ecrireJson('k', ['b'])).rejects.toThrow();
    expect(vus).toEqual(['lecture', 'lecture']);
    expect(await lireJson('k', [])).toEqual(['a']);
    await ecrireJson('k', ['a', 'b']);
    expect(await lireJson('k', [])).toEqual(['a', 'b']);
    fin();
  });

  it('contenu abîmé : mis de côté', async () => {
    await AsyncStorage.setItem('x', '{cassé');
    expect(await lireJson('x', [])).toEqual([]);
    expect(await AsyncStorage.getItem('x.abime')).toBe('{cassé');
  });

  it('écriture ratée : signalée, la file continue', async () => {
    const vus: Probleme[] = [];
    const fin = surProbleme((p) => vus.push(p));
    setItem.mockRejectedValueOnce(new Error('plein'));
    await expect(ecrireJson('y', [1])).rejects.toThrow();
    await ecrireJson('y', [2]);
    expect(await lireJson('y', [])).toEqual([2]);
    expect(vus).toEqual(['ecriture']);
    fin();
  });

  it('opérations l’une après l’autre', async () => {
    const ajouter = (n: number) =>
      enFile(async () => {
        const l = await lireJson<number[]>('z', []);
        await AsyncStorage.setItem('z', JSON.stringify([...l, n]));
      });
    await Promise.all([1, 2, 3].map(ajouter));
    expect(await lireJson('z', [])).toEqual([1, 2, 3]);
  });
});
