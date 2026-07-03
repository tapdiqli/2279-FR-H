"use client";

import Image from "next/image";
import type { Operateur } from "@/services/flux";
import { logoUrl } from "@/services/medias";
import { useSuivi, type Suivi } from "@/services/suivi";
import { Etoiles } from "./Etoiles";

interface Props {
  operateur: Operateur;
  rang: number;
  score: number;
  etoiles: number;
  points: string[];
}

/**
 * Builds the internal click-masking URL for a partner card.
 *
 * Output format matches the industry-standard pattern:
 *   /click/<opaque-id>?utm_campaign=<c>&v=2&decision=off&ssid=<s>&gclid=<g>&gad_campaignid=<gci>&gad_source=<gs>
 *
 * All params are always present (empty string when not set) so downstream
 * scripts and analytics tools can rely on a consistent param list.
 */
function buildHref(partnerPath: string, s: Suivi): string {
  // URLSearchParams encodes & sorts — we want a fixed order, so build manually
  const parts = [
    `utm_campaign=${encodeURIComponent(s.utmCampaign)}`,
    `v=2`,
    `decision=off`,
    `ssid=${encodeURIComponent(s.ssid)}`,
    `gclid=${encodeURIComponent(s.gclid)}`,
    `gad_campaignid=${encodeURIComponent(s.gadCampaignId)}`,
    `gad_source=${encodeURIComponent(s.gadSource)}`,
  ];
  return `${partnerPath}?${parts.join("&")}`;
}

export function OperateurCard({ operateur, rang, score, etoiles, points }: Props) {
  const suivi = useSuivi();
  const href = buildHref(`/click/${operateur.clickId}`, suivi);
  const logo = logoUrl(operateur.logo);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      aria-label={`${operateur.name} — ${operateur.bonusText}`}
      className="group relative block overflow-hidden panel transition hover:border-turf-400/60"
    >
      <span className="absolute left-0 top-0 z-10 mono flex items-center gap-1 bg-turf-400 px-2 py-0.5 text-[11px] font-bold text-deck-950">
        #{String(rang).padStart(2, "0")}
      </span>

      {/* Bureau */}
      <div className="hidden items-center gap-5 py-4 pl-14 pr-5 lg:flex">
        <div className="flex w-[180px] shrink-0 items-center justify-center">
          <Image src={logo} alt={`Logo ${operateur.name}`} width={180} height={90} unoptimized className="h-[90px] w-[180px] object-contain" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-base font-semibold leading-snug text-screen">{operateur.bonusText}</p>
          <p className="mono mt-0.5 text-xs text-dim">{operateur.name}</p>
        </div>
        <ul className="hidden w-[220px] shrink-0 space-y-1.5 xl:block">
          {points.slice(0, 3).map((p) => (
            <li key={p} className="flex items-center gap-2 text-xs text-dim">
              <span className="text-turf-400">▸</span>
              {p}
            </li>
          ))}
        </ul>
        <div className="flex w-[96px] shrink-0 flex-col items-center border-l border-[color:var(--color-panel-line)] pl-4">
          <span className="mono text-2xl font-bold leading-none text-turf-300">{score}%</span>
          <Etoiles valeur={etoiles} className="mt-1.5" />
        </div>
        <span className="mono inline-flex shrink-0 items-center justify-center rounded bg-turf-400 px-6 py-3 text-sm font-bold text-deck-950 transition group-hover:bg-turf-300">
          Voir l&apos;offre
        </span>
      </div>

      {/* Mobile */}
      <div className="flex flex-col gap-3 p-4 pt-8 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <Image src={logo} alt={`Logo ${operateur.name}`} width={170} height={80} unoptimized className="h-[80px] w-[170px] object-contain" />
          <div className="flex flex-col items-center">
            <span className="mono text-xl font-bold leading-none text-turf-300">{score}%</span>
            <Etoiles valeur={etoiles} className="mt-1" />
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold leading-snug text-screen">{operateur.bonusText}</p>
          <span className="mono mt-3 flex w-full items-center justify-center rounded bg-turf-400 px-4 py-3 text-sm font-bold text-deck-950">
            Voir l&apos;offre
          </span>
        </div>
      </div>
    </a>
  );
}
