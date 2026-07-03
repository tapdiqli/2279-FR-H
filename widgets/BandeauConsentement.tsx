"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CLE = "tcg_consent";

export function BandeauConsentement() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(CLE)) setVisible(true);
    } catch {
      /* incognito / privacy mode — silently skip */
    }
  }, []);

  function accepter() {
    try { localStorage.setItem(CLE, "accepted"); } catch {}
    setVisible(false);
  }

  function refuser() {
    try { localStorage.setItem(CLE, "declined"); } catch {}
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Préférences de cookies"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[color:var(--color-panel-line)] bg-deck-900/95 backdrop-blur-md"
    >
      <div className="bay flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm text-dim leading-relaxed">
          Nous utilisons des cookies fonctionnels et des mesures d&apos;audience pour améliorer le
          service. Aucune donnée personnelle n&apos;est vendue à des tiers. Consultez notre{" "}
          <Link href="/confidentialite" className="underline underline-offset-2 text-turf-300 hover:text-turf-200 transition">
            politique de confidentialité
          </Link>
          .
        </p>
        <div className="flex shrink-0 items-center gap-3">
          <button
            onClick={refuser}
            className="chip px-4 py-2 text-sm text-dim hover:text-screen transition"
          >
            Refuser
          </button>
          <button
            onClick={accepter}
            className="mono rounded bg-turf-400 px-5 py-2.5 text-sm font-bold text-deck-950 transition hover:bg-turf-300"
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
