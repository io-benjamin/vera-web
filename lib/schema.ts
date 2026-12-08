import { site, type Faq } from './site';

export const businessId = `${site.url}/#business`;

export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': businessId,
    name: site.name,
    url: site.url,
    email: site.email,
    ...(site.phone ? { telephone: site.phoneTel } : {}),
    description: site.description,
    logo: `${site.url}/logo.svg`,
    image: `${site.url}/opengraph-image`,
    address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: 'US' },
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
    knowsAbout: ['Local SEO', 'Google Business Profile optimization', 'AI automation for small business', 'Business process automation', 'Business reporting and dashboards', 'Small business websites'],
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; serviceType: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: `${site.url}${opts.path}`,
    provider: { '@id': businessId },
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path === '/' ? '' : it.path}`,
    })),
  };
}
