/** Hero de la page des réalisations, dans le langage visuel de la page équipe. */
const Realisations = () => (
  <main className="flex flex-col">
    <section aria-labelledby="realisations-titre" className="relative isolate overflow-hidden bg-forest text-paper">
     <div aria-hidden="true" className="absolute right-[0%] top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[28rem] font-light leading-none text-white/[.035]">+</div>
      <div className="mx-auto max-w-site px-6 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-sage-light">Portfolio</p>
        <h1 id="realisations-titre" className="max-w-4xl text-5xl leading-[.98] tracking-[-.055em] sm:text-6xl lg:text-7xl">Nos mandats<br /><span className="font-normal text-sage-pale">documentés.</span></h1>
        <div className="mt-8 max-w-3xl border-l border-sage/60 pl-5 sm:mt-10 sm:pl-7">
          <p className="max-w-xl text-lg leading-8 text-paper-light">Découvrez une sélection de dossiers d’urbanisme confirmés par des documents municipaux publics.</p>
        </div>
      </div>
      <div aria-hidden="true" className="h-2 bg-sage/30"><div className="h-full w-1/3 bg-sage-light" /></div>
    </section>
  </main>
);

export default Realisations