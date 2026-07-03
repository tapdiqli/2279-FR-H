import type { Metadata } from "next";
import { PageEntete } from "@/widgets/PageEntete";
import { siteConfig } from "@/services/config";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Qui sommes-nous et pourquoi TopCoteGuide existe : notre mission, nos engagements éditoriaux et notre approche des plateformes régulées en France.",
  alternates: { canonical: "/a-propos" },
};

const ENGAGEMENTS = [
  {
    t: "Plateformes régulées uniquement",
    d: "Seuls les opérateurs titulaires d'un agrément ANJ en cours de validité figurent dans notre tableau. Aucune exception.",
  },
  {
    t: "Une méthode fixe et transparente",
    d: "Chaque plateforme est évaluée avec les mêmes indicateurs, dans le même ordre. Le résultat est comparable d'une fiche à l'autre.",
  },
  {
    t: "Indépendance éditoriale",
    d: "Certains liens génèrent une commission. Cette relation commerciale n'influence jamais notre classement ni nos notes.",
  },
  {
    t: "Usage responsable en priorité",
    d: "Nous rappelons systématiquement les ressources d'aide et encourageons une pratique mesurée. L'activité doit rester un divertissement.",
  },
];

const METHODE = [
  {
    n: "01",
    t: "Sélection initiale",
    d: "Nous ne retenons que les opérateurs disposant d'un agrément ANJ actif et d'une offre accessible au public français.",
  },
  {
    n: "02",
    t: "Évaluation par indicateurs",
    d: "Offre de bienvenue, qualité des conditions, richesse du catalogue et fiabilité générale sont mesurés avec la même grille.",
  },
  {
    n: "03",
    t: "Classement relatif",
    d: "Les positions reflètent une comparaison entre plateformes au moment de l'analyse. Un score élevé signifie une meilleure position relative, pas une garantie absolue.",
  },
  {
    n: "04",
    t: "Mise à jour continue",
    d: "Les offres évoluent. Lorsque les conditions changent de manière significative, le tableau est révisé pour rester fidèle au marché.",
  },
];

export default function AProposPage() {
  return (
    <>
      <PageEntete
        tag="À propos"
        titre="Qui sommes-nous"
        chapeau={`${siteConfig.name} est un guide comparatif indépendant dédié aux plateformes agréées en France. Notre objectif : rendre la comparaison lisible, juste et accessible en un coup d'œil.`}
      />

      <section className="bay py-12">
        <div className="grid gap-6 md:grid-cols-[1fr_1.1fr]">
          <div className="panel p-6 md:p-8">
            <h2 className="text-xl font-bold text-screen">Notre mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-dim">
              Comparer les plateformes de manière sérieuse demande du temps et de la méthode. {siteConfig.name}{" "}
              réunit dans un tableau unique toutes les plateformes régulées et les évalue avec les mêmes critères,
              pour que vous puissiez décider en connaissance de cause.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-dim">
              Nous ne prenons aucun dépôt, ne gérons aucune transaction et ne proposons aucune offre directe.
              Ce site est exclusivement un outil d&apos;information et de comparaison.
            </p>
          </div>
          <div className="panel p-6 md:p-8">
            <h3 className="text-base font-semibold text-screen">Nos engagements</h3>
            <ul className="mt-4 space-y-3">
              {ENGAGEMENTS.map((e) => (
                <li key={e.t} className="border-l-2 border-turf-400 pl-3">
                  <span className="text-sm font-semibold text-screen">{e.t}</span>
                  <p className="mt-0.5 text-xs leading-relaxed text-dim">{e.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bay pb-16">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-screen md:text-3xl">Notre méthode en quatre étapes</h2>
          <p className="mt-3 text-sm text-dim">De la sélection au classement — comment nous travaillons.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {METHODE.map((m) => (
            <div key={m.n} className="panel p-5">
              <span className="mono text-sm font-bold text-turf-300">{m.n}</span>
              <h3 className="mt-2 text-base font-semibold text-screen">{m.t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-dim">{m.d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
