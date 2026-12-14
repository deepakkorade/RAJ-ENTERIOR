import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Maximize2, SlidersHorizontal, Sparkles } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageHero from '../components/PageHero';
import LightboxModal from '../components/LightboxModal';
import CtaBanner from '../components/CtaBanner';
import {
  CEILING_DESIGNS,
  GALLERY_CATEGORIES,
  DESIGN_STYLES,
} from '../data/designsData';

export default function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCat = searchParams.get('category') || 'All';
  const selectedCategory = GALLERY_CATEGORIES.includes(paramCat)
    ? paramCat
    : 'All';

  const [selectedStyle, setSelectedStyle] = useState('All Styles');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const handleCategoryChange = (cat) => {
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filteredDesigns = useMemo(() => {
    return CEILING_DESIGNS.filter((item) => {
      const catMatch =
        selectedCategory === 'All' || item.category === selectedCategory;
      const styleMatch =
        selectedStyle === 'All Styles' ||
        item.style === selectedStyle ||
        item.secondaryStyle === selectedStyle;
      return catMatch && styleMatch;
    });
  }, [selectedCategory, selectedStyle]);

  return (
    <>
      <SeoHead
        title="Ceiling Design Gallery & Products"
        description="Browse modern, classic, minimal, luxury, tray, and cove ceiling designs across living rooms, halls, bedrooms, kitchens, and POP collections."
        path="/gallery"
      />

      <PageHero
        eyebrow="Our Portfolio"
        title="Ceiling Design Gallery"
        subtitle="Explore curated false ceiling and POP installations by room category or architectural style. Click any design to inspect specifications in full screen."
        breadcrumb="Gallery"
      />

      <section className="py-12 sm:py-18 bg-ivory min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="bg-beige-50 border border-beige-200 rounded-2xl p-5 sm:p-6 mb-10 space-y-5">
            {/* Room Categories */}
            <div>
              <p className="text-xs uppercase tracking-widest text-charcoal-muted font-semibold mb-3">
                Filter by Room / Category
              </p>
              <div className="flex flex-wrap gap-2">
                {GALLERY_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-charcoal text-gold-light shadow-sm'
                        : 'bg-white text-charcoal border border-beige-200 hover:border-gold'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Design Styles */}
            <div className="pt-4 border-t border-beige-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal-muted mr-1">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-gold-dark" />
                  Style:
                </span>
                {DESIGN_STYLES.map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setSelectedStyle(style)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      selectedStyle === style
                        ? 'bg-gold text-charcoal font-semibold'
                        : 'bg-white text-charcoal-muted border border-beige-200 hover:text-charcoal'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>

              <span className="text-xs text-charcoal-muted shrink-0">
                Showing <strong className="text-charcoal">{filteredDesigns.length}</strong>{' '}
                {filteredDesigns.length === 1 ? 'design' : 'designs'}
              </span>
            </div>
          </div>

          {/* Gallery Grid */}
          {filteredDesigns.length === 0 ? (
            <div className="text-center py-16 bg-beige-50 rounded-2xl border border-beige-200">
              <Sparkles className="w-8 h-8 text-gold-dark mx-auto mb-3" />
              <h3 className="font-serif text-2xl font-semibold text-charcoal">
                No matching designs for that exact filter combination
              </h3>
              <p className="text-sm text-charcoal-muted mt-2 mb-6">
                Reset your filters to explore all room categories and ceiling styles.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange('All');
                  setSelectedStyle('All Styles');
                }}
                className="px-6 py-2.5 rounded-full bg-charcoal text-ivory text-sm font-medium hover:bg-gold hover:text-charcoal transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredDesigns.map((item, idx) => (
                <article
                  key={item.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-beige-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div
                    onClick={() => setLightboxIndex(idx)}
                    className="relative aspect-[4/3] overflow-hidden bg-charcoal cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity px-4 py-2 rounded-full bg-charcoal/85 text-white text-xs font-medium inline-flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-gold" />
                        Open Lightbox
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-3 py-1 rounded-full bg-charcoal/85 text-ivory text-[11px] font-medium">
                        {item.category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-gold text-charcoal text-[11px] font-semibold">
                        {item.style}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-charcoal">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-xs text-charcoal-muted">
                        {item.material}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-beige-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-charcoal">
                        {item.priceEstimate}
                      </span>
                      <Link
                        to={`/quote?design=${encodeURIComponent(item.title)}&room=${encodeURIComponent(item.category)}&style=${encodeURIComponent(item.style)}`}
                        className="px-4 py-2 rounded-full bg-charcoal text-ivory text-xs font-medium hover:bg-gold hover:text-charcoal transition-colors"
                      >
                        Get Quote
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBanner />

      <LightboxModal
        item={lightboxIndex !== null ? filteredDesigns[lightboxIndex] : null}
        onClose={() => setLightboxIndex(null)}
        hasMultiple={filteredDesigns.length > 1}
        onPrev={() =>
          setLightboxIndex(
            (prev) => (prev - 1 + filteredDesigns.length) % filteredDesigns.length
          )
        }
        onNext={() =>
          setLightboxIndex((prev) => (prev + 1) % filteredDesigns.length)
        }
      />
    </>
  );
}
