"use client";

import { useState } from "react";

export function FormulaireContact() {
  const [envoye, setEnvoye] = useState(false);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setChargement(true);
    setErreur("");

    const form = e.currentTarget;
    const nom = (form.elements.namedItem("nom") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom, email, message }),
      });
      if (res.ok) {
        setEnvoye(true);
      } else {
        setErreur("Une erreur est survenue. Écrivez-nous à contact@topcoteguide.com.");
      }
    } catch {
      setErreur("Impossible d'envoyer. Écrivez-nous à contact@topcoteguide.com.");
    } finally {
      setChargement(false);
    }
  }

  if (envoye) {
    return (
      <div className="panel p-8 text-center">
        <h2 className="text-xl font-bold text-screen">Message reçu ✓</h2>
        <p className="mt-2 text-sm text-dim">Merci. Nous vous répondrons sous deux jours ouvrés.</p>
      </div>
    );
  }

  const champ = "chip bg-deck-950 px-4 py-3 text-screen outline-none focus:border-turf-400 w-full";

  return (
    <form onSubmit={handleSubmit} className="panel p-6 md:p-8" noValidate>
      <div className="grid gap-4">
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium text-screen">Nom</span>
          <input name="nom" required className={champ} placeholder="Camille Durand" />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium text-screen">E-mail</span>
          <input name="email" type="email" required className={champ} placeholder="vous@exemple.com" />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium text-screen">Message</span>
          <textarea name="message" required rows={5} className={champ} placeholder="Comment pouvons-nous aider ?" />
        </label>
        {erreur && (
          <p className="rounded border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {erreur}
          </p>
        )}
        <button
          type="submit"
          disabled={chargement}
          className="mono mt-1 rounded bg-turf-400 px-6 py-3 text-sm font-bold text-deck-950 transition hover:bg-turf-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {chargement ? "Envoi en cours…" : "Envoyer le message"}
        </button>
      </div>
    </form>
  );
}
