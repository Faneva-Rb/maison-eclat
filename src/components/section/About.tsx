export function About() {
    return (
        <section
            id="notre-maison"
            aria-labelledby="me-intro-title"
            className="bg-[#F8F5EE] px-6 py-12 md:px-[clamp(1.5rem,6.7vw,6rem)] md:py-[clamp(3rem,8vw,6.5rem)"
        >
            <div className="grid grid-cols-1 items-start gap-y-7 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-y-0">
                <p className="font-['Inter',-apple-system,'Segoe_UI',Roboto,sans-serif] text-[0.8125rem] font-normal uppercase tracking-[0.03em] text-[#8A6D3B] md:mt-3">
                    La Maison Éclat
                </p>

                <div>
                    <h2
                        id="me-intro-title"
                        className="font-['Cormorant_Garamond',Cormorant,Garamond,Georgia,serif] text-[clamp(2.25rem,3.4vw,3rem)] font-normal leading-[1.1] tracking-[-0.005em] text-[#1A1B1A]"
                    >
                        Les beaux moments méritent, une attention particulière.
                    </h2>

                    <p className="mt-8 max-w-[70ch] font-['Inter',-apple-system,'Segoe_UI',Roboto,sans-serif] text-[clamp(0.95rem,1.05vw,1.0625rem)] font-normal leading-[1.75] text-[#6B6B68]">
                        Nous réunissons le goût des belles tables et l’exigence d’un service irréprochable. À vos côtés, nous imaginons des réceptions sincères, élégantes et résolument personnelles.
                    </p>

                    <p className="mt-11 font-['Cormorant_Garamond',Cormorant,Garamond,Georgia,serif] text-[clamp(1.5rem,2vw,1.75rem)] font-normal italic leading-[1.3] text-[#8A6D3B]">
                        Une seule ambition : vous laisser savourer l’instant.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default About;