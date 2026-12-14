import { useState, useMemo } from 'react';
import { Star, Quote, MapPin } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { TESTIMONIALS } from '../data/contentData';

export default function TestimonialsPage() {
  const [filterRoom, setFilterRoom] = useState('All');

  const rooms = ['All', ...new Set(TESTIMONIALS.map((t) => t.roomType))];

  const filtered = useMemo(() => {
    return filterRoom === 'All'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.roomType === filterRoom);
  }, [filterRoom]);

  return (
    <>
      <SeoHead
        title="Client Testimonials & Reviews"
        description="Read verified homeowner reviews of RAJ ENTERIOR across living rooms, grand halls, bedrooms, kitchens, and artisanal POP ceiling projects."
        path="/testimonials"
      />

      <PageHero
        eyebrow="Verified Homeowners"
        title="Client Testimonials & Reviews"
        subtitle="Rated 4.9 / 5 across 1,150+ residential false ceiling and POP installations."
        breadcrumb="Testimonials"
      />

      <section className="py-14 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Rating Summary Strip */}
          <div className="bg-beige-50 border border-beige-200 rounded-2xl p-6 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="px-4 py-3 rounded-xl bg-charcoal text-gold-light font-serif text-3xl font-bold">
                4.9
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm font-medium text-charcoal mt-1">
                  Based on 1,150+ verified ceiling handovers
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {rooms.map((room) => (
                <button
                  key={room}
                  type="button"
                  onClick={() => setFilterRoom(room)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${filterRoom === room
                      ? 'bg-charcoal text-gold-light'
                      : 'bg-white text-charcoal border border-beige-200 hover:border-gold'
                    }`}
                >
                  {room}
                </button>
              ))}
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="p-7 rounded-3xl bg-white border border-beige-200 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-beige-300" />
                  </div>

                  <p className="text-sm text-charcoal leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-beige-100">
                  <p className="font-serif text-lg font-semibold text-charcoal">
                    {item.name}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-charcoal-muted">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gold-dark" />
                      {item.location}
                    </span>
                    <span>•</span>
                    <span className="text-gold-dark font-medium">
                      {item.roomType}
                    </span>
                  </div>
                  <p className="text-[11px] text-charcoal-muted mt-1">
                    Project: {item.projectSize}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
