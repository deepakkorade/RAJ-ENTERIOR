import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Users,
  Compass,
  Clock,
  MessageSquare,
  PenTool,
  Hammer,
  CheckCircle2,
  Star,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import RevealSection from '../components/RevealSection';
import LightboxModal from '../components/LightboxModal';
import CtaBanner from '../components/CtaBanner';
import { HOME_CATEGORIES, CEILING_DESIGNS } from '../data/designsData';
import { WHY_CHOOSE_US, PROCESS_STEPS } from '../data/servicesData';
import { TESTIMONIALS } from '../data/contentData';

const ICON_MAP = {
  ShieldCheck,
  Users,
  Compass,
  Clock,
  MessageSquare,
  PenTool,
  Hammer,
  CheckCircle2,
};

export default function HomePage() {
  const featuredDesigns = CEILING_DESIGNS.filter((d) => d.featured).slice(0, 6);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Gentle auto-advance for testimonials slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = TESTIMONIALS[activeTestimonial];

  return (
    <>
      <SeoHead
        title="Bespoke False Ceiling & POP Ceiling Designs"
        description="Transform your ceiling, transform your home. Custom gypsum, POP, wooden, and LED cove ceilings for living rooms, halls, bedrooms, and kitchens."
        path="/"
      />

      {/* 1. HERO BANNER */}
      <section className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center bg-charcoal overflow-hidden">
        <img
          src="/images/hero-ceiling.jpg"
          alt="Luxury living room with multi-layered gypsum tray false ceiling and warm golden LED cove lighting"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/75 to-charcoal/35"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 w-full">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/45 text-gold-light text-xs font-medium uppercase tracking-[0.18em] mb-6">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              Architectural Gypsum &amp; POP Studio
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.12] tracking-tight">
              Transform Your Ceiling,{' '}
              <span className="text-gold-light italic font-medium">
                Transform Your Home
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-beige-100/90 leading-relaxed max-w-xl">
              Bespoke false ceilings, hand-sculpted POP moldings, and warm LED
              cove lighting engineered for living rooms, halls, bedrooms, and
              modern kitchens.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to="/quote"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold text-charcoal font-semibold text-sm hover:bg-gold-light transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span>Get Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/10 backdrop-blur-sm border border-beige-100/40 text-white font-medium text-sm hover:bg-white hover:text-charcoal transition-all duration-300"
              >
                <span>View Designs</span>
              </Link>
            </div>

            {/* Subtle trust metrics bar */}
            <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-light">
                  14+
                </p>
                <p className="text-xs text-beige-200/80 mt-0.5">Years Craft</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-light">
                  1,280+
                </p>
                <p className="text-xs text-beige-200/80 mt-0.5">Homes Delivered</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-light">
                  5-Yr
                </p>
                <p className="text-xs text-beige-200/80 mt-0.5">Structural Warranty</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY CARDS */}
      <section className="py-18 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                  Curated By Space
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-2">
                  Ceiling Designs for Every Room
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal hover:text-gold-dark transition-colors"
              >
                <span>Explore Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {HOME_CATEGORIES.map((cat, idx) => (
              <RevealSection key={cat.id} delay={idx * 60}>
                <Link
                  to={`/gallery?category=${encodeURIComponent(cat.filterCategory)}`}
                  className="group relative block rounded-2xl overflow-hidden bg-charcoal aspect-[3/4] shadow-md hover:shadow-xl transition-all duration-500"
                >
                  <img
                    src={cat.image}
                    alt={cat.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="inline-block text-[11px] font-medium uppercase tracking-wider text-gold-light mb-1">
                      {cat.count}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-white group-hover:text-gold-light transition-colors">
                      {cat.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-beige-200/85 line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED DESIGNS (6 ITEMS) */}
      <section className="py-18 sm:py-24 bg-beige-100/70 border-y border-beige-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Signature Portfolio
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-2">
                Featured Ceiling Creations
              </h2>
              <p className="mt-3 text-sm sm:text-base text-charcoal-muted">
                Inspect our most-requested gypsum tray, cove, and POP architectural
                installations. Click any piece to view lighting and material specs.
              </p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredDesigns.map((item, idx) => (
              <RevealSection key={item.id} delay={idx * 60}>
                <article className="group bg-white rounded-2xl overflow-hidden border border-beige-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                  <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Inspect ${item.title}`}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-charcoal/75 text-white hover:bg-gold hover:text-charcoal transition-colors flex items-center justify-center cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-charcoal/85 backdrop-blur-sm text-ivory text-[11px] font-medium">
                        {item.category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-gold text-charcoal text-[11px] font-semibold">
                        {item.style}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-charcoal group-hover:text-gold-dark transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-charcoal-muted line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-beige-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold text-charcoal">
                        {item.priceEstimate}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="text-xs font-medium text-charcoal-muted hover:text-charcoal underline underline-offset-4 cursor-pointer"
                        >
                          Quick View
                        </button>
                        <Link
                          to={`/quote?design=${encodeURIComponent(item.title)}&room=${encodeURIComponent(item.category)}`}
                          className="px-3.5 py-1.5 rounded-full bg-charcoal text-ivory text-xs font-medium hover:bg-gold hover:text-charcoal transition-colors"
                        >
                          Get Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-charcoal text-ivory text-sm font-medium hover:bg-gold hover:text-charcoal transition-all duration-300 shadow-sm"
            >
              <span>Browse All 12+ Ceiling Designs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-18 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                The Aurelia Standard
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-2">
                Why Homeowners &amp; Architects Choose Us
              </h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName] || ShieldCheck;
              return (
                <RevealSection key={item.title} delay={idx * 70}>
                  <div className="p-7 rounded-2xl bg-beige-50 border border-beige-200 hover:border-gold/60 hover:bg-white hover:shadow-lg transition-all duration-300 h-full">
                    <div className="w-12 h-12 rounded-xl bg-charcoal text-gold flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-charcoal mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-charcoal-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PROCESS STEPS */}
      <section className="py-18 sm:py-24 bg-beige-100/60 border-y border-beige-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Seamless Execution
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-2">
                Our 4-Step Ceiling Process
              </h2>
              <p className="mt-3 text-sm sm:text-base text-charcoal-muted">
                From laser-precise room survey to luminous handover—engineered for
                predictable timelines and zero guesswork.
              </p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = ICON_MAP[step.iconName] || CheckCircle2;
              return (
                <RevealSection key={step.step} delay={idx * 80}>
                  <div className="relative p-7 rounded-2xl bg-white border border-beige-200 shadow-sm h-full flex flex-col">
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-serif text-3xl font-bold text-gold/70">
                        {step.step}
                      </span>
                      <div className="w-10 h-10 rounded-full bg-beige-100 text-charcoal flex items-center justify-center">
                        <Icon className="w-5 h-5 text-gold-dark" />
                      </div>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-charcoal-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER TESTIMONIALS SLIDER */}
      <section className="py-18 sm:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-12">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Client Stories
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-2">
                Loved by Homeowners Across the City
              </h2>
            </div>

            <div className="relative bg-beige-50 border border-beige-200 rounded-3xl p-8 sm:p-12 shadow-sm">
              <div className="flex items-center justify-center gap-1 mb-5">
                {[...Array(currentSlide.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-gold text-gold"
                  />
                ))}
              </div>

              <blockquote className="font-serif text-xl sm:text-2xl text-charcoal text-center leading-relaxed max-w-3xl mx-auto">
                “{currentSlide.quote}”
              </blockquote>

              <div className="mt-7 text-center">
                <p className="font-semibold text-charcoal text-base">
                  {currentSlide.name}
                </p>
                <p className="text-xs text-charcoal-muted mt-1">
                  {currentSlide.location} • {currentSlide.roomType} ({currentSlide.projectSize})
                </p>
              </div>

              {/* Slider Controls */}
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveTestimonial(
                      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                    )
                  }
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full border border-beige-300 bg-white text-charcoal hover:border-gold hover:bg-gold hover:text-charcoal transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  {TESTIMONIALS.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      aria-label={`View testimonial ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeTestimonial
                          ? 'w-7 bg-gold-dark'
                          : 'w-2 bg-beige-300 hover:bg-gold/60'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full border border-beige-300 bg-white text-charcoal hover:border-gold hover:bg-gold hover:text-charcoal transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 text-center">
                <Link
                  to="/testimonials"
                  className="text-xs font-semibold uppercase tracking-wider text-gold-dark hover:text-charcoal transition-colors"
                >
                  Read All Verified Reviews →
                </Link>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 7. CTA BANNER */}
      <CtaBanner />

      {/* Lightbox for Featured Items */}
      <LightboxModal
        item={lightboxIndex !== null ? featuredDesigns[lightboxIndex] : null}
        onClose={() => setLightboxIndex(null)}
        hasMultiple
        onPrev={() =>
          setLightboxIndex(
            (prev) => (prev - 1 + featuredDesigns.length) % featuredDesigns.length
          )
        }
        onNext={() =>
          setLightboxIndex((prev) => (prev + 1) % featuredDesigns.length)
        }
      />
    </>
  );
}
