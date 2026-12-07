// Single source of truth for Vera's business facts, navigation, services and prices.
// Change a price or a phone number here and every page, plus the structured data, follows.

export const site = {
  name: 'Vera',
  url: 'https://tryvera.dev',
  email: 'hello@tryvera.dev',
  // Set to null to hide the phone everywhere.
  phone: '(804) 655-1368' as string | null,
  phoneTel: '+18046551368',
  city: 'Chester',
  region: 'VA',
  areaServed: ['Chester, VA', 'Chesterfield County, VA', 'Richmond, VA', 'Midlothian, VA', 'Henrico, VA'],
  tagline: 'Organic local SEO and practical AI for small businesses. No ads.',
  description:
    'Vera helps small businesses in Chester and Richmond, VA get found on Google without ads, then sets up practical AI that answers missed calls, drafts review replies and follows up on quotes.',
};

export const nav = [
  { href: '/local-seo', label: 'Get found' },
  { href: '/ai', label: 'Get time back' },
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
];

export const footerNav = [
  {
    title: 'Services',
    links: [
      { href: '/local-seo', label: 'Local SEO' },
      { href: '/local-seo/google-business-profile', label: 'Google Business Profile' },
      { href: '/ai', label: 'Practical AI' },
      { href: '/websites', label: 'Websites' },
      { href: '/pricing', label: 'Pricing' },
    ],
  },
  {
    title: 'Vera',
    links: [
      { href: '/work', label: 'Work' },
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
      { href: '/free-website-check', label: 'Free website check' },
      { href: '/privacy', label: 'Privacy' },
    ],
  },
  {
    title: 'Areas & guides',
    links: [
      { href: '/local-seo/chesterfield-va', label: 'Chesterfield & Chester' },
      { href: '/local-seo/richmond-va', label: 'Richmond' },
      { href: '/local-seo/midlothian-va', label: 'Midlothian' },
      { href: '/local-seo/restaurants', label: 'Restaurants & food trucks' },
      { href: '/local-seo/home-services', label: 'Home services' },
      { href: '/guides', label: 'Guides' },
    ],
  },
];

// Kinds of businesses Vera works with. Used on the homepage and service pages.
export const industries = [
  { name: 'Restaurants & food trucks', searches: 'tacos near me · lunch open now' },
  { name: 'Salons & barbers', searches: 'hair salon near me · fade haircut' },
  { name: 'Contractors & home services', searches: 'plumber open now · roof repair' },
  { name: 'Clinics, dentists & vets', searches: 'dentist accepting new patients' },
  { name: 'Shops & boutiques', searches: 'gift shop near me · florist' },
  { name: 'Auto repair & detailing', searches: 'oil change near me · brake repair' },
  { name: 'Gyms & studios', searches: 'yoga class near me · personal trainer' },
  { name: 'Professional services', searches: 'accountant near me · notary' },
];

export type Plan = {
  name: string;
  price: string;
  per: string;
  kind: string;
  desc: string;
  features?: string[];
};

// SEO prices come from the draft business-setup doc. AI prices set by Ben 12/7: setup fee + monthly retainer.
export const pricing: Record<'seo' | 'ai' | 'web', { label: string; plans: Plan[] }> = {
  seo: {
    label: 'Get found',
    plans: [
      { name: 'Audit', price: '$250', per: 'one time', kind: 'Start', desc: "Where you rank, what's holding you back, and a fix list in order. Credited toward Foundation if you sign up within 30 days." },
      { name: 'Foundation', price: '$600–900', per: 'one time', kind: 'Setup', desc: 'Google profile, top listings, on-site fixes, Search Console and analytics, and a review link and QR card.' },
      { name: 'Maintain', price: '$300', per: '/ month', kind: 'Monthly', desc: 'Weekly Google posts, review replies, photo updates, listing checks, 10 tracked searches and a one-page monthly report.' },
      { name: 'Grow', price: '$650', per: '/ month', kind: 'Monthly', desc: 'Everything in Maintain, plus 2 pages or posts a month, local links and citations, 25 tracked searches and a monthly call.' },
    ],
  },
  ai: {
    label: 'Get time back',
    plans: [
      { name: 'Discovery', price: 'Free', per: '30 min', kind: 'Start', desc: 'We find the jobs eating your week and pick one to automate first.' },
      { name: 'Single job', price: '$450', per: 'setup + $79 / month', kind: 'Setup + monthly', desc: 'One AI job, like missed-call text-back or drafted review replies, set up, tuned and looked after.' },
      { name: 'Front desk', price: '$750', per: 'setup + $249 / month', kind: 'Setup + monthly', desc: 'Missed calls, texts, review replies and common questions handled, with you approving anything new.' },
      { name: 'Custom', price: 'From $2,000', per: 'setup, monthly quoted per project', kind: 'Setup + monthly', desc: 'Quotes, bookings and follow-ups wired into the tools you already use.' },
    ],
  },
  web: {
    label: 'Websites',
    plans: [
      { name: 'Starter', price: '$499', per: 'one time', kind: 'Site', desc: '1 to 3 pages, mobile-first, built to rank from day one.' },
      { name: 'Business', price: '$899', per: 'one time', kind: 'Site', desc: '5 to 7 pages, custom design and a full local SEO setup.' },
      { name: 'Custom', price: "Let's talk", per: '', kind: 'Site', desc: 'Booking, ordering, databases, whatever the business needs.' },
    ],
  },
};

export const launchOffer = 'First 3 clients get 40% off their first 3 months, in exchange for a case study.';

export type Faq = { q: string; a: string };

export const seoFaqs: Faq[] = [
  { q: 'How long until I move up on Google?', a: 'Google profile and listing fixes often show within a few weeks. Website and content work usually takes a few months. You see the numbers every month either way, measured against where you started.' },
  { q: 'Can you guarantee the #1 spot?', a: "No one honest can. Google decides rankings. We guarantee the work, and we show you every change we made and what moved." },
  { q: 'Do I have to pay for ads?', a: 'No. Everything Vera does is organic: your Google profile, listings, reviews and website. You can stop paying us and keep everything we built.' },
  { q: 'Do I need a new website?', a: 'Usually not. The audit tells you whether your current site is holding you back and what to fix first.' },
  { q: 'What do you need from me?', a: 'Manager access to your Google Business Profile, a few recent photos, and 30 minutes to tell us about your customers.' },
];

export const aiFaqs: Faq[] = [
  { q: 'Will AI talk to my customers without me knowing?', a: 'Only within rules you set. Anything outside them, like a complaint or a big order, comes straight to you.' },
  { q: 'Do I need new software?', a: 'No. We set it up inside the phone, Google profile, inbox and booking tools you already use.' },
  { q: 'What if it doesn’t help?', a: "If it isn't saving you time after a month, we switch it off." },
];

export type CaseStudy = {
  slug: string;
  name: string;
  type: string;
  location: string;
  url?: string;
  summary: string;
  status: 'in-progress' | 'done';
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'tacontigo',
    name: 'Tacontigo',
    type: 'Taco truck',
    location: 'Chester, VA',
    url: 'https://rvatacontigo.com',
    summary: "Our first local SEO client is our own family's taco truck. We're publishing the results as they come in.",
    status: 'in-progress',
  },
];

export const pastWork = [
  { name: 'RVA Tacontigo', type: 'Website', url: 'https://rvatacontigo.com', desc: 'Taco truck site with menu, hours and catering.' },
];
