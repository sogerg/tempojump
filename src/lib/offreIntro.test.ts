import { offreIntro, remiseLisible } from './offreIntro';

const intro = { price: 19.99, priceString: '19,99 €', periodUnit: 'YEAR', periodNumberOfUnits: 1, cycles: 1 };
const annuel = { price: 29.99, priceString: '29,99 €', introPrice: intro };

describe('offre de la première année', () => {
  it('donne les deux prix de la boutique et la remise', () => {
    const o = offreIntro(annuel, true)!;
    expect(o.prix).toBe('19,99 €');
    expect(o.prixEnsuite).toBe('29,99 €');
    expect(Math.round(o.remise * 100)).toBe(33);
  });
  it('ne montre rien à un compte qui n’y a pas droit', () => expect(offreIntro(annuel, false)).toBeNull());
  it('ne montre rien hors période (la boutique ne renvoie plus l’offre)', () => {
    expect(offreIntro({ ...annuel, introPrice: null }, true)).toBeNull();
    expect(offreIntro(undefined, true)).toBeNull();
  });
  it('ignore un essai gratuit, un prix non réduit et une durée autre qu’un an', () => {
    expect(offreIntro({ ...annuel, introPrice: { ...intro, price: 0 } }, true)).toBeNull();
    expect(offreIntro({ ...annuel, introPrice: { ...intro, price: 29.99 } }, true)).toBeNull();
    expect(offreIntro({ ...annuel, introPrice: { ...intro, periodUnit: 'MONTH', periodNumberOfUnits: 3 } }, true)).toBeNull();
  });
  it('accepte douze mois payés d’avance', () => {
    expect(offreIntro({ ...annuel, introPrice: { ...intro, periodUnit: 'MONTH', periodNumberOfUnits: 12 } }, true)).not.toBeNull();
  });
  it('écrit la remise dans la langue', () => {
    expect(remiseLisible(0.3334, 'en')).toBe('-33%');
    expect(remiseLisible(0.3334, 'fr').replace(/\s/g, ' ')).toBe('-33 %');
  });
});
