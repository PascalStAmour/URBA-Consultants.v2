import Hero from '../assets/backgrounds/hero.png'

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
                <a className="inline-flex min-h-[50px] items-center justify-center border border-[#f4f3ed] bg-paper px-6 py-3.5 text-center text-sm font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-white" href="/expertises">
                    Découvrir nos expertises
                </a>
                <a className="inline-flex min-h-[50px] items-center justify-center border border-white/50 px-6 py-3.5 text-center text-sm font-semibold transition hover:bg-paper hover:text-forest" href="/contact">
                    Parlons de votre projet
                </a>
            </div>
        </div>
        <span className="absolute bottom-4 right-6 text-xs text-white/85 sm:right-8">Paysage illustratif · Laurentides</span>
    </section>
);

/**
 * 
 * @returns 
 */
const Accueil = () => (
    <main><Jumbotron /></main>
);

export default Accueil;

