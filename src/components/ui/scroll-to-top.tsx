import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Remonter en haut"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed right-6 bottom-6 z-50 inline-flex h-12 w-12 items-center justify-center bg-maison-gold text-maison-ink transition-colors duration-150 hover:bg-[#d0b57f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maison-gold max-[600px]:right-4 max-[600px]:bottom-4"
    >
      <ArrowUp aria-hidden="true" className="h-5 w-5" />
    </button>
  );
}
