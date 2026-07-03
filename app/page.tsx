import type { Metadata } from "next";
import { getTableau } from "@/services/flux";
import { siteConfig } from "@/services/config";
import { CoteHero } from "@/widgets/CoteHero";
import { TableauCotes } from "@/widgets/TableauCotes";
import { Indicateurs, BandeauJeu, ModuleFaq, ModuleAtouts, CadreEditorial, FAQ_ITEMS } from "@/widgets/modules";

export async function generateMetadata(): Promise<Metadata> {
  const { pageTitle } = await getTableau();
  return { title: pageTitle, alternates: { canonical: "/" } };
}

export default async function AccueilPage() {
  const { headText, headParagraph, operateursBureau, operateursMobile } = await getTableau();

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <CoteHero headText={headText} headParagraph={headParagraph} />

      <section id="tableau" className="bay py-8">
        <div className="mb-5 hidden md:flex items-end justify-between">
          <h2 className="text-2xl font-bold text-screen md:text-3xl">Classement du jour</h2>
          <span className="mono hidden text-xs text-dim sm:block">Trié du meilleur au dernier</span>
        </div>
        <TableauCotes operateursBureau={operateursBureau} operateursMobile={operateursMobile} />
        <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-dim">
          Les offres sont soumises aux conditions générales de chaque plateforme. Interdit aux mineurs. Utilisez les plateformes de manière responsable.
        </p>
        <p className="mx-auto mt-2 max-w-2xl text-center text-xs leading-relaxed text-dim/70 italic">
          Liens affiliés — nous percevons une commission si vous visitez un partenaire. Cela n&apos;influe jamais sur notre classement ou nos notes.
        </p>
      </section>

      <BandeauJeu />
      <ModuleAtouts />
      <Indicateurs />
      <ModuleFaq />
      <CadreEditorial />

      <section className="bay pb-16">
        <div className="panel mx-auto max-w-3xl space-y-4 p-6 md:p-8">
          <h2 className="text-xl font-bold text-screen">Bien comparer les plateformes en France</h2>
          <p className="text-sm leading-relaxed text-dim">
            {siteConfig.name} rassemble les plateformes agréées dans un tableau de bord unique et les évalue avec
            les mêmes indicateurs, afin que la comparaison soit juste et lisible d&apos;un coup d&apos;œil.
          </p>
          <p className="text-sm leading-relaxed text-dim">
            Toutes les plateformes présentées disposent d&apos;un agrément réglementaire, gage d&apos;un environnement
            encadré. Avant toute offre de bienvenue, lisez attentivement les conditions générales sur le site de
            la plateforme.
          </p>
          <p className="text-sm leading-relaxed text-dim">
            Enfin, l&apos;activité doit rester un plaisir. Fixez des limites, faites des pauses et sollicitez de
            l&apos;aide dès qu&apos;elle cesse d&apos;être un divertissement.
          </p>
        </div>
      </section>
    </>
  );
}
