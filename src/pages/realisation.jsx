import { useState } from 'react';

const mandatsMunicipaux = [
    {
        ville: 'Boileau',
        categorie: 'Révisions réglementaires',
        titre: 'Plan d’urbanisme et réglementation',
        description: 'Mandat de refonte des règlements d’urbanisme confié en 2018, comprenant la caractérisation du territoire.',
        lien: 'https://vplus-documents.s3.ca-central-1.amazonaws.com/boileau/_publication/fichiers/20-130%20PLAN%20DURBANISME%20BOILEAU%20EN%20VIGUEUR%2029%20SEPTEMBRE%202025.pdf#page=7',
    },
    {
        ville: 'Namur',
        categorie: 'Planification municipale',
        titre: 'Nouveau plan d’urbanisme',
        description: 'Mandat attribué en 2018 pour la caractérisation du territoire et l’élaboration d’une vision stratégique.',
        lien: 'https://vplus-documents.s3.ca-central-1.amazonaws.com/namur/_publication/fichiers/011-FINAL_PLAN_URBANISME_NAMUR_30mai2021.pdf#page=7',
    },
    {
        ville: 'Denholm',
        categorie: 'Refonte réglementaire',
        titre: 'Caractérisation du territoire',
        description: 'Démarche de refonte des règlements d’urbanisme mandatée à l’automne 2018.',
        lien: 'https://www.denholm.ca/fichiersUpload/fichiers/20250305161310-plan-d-urbanisme-2025-02-25-copie-pour-la-seance-pleniere.pdf#page=7',
    },
];

/** Hero de la page des réalisations. */
const Hero = () => (
  <section aria-labelledby="realisations-titre" className="relative isolate overflow-hidden bg-forest text-paper">
    <div aria-hidden="true" className="absolute right-[0%] top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[28rem] font-light leading-none text-white/[.035]">+</div>
    <div className="mx-auto max-w-site px-6 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
      <p className="mb-5 text-xs font-bold uppercase tracking-widest text-sage-light">Portfolio</p>
      <h1 id="realisations-titre" className="max-w-4xl text-5xl leading-none tracking-tight sm:text-6xl lg:text-7xl">Nos mandats<br /><span className="font-normal text-sage-pale">documentés.</span></h1>
      <div className="mt-8 max-w-3xl border-l border-sage/60 pl-5 sm:mt-10 sm:pl-7">
        <p className="max-w-xl text-lg leading-8 text-paper-light">Découvrez les projets de planification et les visuels du portfolio URBA+.</p>
      </div>
    </div>
    <div aria-hidden="true" className="h-2 bg-sage/30">
      <div className="h-full w-1/3 bg-sage-light" />
    </div>
  </section>
);

/** Section de portfolio qui présente les images trouvées dans le dossier. */
const RealisationsSection = () => {
    const [categorieActive, setCategorieActive] = useState('developpement');

    return (
        <section aria-labelledby="mandats-titre" className="bg-paper px-6 py-20 sm:px-8 lg:py-24">
            <div className="mx-auto max-w-site">
                <div className="mb-10 grid gap-5 border-b border-line pb-8 sm:grid-cols-2 sm:items-end lg:mb-12">
                    <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted">Portfolio</p>
                        <h2 id="mandats-titre" className="max-w-2xl text-4xl leading-tight tracking-tight text-forest sm:text-5xl">Des projets ancrés dans leur territoire.</h2>
                    </div>
                    <p className="max-w-xs text-sm leading-6 text-muted">Parcourez les visuels de planification du portfolio URBA+.</p>
                </div>
                <div role="tablist" aria-label="Catégories de réalisations" className="mb-8 flex flex-wrap gap-3">
                    <button
                        id="tab-developpement"
                        type="button"
                        role="tab"
                        aria-selected={categorieActive === 'developpement'}
                        aria-controls="panel-developpement"
                        onClick={() => setCategorieActive('developpement')}
                        className={`border px-5 py-3 cursor-pointer text-sm font-semibold transition ${categorieActive === 'developpement' ? 'border-forest bg-forest text-white' : 'border-line text-forest hover:border-forest'}`}
                    >
                        Planification et développement
                    </button>
                    <button
                        id="tab-municipal"
                        type="button"
                        role="tab"
                        aria-selected={categorieActive === 'municipal'}
                        aria-controls="panel-municipal"
                        onClick={() => setCategorieActive('municipal')}
                        className={`border px-5 py-3 cursor-pointer text-sm font-semibold transition ${categorieActive === 'municipal' ? 'border-forest bg-forest text-white' : 'border-line text-forest hover:border-forest'}`}
                    >
                        Urbanisme municipal
                    </button>
                </div>
                <div
                    id="panel-developpement"
                    role="tabpanel"
                    aria-labelledby="tab-developpement"
                    hidden={categorieActive !== 'developpement'}
                >
                    <div className="mb-8">
                        <p className="max-w-lg leading-relaxed text-muted">Plans et visuels issus du porte-folio original et des dossiers fournis par URBA+ Consultants. Sélectionnez une image pour l’agrandir.</p>
                    </div>
                    <PortfolioGallery images={
                        Object.keys(import.meta.glob('../assets/portfolio/*.jpg'))
                        .map((path) => path.split('/').pop().replace(/\.jpg$/i, ''))
                        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
                        } 
                    />
                </div>
                <div
                    id="panel-municipal"
                    role="tabpanel"
                    aria-labelledby="tab-municipal"
                    hidden={categorieActive !== 'municipal'}
                >
                    <p className="max-w-lg leading-relaxed text-muted">Sélection non exhaustive des mandats documentés. Les couvertures des fiches ci-dessous sont illustratives.</p>
                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {mandatsMunicipaux.map((mandat) => (
                            <article key={mandat.ville} className="flex min-w-0 flex-col border border-line bg-white">
                                <div className="relative flex min-h-48 items-center justify-center overflow-hidden bg-forest px-6 py-8 text-paper">
                                    <div aria-hidden="true" className="absolute inset-[-40px] rotate-[-18deg] opacity-25" style={{ backgroundImage: 'repeating-linear-gradient(90deg,transparent 0 31px,currentColor 31px 32px),repeating-linear-gradient(0deg,transparent 0 43px,currentColor 43px 44px)' }} />
                                    <div className="relative w-[72%] bg-paper px-6 py-8 shadow-[8px_8px_0_#142b2330] sm:px-8">
                                        <p className="text-xs uppercase tracking-widest text-forest">Urbanisme</p>
                                        <h3 className="mt-4 text-3xl text-forest">{mandat.ville}</h3>
                                        <span aria-hidden="true" className="mt-3 block h-px bg-forest/25" />
                                        <span aria-hidden="true" className="mt-2 block h-px bg-forest/25" />
                                    </div>
                                </div>
                                <div className="flex flex-1 flex-col items-start p-6 sm:p-7">
                                    <p className="text-xs font-bold uppercase tracking-widest text-sage">{mandat.categorie}</p>
                                    <h3 className="my-3 text-3xl leading-tight text-forest">{mandat.titre}</h3>
                                    <p className="mb-6 text-base leading-7 text-muted">{mandat.description}</p>
                                    <a className="mt-auto font-bold text-forest underline underline-offset-4 focus-visible:outline-2" href={mandat.lien} target="_blank" rel="noopener noreferrer">
                                        Consulter le mandat <span aria-hidden="true">→</span>
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

/** Cartes alimentées automatiquement par les fichiers du dossier du portfolio. */
const PortfolioGallery = ({ images }) => (
    <PortfolioGalleryContent images={images} />
);

/** Affiche neuf visuels ou la galerie complète selon l’état du bouton. */
const PortfolioGalleryContent = ({ images }) => {
    const [galerieEtendue, setGalerieEtendue] = useState(false);
    const imagesAffichees = galerieEtendue ? images : images.slice(0, 9);

    return (
        <div>
            <div id="portfolio-gallery" className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {imagesAffichees.map((image, index) => {
                    const titre = /^\d+$/.test(image)
                        ? `Visuel ${index + 1}`
                        : image.replace(/[-_]+/g, ' ');

                    return (
                        <article key={image} className="group min-w-0 border border-white bg-white p-2">
                            <img
                                src={new URL(`../assets/portfolio/${image}.jpg`, import.meta.url).href}
                                alt={`Visuel de planification URBA+ : ${titre}`}
                                loading="lazy"
                                className="aspect-[4/3] w-full object-cover"
                            />
                        </article>
                    );
                })}
                {images.length === 0 && (
                    <p className="text-muted">Aucun visuel de portfolio n’a été trouvé.</p>
                )}
            </div>
            {images.length > 9 && (
                <button
                    type="button"
                    aria-expanded={galerieEtendue}
                    aria-controls="portfolio-gallery"
                    onClick={() => setGalerieEtendue((etendue) => !etendue)}
                    className="mt-8 cursor-pointer inline-flex min-h-12 items-center justify-center border border-forest px-6 py-3.5 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white"
                >
                    {galerieEtendue ? 'Réduire la galerie' : `Voir les ${images.length} visuels`}
                </button>
            )}
        </div>
    );
};

/** Page des réalisations, composée du hero et du portfolio. */
const Realisations = () => (
    <main className="flex flex-col">
        <Hero />
        <RealisationsSection />
    </main>
);

export default Realisations;
