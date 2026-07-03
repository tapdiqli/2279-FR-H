import Link from "next/link";
import Image from "next/image";
import { Enseigne } from "./Enseigne";
import { siteConfig, footerNav } from "@/services/config";

const ORGS = [
  { label: "Joueurs Info Service", href: "https://www.joueurs-info-service.fr" },
  { label: "ANJ", href: "https://anj.fr" },
  { label: "Addictions France", href: "https://addictions-france.org" },
  { label: "SOS Joueurs", href: "https://www.sosjoueurs.org" },
  { label: "GamCare", href: "https://www.gamcare.org.uk" },
];

const SIGNS = [
  { src: "/signs/anj.png", alt: "ANJ — Autorité Nationale des Jeux", href: "https://anj.fr" },
  { src: "/signs/joueurs-info.png", alt: "Joueurs Info Service", href: "https://www.joueurs-info-service.fr" },
  { src: "/signs/gamble-aware.png", alt: "BeGambleAware", href: "https://www.begambleaware.org" },
  { src: "/signs/gordon-moody.png", alt: "Gordon Moody", href: "https://gordonmoody.org.uk" },
  { src: "/signs/mediateur-jeux.png", alt: "Médiateur des jeux en ligne", href: "https://www.mediateur-jeux.fr" },
];

export function PiedDePage() {
  return (
    <footer className="mt-16 border-t border-[color:var(--color-panel-line)] bg-deck-900">
      <div className="bay grid min-w-0 gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">

        {/* Brand */}
        <div className="min-w-0">
          <Enseigne className="h-8 w-auto" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-dim">
            {siteConfig.tagline}. Analyses indépendantes des plateformes régulées en France, actualisées en 2026.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-dim/70">
            Site d&apos;information uniquement — aucune transaction ni dépôt n&apos;est traité ici.
            Certains liens sont rémunérés sans surcoût pour vous ; notre ligne éditoriale reste indépendante.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-dim">
            <span className="chip px-3 py-1">Interdit aux -18 ans</span>
            <span className="chip px-3 py-1">Agréé ANJ</span>
            <span className="chip px-3 py-1">Contenu informatif</span>
          </div>
        </div>

        {/* Navigation */}
        <nav>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-dim">Navigation</p>
          <div className="grid gap-2 text-sm">
            {footerNav.map((f) => (
              <Link key={f.href} href={f.href} className="text-dim transition hover:text-turf-300">
                {f.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Help & prevention */}
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-dim">Aide & prévention</p>
          <div className="grid gap-2 text-sm">
            {ORGS.map((o) => (
              <a
                key={o.href}
                href={o.href}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="text-dim transition hover:text-turf-300"
              >
                {o.label}
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-dim/70">
            Ligne d&apos;écoute gratuite :{" "}
            <span className="font-semibold text-dim">09 74 75 13 13</span>
          </p>
        </div>

      </div>

      {/* Regulatory signs */}
      <div className="border-t border-[color:var(--color-panel-line)]">
        <div className="bay flex flex-wrap items-center gap-5 py-6">
          {SIGNS.map((s) => (
            <Link
              key={s.src}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer nofollow"
              aria-label={s.alt}
              className="opacity-50 transition hover:opacity-90"
            >
              <Image
                src={s.src}
                alt={s.alt}
                width={80}
                height={32}
                className="h-8 w-auto object-contain"
              />
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[color:var(--color-panel-line)]">
        <div className="bay flex flex-col gap-2 py-5 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Tous droits réservés.</p>
          <p className="mono break-words">
            Une utilisation excessive comporte des risques : endettement, isolement, dépendance.
            Appelez le <span className="font-semibold">09 74 75 13 13</span> (appel non surtaxé).
          </p>
        </div>
      </div>
    </footer>
  );
}
