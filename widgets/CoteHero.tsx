const BADGES = ["Plateforme régulée", "Analyses indépendantes", "Mis à jour en 2026", "Interdit aux -18 ans"];

const METRICS = [
  { k: "Plateformes suivies", v: "12+" },
  { k: "Indicateurs analysés", v: "04" },
  { k: "Dernière révision", v: "2026" },
];

export function CoteHero({ headText, headParagraph }: { headText: string; headParagraph: string }) {
  return (
    <section className="border-b border-[color:var(--color-panel-line)]">
      <div className="bay grid min-w-0 gap-6 py-8 md:grid-cols-[1.2fr_0.8fr] md:py-12">
        <div className="min-w-0">
          <span className="mono chip inline-flex items-center gap-2 px-3 py-1 text-[11px] uppercase tracking-wider text-turf-300">
            <span className="h-1.5 w-1.5 rounded-full bg-turf-400" /> Tableau de bord · Plateformes
          </span>
          <h1 className="mt-4 max-w-2xl text-balance text-3xl font-bold leading-[1.08] tracking-tight text-screen md:text-5xl">
            {headText}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-dim md:text-base">{headParagraph}</p>
          <div className="no-bars mt-6 flex max-w-full snap-x gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible">
            {BADGES.map((b) => (
              <span key={b} className="chip shrink-0 snap-start px-3 py-1.5 text-xs font-medium text-screen">
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className="hidden md:grid min-w-0 grid-cols-3 gap-3 self-start md:grid-cols-1">
          {METRICS.map((m) => (
            <div key={m.k} className="panel p-4">
              <p className="mono text-2xl font-bold text-turf-300">{m.v}</p>
              <p className="mt-1 text-[11px] uppercase tracking-wide text-dim">{m.k}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
