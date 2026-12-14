import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHero({ eyebrow, title, subtitle, breadcrumb }) {
  return (
    <section className="relative bg-charcoal text-ivory overflow-hidden py-16 sm:py-20 border-b border-gold/25">
      {/* Subtle radial gold glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-96 h-96 rounded-full bg-gold/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-0 w-72 h-72 rounded-full bg-beige-200/5 blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-beige-200/75 mb-5"
          >
            <Link to="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-gold" />
            <span className="text-gold-light font-medium">{breadcrumb}</span>
          </nav>
        )}

        {eyebrow && (
          <span className="inline-block text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-3">
            {eyebrow}
          </span>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-beige-200/85 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
