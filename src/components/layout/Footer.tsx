import type { MaisonEclatFooterProps } from "../../types/footer";

const headingCls =
  "font-inter text-[10px] font-normal uppercase leading-3 tracking-[0.03em] text-maison-gold";

export function Footer({
  brand = "Maison Éclat",
  subtitle = "Traiteur & réceptions",
  taglineLines = ["L’art de recevoir,", "notre passion du service."],
  exploreTitle = "Explorer",
  exploreLinks = [
    { label: "Notre maison", href: "#notre-maison" },
    { label: "Nos services", href: "#nos-services" },
    { label: "Pourquoi nous choisir ? ", href: "#pourquoi-nous-choisir" },
    { label: "Demander un devis", href: "#contact" },
  ],
  contactTitle = "Nous contacter",
  contactLines = [
    "Téléphone et e-mail à renseigner",
    "Adresse et zone d’intervention à préciser",
  ],
  copyright = "© Maison Éclat — Tous droits réservés",
  legalLinks = [
    { label: "Mentions légales"},
    { label: "Confidentialité" },
  ],
  className = "",
}: MaisonEclatFooterProps) {
  return (
    <footer className={`bg-maison-ink py-20 max-[600px]:py-16 ${className}`}>
      <div className="mx-auto w-full max-w-[1440px] px-24 max-[1000px]:px-12 max-[600px]:px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.6fr_1fr_1fr] md:gap-x-8">
          {/* Marque */}
          <div>
            <p className="font-cormorant text-[36px] font-normal uppercase leading-none text-maison-cream max-[600px]:text-[30px]">
              {brand}
            </p>
            <p className="mt-4 font-inter text-[10px] font-normal uppercase leading-3 tracking-[0.2em] text-maison-gold">
              {subtitle}
            </p>
            <p className="mt-12 font-cormorant text-[28px] font-normal italic leading-[1.4] text-[#d9d3c4] max-[600px]:text-[24px]">
              {taglineLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Explorer">
            <h2 className={headingCls}>{exploreTitle}</h2>
            <ul className="mt-6 space-y-1.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-inter text-sm font-normal leading-relaxed text-maison-cream transition-colors hover:text-maison-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maison-gold focus-visible:ring-offset-2 focus-visible:ring-offset-maison-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className={headingCls}>{contactTitle}</h2>
            <ul className="mt-6 space-y-1.5">
              {contactLines.map((line) => (
                <li
                  key={line}
                  className="font-inter text-sm font-normal leading-relaxed text-[#c5c3bb]"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bas de page */}
        <div className="mt-16 border-t border-[#4b4e48] pt-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.6fr_1fr_1fr] md:gap-x-8">
            <p className="font-inter text-[0.85rem] font-normal text-[#a9a79f] md:col-span-2">
              {copyright}
            </p>

            <ul className="flex flex-wrap items-center gap-x-3 font-inter text-[0.85rem] font-normal text-[#a9a79f]">
              {legalLinks.map((link, i) => (
                <li key={link.href} className="flex items-center gap-x-3">
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <a
                    href={link.href}
                    className="transition-colors hover:text-maison-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maison-gold focus-visible:ring-offset-2 focus-visible:ring-offset-maison-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;