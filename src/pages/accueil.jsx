import { NavLink } from 'react-router';
import { Button } from '@headlessui/react';
import Hero from '../assets/backgrounds/hero.png';
import Studio from '../assets/backgrounds/studio.png';

/**
 * Bannière de la page d'accueil affichant simplement un message de bienvenue 
 * ainsi qu'une image en arrière plan.
 * @returns 
 */
const Jumbotron = () => (
    <section className="relative isolate flex min-h-[600px] items-end overflow-hidden text-white sm:min-h-[660px]">
        <div
            className="absolute inset-0 -z-10 bg-cover bg-[center_52%]"
            style={{ backgroundImage: `linear-gradient(90deg,rgba(21,41,31,.86),rgba(22,44,37,.56) 40%,rgba(21,47,33,.12)),linear-gradient(0deg,rgba(12,32,24,.62),transparent 55%),url(${Hero})` }}
        />
        <div className="mx-auto w-full max-w-[1240px] px-6 py-24 sm:px-8 sm:pb-24">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.16em] text-sage-light">Urbanisme · Aménagement · Développement</p>
            <h1 id="accueil-titre" className="text-6xl leading-[.94] tracking-[-.065em] sm:text-7xl lg:text-[7.1rem]">
                Voir la ville
                <br />
                <span className="font-normal text-[#d2dfcb]">autrement.</span>
            </h1>
            <p className="mt-7 max-w-[530px] text-lg text-paper sm:text-xl">Des solutions d'urbanisme ancrées dans la réalité du territoire, au service des projets et des collectivités.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button
                    as={NavLink}
                    to="/expertise"
                    className="inline-flex min-h-[50px] items-center justify-center border border-[#f4f3ed] bg-paper px-6 py-3.5 text-center text-sm font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-white"
                >
                    Découvrir nos expertises
                </Button>
                <Button
                    as={NavLink}
                    to="/contact"
                    className="inline-flex min-h-[50px] items-center justify-center border border-white/50 px-6 py-3.5 text-center text-sm font-semibold transition hover:bg-paper hover:text-forest"
                >
                    Parlons de votre projet
                </Button>
            </div>
        </div>
        <span className="absolute bottom-4 right-6 text-xs text-white/85 sm:right-8">Paysage illustratif · Laurentides</span>
    </section>
);

/**
 * Présente l’approche et les deux divisions d’URBA+.
 * @returns 
 */
const Approche = () => (
    <section aria-labelledby="approche-titre" className="bg-paper px-6 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-site gap-8 md:grid-cols-2 md:items-end md:gap-16">
            <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-muted">Notre approche</p>
                <h2 id="approche-titre" className="text-4xl leading-tight tracking-tight text-forest sm:text-5xl"> Deux divisions.<br />Une vision commune.</h2>
            </div>
            <p className="text-lg text-muted">
                Comprendre les lieux, répondre aux enjeux d'aménagement et accompagner les projets. URBA+ réunit des expertises complémentaires pour les promoteurs, propriétaires et municipalités.
            </p>
        </div>
        <div className="mx-auto mt-10 grid max-w-site gap-5 md:grid-cols-2">
            <article className="flex flex-col items-start justify-between gap-8 border border-line bg-white p-7 sm:p-9">
                <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted">Planification et développement</p>
                    <h3 className="mt-5 text-3xl text-forest">Donner forme à vos projets.</h3>
                    <p className="mt-4 max-w-prose text-muted">Évaluer les possibilités d’un site, préparer les demandes et planifier un développement adapté à son milieu.</p>
                </div>
                <a className="border border-forest px-5 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white" href="/expertise#planification">
                    Explorer la division <span aria-hidden="true">→</span>
                </a>
            </article>
            <article className="flex flex-col items-start justify-between gap-8 border border-line bg-white p-7 sm:p-9">
                <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted">Urbanisme municipal</p>
                    <h3 className="mt-5 text-3xl text-forest">Façonner des collectivités durables.</h3>
                    <p className="mt-4 max-w-prose text-muted">Accompagner les municipalités dans leurs outils de planification, leurs règlements et leur vision territoriale.</p>
                </div>
                <a className="border border-forest px-5 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white" href="/expertise#municipal">
                    Explorer la division <span aria-hidden="true">→</span>
                </a>
            </article>
        </div>
    </section>  
);

/**
 * Section proximité
 * @returns 
 */  
const Proximite = () => (
    <section className="max-h-[470px] grid bg-forest text-paper md:grid-cols-2">
        <img
            src={Studio}
            className="h-72 w-full object-cover md:h-full md:min-h-[440px]"
        />
        <div className="flex flex-col items-start justify-center px-6 py-14 sm:px-10 lg:px-16">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-sage-light">
            Une expertise de proximité
        </p>
        <h2 className="max-w-xl text-4xl leading-tight tracking-tight sm:text-5xl">Le territoire au cœur de nos décisions.</h2>
        <p className="mt-5 max-w-prose text-paper-light">
            Basée dans les Laurentides, notre équipe intervient dans différentes municipalités du Québec et mobilise un réseau de spécialistes pour les enjeux complémentaires.
        </p>
        <NavLink
            to="/equipe"
            className="mt-7 inline-flex min-h-[50px] items-center border border-paper bg-paper px-6 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white"
        >
            Rencontrer l'équipe
        </NavLink>
        </div>
    </section>
);

/**
 * 
 * @returns 
 */
const Portfolio = () => (
    <section aria-labelledby="portfolio-titre" className="bg-paper px-6 py-20 sm:px-8 lg:py-24">
    <div className="mx-auto max-w-site">
        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-muted">Portfolio</p>
        <h2 id="portfolio-titre" className="mb-9 text-4xl leading-tight tracking-tight text-forest sm:text-5xl">
            Des mandats ancrés dans le réel.
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {['sp-01', 'sp-02', 'sp-03', 'sp-04', 'sp-05', 'sp-06'].map((image, index) => (
                <img
                    key={image}
                    src={new URL(`../assets/portfolio/${image}.jpg`, import.meta.url).href}
                    alt={`Réalisation URBA+ ${index + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                />
            ))}
        </div>
    </div>
    </section>
);

/**
 * 
 * @returns 
 */
const Accueil = () => (
    <main className="flex flex-col">
        <Jumbotron />
        <Approche />
        <Proximite/>
        <Portfolio/>
    </main>
);

export default Accueil;

