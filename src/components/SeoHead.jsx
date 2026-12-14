import { useEffect } from 'react';
import { LOCAL_BUSINESS_SCHEMA, SITE_CONFIG } from '../data/siteConfig';

/**
 * Updates per-route <title>, <meta> description / OG tags, and JSON-LD Schema.org
 * structured data without relying on external React 19-incompatible helmet libs.
 */
export default function SeoHead({
  title,
  description,
  schema = LOCAL_BUSINESS_SCHEMA,
  path = '',
}) {
  const fullTitle = title
    ? `${title} | ${SITE_CONFIG.brandName}`
    : `${SITE_CONFIG.brandName} | ${SITE_CONFIG.brandTagline}`;

  const metaDescription =
    description ||
    'Bespoke false ceiling, gypsum board, and POP ceiling designs for living rooms, halls, bedrooms, and kitchens. Free site consultation and custom 3D lighting concepts.';

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          el.setAttribute('property', selector.match(/property="([^"]+)"/)[1]);
        } else {
          el.setAttribute('name', selector.match(/name="([^"]+)"/)[1]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', metaDescription);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', metaDescription);
    setMeta('meta[property="og:type"]', 'content', 'website');
    setMeta('meta[property="og:url"]', 'content', `${SITE_CONFIG.siteUrl}${path}`);

    // Inject / replace page JSON-LD schema
    const scriptId = 'aurelia-json-ld';
    let scriptEl = document.getElementById(scriptId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schema);
  }, [fullTitle, metaDescription, path, schema]);

  return null;
}
