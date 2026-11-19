import { useId, useState, type ChangeEvent, type FormEvent } from "react";



export interface ContactFormValues {
    nom: string;
    email: string;
    typeEvenement: string;
    invites: string;
    date: string;
    lieu: string;
}

export interface ContactProps {
    label?: string;
    titleLines?: string[];
    description?: string;
    tagline?: string;
    formTitle?: string;
    eventTypes?: string[];
    onSubmit?: (values: ContactFormValues) => void | Promise<void>;
    className?: string;
}

const EMPTY: ContactFormValues = {
    nom: "",
    email: "",
    typeEvenement: "",
    invites: "",
    date: "",
    lieu: "",
};

const serif = "font-['Cormorant_Garamond',Cormorant,Garamond,Georgia,serif]";
const sans = "font-['Inter',-apple-system,'Segoe_UI',Roboto,sans-serif]";

const labelCls = `mb-2 block ${sans} text-[0.9rem] font-normal text-[#1A1B1A]`;
const fieldCls = `h-[2.9rem] w-full border border-[#E2DBCB] bg-white px-4 ${sans} text-[0.95rem] text-[#1A1B1A] placeholder:text-[#8A8A86] outline-none transition-colors focus:border-[#8A6D3B] focus-visible:ring-2 focus-visible:ring-[#8A6D3B]/30`;

export function Contact({
    label = "Votre prochain beau moment",
    titleLines = ["Et si nous imaginions", "votre réception ?"],
    description = "Parlez-nous de votre événement. Nous donnerons vie à vos envies, avec une proposition pensée pour vous.",
    tagline = "Sur mesure, dès le premier échange.",
    formTitle = "Parlons de votre projet",
    eventTypes = [
        "Mariage",
        "Anniversaire",
        "Événement d’entreprise",
        "Baptême",
        "Autre",
    ],
    onSubmit,
    className = "",
}: ContactProps) {
    const uid = useId();
    const id = (name: string) => `${uid}-${name}`;

    const [values, setValues] = useState<ContactFormValues>(EMPTY);
    const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
        "idle",
    );

    const handleChange =
        (name: keyof ContactFormValues) =>
            (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
                setValues((v) => ({ ...v, [name]: e.target.value }));

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("sending");
        try {
            await onSubmit?.(values);
            setStatus("sent");
            setValues(EMPTY);
        } catch {
            setStatus("error");
        }
    };

    return (
        <section
            aria-labelledby={id("title")}
            className={`bg-[#E9E0CE] px-6 py-12 md:px-[clamp(1.5rem,6.7vw,6rem)] md:py-[clamp(3rem,5vw,4.5rem)] ${className}`}
        >
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-x-24">
                {/* Colonne texte */}
                <div>
                    <p
                        className={`${sans} text-[0.8125rem] font-normal uppercase tracking-[0.03em] text-[#8A6D3B]`}
                    >
                        {label}
                    </p>

                    <h2
                        id={id("title")}
                        className={`${serif} mt-10 text-[clamp(2.5rem,4.4vw,3.75rem)] font-normal leading-[1.15] text-[#1A1B1A]`}
                    >
                        {titleLines.map((line, i) => (
                            <span key={i} className="lg:block">
                                {line}
                                {i < titleLines.length - 1 ? " " : ""}
                            </span>
                        ))}
                    </h2>

                    <p
                        className={`${sans} mt-8 max-w-[36ch] text-[clamp(0.95rem,1.1vw,1.0625rem)] leading-[1.75] text-[#6B6B68]`}
                    >
                        {description}
                    </p>

                    <p
                        className={`${serif} mt-10 text-[clamp(1.5rem,2vw,1.75rem)] font-normal italic leading-[1.3] text-[#8A6D3B]`}
                    >
                        {tagline}
                    </p>
                </div>

                {/* Formulaire */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-[#F8F5EE] p-6 sm:p-8 lg:p-7"
                    noValidate={false}
                >
                    <h3
                        className={`${serif} text-[clamp(1.75rem,2.4vw,2.125rem)] font-normal leading-tight text-[#1A1B1A]`}
                    >
                        {formTitle}
                    </h3>
                    <p className={`${sans} mt-3 text-[0.85rem] text-[#6B6B68]`}>
                        Les champs marqués d’un * sont obligatoires.
                    </p>

                    <div className="mt-8 space-y-6">
                        <div>
                            <label htmlFor={id("nom")} className={labelCls}>
                                Nom complet *
                            </label>
                            <input
                                id={id("nom")}
                                name="nom"
                                type="text"
                                autoComplete="name"
                                required
                                placeholder="Votre nom"
                                value={values.nom}
                                onChange={handleChange("nom")}
                                className={fieldCls}
                            />
                        </div>

                        <div>
                            <label htmlFor={id("email")} className={labelCls}>
                                Adresse e-mail *
                            </label>
                            <input
                                id={id("email")}
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                placeholder="vous@exemple.fr"
                                value={values.email}
                                onChange={handleChange("email")}
                                className={fieldCls}
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div>
                                <label htmlFor={id("type")} className={labelCls}>
                                    Type d’événement *
                                </label>
                                <div className="relative">
                                    <select
                                        id={id("type")}
                                        name="typeEvenement"
                                        required
                                        value={values.typeEvenement}
                                        onChange={handleChange("typeEvenement")}
                                        className={`${fieldCls} cursor-pointer appearance-none pr-10 ${values.typeEvenement ? "" : "text-[#8A8A86]"
                                            }`}
                                    >
                                        <option value="" disabled>
                                            Sélectionner
                                        </option>
                                        {eventTypes.map((t) => (
                                            <option key={t} value={t} className="text-[#1A1B1A]">
                                                {t}
                                            </option>
                                        ))}
                                    </select>
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 12 12"
                                        className="pointer-events-none absolute right-4 top-1/2 h-3 w-3 -translate-y-1/2 text-[#6B6B68]"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    >
                                        <path d="M2 4.5 6 8.5 10 4.5" />
                                    </svg>
                                </div>
                            </div>

                            <div>
                                <label htmlFor={id("invites")} className={labelCls}>
                                    Nombre d’invités
                                </label>
                                <input
                                    id={id("invites")}
                                    name="invites"
                                    type="number"
                                    inputMode="numeric"
                                    min={1}
                                    placeholder="Ex. : 80"
                                    value={values.invites}
                                    onChange={handleChange("invites")}
                                    className={fieldCls}
                                />
                            </div>

                            <div>
                                <label htmlFor={id("date")} className={labelCls}>
                                    Date souhaitée
                                </label>
                                <input
                                    id={id("date")}
                                    name="date"
                                    type="text"
                                    placeholder="À préciser"
                                    value={values.date}
                                    onChange={handleChange("date")}
                                    className={fieldCls}
                                />
                            </div>

                            <div>
                                <label htmlFor={id("lieu")} className={labelCls}>
                                    Lieu de réception
                                </label>
                                <input
                                    id={id("lieu")}
                                    name="lieu"
                                    type="text"
                                    placeholder="Ville ou lieu"
                                    value={values.lieu}
                                    onChange={handleChange("lieu")}
                                    className={fieldCls}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={status === "sending"}
                        className={`mt-9 flex h-[3.25rem] w-full items-center justify-center gap-3 bg-[#1A1F1B] ${sans} text-[1rem] font-normal text-[#F8F5EE] transition-colors hover:bg-[#2A312B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6D3B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5EE] disabled:cursor-not-allowed disabled:opacity-70`}
                    >
                        {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 12 12"
                            className="h-3 w-3"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.25"
                        >
                            <path d="M3 9 9 3M4 3h5v5" />
                        </svg>
                    </button>

                    <p
                        role="status"
                        aria-live="polite"
                        className={`${sans} mt-4 text-[0.8rem] text-[#6B6B68]`}
                    >
                        {status === "sent"
                            ? "Merci, votre demande a bien été envoyée. Nous revenons vers vous très vite."
                            : status === "error"
                                ? "L’envoi a échoué. Merci de réessayer dans un instant."
                                : "Vos informations servent uniquement à répondre à votre demande."}
                    </p>
                </form>
            </div>
        </section>
    );
}

export default Contact;