import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead title="Page Not Found" path="/404" />
      <section className="py-24 sm:py-32 bg-ivory text-center px-4">
        <span className="text-xs uppercase tracking-[0.25em] text-gold-dark font-semibold">
          404 Error
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal mt-3">
          This Ceiling View Doesn’t Exist
        </h1>
        <p className="mt-4 text-sm sm:text-base text-charcoal-muted max-w-md mx-auto">
          The page you are looking for may have moved. Explore our ceiling gallery
          or return to the studio homepage.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal text-ivory text-sm font-medium hover:bg-gold hover:text-charcoal transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/gallery"
            className="px-6 py-3 rounded-full border border-beige-300 text-charcoal text-sm font-medium hover:border-gold transition-colors"
          >
            View Gallery
          </Link>
        </div>
      </section>
    </>
  );
}
