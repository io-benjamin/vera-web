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
      'What small businesses in Richmond and Chesterfield, VA actually pay for local SEO, what each price level should include, and the red flags to watch for.',
    published: '2026-12-07',
    updated: '2026-12-07',
    readMinutes: 5,
    intro:
      "Most small businesses pay somewhere between about $300 and $1,500 a month for ongoing local SEO, plus a one-time setup. Where you land depends on how crowded your category is and how much work your profile and website need. Here's what each level should get you, and what we charge.",
    blocks: [
      {
        h: 'The three things you pay for',
        list: [
          'An audit: where you rank today, next to your competitors, and a fix list in order. Usually a few hundred dollars, often credited toward setup.',
          'A one-time setup: fixing your Google Business Profile, your listings across the web and the basics on your website. Usually several hundred to a couple thousand dollars.',
          'Monthly upkeep: weekly posts and photos, review replies, listing checks, new pages, local links and a report. This is where most of the price range comes from.',
        ],
      },
      {
        h: 'What changes the price',
        p: [
          "Competition is the big one. A plumber in Richmond's map pack is up against dozens of established companies. A bakery in Chester may be up against three. More competition means more pages, more reviews and more links before you move.",
          "The state of what you have matters too. A profile in the wrong category with old hours is cheap to fix. A website Google can't read properly takes longer.",
        ],
      },
      {
        h: 'What we charge',
        p: [
          'Our audit is $250 and is credited toward setup if you sign up within 30 days. Foundation setup is $600 to $900 depending on how much needs fixing. After that, Maintain is $300 a month and Grow, which adds new pages and local links, is $650 a month. Every plan is organic. We never run ads.',
        ],
      },
      {
        h: 'Red flags',
        list: [
          'A guaranteed #1 ranking. Google decides rankings, and nobody honest can promise one.',
          "You don't own the work. You should own your profile, your website and your listings, and keep them if you leave.",
          'No report, or a report full of numbers that are not calls, direction requests, map position or reviews.',
          'Fake reviews or paid links. Both can get your profile suspended.',
          'A contract of six months or more before you have seen any results.',
        ],
      },
      {
        h: 'Can I do it myself?',
        p: [
          "Yes, a lot of it. If you have a few hours a month, start with our free Google Business Profile checklist. Most owners who hire help do it because they'd rather spend those hours running the business.",
        ],
      },
    ],
    cta: { label: 'See where you rank, free', href: '/free-website-check' },
  },
  {
    slug: 'google-business-profile-checklist',
    title: 'Google Business Profile Checklist: Fix Yours in an Afternoon',
    short: 'Google profile checklist',
    description:
      'A step-by-step Google Business Profile checklist for small businesses: name, categories, hours, services, photos, posts and reviews. Most of it takes an afternoon.',
    published: '2026-12-07',
    updated: '2026-12-07',
    readMinutes: 6,
    intro:
      "Your Google Business Profile decides whether you show up on the map, and most people pick a business from it without ever opening the website. Here's the checklist we run on every new client. You can do most of it yourself in an afternoon.",
    blocks: [
      {
        h: '1. The basics',
        list: [
          "Name: your real business name, exactly as it appears on your sign. Don't add keywords or cities. Google can suspend profiles that do.",
          'Phone: a local number, and the same one on your website and every other listing.',
          "Website: your home page or the page for this location.",
          "Address or service area: if customers come to you, show your address. If you go to them, hide it and list the towns you serve.",
        ],
      },
      {
        h: '2. Categories',
        p: [
          "Your primary category is the most important choice on the profile. Pick the most specific one that describes your main business, like \"Mexican restaurant\" instead of \"Restaurant\". Then add the secondary categories that honestly fit. Google allows up to nine.",
          'Look at the top three businesses on the map for your main search. Their categories are a good hint.',
        ],
      },
      {
        h: '3. Hours',
        list: [
          'Regular hours that match what is on your door.',
          'Holiday hours set ahead of every holiday. Wrong hours are one of the fastest ways to lose a customer for good.',
          'Special hours, like delivery or pickup windows, if they apply.',
        ],
      },
      {
        h: '4. Services, products and menu',
        p: [
          "List each service in your customers' words, with a short description. Restaurants should link or upload a menu. This gives Google more ways to match you to specific searches.",
        ],
      },
      {
        h: '5. Description',
        p: [
          "You get 750 characters. Say what you do, who you do it for and where, in plain sentences. Skip links and phone numbers there; they have their own fields.",
        ],
      },
      {
        h: '6. Photos',
        list: [
          'Your logo and a cover photo.',
          'The outside, so people recognize you when they pull up.',
          'Your work: dishes, finished jobs, the team, the space.',
          'Add a few new photos every month.',
        ],
      },
      {
        h: '7. Posts and reviews',
        list: [
          'One post a week: a special, a recent job, an event or a tip.',
          'Get your review link from the profile and ask every happy customer, every time.',
          'Reply to every review, good and bad, within a couple of days.',
        ],
      },
      {
        h: '8. Keep it safe',
        p: [
          "Anyone can suggest edits to your profile, and Google sometimes accepts them. Check it every couple of weeks, and make sure at least two people you trust have owner or manager access.",
        ],
      },
    ],
    cta: { label: 'Get a free profile check', href: '/free-website-check' },
  },
  {
    slug: 'get-more-google-reviews',
    title: 'How to Get More Google Reviews Without Breaking the Rules',
    short: 'Getting more reviews',
    description:
      "Practical ways for small businesses to get more Google reviews, what Google's rules forbid, and how to reply to good and bad reviews.",
    published: '2026-12-07',
    updated: '2026-12-07',
    readMinutes: 4,
    intro:
      'More recent reviews help you rank and help people choose you. The good news is that most happy customers will leave one if you make it easy and ask at the right moment. The bad news is that a few common shortcuts break Google\'s rules and can cost you every review you have.',
    blocks: [
      {
        h: 'Make it easy',
        list: [
          'Copy the "Ask for reviews" link from your Google Business Profile. It opens the review box directly.',
          'Turn it into a QR code on a small card at the register, the truck window or on the invoice.',
          'Text or email the link when the job is done. A one-line note from you beats any template.',
        ],
      },
      {
        h: 'Ask at the right moment',
        p: [
          "Ask when the customer is happiest: right after they thank you, after the job is finished and checked, or when they come back a second time. Ask everyone, not just the ones you're sure about.",
        ],
      },
      {
        h: "What Google's rules forbid",
        list: [
          'Paying for reviews or offering anything in return, like a discount or free item.',
          'Asking only customers you expect to be happy, or screening people before sending the link.',
          'Reviews from you, your family, your employees or anyone who was not a real customer.',
          'Buying reviews or swapping reviews with other businesses.',
        ],
        p: ['Google removes reviews that break these rules and can restrict or suspend the profile.'],
      },
      {
        h: 'Reply to every review',
        p: [
          'Thank good reviews by name and mention what they liked. For a bad review, stay calm, own what went wrong, and invite them to contact you directly. Future customers read your replies more closely than the complaint.',
          "Never argue, and never share a customer's private details in a reply.",
        ],
      },
    ],
    cta: { label: 'Get a free review check', href: '/free-website-check' },
  },
  {
    slug: 'missed-call-text-back',
    title: 'Missed-Call Text Back for Small Businesses: How It Works',
    short: 'Missed-call text back',
    description:
      'What missed-call text back is, how it works with your existing business number, what it costs, and when it is worth it for a small business.',
    published: '2026-12-07',
    updated: '2026-12-07',
    readMinutes: 4,
    intro:
      "When you miss a call, most people don't leave a voicemail. They call the next business on the list. Missed-call text back sends them a text from your business number within seconds, so the conversation keeps going while you finish what you were doing.",
    blocks: [
      {
        h: 'How it works',
        list: [
          'A call to your business number goes unanswered.',
          'A text goes to the caller right away, from your number: "Sorry we missed you. This is [Business]. How can we help?"',
          'They reply by text. You, or an AI assistant working within rules you set, answer common questions and book the job.',
          'Anything outside those rules, like a complaint or a big order, comes straight to you.',
        ],
      },
      {
        h: 'Who it helps most',
        p: [
          "Businesses where the owner can't always pick up: contractors on a job, a kitchen during the rush, a stylist with a client in the chair. If you miss even a few calls a week, it usually pays for itself.",
        ],
      },
      {
        h: 'What you need',
        list: [
          'A business phone number that can forward missed calls or send texts. Most can, sometimes through a new number that forwards to your cell.',
          'Business texting registration. US carriers require businesses that send texts to register first (called A2P 10DLC). We handle it.',
          'A short list of answers: hours, prices, area served, how to book.',
        ],
      },
      {
        h: 'What it costs',
        p: [
          "There's usually a small monthly cost for the phone and texting service, plus setup. We set it up as one job, tuned to your business, and quote it after a free 30-minute call.",
        ],
      },
    ],
    cta: { label: 'Book a free 30-minute call', href: '/contact' },
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
