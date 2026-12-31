import { useState } from 'react';

const mandateFromUrl = () => {
  if (typeof window === 'undefined') return '';
  const type = new URLSearchParams(window.location.search).get('type');
  return ['developpement', 'municipal'].includes(type) ? type : '';
};

/** Page de contact URBA+ et formulaire de démonstration sans envoi. */
const Contact = () => {
  const [mandate, setMandate] = useState(mandateFromUrl);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitted(true);
  };

  return (
    <main id="main" tabIndex="-1" className="flex flex-col">
      <section className="relative overflow-hidden bg-forest px-6 py-16 text-paper sm:px-8 sm:py-20">
        <span aria-hidden="true" className="pointer-events-none absolute -right-4 -top-24 text-[22rem] font-extralight leading-none text-white/[.03] sm:-right-3 sm:-top-48 sm:text-[38rem]">+</span>
        <div className="relative mx-auto max-w-site">
          <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-sage">Contact</p>
          <h1 className="max-w-[900px] text-5xl leading-[1.02] tracking-[-.06em] sm:text-6xl lg:text-[5.5rem]">Donnons forme à vos ambitions.</h1>
          <p className="mt-6 max-w-[670px] text-lg text-paper-light sm:text-xl">Vous souhaitez entreprendre un projet ou discuter d'un enjeu municipal? Présentez-nous vos besoins.</p>
        </div>
      </section>

      <section className="bg-paper px-6 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <aside className="text-ink">
            <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-muted">URBA+ Consultants</p>
            <h2 className="mb-9 text-4xl leading-tight tracking-tight text-forest sm:text-5xl">Au cœur des Laurentides.</h2>
            <div className="space-y-7">
              <div><h3 className="mb-2 text-xl font-semibold tracking-tight text-forest">Adresse</h3><p className="text-muted">3, rue Saint-Donat<br />Sainte-Agathe-des-Monts, Québec</p></div>
              <div><h3 className="mb-2 text-xl font-semibold tracking-tight text-forest">Téléphone</h3><a className="text-forest underline decoration-sage underline-offset-4 hover:decoration-forest" href="tel:+18197741431">819 774-1431</a></div>
              <div><h3 className="mb-2 text-xl font-semibold tracking-tight text-forest">Courriel</h3><a className="text-forest underline decoration-sage underline-offset-4 hover:decoration-forest" href="mailto:info@urbaplus.com">info@urbaplus.com</a></div>
              <div><h3 className="mb-2 text-xl font-semibold tracking-tight text-forest">Itinéraire</h3><a className="text-forest underline decoration-sage underline-offset-4 hover:decoration-forest" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=3+rue+Saint-Donat+Sainte-Agathe-des-Monts+Quebec">Voir sur la carte <span aria-hidden="true">↗</span></a></div>
            </div>
          </aside>

          <form onSubmit={handleSubmit} className="border border-line bg-white p-6 sm:p-8 lg:p-10">
            <h2 className="mb-2 text-3xl tracking-tight text-forest sm:text-4xl">Votre demande</h2>
            <p className="mb-8 text-sm text-muted">Formulaire de démonstration. Aucun renseignement ne sera transmis ni enregistré.</p>
            <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
              <div><label className="mb-2 block text-sm font-semibold text-ink" htmlFor="nom">Nom complet *</label><input className="w-full border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none" id="nom" name="nom" autoComplete="name" required placeholder="Votre nom" /></div>
              <div><label className="mb-2 block text-sm font-semibold text-ink" htmlFor="email">Courriel *</label><input className="w-full border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none" id="email" name="email" autoComplete="email" type="email" required placeholder="nom@exemple.ca" /></div>
              <div><label className="mb-2 block text-sm font-semibold text-ink" htmlFor="org">Organisation</label><input className="w-full border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none" id="org" name="org" autoComplete="organization" placeholder="Entreprise ou municipalité" /></div>
              <div><label className="mb-2 block text-sm font-semibold text-ink" htmlFor="tel">Téléphone</label><input className="w-full border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none" id="tel" name="tel" type="tel" autoComplete="tel" placeholder="819 000-0000" /></div>
              <div className="sm:col-span-2"><label className="mb-2 block text-sm font-semibold text-ink" htmlFor="type">Type de mandat *</label><select className="w-full border border-line bg-paper px-4 py-3 text-ink focus:border-forest focus:outline-none" id="type" name="type" required value={mandate} onChange={(event) => setMandate(event.target.value)}><option value="">Sélectionner un type de mandat</option><option value="developpement">Planification et développement</option><option value="municipal">Urbanisme municipal</option><option value="autre">Autre demande</option></select></div>
              <div className="sm:col-span-2"><label className="mb-2 block text-sm font-semibold text-ink" htmlFor="lieu">Localisation du projet</label><input className="w-full border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none" id="lieu" name="lieu" placeholder="Municipalité ou secteur" /></div>
              <div className="sm:col-span-2"><label className="mb-2 block text-sm font-semibold text-ink" htmlFor="message">Description du projet *</label><textarea className="min-h-36 w-full resize-y border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none" id="message" name="message" required placeholder="Contexte, objectifs et besoins..." /></div>
              <div className="sm:col-span-2"><label className="mb-2 block text-sm font-semibold text-ink" htmlFor="document">Document de référence (facultatif)</label><input className="block w-full border border-line bg-paper px-3 py-2 text-sm text-muted file:mr-4 file:border-0 file:bg-forest file:px-4 file:py-2 file:font-semibold file:text-white" id="document" name="document" type="file" accept=".pdf,.jpg,.jpeg,.png,.docx" /><small className="mt-2 block text-xs text-muted">Fichier sélectionné localement, sans téléversement.</small></div>
            </div>
            <label className="mt-7 flex items-start gap-3 text-sm text-muted"><input className="mt-1 accent-forest" type="checkbox" required /><span>Je comprends qu'il s'agit d'une démonstration sans envoi réel.</span></label>
            <button type="submit" className="mt-6 inline-flex min-h-[50px] items-center justify-center bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-light">Simuler l'envoi</button>
            {submitted && <div className="mt-5 border-l-4 border-forest bg-paper p-4 text-sm text-forest" role="status">Votre demande de démonstration a bien été validée. Aucun courriel ni document n'a été transmis.</div>}
          </form>
        </div>
      </section>
    </main>
  );
};

export default Contact;
