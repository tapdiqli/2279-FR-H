export interface Operateur {
  id: string;
  name: string;
  logo: string;
  bonusText: string;
  /** Final destination URL — gclid token will be appended by the route handler. */
  partnerUrl: string;
  /** Opaque path ID used in the click-masking URL (/click/<clickId>). */
  clickId: string;
}

export interface DonneesTableau {
  pageTitle: string;
  headText: string;
  headParagraph: string;
  operateursBureau: Operateur[];
  operateursMobile: Operateur[];
}

const operateurVedette: Operateur = {
  id: "pmu",
  name: "PMU",
  logo: "pmu.png",
  bonusText: "JUSQU'À 100 € DE BONUS",
  partnerUrl: "https://www.pmu.fr/",
  clickId: "n5kx8rq2bw4mz7vhjft1py9gdu3csale",
};

export async function getTableau(): Promise<DonneesTableau> {
  return {
    pageTitle: "Meilleures plateformes en France (2026) | TopCoteGuide",
    headText: "Le tableau de bord des meilleures plateformes",
    headParagraph:
      "Nous analysons chaque plateforme agréée selon des indicateurs constants — offre de bienvenue, conditions et expérience — pour vous aider à décider en un coup d'œil.",
    operateursBureau: [operateurVedette],
    operateursMobile: [operateurVedette],
  };
}
