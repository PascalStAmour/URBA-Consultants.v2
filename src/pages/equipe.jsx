const professionnels = [
  { initials: 'LL', name: 'Luc Légaré', role: 'Urbaniste principal', tone: 'bg-[#dce3d7]' },
  { initials: 'AL', name: 'Alexandre Labelle', role: 'Urbaniste · Chargé de projet', tone: 'bg-[#e8dfd2]' },
  { initials: 'ML', name: 'Marie-Ève Légaré', role: 'Chargée de projet', tone: 'bg-[#d8e1df]' },
  { initials: 'MP', name: 'Maï-Li Paquet', role: 'Chargée de projet', tone: 'bg-[#e6e2d3]' },
  { initials: 'NV', name: 'Nathan Voyer', role: 'Chargé de projet', tone: 'bg-[#dce3d7]' },
  { initials: '+', name: 'Joignez-vous à nous', role: 'Analyse · Technicien(ne) en urbanisme', tone: 'bg-forest text-white' },
  { initials: 'JG', name: 'Johanne Gagnon', role: 'Technicienne en urbanisme · Dessin technique', tone: 'bg-[#e8dfd2]' },
  { initials: 'JP', name: 'Jessica Prévost', role: 'Technicienne en urbanisme · Dessin technique', tone: 'bg-[#d8e1df]' },
];

const soutien = [
  { initials: 'SR', name: 'Sophie Roy', role: 'Technicienne comptable' },
  { initials: 'AJ', name: 'Amélie Jobin', role: 'Adjointe administrative' },
  { initials: 'PS', name: 'Pascal St-Amour', role: 'Développeur web' },
];

const Portrait = ({ initials }) => (
  <div aria-hidden="true" className="grid aspect-[4/3] place-items-center overflow-hidden bg-sage-pale">
    <span className="font-serif text-6xl tracking-[-.08em] text-forest/75 sm:text-7xl">{initials}</span>
  </div>
);

const MemberCard = ({ person }) => (
  <article className="group min-w-0">
    <div className="overflow-hidden border border-line bg-white p-2 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
      <Portrait initials={person.initials} />
    </div>
    <div className="pt-4">
      <h3 className="text-2xl font-medium tracking-[-.035em] text-forest">{person.name}</h3>
      <p className="mt-1.5 text-sm leading-6 text-muted">{person.role}</p>
    </div>
  </article>
);

/** Page équipe URBA+ Consultants. */
const Equipe = () => (
  <main className="flex flex-col">
    <section aria-labelledby="equipe-titre" className="relative isolate overflow-hidden bg-forest text-paper">
      <div aria-hidden="true" className="absolute left-[62%] top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[28rem] font-light leading-none text-white/[.035]">+</div>
      <div className="mx-auto max-w-site px-6 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
        <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-sage-light">Notre équipe</p>
        <h1 id="equipe-titre" className="max-w-4xl text-5xl leading-[.98] tracking-[-.055em] sm:text-6xl lg:text-7xl">L’urbanisme,<br /><span className="font-normal text-sage-pale">une expertise humaine.</span></h1>
        <div className="mt-8 flex max-w-3xl flex-col gap-6 border-l border-sage/60 pl-5 sm:mt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-12 sm:pl-7">
          <p className="max-w-xl text-lg leading-8 text-paper-light">Une équipe pluridisciplinaire et un réseau de collaborateurs pour imaginer des démarches de planification adaptées à chaque territoire.</p>
          <a href="#professionnels" className="w-fit shrink-0 border-b border-sage-light pb-1 text-sm font-semibold text-white transition hover:border-white">Rencontrer l’équipe <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div aria-hidden="true" className="h-2 bg-sage/30"><div className="h-full w-1/3 bg-sage-light" /></div>
    </section>

    <section id="professionnels" aria-labelledby="professionnels-titre" className="bg-paper px-6 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-site">
        <div className="mb-10 grid gap-5 border-b border-line pb-8 sm:grid-cols-[1fr_auto] sm:items-end lg:mb-12">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[.16em] text-muted">Nos professionnels</p>
            <h2 id="professionnels-titre" className="max-w-2xl text-4xl leading-tight tracking-[-.045em] text-forest sm:text-5xl">Des compétences complémentaires.</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-muted">Urbanisme, gestion de projet, dessin technique et soutien administratif.</p>
        </div>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-12">
          {professionnels.map((person) => <MemberCard key={person.name} person={person} />)}
        </div>
        <div className="mb-7 mt-16 border-t border-line pt-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-muted">Équipe de soutien</p>
          <h2 id="soutien-titre" className="text-3xl tracking-[-.04em] text-forest sm:text-4xl">Soutien technique et administratif</h2>
        </div>
        <div aria-labelledby="soutien-titre" className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-12">
          {soutien.map((person) => <MemberCard key={person.name} person={person} />)}
        </div>
      </div>
    </section>
  </main>
);

export default Equipe;
