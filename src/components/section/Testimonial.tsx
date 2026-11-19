import type { Testimonial, TestimonialProps } from "../../types/testimonial";


const DEFAULT_TESTIMONIALS: Testimonial[] = [
    {
        quote:
            "Une équipe aux petits soins, un dîner délicieux et une organisation sans fausse note. Nous avons simplement profité.",
        author: "Camille & Thomas",
        context: "Réception de mariage",
    },
    {
        quote:
            "Le buffet était aussi beau que savoureux. Nos invités nous en parlent encore. Un immense merci à toute l’équipe.",
        author: "Sophie M.",
        context: "Anniversaire privé",
    },
    {
        quote:
            "Un service discret et très professionnel. Une prestation à la hauteur de notre événement et de nos attentes.",
        author: "Alexandre D.",
        context: "Cocktail d’entreprise",
    },
];

function Stars({ rating }: { rating: number }) {
    const value = Math.max(0, Math.min(5, Math.round(rating)));
    return (
        <p className="text-[1.1rem] leading-none tracking-[0.12em] text-[#8b6d38]">
            <span className="sr-only">Note : {value} sur 5</span>
            <span aria-hidden="true">
                {"★".repeat(value)}
                <span className="text-[#8b6d38]/25">{"★".repeat(5 - value)}</span>
            </span>
        </p>
    );
}

export function Testimonial({
    label = "Paroles de clients",
    title = "Leurs souvenirs, notre fierté.",
    testimonials = DEFAULT_TESTIMONIALS,
    note = "Témoignages d’illustration — à remplacer par vos avis clients vérifiés.",
    className = "",
}: TestimonialProps) {
    return (
        <section
            aria-labelledby="testimonials-heading"
            className={`bg-maison-cream py-20 max-[600px]:py-16 ${className}`}
        >
            <div className="mx-auto w-full max-w-[1440px] border-t border-[#d6cebf] px-24 pt-12 max-[1000px]:px-12 max-[600px]:px-6 md:pt-16">
                <p className="font-inter text-[10px] font-normal uppercase leading-3 tracking-[0.03em] text-[#8b6d38]">
                    {label}
                </p>

                <h2
                    id="testimonials-heading"
                    className="mt-6 font-cormorant text-[46px] font-normal leading-[55px] text-maison-ink max-[600px]:text-[36px] max-[600px]:leading-[43px]"
                >
                    {title}
                </h2>

                <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-3">
                    {testimonials.map((t) => (
                        <li key={`${t.author}-${t.context}`}>
                            <figure className="flex h-full flex-col">
                                <Stars rating={t.rating ?? 5} />

                                <blockquote className="mt-6 font-cormorant text-[28px] font-normal leading-[1.3] text-maison-ink max-[600px]:text-[24px]">
                                    <p>« {t.quote} »</p>
                                </blockquote>

                                <figcaption className="mt-auto pt-10">
                                    <span className="block font-inter text-sm font-normal text-maison-ink">
                                        {t.author}
                                    </span>
                                    <span className="mt-2 block font-inter text-sm font-normal text-[#62665f]">
                                        {t.context}
                                    </span>
                                </figcaption>
                            </figure>
                        </li>
                    ))}
                </ul>

                {note && (
                    <p className="mt-12 font-inter text-[0.8rem] font-normal text-[#62665f]">
                        {note}
                    </p>
                )}
            </div>
        </section>
    );
}

export default Testimonial;