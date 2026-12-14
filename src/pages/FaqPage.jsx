import { useState, useMemo } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '../data/contentData';

export default function FaqPage() {
  const [selectedCat, setSelectedCat] = useState('All');
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const visibleFaqs = useMemo(() => {
    return selectedCat === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCat);
  }, [selectedCat]);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions (FAQ)"
        description="Answers on false ceiling & POP cost per sq.ft., Gypsum vs POP materials, installation duration, LED maintenance, and chandelier load support."
        path="/faq"
        schema={faqSchema}
      />

      <PageHero
        eyebrow="Everything You Should Know"
        title="Frequently Asked Questions"
        subtitle="Transparent answers covering sq. ft. pricing, Gypsum vs. POP durability, project timelines, and easy LED maintenance."
        breadcrumb="FAQ"
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  selectedCat === cat
                    ? 'bg-charcoal text-gold-light'
                    : 'bg-beige-50 text-charcoal border border-beige-200 hover:border-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {visibleFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-white border-gold/60 shadow-md'
                      : 'bg-beige-50/70 border-beige-200 hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <span className="inline-block text-[11px] uppercase tracking-wider font-semibold text-gold-dark mb-1">
                        {faq.category}
                      </span>
                      <h2 className="font-serif text-lg sm:text-xl font-semibold text-charcoal">
                        {faq.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-gold-dark shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-sm sm:text-base text-charcoal-muted leading-relaxed border-t border-beige-100 pt-4 animate-fade-in">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Still have questions? */}
          <div className="mt-12 p-7 rounded-3xl bg-beige-100 border border-beige-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-charcoal text-gold flex items-center justify-center shrink-0">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal">
                  Have a specific beam or height question?
                </h3>
                <p className="text-sm text-charcoal-muted mt-1">
                  Share your room dimensions or floor plan and get tailored advice.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full bg-charcoal text-ivory text-xs font-semibold hover:bg-gold hover:text-charcoal transition-colors shrink-0"
            >
              Ask an Architect
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
