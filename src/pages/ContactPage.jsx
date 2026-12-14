import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageHero from '../components/PageHero';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { submitEnquiry } from '../services/emailService';

const ROOM_TYPES = [
  'Living Room',
  'Hall / Dining Area',
  'Master Bedroom',
  'Kitchen',
  'Full Home (2BHK / 3BHK / Villa)',
  'POP Molding / Renovation',
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    roomType: 'Living Room',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[+\d\s()-]{8,18}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share at least a brief note about your project.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    if (!validate()) return;

    setSubmitting(true);
    try {
      const result = await submitEnquiry({
        ...form,
        source: 'Contact Us Page',
      });
      setStatus({ type: 'success', message: result.message });
      setForm({
        name: '',
        phone: '',
        email: '',
        roomType: 'Living Room',
        message: '',
      });
      setErrors({});
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send right now. Please call or WhatsApp us directly for immediate assistance.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Get in touch with RAJ ENTERIOR for false ceiling and POP design consultations, studio visits, click-to-call, WhatsApp support, and directions."
        path="/contact"
      />

      <PageHero
        eyebrow="Reach Out"
        title="Contact Our Ceiling Design Studio"
        subtitle="Have floor plans ready or want a free site visit? Send a message, call us directly, or drop by our Bandra design arcade."
        breadcrumb="Contact Us"
      />

      <section className="py-16 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-beige-50 border border-beige-200 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                  Studio Details
                </span>
                <h2 className="font-serif text-2xl font-semibold text-charcoal mt-1">
                  Visit or Speak With an Architect
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-charcoal text-gold flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">Studio Address</p>
                    <p className="text-charcoal-muted mt-0.5">
                      {SITE_CONFIG.address.line1}
                      <br />
                      {SITE_CONFIG.address.line2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-charcoal text-gold flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">Phone</p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="text-charcoal-muted hover:text-gold-dark transition-colors block mt-0.5"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                    <span className="text-xs text-charcoal-muted">
                      Studio Desk: {SITE_CONFIG.secondaryPhoneDisplay}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-charcoal text-gold flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">Email</p>
                    <a
                      href={SITE_CONFIG.emailHref}
                      className="text-charcoal-muted hover:text-gold-dark transition-colors block mt-0.5"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-charcoal text-gold flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-charcoal">Working Hours</p>
                    {SITE_CONFIG.workingHours.map((item) => (
                      <p key={item.day} className="text-charcoal-muted mt-0.5">
                        <span className="font-medium text-charcoal">{item.day}:</span>{' '}
                        {item.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Click-to-Call & WhatsApp */}
              <div className="pt-4 border-t border-beige-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-charcoal text-ivory text-xs font-semibold hover:bg-gold hover:text-charcoal transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Click to Call</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#1B8A4B] text-white text-xs font-semibold hover:bg-[#15733E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-3xl overflow-hidden border border-beige-200 shadow-sm h-72 bg-beige-100">
              <iframe
                title="RAJ ENTERIOR Studio Map"
                src={SITE_CONFIG.address.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-3xl bg-white border border-beige-200 shadow-sm">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Send an Enquiry
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1">
                Book a Free Site Consultation
              </h2>
              <p className="text-sm text-charcoal-muted mt-2 mb-7">
                Fill out the details below and our ceiling project coordinator will
                reach out within 2 business hours.
              </p>

              {status.message && (
                <div
                  role="alert"
                  className={`mb-6 p-4 rounded-xl flex items-start gap-3 text-sm ${status.type === 'success'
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

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g., Rohan Kulkarni"
                      className={`w-full px-4 py-3 rounded-xl bg-beige-50/70 border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 ${errors.name ? 'border-red-400' : 'border-beige-200'
                        }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 py-3 rounded-xl bg-beige-50/70 border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 ${errors.phone ? 'border-red-400' : 'border-beige-200'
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
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-beige-50/70 border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 ${errors.email ? 'border-red-400' : 'border-beige-200'
                        }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-room"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                    >
                      Room Type *
                    </label>
                    <select
                      id="contact-room"
                      name="roomType"
                      value={form.roomType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-beige-50/70 border border-beige-200 text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
                    >
                      {ROOM_TYPES.map((room) => (
                        <option key={room} value={room}>
                          {room}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-2"
                  >
                    Project Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your apartment/villa location, ceiling condition, preferred lighting, or timeline..."
                    className={`w-full px-4 py-3 rounded-xl bg-beige-50/70 border text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 ${errors.message ? 'border-red-400' : 'border-beige-200'
                      }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-charcoal text-ivory font-semibold text-sm hover:bg-gold hover:text-charcoal transition-all duration-300 disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
