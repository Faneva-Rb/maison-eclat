
import type { ReactNode, MouseEventHandler } from "react";

interface ButtonSecondaryProps {
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  href?: string;
}

export default function ButtonSecondary({
  children,
  onClick,
  href = "",
}: ButtonSecondaryProps) {
  return (
    <a
      className="col-start-3  inline-flex h-[52px] w-[194px] items-center justify-center border border-[#bcbdb5] font-inter text-[13px] font-normal leading-none text-white no-underline transition-colors duration-150 hover:border-maison-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maison-cream max-[600px]:w-full"
      href={href}
      onClick={onClick}
      data-layer="Demander un devis"
    >
      {children}
    </a>
  );
}
