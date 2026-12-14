import SeoHead from '../components/SeoHead';
import PageHero from '../components/PageHero';
import { SITE_CONFIG } from '../data/siteConfig';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description={`Privacy Policy for ${SITE_CONFIG.brandName}: learn how we collect, use, and protect your personal enquiry and project information.`}
        path="/privacy-policy"
      />

      <PageHero
        eyebrow="Legal & Trust"
        title="Privacy Policy"
        subtitle={`Last updated: December 2026 • How ${SITE_CONFIG.brandName} collects, safeguards, and respects your personal data.`}
        breadcrumb="Privacy Policy"
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-beige-200 p-7 sm:p-12 shadow-sm space-y-8 text-sm sm:text-base text-charcoal-muted leading-relaxed">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                1. Information We Collect
              </h2>
              <p>
                When you submit a contact enquiry, request a free ceiling quotation,
                or book a site inspection with {SITE_CONFIG.brandName}, we may collect:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-1.5">
                <li>
                  Contact information such as your full name, phone or WhatsApp
                  number, and email address.
                </li>
                <li>
                  Project details including your property address or locality, room
                  dimensions, budget range, and preferred ceiling design styles.
                </li>
                <li>
                  Basic technical usage data (browser type, pages visited, and
                  referring links) collected through standard analytics cookies.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                2. How We Use Your Information
              </h2>
              <p>We strictly use your information to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-1.5">
                <li>
                  Respond to your enquiries, schedule on-site laser measurements,
                  and prepare itemized false ceiling or POP design proposals.
                </li>
                <li>
                  Coordinate project installation milestones, lighting layouts, and
                  post-handover warranty support.
                </li>
                <li>
                  Improve our website navigation, gallery organization, and
                  estimation accuracy.
                </li>
              </ul>
              <p className="mt-3">
                We never sell, rent, or trade your personal contact information to
                third-party lead brokers or marketing lists.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                3. Cookies &amp; Analytics
              </h2>
              <p>
                Our website uses essential session cookies and lightweight
                performance analytics to remember filter preferences and measure page
                speed. You can disable cookies anytime through your browser
                settings without affecting your ability to browse designs or call
                our studio directly.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                4. Data Security &amp; Retention
              </h2>
              <p>
                Enquiry forms are transmitted over encrypted HTTPS connections. We
                retain project drawings and contact records only as long as
                necessary to deliver active estimates, warranty obligations, and
                statutory accounting records.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                5. Your Rights
              </h2>
              <p>
                You have the right to request access to the personal information we
                hold about you, ask for corrections to inaccurate details, or request
                complete deletion of your enquiry records at any time.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                6. Contact Details for Privacy Requests
              </h2>
              <p>
                For any privacy questions or data deletion requests, please reach out
                to our studio data coordinator:
              </p>
              <div className="mt-4 p-5 rounded-2xl bg-beige-50 border border-beige-200 text-charcoal text-sm space-y-1">
                <p className="font-semibold">{SITE_CONFIG.brandName}</p>
                <p>
                  {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2}
                </p>
                <p>Email: {SITE_CONFIG.email}</p>
                <p>Phone: {SITE_CONFIG.phoneDisplay}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
