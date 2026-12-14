import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  AlertCircle,
  Calculator,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageHero from '../components/PageHero';
import { submitEnquiry } from '../services/emailService';

const ROOM_OPTIONS = [
  'Living Room',
  'Hall / Dining',
  'Bedroom',
  'Kitchen',
  'Full 2BHK Apartment',
  'Full 3BHK / Villa',
];

const BUDGET_RANGES = [
  'Under ₹35,000',
  '₹35,000 – ₹75,000',
  '₹75,000 – ₹1,50,000',
  '₹1,50,000 – ₹3,00,000',
  '₹3,00,000+ (Bespoke Villa / Duplex)',
];

const DESIGN_STYLES = [
  'Modern Minimal Cove',
  'Double Tray Ceiling',
  'Classic POP & Moldings',
  'Wooden Slat + Gypsum Hybrid',
  'Luxury Profile & Track Lighting',
  'Not Sure — Recommend for Me',
];

const MATERIAL_PREFS = [
  'Gypsum Board (Saint-Gobain)',
  'Plaster of Paris (POP)',
  'Gypsum + POP Hybrid',
  'Moisture-Resistant / PVC (Kitchen & Bath)',
  'Wood Veneer + Gypsum',
];

export default function QuotePage() {
  const [searchParams] = useSearchParams();
  const prefilledDesign = searchParams.get('design') || '';
  const prefilledRoom = searchParams.get('room') || '';
  const prefilledStyle = searchParams.get('style') || '';
  const prefilledService = searchParams.get('service') || '';

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    roomType: ROOM_OPTIONS.includes(prefilledRoom)
      ? prefilledRoom
      : 'Living Room',
    roomSizeSqFt: '250',
    budget: '₹35,000 – ₹75,000',
    designPreference: prefilledStyle
      ? `${prefilledStyle}${prefilledDesign ? ` (${prefilledDesign})` : ''}`
      : prefilledDesign || 'Modern Minimal Cove',
    materialPreference: 'Gypsum Board (Saint-Gobain)',
    timeline: 'Within 2–4 Weeks',
    message: prefilledService
      ? `Interested in: ${prefilledService}`
      : prefilledDesign
      ? `Requesting quote inspired by design: ${prefilledDesign}`
      : '',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  // Instant live rough ballpark range based on sq.ft & material
  const roughEstimate = useMemo(() => {
    const area = Math.max(40, Math.min(10000, Number(form.roomSizeSqFt) || 0));
    if (!area) return null;

    let minRate = 110;
    let maxRate = 145;
    if (form.materialPreference.includes('POP')) {
      minRate = 130;
      maxRate = 185;
    } else if (form.materialPreference.includes('Wood')) {
      minRate = 175;
      maxRate = 240;
    } else if (form.materialPreference.includes('Hybrid')) {
      minRate = 135;
      maxRate = 190;
    }

    return {
      min: (area * minRate).toLocaleString('en-IN'),
      max: (area * maxRate).toLocaleString('en-IN'),
    };
  }, [form.roomSizeSqFt, form.materialPreference]);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[+\d\s()-]{8,18}$/.test(form.phone.trim())) {
      next.phone = 'Please provide a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!form.roomSizeSqFt || Number(form.roomSizeSqFt) < 20) {
      next.roomSizeSqFt = 'Please enter approximate area in sq. ft. (min 20).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    if (!validate()) return;

    setSubmitting(true);
    try {
      const result = await submitEnquiry({
        ...form,
        roomSize: `${form.roomSizeSqFt} sq.ft`,
        source: 'Get Free Quote Page',
      });
      setStatus({ type: 'success', message: result.message });
    } catch {
      setStatus({
        type: 'error',
        message: 'Submission failed. Please try again or call our studio directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Get a Free Ceiling Quote"
        description="Request an itemized false ceiling or POP design quote based on your room size, budget, and architectural style preference."
        path="/quote"
      />

      <PageHero
        eyebrow="Free Estimation"
        title="Request Your Custom Ceiling Quote"
        subtitle="Share your room size, budget, and preferred design style to receive a tailored proposal and free site inspection."
        breadcrumb="Get a Quote"
      />

      <section className="py-14 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Detailed Quote Form */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-beige-200 p-7 sm:p-10 shadow-sm">
            {status.message && (
              <div
                role="alert"
                className={`mb-7 p-4 rounded-xl flex items-start gap-3 text-sm ${
                  status.type === 'success'
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : 'bg-red-50 text-red-900 border border-red-200'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="q-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    id="q-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full name"
                    className={`w-full px-4 py-3 rounded-xl bg-beige-50/70 border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                      errors.name ? 'border-red-400' : 'border-beige-200'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="q-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="q-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={`w-full px-4 py-3 rounded-xl bg-beige-50/70 border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                      errors.phone ? 'border-red-400' : 'border-beige-200'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="q-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="q-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3 rounded-xl bg-beige-50/70 border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                      errors.email ? 'border-red-400' : 'border-beige-200'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="q-city"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                  >
                    Locality / City
                  </label>
                  <input
                    id="q-city"
                    name="city"
                    type="text"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="e.g., Bandra West, Mumbai"
                    className="w-full px-4 py-3 rounded-xl bg-beige-50/70 border border-beige-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="q-room"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                  >
                    Room / Scope
                  </label>
                  <select
                    id="q-room"
                    name="roomType"
                    value={form.roomType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-beige-50/70 border border-beige-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  >
                    {ROOM_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="q-size"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                  >
                    Approx. Area (Sq. Ft.) *
                  </label>
                  <input
                    id="q-size"
                    name="roomSizeSqFt"
                    type="number"
                    min="20"
                    max="20000"
                    value={form.roomSizeSqFt}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-beige-50/70 border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 ${
                      errors.roomSizeSqFt ? 'border-red-400' : 'border-beige-200'
                    }`}
                  />
                  {errors.roomSizeSqFt && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.roomSizeSqFt}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="q-budget"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                  >
                    Target Budget
                  </label>
                  <select
                    id="q-budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-beige-50/70 border border-beige-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="q-style"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                  >
                    Design Preference
                  </label>
                  <select
                    id="q-style"
                    name="designPreference"
                    value={form.designPreference}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-beige-50/70 border border-beige-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  >
                    {!DESIGN_STYLES.includes(form.designPreference) && (
                      <option value={form.designPreference}>
                        {form.designPreference}
                      </option>
                    )}
                    {DESIGN_STYLES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="q-material"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                  >
                    Preferred Material
                  </label>
                  <select
                    id="q-material"
                    name="materialPreference"
                    value={form.materialPreference}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-beige-50/70 border border-beige-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                  >
                    {MATERIAL_PREFS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="q-notes"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                >
                  Additional Notes (Lighting, AC Ducts, Reference Links)
                </label>
                <textarea
                  id="q-notes"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Any specific chandelier points, concealed curtain pelmets, or preferred site-visit dates..."
                  className="w-full px-4 py-3 rounded-xl bg-beige-50/70 border border-beige-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gold text-charcoal font-semibold text-sm hover:bg-gold-light transition-all shadow-md disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Submitting Quote Request...' : 'Submit Free Quote Request'}
              </button>
            </form>
          </div>

          {/* Right Live Estimator & Guarantees */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-7 rounded-3xl bg-charcoal text-ivory border border-gold/30 shadow-lg">
              <div className="flex items-center gap-2.5 text-gold-light mb-3">
                <Calculator className="w-5 h-5" />
                <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                  Instant Ballpark Guide
                </span>
              </div>

              <p className="text-sm text-beige-200/85">
                Based on <strong className="text-white">{form.roomSizeSqFt || 0} sq.ft</strong>{' '}
                with <strong className="text-white">{form.materialPreference}</strong>:
              </p>

              {roughEstimate ? (
                <div className="my-5 p-4 rounded-2xl bg-charcoal-light border border-gold/25">
                  <p className="text-xs text-beige-200/75">Estimated Framing &amp; Board Range</p>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-gold-light mt-1">
                    ₹{roughEstimate.min} – ₹{roughEstimate.max}
                  </p>
                </div>
              ) : (
                <p className="my-4 text-sm text-beige-200/70">
                  Enter area in sq. ft. to preview indicative estimate.
                </p>
              )}

              <p className="text-xs text-beige-200/75 leading-relaxed">
                *Includes 0.55mm GI steel framing, certified boards/POP, joint
                taping &amp; primer-ready finish. Exact pricing is finalized after
                free laser site measurement.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-beige-50 border border-beige-200 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-charcoal flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-gold-dark" />
                <span>What Happens Next?</span>
              </h3>
              <ul className="space-y-3 text-sm text-charcoal-muted">
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                  <span>Same-day callback from our lead ceiling designer.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                  <span>Complimentary site visit with gypsum &amp; LED swatches.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-1" />
                  <span>Itemized written quote with zero hidden charges.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
