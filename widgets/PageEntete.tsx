export function PageEntete({ tag, titre, chapeau }: { tag: string; titre: string; chapeau: string }) {
  return (
    <section className="border-b border-[color:var(--color-panel-line)]">
      <div className="bay py-10 md:py-14">
        <span className="mono chip inline-flex px-3 py-1 text-[11px] uppercase tracking-wider text-turf-300">{tag}</span>
        <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-screen md:text-4xl">{titre}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-dim md:text-base">{chapeau}</p>
      </div>
    </section>
  );
}
