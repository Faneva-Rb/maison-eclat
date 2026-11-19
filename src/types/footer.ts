export interface FooterLink {
  label: string;
  href?: string
}

export interface MaisonEclatFooterProps {
  brand?: string;
  subtitle?: string;
  taglineLines?: string[];
  exploreTitle?: string;
  exploreLinks?: FooterLink[];
  contactTitle?: string;
  contactLines?: string[];
  copyright?: string;
  legalLinks?: FooterLink[];
  className?: string;
}
