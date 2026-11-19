export default function About() {
    return (
        <section
            aria-labelledby="about-heading"
            className="bg-maison-cream py-20 max-[600px]:py-16"
            id="notre-maison"
        >
            <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-y-7 px-24 max-[1000px]:px-12 max-[600px]:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-y-0">
                <p className="font-inter text-[10px] font-normal uppercase leading-3 tracking-[0.03em] text-[#8b6d38] md:mt-3">
                    La Maison Éclat
                </p>

                <div>
                    <h2
                        className="font-cormorant text-[46px] font-normal leading-[55px] text-maison-ink max-[600px]:text-[36px] max-[600px]:leading-[43px]"
                        id="about-heading"
                    >
                        Les beaux moments méritent, une attention particulière.
                    </h2>

                    <p className="mt-8 max-w-[70ch] font-inter text-sm font-normal leading-[1.75] text-[#62665f]">
                        Nous réunissons le goût des belles tables et l’exigence d’un service irréprochable. À vos côtés, nous imaginons des réceptions sincères, élégantes et résolument personnelles.
                    </p>

                    <p className="mt-11 font-cormorant text-[28px] font-normal italic leading-[1.3] text-[#8b6d38] max-[600px]:text-[24px]">
                        Une seule ambition : vous laisser savourer l’instant.
                    </p>
                </div>
            </div>
        </section>
    );
}
