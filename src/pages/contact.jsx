import { useFormik } from 'formik';
import * as Yup from 'yup';

const FIELD_LABEL_CLASS = 'mb-2 block text-sm font-semibold text-ink';
const FIELD_CONTROL_CLASS = 'w-full border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/70 focus:border-forest focus:outline-none';
const FIELD_ERROR_CLASS = 'mt-1 block text-sm text-red-700';

/**
 * 
 * @returns 
 */
const mandateFromUrl = () => {
    if (typeof window === 'undefined') return '';
    const type = new URLSearchParams(window.location.search).get('type');
    return ['developpement', 'municipal'].includes(type) ? type : '';
};

/**
 * 
 * @returns 
 */
const contactSchema = Yup.object({
    nom: Yup.string()
        .trim()
        .required('Veuillez indiquer votre nom complet.'),
    email: Yup.string()
        .trim()
        .email('Veuillez entrer une adresse courriel valide.')
        .required('Veuillez indiquer votre courriel.'),
    org: Yup.string(),
    tel: Yup.string(),
    type: Yup.string(),
    lieu: Yup.string(),
    message: Yup.string()
        .trim()
        .required('Veuillez décrire votre projet.')
});

/**
 * 
 * @returns 
 */
const Contact = () => {

    const mandateLabels = {
        developpement: 'Planification et développement',
        municipal: 'Urbanisme municipal',
        autre: 'Autre demande',
    };

    /** 
     * Ouvre le logiciel de courriel avec les renseignements du formulaire préremplis. 
     * @returns
     */
    const handleContactSubmit = (values, { setStatus }) => {
        const subject = `Demande de contact — ${values.nom}`;
        const body = [
            `Nom complet : ${values.nom}`,
            `Courriel : ${values.email}`,
            `Organisation : ${values.org || 'Non précisée'}`,
            `Téléphone : ${values.tel || 'Non précisé'}`,
            `Type de mandat : ${mandateLabels[values.type] || values.type}`,
            `Localisation du projet : ${values.lieu || 'Non précisée'}`,
            '',
            'Description du projet :',
            values.message,
        ].join('\n');

        const mailtoUrl = `mailto:info@urbaplus.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailtoUrl;
        setStatus({ openedEmail: true });
    };

    const formik = useFormik({
        initialValues: {
            nom: '',
            email: '',
            org: '',
            tel: '',
            type: mandateFromUrl(),
            lieu: '',
            message: '',
            consent: false,
        },
        validationSchema: contactSchema,
        onSubmit: handleContactSubmit
    });

    const fieldError = (name) => {
        if (!formik.touched[name] || !formik.errors[name]) return null;
        return (<small className={FIELD_ERROR_CLASS} role="alert"> {formik.errors[name]} </small>);
    };

    return (
        <main id="main" tabIndex="-1" className="flex flex-col">

            <section aria-labelledby="equipe-titre" className="relative isolate overflow-hidden bg-forest text-paper">
                <div aria-hidden="true" className="absolute right-[0%] top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[28rem] font-light leading-none text-white/[.035]">+</div>
                <div className="mx-auto max-w-site px-6 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
                    <p className="mb-5 text-xs font-bold uppercase tracking-widest text-sage-light">Contact</p>
                    <h1 id="equipe-titre" className="max-w-4xl text-5xl leading-none tracking-tight sm:text-6xl lg:text-7xl">Donnons forme à vos ambitions.</h1>
                    <div className="mt-8 flex max-w-3xl flex-col gap-6 border-l border-sage/60 pl-5 sm:mt-10 sm:flex-row sm:items-end sm:justify-between sm:gap-12 sm:pl-7">
                        <p className="max-w-xl text-lg leading-8 text-paper-light">Vous souhaitez entreprendre un projet ou discuter d'un enjeu municipal? Présentez-nous vos besoins.</p>
                    </div>
                </div>
                <div aria-hidden="true" className="h-2 bg-sage/30">
                    <div className="h-full w-1/3 bg-sage-light" />
                </div>
            </section>

            <section className="bg-paper px-6 py-16 sm:px-8 sm:py-20 lg:py-24">
                <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">

                    <aside className="text-ink">
                        <p className="mb-4 text-xs font-bold uppercase tracking-[.16em] text-muted">URBA+ Consultants</p>
                        <h2 className="mb-9 text-4xl leading-tight tracking-tight text-forest sm:text-5xl">Au cœur des Laurentides.</h2>
                        <div className="space-y-7">
                            <div>
                                <h3 className="mb-2 text-xl font-semibold tracking-tight text-forest">Adresse</h3>
                                <p className="text-muted">3, rue Saint-Donat<br />Sainte-Agathe-des-Monts, Québec<br />J8C 1P4</p>
                                
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-semibold tracking-tight text-forest">Téléphone</h3>
                                <a className="text-forest underline decoration-sage underline-offset-4 hover:decoration-forest"href="tel:+18197741431">819 774-1431</a>
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-semibold tracking-tight text-forest">Courriel</h3>
                                <a className="text-forest underline decoration-sage underline-offset-4 hover:decoration-forest" href="mailto:info@urbaplus.com">info@urbaplus.com</a>
                            </div>
                            <div>
                                <h3 className="mb-2 text-xl font-semibold tracking-tight text-forest">Itinéraire</h3>
                                <a
                                    className="text-forest underline decoration-sage underline-offset-4 hover:decoration-forest"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    href="https://www.google.com/maps/search/?api=1&query=3+rue+Saint-Donat+Sainte-Agathe-des-Monts+Quebec"
                                >
                                    Voir sur la carte <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                        </div>
                    </aside>

                    <form 
                        onSubmit={formik.handleSubmit} 
                        noValidate 
                        className="border border-line bg-white p-6 sm:p-8 lg:p-10"
                    >
                        <h2 className="mb-2 text-3xl tracking-tight text-forest sm:text-4xl">Votre demande</h2>
                        <p className="mb-8 text-sm text-muted">Formulaire de démonstration. Aucun renseignement ne sera transmis ni enregistré.</p>
                        <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                            <div>
                                <label className={FIELD_LABEL_CLASS} htmlFor="nom">Nom complet *</label>
                                <input
                                    className={FIELD_CONTROL_CLASS}
                                    id="nom"
                                    name="nom"
                                    autoComplete="name"
                                    value={formik.values.nom}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    aria-invalid={Boolean(formik.touched.nom && formik.errors.nom)}
                                    placeholder="Votre nom"
                                />
                                {fieldError('nom')}
                            </div>
                            <div>
                                <label className={FIELD_LABEL_CLASS} htmlFor="email">Courriel *</label>
                                <input
                                    className={FIELD_CONTROL_CLASS}
                                    id="email"
                                    name="email"
                                    autoComplete="email"
                                    type="email"
                                    value={formik.values.email}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    aria-invalid={Boolean(formik.touched.email && formik.errors.email)}
                                    placeholder="nom@exemple.ca"
                                />
                                {fieldError('email')}
                            </div>
                            <div>
                                <label className={FIELD_LABEL_CLASS} htmlFor="org">Organisation</label>
                                <input
                                    className={FIELD_CONTROL_CLASS}
                                    id="org"
                                    name="org"
                                    autoComplete="organization"
                                    value={formik.values.org}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    placeholder="Entreprise ou municipalité"
                                />
                            </div>
                            <div>
                                <label className={FIELD_LABEL_CLASS} htmlFor="tel">Téléphone</label>
                                <input
                                    className={FIELD_CONTROL_CLASS}
                                    id="tel"
                                    name="tel"
                                    type="tel"
                                    autoComplete="tel"
                                    value={formik.values.tel}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    placeholder="819 000-0000"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className={FIELD_LABEL_CLASS} htmlFor="type">Type de mandat</label>
                                <select
                                    className={FIELD_CONTROL_CLASS}
                                    id="type"
                                    name="type"
                                    value={formik.values.type}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    aria-invalid={Boolean(formik.touched.type && formik.errors.type)}
                                >
                                    <option value="">Sélectionner un type de mandat</option>
                                    <option value="developpement">Planification et développement</option>
                                    <option value="municipal">Urbanisme municipal</option>
                                    <option value="autre">Autre demande</option>
                                </select>
                                {fieldError('type')}
                            </div>
                            <div className="sm:col-span-2">
                                <label className={FIELD_LABEL_CLASS} htmlFor="lieu">Localisation du projet </label>
                                <input
                                    className={FIELD_CONTROL_CLASS}
                                    id="lieu"
                                    name="lieu"
                                    value={formik.values.lieu}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    placeholder="Municipalité ou secteur"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className={FIELD_LABEL_CLASS} htmlFor="message">Description du projet *</label>
                                <textarea
                                    className={`${FIELD_CONTROL_CLASS} min-h-36 resize-y`}
                                    id="message"
                                    name="message"
                                    value={formik.values.message}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    aria-invalid={Boolean(formik.touched.message && formik.errors.message)}
                                    placeholder="Contexte, objectifs et besoins..."
                                />
                                {fieldError('message')}
                            </div>
                        </div>
                        <button type="submit" className="mt-6 inline-flex min-h-[50px] cursor-pointer items-center justify-center bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-light" > Envoyer</button>
                        {
                            formik.status?.submitted && (
                                <div className="mt-5 border-l-4 border-forest bg-paper p-4 text-sm text-forest">Votre demande de démonstration a bien été validée. Aucun courriel ni document n'a été transmis.</div>
                            )
                        }
                    </form>
                    
                </div>
            </section>
        </main>
    );
};

export default Contact;
