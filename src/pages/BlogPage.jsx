import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight, X } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { BLOG_POSTS } from '../data/contentData';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);

  const categories = ['All', ...new Set(BLOG_POSTS.map((p) => p.category))];

  const visiblePosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Ceiling Design Ideas & Blog"
        description="Expert guides on Gypsum vs POP ceilings, warm LED cove lighting temperatures, low-ceiling design tricks, and moisture-resistant kitchen ceilings."
        path="/blog"
      />

      <PageHero
        eyebrow="Journal & Inspiration"
        title="Ceiling Design Ideas, Tips & Trends"
        subtitle="Practical architectural guides from our studio on selecting materials, balancing lighting warmth, and maximizing room height."
        breadcrumb="Design Ideas & Blog"
      />

      <section className="py-14 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-charcoal text-gold-light'
                    : 'bg-beige-50 text-charcoal border border-beige-200 hover:border-gold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {visiblePosts.map((post) => (
              <article
                key={post.id}
                className="group bg-white rounded-3xl overflow-hidden border border-beige-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div
                  onClick={() => setActivePost(post)}
                  className="relative aspect-[16/10] overflow-hidden bg-charcoal cursor-pointer"
                >
                  <img
                    src={post.image}
                    alt={post.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-charcoal/85 text-gold-light text-xs font-semibold">
                    {post.category}
                  </span>
                </div>

                <div className="p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-charcoal-muted mb-3">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-gold-dark" />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl font-semibold text-charcoal group-hover:text-gold-dark transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-beige-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal hover:text-gold-dark transition-colors cursor-pointer"
                    >
                      <span>Read Full Guide</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Article Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          onClick={() => setActivePost(null)}
          className="fixed inset-0 z-50 bg-charcoal/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in"
        >
          <article
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl bg-ivory rounded-3xl overflow-hidden shadow-2xl border border-gold/30 max-h-[90vh] flex flex-col"
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-charcoal/80 text-white hover:bg-gold hover:text-charcoal flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto">
              <img
                src={activePost.image}
                alt={activePost.alt}
                className="w-full h-64 sm:h-72 object-cover"
              />
              <div className="p-6 sm:p-10 space-y-5">
                <div className="flex flex-wrap items-center gap-3 text-xs text-charcoal-muted">
                  <span className="px-3 py-1 rounded-full bg-gold/20 text-gold-dark font-semibold">
                    {activePost.category}
                  </span>
                  <span>{activePost.date}</span>
                  <span>•</span>
                  <span>{activePost.readTime}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal leading-tight">
                  {activePost.title}
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-charcoal-muted leading-relaxed">
                  {activePost.content.map((para, index) => (
                    <p key={index}>{para}</p>
                  ))}
                </div>

                <div className="pt-6 border-t border-beige-200 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-charcoal-muted">
                    Want to explore this concept for your own rooms?
                  </p>
                  <Link
                    to="/quote"
                    onClick={() => setActivePost(null)}
                    className="px-6 py-2.5 rounded-full bg-charcoal text-ivory text-xs font-semibold hover:bg-gold hover:text-charcoal transition-colors"
                  >
                    Request Free Design Quote
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      )}

      <CtaBanner />
    </>
  );
}
