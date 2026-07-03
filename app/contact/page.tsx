import type { Metadata } from "next";
import { PageEntete } from "@/widgets/PageEntete";
import { FormulaireContact } from "@/widgets/FormulaireContact";
import { siteConfig } from "@/services/config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez l'équipe de TopCoteGuide : questions, signalements ou retours éditoriaux bienvenus.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageEntete
        tag="Contact"
        titre="Nous contacter"
        chapeau="Une correction à signaler ou une question sur notre tableau ? Écrivez-nous, nous lisons chaque message."
      />
      <section className="bay grid gap-6 py-8 md:grid-cols-[1fr_1.1fr]">
        <div className="panel p-6 md:p-8">
          <h2 className="text-lg font-semibold text-screen">Par e-mail</h2>
          <p className="mt-2 text-sm text-dim">Contactez-nous directement à :</p>
          <p className="mono mt-1 font-semibold text-turf-300">contact@{siteConfig.domain}</p>
          <div className="my-6 h-px bg-[color:var(--color-panel-line)]" />
          <p className="text-sm text-dim">
            Nous répondons sous deux jours ouvrés. Pour toute question relative à l&apos;usage
            responsable, consultez notre{" "}
            <a href="/usage-responsable" className="underline underline-offset-2 text-turf-300 hover:text-turf-200 transition">
              page dédiée
            </a>
            .
          </p>
        </div>
        <FormulaireContact />
      </section>
    </>
  );
}
