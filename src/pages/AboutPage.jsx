import { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, Target, Eye } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageHero from '../components/PageHero';
import RevealSection from '../components/RevealSection';
import CtaBanner from '../components/CtaBanner';
import {
  EXPERIENCE_COUNTERS,
  TEAM_MEMBERS,
  MATERIALS_CERTIFICATIONS,
} from '../data/aboutData';
import { SITE_CONFIG } from '../data/siteConfig';

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const startTime = performance.now();

          const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us"
        description="Learn about RAJ ENTERIOR—14+ years of architectural false ceiling and POP craftsmanship, our design team, and certified gypsum, POP, PVC, wood, and LED materials."
        path="/about"
      />

      <PageHero
        eyebrow="Our Heritage & Craft"
        title="Designing the Fifth Wall with Architectural Precision"
        subtitle={`Founded in ${SITE_CONFIG.establishedYear}, ${SITE_CONFIG.brandName} blends structural ceiling engineering, artisanal Plaster of Paris sculpture, and warm architectural illumination.`}
        breadcrumb="About Us"
      />

      {/* Company Story */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <RevealSection className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-beige-200">
              <img
                src="/images/about-studio.jpg"
                alt="RAJ ENTERIOR design studio table with gypsum board samples, blueprints, and brass LED profiles"
                className="w-full h-full object-cover aspect-[4/3]"
              />
              <div className="absolute bottom-5 left-5 right-5 bg-charcoal/90 backdrop-blur-sm text-ivory p-4 rounded-xl border border-gold/30">
                <p className="text-xs uppercase tracking-widest text-gold-light font-semibold">
                  Studio Philosophy
                </p>
                <p className="text-sm mt-1 text-beige-100">
                  “A ceiling should never be an afterthought—it defines how light,
                  acoustics, and calm move through every room.”
                </p>
              </div>
            </div>
          </RevealSection>

          <RevealSection className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Our Story
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-2">
                From Traditional POP Craft to Modern Architectural Ceilings
              </h2>
            </div>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              {SITE_CONFIG.brandName} began with a simple frustration: homeowners
              were forced to choose between uninspiring flat contractor boards or
              unpredictable, crack-prone plaster work. Our founders brought
              together interior architects, veteran Plaster of Paris artisans, and
              architectural lighting specialists under one accountable studio.
            </p>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Today, we deliver end-to-end ceiling design and execution across
              living rooms, grand halls, serene bedrooms, and moisture-proof
              kitchens—combining laser-leveled GI steel grids with refined cove and
              magnetic profile lighting.
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-beige-50 border border-beige-200">
                <div className="flex items-center gap-2.5 text-charcoal font-serif font-semibold text-lg mb-2">
                  <Target className="w-5 h-5 text-gold-dark" />
                  <span>Our Mission</span>
                </div>
                <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                  Deliver crack-free, luminous, and structurally sound false
                  ceilings on transparent budgets and strict on-time schedules.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-beige-50 border border-beige-200">
                <div className="flex items-center gap-2.5 text-charcoal font-serif font-semibold text-lg mb-2">
                  <Eye className="w-5 h-5 text-gold-dark" />
                  <span>Our Vision</span>
                </div>
                <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                  To be the most trusted architectural ceiling design studio,
                  elevating everyday residences into calm, gallery-worthy spaces.
                </p>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Experience Counters */}
      <section className="py-16 bg-charcoal text-ivory border-y border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {EXPERIENCE_COUNTERS.map((stat) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl bg-charcoal-light/70 border border-gold/20 text-center"
              >
                <p className="font-serif text-4xl sm:text-5xl font-bold text-gold-light">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 font-semibold text-white text-base">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-beige-200/75">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 sm:py-24 bg-beige-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                The Leadership
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-2">
                Meet Our Ceiling &amp; Lighting Specialists
              </h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member, idx) => (
              <RevealSection key={member.name} delay={idx * 70}>
                <div className="p-6 rounded-2xl bg-white border border-beige-200 shadow-sm hover:shadow-lg transition-all h-full flex flex-col">
                  <div className="w-16 h-16 rounded-2xl bg-charcoal text-gold flex items-center justify-center font-serif text-xl font-bold mb-5 border border-gold/40">
                    {member.initials}
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-gold-dark uppercase tracking-wider mt-1">
                    {member.role}
                  </p>
                  <p className="text-xs text-charcoal-muted mt-1 mb-4">
                    {member.experience}
                  </p>
                  <p className="text-sm text-charcoal-muted leading-relaxed mt-auto">
                    {member.bio}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Materials Used */}
      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Certified Specifications
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal mt-2">
                Materials &amp; Standards We Trust
              </h2>
              <p className="mt-3 text-sm sm:text-base text-charcoal-muted">
                Every installation uses certified Gyproc gypsum, pure POP,
                waterproof PVC, kiln-dried timber, and CRI 90+ LED architecture.
              </p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MATERIALS_CERTIFICATIONS.map((mat, idx) => (
              <RevealSection key={mat.name} delay={idx * 60}>
                <div className="p-6 rounded-2xl bg-beige-50 border border-beige-200 hover:border-gold/60 transition-colors h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 text-gold-dark text-xs font-semibold">
                        <Award className="w-3.5 h-3.5" />
                        {mat.badge}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                      {mat.name}
                    </h3>
                    <p className="text-sm text-charcoal-muted leading-relaxed">
                      {mat.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-beige-200 flex items-center gap-2 text-xs text-charcoal font-medium">
                    <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0" />
                    <span>Ideal for: {mat.bestFor}</span>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
