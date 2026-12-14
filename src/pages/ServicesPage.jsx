import { Link } from 'react-router-dom';
import {
  Layers,
  Sparkles,
  Sofa,
  BedDouble,
  UtensilsCrossed,
  Lightbulb,
  Wrench,
  Check,
  ArrowRight,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageHero from '../components/PageHero';
import RevealSection from '../components/RevealSection';
import CtaBanner from '../components/CtaBanner';
import { SERVICES_LIST } from '../data/servicesData';

const SERVICE_ICONS = {
  Layers,
  Sparkles,
  Sofa,
  BedDouble,
  UtensilsCrossed,
  Lightbulb,
  Wrench,
};

export default function ServicesPage() {
  return (
    <>
      <SeoHead
        title="False Ceiling & POP Services"
        description="Explore our complete ceiling services: false ceiling installation, POP ceiling design, living room, hall, bedroom & kitchen ceilings, LED cove lighting, and ceiling repair."
        path="/services"
      />

      <PageHero
        eyebrow="End-to-End Expertise"
        title="Bespoke Ceiling & Lighting Services"
        subtitle="From fresh residential false ceiling installations and artisanal POP sculpting to LED profile lighting and moisture-damage restoration."
        breadcrumb="Services"
      />

      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICES_LIST.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName] || Layers;
            const isEven = idx % 2 === 1;

            return (
              <RevealSection key={service.id}>
                <article className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-beige-200 shadow-sm hover:shadow-xl transition-shadow duration-300">
                  <div
                    className={`lg:col-span-5 relative min-h-[250px] bg-charcoal ${
                      isEven ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-charcoal/85 backdrop-blur-sm text-gold-light text-xs font-semibold border border-gold/30">
                      {service.startingPrice}
                    </span>
                  </div>

                  <div
                    className={`lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between ${
                      isEven ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-11 h-11 rounded-xl bg-beige-100 text-gold-dark flex items-center justify-center border border-beige-200">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs uppercase tracking-[0.18em] text-gold-dark font-semibold">
                          {service.shortTag}
                        </span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                        {service.title}
                      </h2>

                      <p className="mt-3 text-sm sm:text-base text-charcoal-muted leading-relaxed">
                        {service.description}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {service.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-charcoal"
                          >
                            <Check className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-beige-100 flex flex-wrap items-center justify-between gap-4">
                      <Link
                        to={`/quote?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal text-ivory text-sm font-medium hover:bg-gold hover:text-charcoal transition-all duration-300"
                      >
                        <span>Enquire Now</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to="/gallery"
                        className="text-xs font-semibold text-charcoal-muted hover:text-gold-dark transition-colors"
                      >
                        View Related Gallery →
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealSection>
            );
          })}
        </div>
      </section>

      <CtaBanner
        title="Need a Custom Hybrid Ceiling Package?"
        subtitle="Combine gypsum bedrooms, a sculpted POP hall, and moisture-resistant kitchen lighting under one single-point contract."
      />
    </>
  );
}
