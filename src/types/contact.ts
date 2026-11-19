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
