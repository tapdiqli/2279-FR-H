/**
 * Note en pourcentage, déduite de la position affichée de la plateforme.
 * Position 1 = 100 %, puis -1 point par rang, avec un plancher à 86 %.
 * Affichée sous la forme NN % sur tout le guide.
 */
export function scorePct(position: number): number {
  return Math.max(86, 100 - (position - 1));
}

/** Nombre d'étoiles : top 3 -> 5, rangs 4 à 7 -> 4,5, sinon 4. */
export function scoreEtoiles(position: number): number {
  if (position <= 3) return 5;
  if (position <= 7) return 4.5;
  return 4;
}
