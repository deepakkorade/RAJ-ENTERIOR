import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteConfig';

/**
 * Floating WhatsApp Chat button (always accessible) and Back-to-Top button
 * (appears gracefully once the user scrolls down).
 */
export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="w-11 h-11 rounded-full bg-charcoal text-gold border border-gold/40 shadow-lg hover:bg-gold hover:text-charcoal transition-all duration-300 flex items-center justify-center cursor-pointer animate-fade-in"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group flex items-center gap-2.5 pl-4 pr-4 py-3 rounded-full bg-[#1B8A4B] text-white shadow-xl hover:bg-[#15733E] hover:scale-105 transition-all duration-300"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
}
