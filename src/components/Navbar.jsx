import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

const MORE_LINKS = [
  { label: 'Design Ideas & Blog', to: '/blog' },
  { label: 'Client Reviews', to: '/testimonials' },
  { label: 'FAQ', to: '/faq' },
];

export default function Navbar() {
  const [mobileOpenPath, setMobileOpenPath] = useState(null);
  const [moreOpenPath, setMoreOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const currentRouteKey = `${location.pathname}${location.search}`;
  const mobileOpen = mobileOpenPath === currentRouteKey;
  const moreOpen = moreOpenPath === currentRouteKey;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMoreOpenPath(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `relative py-1 text-sm font-medium tracking-wide transition-colors duration-200 ${
      isActive
        ? 'text-gold-dark'
        : 'text-charcoal hover:text-gold-dark'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_10px_30px_-8px_rgba(30,30,32,0.16)] border-b border-gold/25'
          : 'bg-gradient-to-b from-white via-ivory to-beige-50/95 backdrop-blur-sm shadow-[0_4px_22px_-6px_rgba(30,30,32,0.10)] border-b border-beige-200/90'
      }`}
    >
      {/* Top subtle architectural bar */}
      <div className="hidden md:block bg-charcoal text-beige-100 text-xs py-1.5 border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <p className="flex items-center gap-2 tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>
              Complimentary Site Measurement &amp; 3D Ceiling Concept Consultation
            </span>
          </p>
          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <span className="text-beige-300/40">|</span>
            <span className="text-beige-200">Mon – Sat: 9:30 AM – 7:30 PM</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Nav */}
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between"
      >
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <img
            src="/images/logo.jpg"
            alt={`${SITE_CONFIG.brandName} logo`}
            className="w-24 sm:w-28 h-14 object-cover object-[50%_45%] mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
          />
          <div className="leading-tight">
            <span className="font-serif text-xl font-bold text-charcoal tracking-tight block">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal-muted block">
              False Ceiling &amp; POP
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-7">
          {PRIMARY_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 bg-gold transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}

          {/* More Pages Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() =>
                setMoreOpenPath((prev) =>
                  prev === currentRouteKey ? null : currentRouteKey
                )
              }
              aria-expanded={moreOpen}
              className="flex items-center gap-1 py-1 text-sm font-medium text-charcoal hover:text-gold-dark transition-colors cursor-pointer"
            >
              <span>Resources</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  moreOpen ? 'rotate-180 text-gold-dark' : ''
                }`}
              />
            </button>

            {moreOpen && (
              <div className="absolute right-0 mt-3 w-56 rounded-xl bg-white shadow-xl border border-beige-200 py-2 animate-fade-in">
                {MORE_LINKS.map((sub) => (
                  <NavLink
                    key={sub.to}
                    to={sub.to}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 text-sm transition-colors ${
                        isActive
                          ? 'bg-beige-100 text-gold-dark font-medium'
                          : 'text-charcoal hover:bg-beige-50 hover:text-gold-dark'
                      }`
                    }
                  >
                    {sub.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Desktop Right CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/quote"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-charcoal text-ivory text-sm font-medium border border-gold/40 hover:bg-gold hover:text-charcoal hover:border-gold transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Get Free Quote
          </Link>
        </div>

        {/* Mobile Hamburger + Quick Quote */}
        <div className="flex lg:hidden items-center gap-2.5">
          <Link
            to="/quote"
            className="px-3.5 py-2 rounded-full bg-charcoal text-ivory text-xs font-medium border border-gold/40 hover:bg-gold hover:text-charcoal transition-colors"
          >
            Get Quote
          </Link>
          <button
            type="button"
            onClick={() =>
              setMobileOpenPath((prev) =>
                prev === currentRouteKey ? null : currentRouteKey
              )
            }
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="p-2 rounded-lg text-charcoal hover:bg-beige-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-ivory border-t border-beige-200 shadow-lg animate-fade-in">
          <div className="px-4 py-5 space-y-1 max-h-[80vh] overflow-y-auto">
            {[...PRIMARY_LINKS, ...MORE_LINKS].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-beige-100 text-gold-dark'
                      : 'text-charcoal hover:bg-beige-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-4 mt-4 border-t border-beige-200 space-y-3">
              <Link
                to="/quote"
                className="block w-full text-center px-5 py-3 rounded-full bg-gold text-charcoal font-semibold text-sm shadow-sm hover:bg-gold-light transition-colors"
              >
                Get Free Quote
              </Link>
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded-full border border-charcoal/20 text-charcoal text-sm font-medium"
              >
                <Phone className="w-4 h-4 text-gold-dark" />
                <span>Call {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
