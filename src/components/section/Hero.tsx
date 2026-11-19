import ButtonPrimary from "../ui/button-primary";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[718px] overflow-hidden bg-maison-ink max-[600px]:min-h-[760px]"
      data-layer="Hero"
      data-node-id="2-4"
    >
      <img
        alt="Réception au château"
        className="absolute inset-0 h-full w-full object-cover max-[600px]:object-[72%_center]"
        data-layer="Réception au château"
        data-node-id="2-37"
        src="/img/2-37.webp"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#181c19]/95 to-[#181c19]/10"
        data-layer="Voile de lecture"
        data-node-id="2-38"
      />

      <div className="relative z-10 mx-auto flex min-h-[718px] w-full max-w-[1440px] flex-col px-24 pt-[110px] max-[1000px]:px-12 max-[600px]:min-h-[760px] max-[600px]:px-6 max-[600px]:pt-20">
        <p
          className="font-inter text-[11px] font-normal leading-[14px] text-maison-gold"
          data-layer="L’EXIGENCE DU DÉTAIL, L’ÉMOTION EN PLUS"
          data-node-id="2-39"
        >
          L’EXIGENCE DU DÉTAIL, L’ÉMOTION EN PLUS
        </p>

        <h1
          className="mt-8 max-w-[760px] font-cormorant text-[82px] font-normal leading-[88px] text-maison-cream max-[1000px]:text-[64px] max-[1000px]:leading-[68px] max-[600px]:text-[46px] max-[600px]:leading-[48px]"
          id="hero-heading"
        >
          <span className="block" data-layer="L’art de recevoir," data-node-id="2-40">
            L’art de recevoir,
          </span>
          <span className="block italic" data-layer="notre passion&#10;du service" data-node-id="2-41">
            notre passion<br />du service
          </span>
        </h1>

        <p
          className="mt-5 max-w-[560px] font-inter text-[15px] font-normal leading-[28px] text-[#ded9ce] max-[600px]:text-[14px] max-[600px]:leading-6"
          data-layer="Des saveurs qui rassemblent. Un service"
          data-node-id="2-42"
        >
          Des saveurs qui rassemblent. Un service qui fait la différence.
          <br />
          Créons ensemble une réception à votre image.
        </p>

        <div className="mt-[39px] flex items-center gap-4 max-[600px]:mt-7 max-[600px]:flex-col max-[600px]:items-stretch max-[600px]:gap-3">
        <ButtonPrimary href="#services">Découvrir nos services</ButtonPrimary>
          
          <a
            className="inline-flex h-[52px] w-[194px] items-center justify-center border border-[#bcbdb5] font-inter text-[13px] font-normal leading-none text-white no-underline transition-colors duration-150 hover:border-maison-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maison-cream max-[600px]:w-full"
            data-layer="Demander un devis"
            data-node-id="2-45"
            href="#demander-un-devis"
          >
            <span data-layer="Demander un devis" data-node-id="2-46">
              Demander un devis
            </span>
          </a>
        </div>

        <footer className="mt-auto w-full pb-8">
          <div
            className="h-px w-full bg-[#666a5c]"
            data-layer="Filet de signature"
            data-node-id="2-47"
          />
          <p
            className="mt-[18px] font-inter text-[10px] font-normal leading-[14px] text-maison-cream"
            data-layer="MARIAGES  ·  ÉVÉNEMENTS PRIVÉS  ·  ENTREPRISES"
            data-node-id="2-48"
          >
            MARIAGES&nbsp; · &nbsp;ÉVÉNEMENTS PRIVÉS&nbsp; · &nbsp;ENTREPRISES
          </p>
        </footer>
      </div>
    </section>
  );
}
