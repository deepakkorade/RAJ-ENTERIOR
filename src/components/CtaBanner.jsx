import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function CtaBanner({
  title = 'Ready to Elevate Your Ceilings?',
  subtitle = 'Book a complimentary site visit for laser measurements, material samples, and a tailored 3D lighting quotation.',
}) {
  return (
    <section className="py-16 sm:py-20 bg-charcoal text-ivory relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal opacity-95"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-gold/15 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-gold/15 border border-gold/35 text-gold-light text-xs font-medium tracking-widest uppercase mb-5">
          Free Consultation &amp; Estimate
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
          {title}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-beige-200/85 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/quote"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold text-charcoal font-semibold text-sm hover:bg-gold-light transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <span>Get Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={SITE_CONFIG.phoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-beige-200/35 text-ivory font-medium text-sm hover:border-gold hover:text-gold transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-gold" />
            <span>Call {SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
