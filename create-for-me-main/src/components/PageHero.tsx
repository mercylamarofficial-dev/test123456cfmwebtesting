export function PageHero({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <section className="relative bg-ink text-background pt-20 pb-20">
      <div className="container-page">
        <div className="text-xs tracking-[0.2em] uppercase text-white/60">({kicker})</div>
        <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.02] max-w-4xl font-bold">
          {title}
        </h1>
        {sub && <p className="mt-6 max-w-2xl text-white/70">{sub}</p>}
      </div>
      <div className="absolute inset-x-0 -bottom-8 h-16 bg-background rounded-t-[2rem]" />
    </section>
  );
}
