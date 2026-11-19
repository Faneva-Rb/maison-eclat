const reasons = [
  {
    number: '01',
    title: 'Le sens du détail',
    description: 'Une mise en place soignée et un service précis, sans jamais en faire trop.',
  },
  {
    number: '02',
    title: 'Une équipe engagée',
    description: 'Des professionnels à l’écoute, présents à vos côtés à chaque étape.',
  },
  {
    number: '03',
    title: 'Le goût de la qualité',
    description: 'Des produits de saison et une cuisine qui conjugue fraîcheur et générosité.',
  },
  {
    number: '04',
    title: 'Votre événement, unique',
    description: 'Un accompagnement personnalisé, adapté à vos envies et à votre budget.',
  },
];

function Reason() {
  return (
    <section
      aria-labelledby="why-us-heading"
      className="min-h-[465px] bg-maison-ink pt-16 pb-[86px] max-[600px]:min-h-0 max-[600px]:pt-12 max-[600px]:pb-16"
      id="pourquoi-nous-choisir"
    >
      <div className="mx-auto w-full max-w-[1440px] px-24 max-[1000px]:px-12 max-[600px]:px-6">
        <header>
          <p className="font-inter text-[10px] font-normal leading-3 text-maison-gold">
            POURQUOI NOUS CHOISIR ?
          </p>
          <h2
            className="mt-[25px] font-cormorant text-[46px] font-normal leading-[55px] text-maison-cream max-[600px]:text-[36px] max-[600px]:leading-[43px]"
            id="why-us-heading"
          >
            L’esprit serein. Les sens en éveil.
          </h2>
        </header>

        <div className="mt-[75px] grid grid-cols-4 gap-8 max-[1100px]:grid-cols-2 max-[1100px]:gap-x-10 max-[1100px]:gap-y-12 max-[600px]:mt-11 max-[600px]:grid-cols-1 max-[600px]:gap-y-10">
          {reasons.map(({ number, title, description }) => (
            <article className="border-t border-[#4b4e48] pt-6" key={number}>
              <p className="font-inter text-[11px] font-normal leading-[14px] text-maison-gold">
                {number}
              </p>
              <h3 className="mt-[13px] font-cormorant text-[30px] font-normal leading-[38px] text-maison-cream max-[1100px]:text-[28px]">
                {title}
              </h3>
              <p className="mt-[11px] font-inter text-[14px] font-normal leading-[23px] text-[#c5c3bb]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reason;
