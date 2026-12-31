import { Button } from '@headlessui/react';
import { NavLink } from "react-router";

/**
 * Section de la page Expertise. Héro de la page.
 * @returns 
 */
const Hero = () =>  (
    <section className="relative isolate overflow-hidden bg-forest text-paper">
        <div aria-hidden="true" className="absolute right-0 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[28rem] font-light leading-none text-white/5">+</div>
        <div className="mx-auto max-w-site px-6 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-sage-light">Nos expertises</p>
            <h1 id="expertises-titre" className="max-w-4xl text-5xl leading-none tracking-tight sm:text-6xl lg:text-7xl">De la vision<br /><span className="font-normal text-sage-pale">à laction.</span></h1>
            <div className="mt-8 max-w-3xl border-l border-sage/60 pl-5 sm:mt-10 sm:pl-7">
                <p className="max-w-xl text-lg leading-8 text-paper-light">Deux divisions complémentaires pour planifier, développer et encadrer l'aménagement des territoires.</p>
            </div>
        </div>
        <div aria-hidden="true" className="h-2 bg-sage/30">
            <div className="h-full w-1/3 bg-sage-light" />
        </div>
    </section>
);

/**
 * Section de la page Expertise. Affiche les deux services offerts par
 * l'entreprise. 
 * @returns 
 */
const ExpertiseDetails = () => (
    <section aria-label="Nos expertises" className="bg-paper px-6 py-20 text-ink sm:px-8 lg:py-24">
        <div className="mx-auto max-w-site">

            <article id="planification" className="grid gap-8 border-b border-line py-12 first:pt-0 md:grid-cols-2 md:gap-16">
            <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-muted">Division planification</p>
                <h2 className="text-4xl leading-tight tracking-tight text-forest sm:text-5xl">Planification et développement</h2>
            </div>
            <div>
                <p className="text-lg text-muted">Accompagner les projets privés et immobiliers en tenant compte du potentiel du terrain, des exigences municipales et du contexte d'aménagement.</p>
                    <ul className="my-6">
                    <li className="flex gap-3 border-t border-line py-3"><span className="font-bold text-sage" aria-hidden="true">+</span>Analyse du potentiel de développement et planification de projet</li>
                    <li className="flex gap-3 border-t border-line py-3"><span className="font-bold text-sage" aria-hidden="true">+</span>Plans d'aménagement d'ensemble (PAE)</li>
                    <li className="flex gap-3 border-t border-line py-3"><span className="font-bold text-sage" aria-hidden="true">+</span>Projets intégrés d'habitation (PIH)</li>
                    <li className="flex gap-3 border-t border-line py-3"><span className="font-bold text-sage" aria-hidden="true">+</span>Plans d'implantation et d'intégration architecturale (PIIA)</li>
                    <li className="flex gap-3 border-y border-line py-3"><span className="font-bold text-sage" aria-hidden="true">+</span>Demandes de changement de zonage, de dérogation mineure et de permis</li>
                </ul>
                <Button as={NavLink} to="/contact?type=developpement" className="inline-flex min-h-12 items-center justify-center bg-forest px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-forest-light">Discuter d'un projet</Button>
            </div>
            </article>

            <article id="municipal" className="grid gap-8 border-b border-line py-12 md:grid-cols-2 md:gap-16">
            <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-muted">Division municipale</p>
                <h2 className="text-4xl leading-tight tracking-tight text-forest sm:text-5xl">Urbanisme municipal</h2>
            </div>
            <div>
                <p className="text-lg text-muted">Soutenir les collectivités dans l'élaboration d'outils de planification et de réglementation adaptés à leur réalité, à leurs enjeux et à leur développement.</p>
                <ul className="my-6">
                    <li className="flex gap-3 border-t border-line py-3"><span className="font-bold text-sage" aria-hidden="true">+</span>Plans d'urbanisme et planification territoriale</li>
                    <li className="flex gap-3 border-t border-line py-3"><span className="font-bold text-sage" aria-hidden="true">+</span>Refonte et modification de règlements d'urbanisme</li>
                    <li className="flex gap-3 border-t border-line py-3"><span className="font-bold text-sage" aria-hidden="true">+</span>Programmes particuliers d'urbanisme (PPU)</li>
                    <li className="flex gap-3 border-t border-line py-3"><span className="font-bold text-sage" aria-hidden="true">+</span>Réglementation de zonage et PIIA</li>
                    <li className="flex gap-3 border-y border-line py-3"><span className="font-bold text-sage" aria-hidden="true">+</span>Accompagnement en aménagement et en développement</li>
                </ul>
                <Button as={NavLink} to="/contact?type=developpement" className="inline-flex min-h-12 items-center justify-center bg-forest px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-forest-light">Discuter d'un mandat municipal</Button>
            </div>
            </article>

            <div className="mt-16">
                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-muted">Notre approche proposée</p>
                <h2 className="text-4xl leading-tight tracking-tight text-forest sm:text-5xl">Une démarche structurée.</h2>
                <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-9">
                <article className="border-t border-sage pt-5"><h3 className="mb-3 text-2xl text-forest">Comprendre</h3><p className="text-muted">Examiner les besoins, le site et le cadre applicable.</p></article>
                <article className="border-t border-sage pt-5"><h3 className="mb-3 text-2xl text-forest">Planifier</h3><p className="text-muted">Définir des orientations et des solutions cohérentes.</p></article>
                <article className="border-t border-sage pt-5"><h3 className="mb-3 text-2xl text-forest">Accompagner</h3><p className="text-muted">Préparer les documents et soutenir les démarches nécessaires.</p></article>
                </div>
            </div>
        </div>
    </section>
);

/**
 * Page Expertise de l'application. Conteneur global de la page.
 * @returns 
 */
const Expertise = () => (
    <main className="flex flex-col">
        <Hero/>
        <ExpertiseDetails />
    </main>
);

export default Expertise;
