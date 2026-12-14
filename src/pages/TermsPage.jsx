import SeoHead from '../components/SeoHead';
import PageHero from '../components/PageHero';
import { SITE_CONFIG } from '../data/siteConfig';

export default function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions"
        description={`Terms and Conditions for false ceiling and POP design consultations, quotations, installation, and warranty coverage at ${SITE_CONFIG.brandName}.`}
        path="/terms"
      />

      <PageHero
        eyebrow="Studio Policies"
        title="Terms & Conditions"
        subtitle={`Clear service standards governing quotations, site execution, warranties, and website usage for ${SITE_CONFIG.brandName}.`}
        breadcrumb="Terms & Conditions"
      />

      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-beige-200 p-7 sm:p-12 shadow-sm space-y-8 text-sm sm:text-base text-charcoal-muted leading-relaxed">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                1. Quotations &amp; Site Verification
              </h2>
              <p>
                All online price ranges and preliminary calculator estimates are
                indicative. Final fixed quotations are issued in writing after our
                project engineer completes physical laser measurements, verifies
                structural beam depths, and confirms lighting/material choices.
                Written proposals remain valid for 30 days.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                2. Scope, Electrical &amp; HVAC Coordination
              </h2>
              <p>
                Our standard ceiling scope covers GI framing, gypsum/POP/wood
                boarding, joint taping, sanding, and primer-ready finish. Concealed
                AC copper piping, split/cassette ducting, and electrical point
                wiring must be pressure-tested and cleared prior to board closure, or
                coordinated under an agreed MEP addendum.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                3. Project Timelines &amp; Payment Milestones
              </h2>
              <p>
                Work commences upon receipt of the booking advance and signed 2D
                ceiling layout. Standard milestone schedules are split transparently
                across: (a) Design &amp; Material Mobilization, (b) GI Framing &amp;
                Boarding Completion, and (c) Final Lighting Cutouts &amp; Handover.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                4. 5-Year Structural Workmanship Warranty
              </h2>
              <p>
                {SITE_CONFIG.brandName} warrants structural GI framing alignment,
                fastener integrity, and joint workmanship for 5 years from the date
                of handover. Warranty excludes damage resulting from external roof or
                plumbing water leaks, unauthorized structural drilling, or natural
                calamities. Manufacturer warranties apply directly to third-party
                LED drivers and fixtures.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                5. Intellectual Property
              </h2>
              <p>
                All custom 3D ceiling concepts, CAD electrical layouts, photographs,
                and editorial articles published on this website remain the
                intellectual property of {SITE_CONFIG.brandName} and may not be
                reproduced commercially without prior written consent.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
