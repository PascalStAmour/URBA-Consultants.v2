import { Button } from "@headlessui/react";
import { NavLink } from "react-router";

const Notfound = () => {
  return (
    <section className="relative isolate flex h-full flex-1 items-center overflow-hidden bg-forest px-6 py-12 font-sans text-paper md:py-16">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-1/2 -z-10 -translate-y-1/2 text-[min(56vw,720px)] font-extralight leading-none text-white/[0.03]"
      >
        +
      </span>

      <section className="mx-auto w-full max-w-2xl text-center">
        <p className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-sage-light">
          Erreur 404
        </p>

        <h1 className="text-5xl font-medium leading-tight tracking-tight sm:text-7xl">
          Cette page est
          <span className="block font-normal text-sage-light">introuvable.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-paper/80">
          Le lien a peut-être changé ou la page n’existe plus. Retrouvons
          ensemble le bon chemin.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            as={NavLink}
            to="/"
            className="inline-flex min-h-12 items-center justify-center border border-paper bg-paper px-6 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
          >
            Retour à l’accueil
          </Button>

          <Button
            as={NavLink}
            to="/contact"
            className="inline-flex min-h-12 items-center justify-center border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
          >
            Nous contacter
          </Button>
        </div>
      </section>
    </section>
  );
};

export default Notfound;
