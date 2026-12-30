import Logo from '../components/logo'

/**
 * Affiche le pied de page du site URBA+ Consultants. La 
 * navigation et les coordonnées.
 */
const Footer = () => (
    <footer className="bg-deep px-6 pb-6 pt-14 text-paper sm:px-8">
        <div className="mx-auto grid max-w-site gap-9 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-10">
            <div className="sm:col-span-2 lg:col-span-1">
                <a className="inline-flex flex-col leading-none text-white no-underline">
                    <span className="text-[34px] font-semibold tracking-[-.07em]">
                        URBA<span className="text-sage-light">+</span>
                    </span>
                    <span className="mt-1 text-[12px] font-semibold tracking-[.07em]">CONSULTANTS</span>
                </a>
                <p className="mt-3 text-sm">Voir la ville autrement.</p>
            </div>
            <nav aria-label="Explorer" className="flex flex-col items-start text-sm">
                <h2 className="mb-2 text-[15px] font-bold text-white">Explorer</h2>
                <a className="my-1 hover:underline" href="/expertises">Nos expertises</a>
                <a className="my-1 hover:underline" href="/realisations">Nos réalisations</a>
                <a className="my-1 hover:underline" href="/equipe">Notre équipe</a>
            </nav>
            <div className="flex flex-col items-start text-sm">
                <h2 className="mb-2 text-[15px] font-bold text-white">Nous joindre</h2>
                <a className="my-1 hover:underline" href="tel:+18197741431">819 774-1431</a>
                <a className="my-1 hover:underline" href="mailto:info@urbaplus.com">info@urbaplus.com</a>
                <p className="mt-2">3, rue Saint-Donat<br />Sainte-Agathe-des-Monts, QC</p>
            </div>
        </div>
        <div className="mx-auto mt-9 flex max-w-site flex-col gap-3 border-t border-white/15 pt-5 text-xs sm:flex-row sm:justify-between">
            <span>© URBA+ Consultants · Prototype de refonte</span>
            <a className="w-fit hover:underline" href="https://www.urbaplus.com/" target="_blank" rel="noopener noreferrer">Site actuel</a>
        </div>
    </footer>
);

export default Footer;
