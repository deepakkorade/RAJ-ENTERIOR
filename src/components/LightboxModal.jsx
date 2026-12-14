import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, Layers, Lightbulb, Sparkles } from 'lucide-react';

/**
 * Accessible Lightbox popup for inspecting gallery and featured ceiling designs.
 * Supports Esc to close and Left/Right arrow keys to cycle designs.
 */
export default function LightboxModal({
  item,
  onClose,
  onPrev,
  onNext,
  hasMultiple = false,
}) {
  useEffect(() => {
    if (!item) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') onPrev?.();
      if (hasMultiple && e.key === 'ArrowRight') onNext?.();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext, hasMultiple]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 bg-charcoal/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-ivory rounded-2xl overflow-hidden shadow-2xl border border-gold/30 grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-charcoal/80 text-white hover:bg-gold hover:text-charcoal transition-colors flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Column */}
        <div className="lg:col-span-7 relative bg-charcoal flex items-center justify-center min-h-[260px] sm:min-h-[380px]">
          <img
            src={item.image}
            alt={item.alt}
            className="w-full h-full object-cover max-h-[60vh] lg:max-h-[86vh]"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous design"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-charcoal/75 text-white hover:bg-gold hover:text-charcoal transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next design"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-charcoal/75 text-white hover:bg-gold hover:text-charcoal transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Details Column */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-beige-100 text-charcoal text-xs font-medium border border-beige-200">
                {item.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-semibold">
                {item.style}
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mb-3">
              {item.title}
            </h3>

            <p className="text-sm text-charcoal-muted leading-relaxed mb-6">
              {item.description}
            </p>

            <div className="space-y-3 border-t border-beige-200 pt-5 text-sm">
              <div className="flex items-start gap-3">
                <Layers className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-charcoal block">Material Spec</span>
                  <span className="text-charcoal-muted">{item.material}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Lightbulb className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-charcoal block">Lighting Integration</span>
                  <span className="text-charcoal-muted">{item.lighting}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <span className="font-medium text-charcoal block">Indicative Estimate</span>
                  <span className="text-charcoal font-semibold">{item.priceEstimate}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-beige-200 flex flex-col sm:flex-row gap-3">
            <Link
              to={`/quote?design=${encodeURIComponent(item.title)}&room=${encodeURIComponent(item.category)}&style=${encodeURIComponent(item.style)}`}
              onClick={onClose}
              className="flex-1 text-center px-5 py-3 rounded-full bg-charcoal text-ivory text-sm font-medium hover:bg-gold hover:text-charcoal transition-all duration-300"
            >
              Get Quote for This Design
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
