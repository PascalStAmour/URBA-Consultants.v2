import { useState } from 'react';

const mandatsMunicipaux = [
    { ville: 'Arundel', mandats: ['Modification réglementaire ponctuelle'] },
    { ville: 'Blue Sea', mandats: ['Refonte réglementaire'] },
    { ville: 'Bouchette', mandats: ['Refonte réglementaire'] },
    { ville: 'Cayamant', mandats: ['Refonte réglementaire'] },
    { ville: 'Denholm', mandats: ['Refonte réglementaire'] },
    { ville: 'Déléage', mandats: ['Refonte réglementaire'] },
    { ville: 'Kazabazua', mandats: ['Refonte réglementaire'] },
    { ville: 'Messines', mandats: ['Refonte réglementaire'] },
    { ville: 'Montcerf-Lytton', mandats: ['Refonte réglementaire'] },
    { ville: 'Duhamel', mandats: ['Inspection à distance', 'Émission de permis à distance'] },
    { ville: 'Notre-Dame-de-la-Paix', mandats: ['Émission de permis à distance'] },
    { ville: 'Val-des-Lacs', mandats: ['Modification réglementaire ponctuelle'] },
    { ville: 'Boileau', mandats: ['Inspection à distance', 'Modification réglementaire ponctuelle', 'Refonte réglementaire'] },
    { ville: 'Val-Morin', mandats: ['Refonte réglementaire'] },
    { ville: 'Namur', mandats: ['Refonte réglementaire'] },
];

/** Hero de la page des réalisations. */
const Hero = () => (
    <section aria-labelledby="equipe-titre" className="relative isolate overflow-hidden bg-forest text-paper">
        <div aria-hidden="true" className="absolute right-[0%] top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[28rem] font-light leading-none text-white/[.035]">+</div>
        <div className="mx-auto max-w-site px-6 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-sage-light">Portfolio</p>
            <h1 id="equipe-titre" className="max-w-4xl text-5xl leading-none tracking-tight sm:text-6xl lg:text-7xl">Nos mandats<br /><span className="font-normal text-sage-pale">documentés.</span></h1>
            <div className="mt-8 flex max-w-3xl flex-col gap-6 border-l border-sage/60 pl-5 sm:mt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-12 sm:pl-7">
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
                        <p className="max-w-lg leading-relaxed text-muted">Plans et visuels issus du porte-folio original et des dossiers fournis par URBA+ Consultants.</p>
                    </div>
                    <PortfolioGallery images={
                        Object.keys(import.meta.glob('../assets/portfolio/*.jpg'))
                        .map((path) => path.split('/').pop().replace(/\.jpg$/i, ''))
                        .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
                        } 
                    />
                </div>
                <div
                    id="panel-municipal"
                    role="tabpanel"
                    aria-labelledby="tab-municipal"
                    hidden={categorieActive !== 'municipal'}
                >
                    <p className="max-w-lg leading-relaxed text-muted">Liste des municipalités et des mandats réalisés.</p>
                    <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {[...mandatsMunicipaux].sort((a, b) => a.ville.localeCompare(b.ville, 'fr-CA')).map((mandat) => (
                            <article key={mandat.ville} className="flex min-w-0 flex-col border border-line bg-white">
                                <div className="relative flex min-h-40 items-center justify-center overflow-hidden bg-forest px-5 py-6 text-paper">
                                    <div aria-hidden="true" className="absolute inset-[-40px] rotate-[-18deg] opacity-25" style={{ backgroundImage: 'repeating-linear-gradient(90deg,transparent 0 31px,currentColor 31px 32px),repeating-linear-gradient(0deg,transparent 0 43px,currentColor 43px 44px)' }} />
                                    <div className="relative w-[66%] bg-paper px-4 py-5 shadow-[8px_8px_0_#142b2330] sm:px-8">
                                        <p className="text-xs uppercase tracking-widest text-forest">Urbanisme</p>
                                        <h3 className="mt-3 text-2xl text-forest">{mandat.ville}</h3>
                                        <span aria-hidden="true" className="mt-3 block h-px bg-forest/25" />
                                        <span aria-hidden="true" className="mt-2 block h-px bg-forest/25" />
                                    </div>
                                </div>
                                <div className="flex flex-1 flex-col items-start p-4 sm:p-5">
                                    <p className="text-xs font-bold uppercase tracking-widest text-sage">Mandats réalisés</p>
                                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted">
                                        {mandat.mandats.map((nom) => <li key={nom}>{nom}</li>)}
                                    </ul>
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
