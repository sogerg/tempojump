jest.mock('../i18n', () => ({ __esModule: true, default: { language: 'fr' } }));
import { avecDeuxPoints } from './ponctuation';

describe('avecDeuxPoints', () => {
  it("suit l'usage de chaque langue", () => {
    expect(avecDeuxPoints('Taille')).toBe('Taille\u00A0: ');
    expect(avecDeuxPoints('Größe', 'de')).toBe('Größe: ');
    expect(avecDeuxPoints('身高', 'zh')).toBe('身高：');
  });
});
