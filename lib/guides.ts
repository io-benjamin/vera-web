// Guides under /guides. Plain answers to questions small business owners ask before they hire anyone.
// Each guide targets one search. Keep facts checkable and update `updated` when you change one.

export type GuideBlock = { h?: string; p?: string[]; list?: string[] };

export type Guide = {
  slug: string;
  title: string;
  /** Short title for cards and breadcrumbs. */
  short: string;
  description: string;
  published: string;
  updated: string;
  readMinutes: number;
  intro: string;
  blocks: GuideBlock[];
  cta: { label: string; href: string };
};

export const guides: Guide[] = [
  {
    slug: 'local-seo-cost-richmond',
    title: 'How Much Does Local SEO Cost for a Richmond Small Business?',
    short: 'What local SEO costs',
    description:
      'What small businesses in Richmond and Chesterfield, VA pay for local SEO, what you should get for it, and the red flags to watch for.',
    published: '2026-12-07',
    updated: '2026-12-07',
    readMinutes: 4,
    intro:
      "Most small businesses pay somewhere between about $300 and $1,500 a month for ongoing local SEO, plus a one-time setup. Where you land depends on how crowded your category is and how much catching up your listing and website need. Here's what each price level should get you, and what we charge.",
    blocks: [
      {
        h: 'What you are paying for',
        list: [
          'An audit: where you rank today next to your competitors, and what is holding you back.',
          'A one-time setup that gets your Google listing, your listings across the web and your website working together.',
          'Monthly upkeep that keeps you climbing and protects what you have, with a report that shows calls, direction requests and map position.',
        ],
      },
      {
        h: 'What changes the price',
        p: [
          "Competition is the big one. A plumber in Richmond's map results is up against dozens of established companies. A bakery in Chester may be up against three. The more crowded your category, the more work it takes to move up and stay there.",
        ],
      },
      {
        h: 'What we charge',
        p: [
          'Our business assessment is $299 and is credited toward any project you start within 30 days. Foundation setup is $600 to $900 depending on how much needs fixing. After that, Maintain is $300 a month and Grow is $650 a month. Every plan is organic. We never run ads.',
        ],
      },
      {
        h: 'Red flags',
        list: [
          'A guaranteed #1 ranking. Google decides rankings, and nobody honest can promise one.',
          "You don't own the work. You should own your listing, your website and everything built on them, and keep it all if you leave.",
          'A report full of numbers that are not calls, direction requests, map position or reviews.',
          'Fake reviews or paid links. Both can get your listing suspended.',
          'A contract of six months or more before you have seen any results.',
        ],
      },
    ],
    cta: { label: 'See where you rank, free', href: '/free-website-check' },
  },
  {
    slug: 'google-listing-warning-signs',
    title: '6 Signs Your Google Listing Is Costing You Customers',
    short: 'Is your listing costing you?',
    description:
      'Six signs your Google Business Profile is sending customers to competitors, from a Chester, VA local SEO studio. If two or more sound familiar, it is worth a look.',
    published: '2026-12-07',
    updated: '2026-12-07',
    readMinutes: 3,
    intro:
      "Most people pick a local business straight from Google, without ever opening a website. That makes your listing your storefront. Here are six signs it's quietly sending customers to the business down the road.",
    blocks: [
      {
        h: '1. Competitors with fewer reviews show up above you',
        p: ["Reviews matter, but they aren't the only thing Google weighs. If businesses with worse ratings outrank you, something else on your listing is holding you back."],
      },
      {
        h: "2. You only show up when people search your name",
        p: ["If customers who already know you can find you, but people searching for what you do can't, your listing isn't telling Google enough about your business."],
      },
      {
        h: "3. Calls are flat even though you're busy and well reviewed",
        p: ['Word of mouth keeps a good business going. A strong listing brings in the people who have never heard of you.'],
      },
      {
        h: '4. Your hours, phone or website are wrong anywhere online',
        p: ['Google checks your details against dozens of other sites. When they disagree, it trusts you less, and customers who show up to a closed door rarely come back.'],
      },
      {
        h: "5. Your newest review or photo is months old",
        p: ['Customers and Google both read an inactive listing as a business that might not be around much longer.'],
      },
      {
        h: '6. The "Website" button goes nowhere useful',
        p: ["No website, a broken link, or a link to someone else's page loses the customer who wanted one more look before calling."],
      },
      {
        h: 'What to do about it',
        p: ['If two or more of these sound familiar, run the free check or call us. We look at your listing next to your top competitors and tell you, in plain words, what is costing you calls. Fixing it is what we do every day.'],
      },
    ],
    cta: { label: 'Check my listing, free', href: '/free-website-check' },
  },
  {
    slug: 'google-reviews-matter',
    title: 'Why Google Reviews Decide Who Gets the Call',
    short: 'Why reviews matter',
    description:
      "How Google reviews affect where you show up and whether people call, the review shortcuts that can get a listing suspended, and how Vera handles reviews for local businesses.",
    published: '2026-12-07',
    updated: '2026-12-07',
    readMinutes: 3,
    intro:
      'When three businesses show up on the map, most people look at the stars, the number of reviews and how recent they are, then call one. Reviews also help decide which three show up in the first place. That makes a steady stream of honest reviews one of the best investments a local business can make.',
    blocks: [
      {
        h: 'What reviews do for you',
        list: [
          'Move you up: a steady flow of recent reviews is one of the signals Google uses for the map.',
          'Win the click: when ratings are close, the business with more, and more recent, reviews usually gets the call.',
          'Answer questions for you: customers describe your work in their own words, which sells better than any ad.',
          'Show you care: replies, especially to the rare bad review, tell new customers how you treat people.',
        ],
      },
      {
        h: 'Shortcuts that can cost you everything',
        p: ["Google removes reviews that break its rules and can restrict or suspend the listing. Paying for reviews or offering anything in return, asking only the customers you expect to be happy, and reviews from family, staff or other businesses all count. A listing with fewer honest reviews beats a suspended one every time."],
      },
      {
        h: 'How we handle it',
        p: ['We set up a review habit that fits how your business already runs, so asking takes no extra time, and we write a thoughtful reply to every review in your voice, good or bad. You see the count and your rating move in every monthly report.'],
      },
    ],
    cta: { label: 'Get a free review check', href: '/free-website-check' },
  },
  {
    slug: 'missed-call-text-back',
    title: 'Missed Calls Are Missed Jobs: Missed-Call Text Back for Small Business',
    short: 'Missed-call text back',
    description:
      'What missed-call text back does for a small business, who it helps most, and how Vera sets it up on the number you already have.',
    published: '2026-12-07',
    updated: '2026-12-07',
    readMinutes: 3,
    intro:
      "When you miss a call, most people don't leave a voicemail. They call the next business on the list. Missed-call text back sends them a friendly text from your business within seconds, so the conversation keeps going while you finish what you were doing.",
    blocks: [
      {
        h: 'What the caller sees',
        p: ['"Sorry we missed you, this is [your business]. How can we help?" They reply by text, get their question answered or a time booked, and you never lost them. Anything that needs you, like a complaint or a big job, comes straight to your phone.'],
      },
      {
        h: 'Who it helps most',
        p: [
          "Businesses where the owner can't always pick up: contractors on a job, a kitchen during the rush, a stylist with a client in the chair. If you miss even a few calls a week, it usually pays for itself with one saved job.",
        ],
      },
      {
        h: 'What it takes from you',
        p: [
          "About 30 minutes on a call to tell us how you answer common questions. We handle the setup, the phone side and the texting rules carriers require, and we tune it for the first month. There's usually a small monthly cost for the phone and texting service, and we quote everything up front.",
        ],
      },
    ],
    cta: { label: 'Book a free 30-minute call', href: '/contact' },
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
