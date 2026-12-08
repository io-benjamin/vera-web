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
  tagline: 'Your business. Better connected.',
  description:
    'Vera is the technology partner for small businesses in Chester and Richmond, VA. We help you get found on Google without ads, take repeat work off your plate with practical AI, and see how your business is really doing.',
};

// The three things Vera takes responsibility for: Growth, Operations, Intelligence.
export const pillars = [
  { n: '01', name: 'Growth', href: '/local-seo', title: 'Get found', desc: 'More people find you on Google and Maps, and more of them call. You see the climb every month.', cta: 'How we grow you' },
  { n: '02', name: 'Operations', href: '/ai', title: 'Get time back', desc: 'Leads answered, follow-ups sent and your tools talking to each other, so the busywork stops landing on you.', cta: 'What we take off your plate' },
  { n: '03', name: 'Intelligence', href: '/intelligence', title: 'Know your numbers', desc: 'Sales, jobs and leads in one place, with a plain-English summary of what changed and what to do next.', cta: 'See the numbers' },
];

export const nav = [
  { href: '/local-seo', label: 'Growth' },
  { href: '/ai', label: 'Operations' },
  { href: '/intelligence', label: 'Intelligence' },
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
];

export const footerNav = [
  {
    title: 'Services',
    links: [
      { href: '/local-seo', label: 'Growth: local SEO' },
      { href: '/local-seo/google-business-profile', label: 'Google Business Profile' },
      { href: '/ai', label: 'Operations: practical AI' },
      { href: '/intelligence', label: 'Intelligence: reporting' },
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

// Kinds of businesses Vera works with: any owner-run business where the work has outgrown
// doing it all by hand. `searches` is what their customers type; `wins` is what Vera fixes inside.
export const industries = [
  { name: 'Contractors & trades', searches: 'roof repair · electrician near me', wins: 'Quotes followed up · jobs scheduled' },
  { name: 'Home services', searches: 'plumber open now · house cleaning', wins: 'Missed calls caught · crews dispatched' },
  { name: 'Staffing', searches: 'skilled labor staffing richmond', wins: 'Requests logged · candidates followed up' },
  { name: 'Restaurants & food trucks', searches: 'tacos near me · lunch open now', wins: 'Catering leads · sales by day' },
  { name: 'Clinics, dentists & vets', searches: 'dentist accepting new patients', wins: 'Intake forms · reminders sent' },
  { name: 'Professional services', searches: 'accountant near me · notary', wins: 'Client intake · documents in order' },
  { name: 'Salons & studios', searches: 'hair salon near me · yoga class', wins: 'Bookings filled · no-shows down' },
  { name: 'Shops & auto repair', searches: 'oil change near me · florist', wins: 'Repeat customers · stock in view' },
];

export type Plan = {
  name: string;
  price: string;
  per: string;
  kind: string;
  desc: string;
  features?: string[];
};

// Start-here ladder and Partner plan from the technology-partner plan (Ben, 12/8). Proposed prices, still being tested.
// Growth prices from the business-setup doc. Operations prices set by Ben 12/7: setup fee + monthly retainer.
export const pricing: Record<'start' | 'growth' | 'operations' | 'web', { label: string; plans: Plan[] }> = {
  start: {
    label: 'Start here',
    plans: [
      { name: 'Rank check', price: 'Free', per: '2 minutes', kind: 'Start', desc: 'See where your website stands on Google, with the full report sent to your inbox.' },
      { name: 'Assessment', price: '$299', per: 'one time', kind: 'Assess', desc: 'How you get customers, the tools you use and where time goes, with a 90-day plan in priority order. Credited toward any project.' },
      { name: 'Projects', price: 'From $750', per: 'one time, quoted up front', kind: 'Implement', desc: 'We put the plan in place: Google visibility, follow-ups, connected tools or a reporting dashboard.' },
      { name: 'Partner', price: '$750–1,500', per: '/ month', kind: 'Partner', desc: 'Your outsourced tech team. We run and improve what we built, report every month and meet with you on what is next.' },
    ],
  },
  growth: {
    label: 'Growth',
    plans: [
      { name: 'Foundation', price: '$600–900', per: 'one time', kind: 'Setup', desc: 'Google profile, top listings, on-site fixes, Search Console and analytics, and a review link and QR card.' },
      { name: 'Maintain', price: '$300', per: '/ month', kind: 'Monthly', desc: 'Weekly Google posts, review replies, photo updates, listing checks, 10 tracked searches and a one-page monthly report.' },
      { name: 'Grow', price: '$650', per: '/ month', kind: 'Monthly', desc: 'Everything in Maintain, plus 2 pages or posts a month, local links and citations, 25 tracked searches and a monthly call.' },
    ],
  },
  operations: {
    label: 'Operations',
    plans: [
      { name: 'Single job', price: '$450', per: 'setup + $79 / month', kind: 'Setup + monthly', desc: 'One AI job, like missed-call text-back or drafted review replies, set up, tuned and looked after.' },
      { name: 'Front desk', price: '$750', per: 'setup + $249 / month', kind: 'Setup + monthly', desc: 'Missed calls, texts, review replies and common questions handled, with you approving anything new.' },
      { name: 'Custom', price: 'From $2,000', per: 'setup, monthly quoted per project', kind: 'Setup + monthly', desc: 'Leads, quotes, bookings and follow-ups wired into the tools you already use.' },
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

// What each Partner plan covers. Written limits keep the partnership clear for both sides.
export const partnerPlans = [
  { name: 'Partner', price: '$750', per: '/ month', items: ['Up to 3 workflows looked after', '5 hours of improvements a month', 'Reply within 1 business day', 'Monthly report and a 30-minute call'] },
  { name: 'Partner Plus', price: '$1,500', per: '/ month', items: ['Up to 8 workflows looked after', '12 hours of improvements a month', 'Same-day reply on business days', 'Live dashboard and a monthly strategy meeting'] },
];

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

export const intelFaqs: Faq[] = [
  { q: 'Do I have to change software?', a: 'No. We work with what you already run, like your POS, accounting, spreadsheets and inbox, and bring the numbers together.' },
  { q: 'Who can see my data?', a: 'You and the people you choose. We only connect what we need, and you can disconnect anything at any time.' },
  { q: 'What does it cost?', a: 'Reporting is set up as a project, quoted up front after the assessment. Partner Plus includes a live dashboard.' },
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
