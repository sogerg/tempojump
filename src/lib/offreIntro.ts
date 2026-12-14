// L'offre de bienvenue PAYANTE d'un abonnement (« 19,99 € la première année, puis 29,99 € »), telle que
// la boutique la déclare. Les dates et le prix vivent dans App Store Connect : hors période, la boutique
// ne la renvoie plus et l'écran d'achat revient tout seul au prix normal. Rien n'est écrit en dur ici.
//
// Elle n'est montrée qu'à un compte qui y a droit : Apple n'accorde qu'une offre d'introduction par
// groupe d'abonnements, et l'ancien mois d'essai Apple (jusqu'au 22/09/2026) en était une.

interface Intro {
  price: number;
  priceString: string;
  periodUnit: string;
  periodNumberOfUnits: number;
  cycles?: number;
}

export interface ProduitAvecIntro {
  price: number;
  priceString: string;
  introPrice?: Intro | null;
}

export interface OffreIntro {
  /** Prix de la première année, écrit par la boutique. */
  prix: string;
  /** Prix des années suivantes. */
  prixEnsuite: string;
  /** Part retirée, entre 0 et 1 (0,33 pour 33 %). */
  remise: number;
}

/** Nos textes disent « la première année » : toute autre durée est ignorée plutôt que mal décrite. */
function dureUnAn(i: Intro): boolean {
  const n = i.periodNumberOfUnits * (i.cycles || 1);
  const unite = i.periodUnit.toUpperCase();
  return (unite === 'YEAR' && n === 1) || (unite === 'MONTH' && n === 12);
}

export function offreIntro(produit: ProduitAvecIntro | null | undefined, eligible: boolean): OffreIntro | null {
  const intro = produit?.introPrice;
  if (!produit || !intro || !eligible) return null;
  if (!(intro.price > 0) || !(intro.price < produit.price) || !dureUnAn(intro)) return null;
  return { prix: intro.priceString, prixEnsuite: produit.priceString, remise: 1 - intro.price / produit.price };
}

/** « -33 % » dans la langue (espace et place du signe compris). */
export function remiseLisible(remise: number, langue: string): string {
  const arrondie = -Math.round(remise * 100) / 100;
  try {
    return new Intl.NumberFormat(`${langue}-u-nu-latn`, { style: 'percent', maximumFractionDigits: 0 }).format(arrondie);
  } catch {
    return `${Math.round(arrondie * 100)} %`;
  }
}
