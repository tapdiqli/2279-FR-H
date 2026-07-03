export const FAQ_ITEMS = [
  {
    q: "Comment TopCoteGuide sélectionne-t-il les plateformes ?",
    a: "Nous n'analysons que des plateformes agréées par l'Autorité Nationale des Jeux (ANJ). Chacune est évaluée selon les mêmes indicateurs — offre de bienvenue, conditions, choix de sports et expérience — puis classée en conséquence.",
  },
  {
    q: "Les plateformes en ligne sont-elles légales en France ?",
    a: "Oui, à condition d'utiliser un opérateur titulaire d'un agrément ANJ en cours de validité. Les plateformes sans agrément opèrent hors du cadre légal français et présentent des risques supplémentaires pour l'utilisateur.",
  },
  {
    q: "Que signifie le score en pourcentage ?",
    a: "Il reflète la position d'une plateforme par rapport aux autres que nous suivons. La plateforme en tête du tableau obtient le score le plus élevé, chaque suivante étant notée juste en dessous.",
  },
  {
    q: "Comment identifier une plateforme fiable ?",
    a: "Vérifiez la présence d'un agrément ANJ, la lisibilité des conditions de bonus, un support accessible en français et des informations claires sur l'usage responsable. Nos fiches condensent ces éléments pour vous.",
  },
  {
    q: "À quelle fréquence le tableau est-il actualisé ?",
    a: "Régulièrement tout au long de 2026. Lorsque les offres évoluent, le classement est révisé afin de refléter le marché actuel.",
  },
  {
    q: "Comment garder la maîtrise de son activité ?",
    a: "Fixez un budget et une limite de temps, activez les outils de contrôle proposés par la plateforme et faites des pauses régulières. Si l'activité devient problématique, contactez le 09 74 75 13 13 (non surtaxé) ou consultez joueurs-info-service.fr.",
  },
  {
    q: "Le service est-il payant ?",
    a: "Non. TopCoteGuide est entièrement gratuit. Certains liens vers des partenaires peuvent générer une commission pour nous, ce qui n'influence jamais notre notation ni notre classement.",
  },
];

export function ModuleAtouts() {
  const atouts = [
    {
      n: "01",
      t: "Opérateurs vérifiés",
      d: "Seuls les opérateurs titulaires d'un agrément ANJ valide figurent dans notre tableau. La régulation est notre premier critère de sélection.",
    },
    {
      n: "02",
      t: "Offres décryptées",
      d: "Conditions de mise, plafonds et durées sont résumés clairement pour repérer les bonus réalistes et éviter les surprises.",
    },
    {
      n: "03",
      t: "Paiements & délais",
      d: "Moyens de dépôt, frais de retrait et délais de traitement : des repères concrets pour comparer au-delà du simple affichage.",
    },
    {
      n: "04",
      t: "Grille constante",
      d: "La même méthode appliquée à chaque fiche. Des résultats comparables et reproductibles, sans arbitraire.",
    },
  ];

  return (
    <section className="bay py-12">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold text-screen md:text-3xl">Pourquoi nous faire confiance</h2>
        <p className="mt-3 text-sm leading-relaxed text-dim">
          Quatre engagements qui guident chaque analyse publiée sur {" "}
          <span className="text-screen font-medium">TopCoteGuide</span>.
        </p>
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {atouts.map((a) => (
          <div key={a.n} className="panel p-5">
            <span className="mono text-sm font-bold text-turf-300">{a.n}</span>
            <h3 className="mt-2 text-base font-semibold text-screen">{a.t}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-dim">{a.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Indicateurs() {
  const items = [
    { n: "01", t: "Offre de bienvenue", d: "Nous évaluons l'offre annoncée au regard de conditions claires et réalistes." },
    { n: "02", t: "Qualité des conditions", d: "La compétitivité des conditions sur les principaux sports et compétitions." },
    { n: "03", t: "Choix & fonctionnalités", d: "L'étendue des sports, le direct et la richesse de l'application." },
    { n: "04", t: "Fiabilité", d: "Agrément, réputation et cohérence de l'expérience de bout en bout." },
  ];
  return (
    <section className="bay py-12">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold text-screen md:text-3xl">Nos indicateurs</h2>
        <p className="mt-3 text-sm leading-relaxed text-dim">Quatre mesures, appliquées à l&apos;identique à chaque plateforme. Sans favoritisme.</p>
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.n} className="panel p-5">
            <span className="mono text-sm font-bold text-turf-300">{it.n}</span>
            <h3 className="mt-2 text-base font-semibold text-screen">{it.t}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-dim">{it.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BandeauJeu() {
  return (
    <section className="bay py-4">
      <div className="panel flex flex-col items-start gap-4 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold text-screen">Gardez la maîtrise de votre usage</h2>
          <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-dim">
            Fixez vos limites, faites des pauses et gardez l&apos;activité comme un divertissement. De l&apos;aide est disponible à tout moment.
          </p>
        </div>
        <a href="/usage-responsable" className="mono shrink-0 chip px-5 py-3 text-sm font-semibold text-turf-300 transition hover:border-turf-400">
          Usage responsable
        </a>
      </div>
    </section>
  );
}

export function CadreEditorial() {
  const points = [
    {
      t: "Indépendance éditoriale",
      d: "TopCoteGuide ne gère aucune transaction et ne prend aucun dépôt. Nous publions uniquement des synthèses comparatives à titre informatif.",
    },
    {
      t: "Plateformes sérieuses uniquement",
      d: "Nous ne référençons que des opérateurs dont l'agrément ANJ est vérifiable. La conformité réglementaire est non négociable.",
    },
    {
      t: "Liens rémunérés — transparence totale",
      d: "Certains liens vers nos partenaires peuvent générer une commission. Cette relation commerciale n'influe jamais sur notre classement ni nos notes.",
    },
    {
      t: "Contenus réservés aux majeurs",
      d: "Nos contenus s'adressent exclusivement aux personnes de 18 ans et plus. Toute consultation par un mineur est strictement interdite.",
    },
  ];

  return (
    <section className="bay py-12">
      <div className="panel p-6 md:p-8">
        <div className="mb-6 max-w-2xl">
          <h2 className="text-2xl font-bold text-screen md:text-3xl">Cadre éditorial</h2>
          <p className="mt-3 text-sm leading-relaxed text-dim">
            Ce que nous sommes, ce que nous ne sommes pas — et comment nous travaillons.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {points.map((p) => (
            <div key={p.t} className="border-l-2 border-turf-400 pl-4">
              <h3 className="text-sm font-semibold text-screen">{p.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-dim">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ModuleFaq() {
  return (
    <section className="bay py-12">
      <h2 className="text-2xl font-bold text-screen md:text-3xl">Questions fréquentes</h2>
      <div className="mt-6 grid gap-3">
        {FAQ_ITEMS.map((f) => (
          <details key={f.q} className="panel group p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-screen">
              {f.q}
              <span className="mono shrink-0 text-turf-300 transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-dim">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
