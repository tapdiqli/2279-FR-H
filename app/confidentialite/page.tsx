import type { Metadata } from "next";
import { PageEntete } from "@/widgets/PageEntete";
import { siteConfig } from "@/services/config";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: "Comment TopCoteGuide traite les données et respecte votre vie privée.",
  alternates: { canonical: "/confidentialite" },
};

const CLAUSES = [
  { h: "Données collectées", p: `${siteConfig.name} ne collecte que des statistiques limitées et standard, nécessaires pour comprendre et améliorer le site. Nous ne vendons pas de données personnelles.` },
  { h: "Cookies", p: "Nous utilisons des cookies et technologies similaires à des fins de mesure d'audience et de préférences de base. Vous pouvez les gérer via votre navigateur." },
  { h: "Tiers", p: "Lorsque vous suivez un lien vers une plateforme, sa propre politique de confidentialité s'applique. Nous vous invitons à la consulter." },
  { h: "Vos droits", p: "Conformément au RGPD, vous disposez de droits sur vos données personnelles, dont l'accès et l'effacement. Contactez-nous pour toute demande." },
];

export default function ConfidentialitePage() {
  return (
    <>
      <PageEntete tag="Légal" titre="Politique de confidentialité" chapeau="Comment nous traitons les informations lorsque vous utilisez le site." />
      <section className="bay pb-16">
        <div className="panel mx-auto max-w-3xl divide-y divide-[color:var(--color-panel-line)] p-6 md:p-8">
          {CLAUSES.map((c) => (
            <div key={c.h} className="py-5 first:pt-0 last:pb-0">
              <h2 className="text-base font-semibold text-screen">{c.h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-dim">{c.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
