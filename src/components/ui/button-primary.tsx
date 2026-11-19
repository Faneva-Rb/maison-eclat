
import type { ReactNode, MouseEventHandler } from "react";

interface ButtonPrimaryProps {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  href?: string;
}

export default function ButtonPrimary({
  children,
  onClick,
  href = "",
}: ButtonPrimaryProps) {
  return (
    <a
      className="col-start-3  inline-flex h-[52px] w-[184px] items-center justify-center justify-self-end overflow-hidden bg-maison-gold font-inter text-[13px] font-normal leading-none text-maison-ink no-underline transition-colors duration-150 hover:bg-[#d0b57f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maison-cream max-[1000px]:mt-0 max-[1000px]:h-12 max-[1000px]:w-full"
      href={href}
      onClick={onClick}
      data-layer="Demander un devis"
    >
      {children}
    </a>
  );
}
