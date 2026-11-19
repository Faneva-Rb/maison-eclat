import { useState } from 'react';
import ButtonSecondary from '../ui/button-secondary';

const navigationItems = [
  { label: 'Notre maison', href: '#notre-maison' },
  { label: 'Nos services', href: '#nos-services' },
  { label: 'Pourquoi nous choisir ?', href: '#pourquoi-nous-choisir' },
  { label: 'Contact', href: '#contact' },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const navigationClassName = menuOpen
    ? 'contents max-[1000px]:absolute max-[1000px]:inset-x-0 max-[1000px]:top-full max-[1000px]:z-10 max-[1000px]:flex max-[1000px]:flex-col max-[1000px]:items-stretch max-[1000px]:gap-5 max-[1000px]:border-t max-[1000px]:border-maison-gold/20 max-[1000px]:bg-maison-ink max-[1000px]:px-12 max-[1000px]:pb-7 max-[1000px]:pt-5 max-[600px]:px-6 max-[600px]:pb-6'
    : 'contents max-[1000px]:hidden';

  return (
    <header
      className="relative top-0 z-50 grid h-[80px] w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center overflow-visible bg-maison-ink px-24 max-[1000px]:grid-cols-[minmax(0,1fr)_auto] max-[1000px]:h-[82px] max-[1000px]:px-12 max-[600px]:px-6"
      data-layer="Navigation"
      data-node-id="2-3"
    >
      <a
        className="col-start-1 mt-5 flex w-[270px] flex-col gap-px self-start justify-self-start text-maison-cream no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maison-cream max-[1000px]:mt-0 max-[1000px]:self-center max-[600px]:w-auto"
        href="#maison-eclat"
        aria-label="Maison Éclat — Traiteur & Réceptions"
      >
        <span
          className="font-cormorant text-[28px] font-normal leading-[34px] text-maison-cream max-[600px]:text-[25px] max-[600px]:leading-[31px]"
          data-layer="MAISON ÉCLAT"
          data-node-id="2-32"
        >
          MAISON ÉCLAT
        </span>
        <span
          className="font-inter text-[9px] font-normal leading-3 tracking-[0.17em] text-maison-gold whitespace-nowrap max-[600px]:text-[8px] max-[600px]:tracking-[0.15em]"
          data-layer="T R A I T E U R  &amp;  R É C E P T I O N S"
          data-node-id="2-33"
        >
          TRAITEUR &amp; RÉCEPTIONS
        </span>
      </a>

      <nav
        id="primary-navigation"
        className={navigationClassName}
        aria-label="Navigation principale"
        data-layer="Notre maison     Nos services     Réalisations     Contact"
        data-node-id="2-34"
      >
        <div className="col-start-2  flex items-center justify-center gap-5 whitespace-nowrap max-[1000px]:mt-0 max-[1000px]:flex-col max-[1000px]:items-stretch max-[1000px]:gap-[18px]">
          {navigationItems.map(({ label, href }) => (
            <a
              className="font-inter text-sm font-normal leading-[1.4] text-maison-cream no-underline transition-colors duration-150 hover:text-maison-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maison-cream max-[1000px]:text-sm"
              href={href}
              key={label}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </div>
        <ButtonSecondary href="#contact">Demander un devis</ButtonSecondary>
      </nav>

      <button
        className="hidden h-10 w-10 flex-col items-center justify-center gap-[6px] border border-maison-gold/65 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maison-cream max-[1000px]:col-start-2 max-[1000px]:inline-flex max-[1000px]:justify-self-end"
        type="button"
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="block h-px w-4 bg-maison-cream" />
        <span className="block h-px w-4 bg-maison-cream" />
      </button>
    </header>
  );
}

export default Header;
