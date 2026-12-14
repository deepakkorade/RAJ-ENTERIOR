import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const currentYear = CURRENT_YEAR;

  return (
    <footer className="bg-charcoal text-beige-100 border-t border-gold/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt={`${SITE_CONFIG.brandName} logo`}
                className="w-11 h-11 rounded-lg object-cover bg-white border border-gold/60 shadow-sm"
              />
              <div>
                <span className="font-serif text-xl font-bold text-white block leading-tight">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gold-light block">
                  False Ceiling &amp; POP
                </span>
              </div>
            </Link>
            <p className="text-sm text-beige-200/80 leading-relaxed">
              Architectural gypsum false ceilings, hand-sculpted POP designs,
              and warm LED cove lighting crafted for discerning residences
              since {SITE_CONFIG.establishedYear}.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/15 text-gold-light border border-gold/30 hover:bg-gold hover:text-charcoal text-xs font-medium transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-4 tracking-wide">
              Explore Studio
            </h3>
            <ul className="space-y-2.5 text-sm text-beige-200/80">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us & Craft', to: '/about' },
                { label: 'Our Services', to: '/services' },
                { label: 'Design Gallery', to: '/gallery' },
                { label: 'Design Ideas & Blog', to: '/blog' },
                { label: 'Client Testimonials', to: '/testimonials' },
                { label: 'FAQ', to: '/faq' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-gold transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-gold" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Ceiling Categories */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-4 tracking-wide">
              Ceiling Specialties
            </h3>
            <ul className="space-y-2.5 text-sm text-beige-200/80">
              {[
                { label: 'Living Room Ceilings', cat: 'Living Room' },
                { label: 'Hall & Dining Ceilings', cat: 'Hall' },
                { label: 'Bedroom Cove Ceilings', cat: 'Bedroom' },
                { label: 'Kitchen False Ceilings', cat: 'Kitchen' },
                { label: 'Artisanal POP Designs', cat: 'POP' },
              ].map((item) => (
                <li key={item.cat}>
                  <Link
                    to={`/gallery?category=${encodeURIComponent(item.cat)}`}
                    className="hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/quote"
                  className="text-gold font-medium hover:text-gold-light transition-colors"
                >
                  Request Custom Quote →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-4 tracking-wide">
              Visit &amp; Contact
            </h3>
            <ul className="space-y-3 text-sm text-beige-200/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-gold transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="hover:text-gold transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.workingHours[0].hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-beige-300/70">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-gold transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/contact" className="hover:text-gold transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
