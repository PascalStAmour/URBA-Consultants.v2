import { useState } from 'react';

/**
 * Section de la page Expertise. Héro de la page.
 * @returns 
 */
const Hero = () => (
    <section aria-labelledby="realisations-titre" className="relative isolate overflow-hidden bg-forest text-paper">
        <div aria-hidden="true" className="absolute right-0 top-1/2 -z-10 -translate-y-1/2 select-none font-serif text-9xl font-light leading-none text-white/5">+</div>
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

/**
 * Section de portfolio qui présente les images trouvées dans le dossier.
 * @returns 
 */
const RealisationsSection = () => {

    // Détermine quelle catégorie de projets est affiché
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
            </div>
        </div>
    </section>
    );
};

/**
 * Cartes alimentées automatiquement par les fichiers du dossier du portfolio.
 * @returns 
 */
const PortfolioGallery = ({ images }) => (
    <PortfolioGalleryContent images={images} />
);

/**
 * Affiche neuf visuels ou la galerie complète selon l’état du bouton.
 * @returns 
 */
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
                    })
                }
                { images.length === 0 && (<p className="text-muted">Aucun visuel de portfolio n’a été trouvé.</p>) }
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

/**
 * Page des réalisations, composée du hero et du portfolio.
 * @returns 
 */
const Realisations = () => (
    <main className="flex flex-col">
    <Hero />
    <RealisationsSection />
    </main>
);

export default Realisations;
