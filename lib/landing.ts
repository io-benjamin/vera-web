// Location and industry landing pages under /local-seo/[slug].
// Each page carries its own local detail and questions. Keep them genuinely different:
// near-identical city pages are treated as doorway pages by Google and hurt the whole site.

import type { Faq } from './site';

export type Landing = {
  slug: string;
  kind: 'place' | 'industry';
  /** Short name used in breadcrumbs and the footer. */
  name: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  accent: string;
  lede: string;
  /** Places this page's service schema names. */
  areaServed: string[];
  /** "What's different here" paragraphs. */
  context: { heading: string; body: string }[];
  /** What we would do first, in order. */
  firstSteps: [string, string][];
  faqs: Faq[];
};

export const landings: Landing[] = [
  {
    slug: 'chesterfield-va',
    kind: 'place',
    name: 'Chesterfield, VA',
    title: 'Local SEO in Chesterfield County & Chester, VA',
    description:
      'Organic local SEO for small businesses in Chesterfield County and Chester, VA. Google Business Profile, listings, reviews and website fixes that move you up the map, with no ads.',
    eyebrow: 'Local SEO / Chesterfield County, VA',
    h1: 'Chesterfield,',
    accent: 'found first.',
    lede: "We're based in Chester. When someone on Hull Street, Route 10 or US-1 searches for what you sell, we want your pin in the top three. No ads, plain monthly prices, and you keep everything we build.",
    areaServed: ['Chesterfield County, VA', 'Chester, VA', 'Colonial Heights, VA', 'Petersburg, VA'],
    context: [
      {
        heading: 'A county of corridors',
        body: "Chesterfield isn't one downtown. It's Hull Street Road, Midlothian Turnpike, Iron Bridge Road and Jefferson Davis Highway, each with its own shopping centers and its own map results. Google ranks by distance first, so a business on Route 10 competes with its neighbors on Route 10, not with all of Richmond. That makes Chesterfield one of the fastest places to win.",
      },
      {
        heading: 'Searches name the place',
        body: 'People here search "near me", but also "Chester", "Chesterfield" and "Colonial Heights" by name. Your profile, your listings and your site all need to say where you are and where you serve in the same words, or Google will hedge.',
      },
      {
        heading: 'Proof next door',
        body: "Our first case study is Tacontigo, a family taco truck on US-1 in Chester. We're publishing every fix and every month's numbers, so you can see exactly what this work looks like for a business like yours.",
      },
    ],
    firstSteps: [
      ['Check your pin', 'Where you show up today for your 5 to 10 most important searches, from your own corner of the county.'],
      ['Fix the profile', 'Categories, services, hours and service areas set to match how Chesterfield people search.'],
      ['Match every listing', 'Same name, address and phone on Google, Apple, Bing, Yelp, Facebook and the directories that matter.'],
      ['Ask for reviews', 'A short link and a QR card for the counter, truck or invoice, and a reply to every review.'],
    ],
    faqs: [
      { q: 'Do you meet in person?', a: "Yes. We're in Chester and happy to come to you anywhere in Chesterfield County, Colonial Heights or Petersburg." },
      { q: "My business is in Chester but I serve all of Richmond. Can I rank there too?", a: "Usually you rank strongest near your address. We list your service areas properly and build pages for the places you serve, but we'll be straight with you about where the map pack is realistic and where your website has to do the work." },
      { q: 'How long does it take in Chesterfield?', a: 'Profile and listing fixes often show within a few weeks here, because many local competitors have never touched theirs. Website work takes a few months.' },
    ],
  },
  {
    slug: 'richmond-va',
    kind: 'place',
    name: 'Richmond, VA',
    title: 'Local SEO for Small Businesses in Richmond, VA',
    description:
      'Organic local SEO for Richmond, VA small businesses. No ads, plain monthly prices: Google Business Profile, listings, reviews and website work that moves you up the map in your part of the city.',
    eyebrow: 'Local SEO / Richmond, VA',
    h1: 'Richmond SEO',
    accent: 'without ads.',
    lede: "Big agencies sell Richmond SEO to banks and hospitals. We do it for the shop, the crew and the kitchen down the street, at a price that makes sense for one location, and we show you every change we make.",
    areaServed: ['Richmond, VA', 'Henrico, VA', 'Chesterfield County, VA'],
    context: [
      {
        heading: 'The map is neighborhood-sized',
        body: "In Richmond, the three businesses Google shows depend heavily on where the searcher is standing. Someone in Carytown sees a different top three than someone in Church Hill or Manchester. We track your position from the neighborhoods your customers actually come from, not one city-wide number.",
      },
      {
        heading: 'Crowded categories need more than a profile',
        body: "Restaurants, salons, contractors and lawyers fill Richmond's map results. In those, a clean profile gets you in the running, and reviews, a fast website with real local pages, and a few honest local links decide who stays on top.",
      },
      {
        heading: 'No ads, ever',
        body: "Everything we do is organic. If you stop paying us, your profile, your listings, your reviews and your website stay exactly where we got them.",
      },
    ],
    firstSteps: [
      ['Map your neighborhoods', 'Where your customers come from, and where you rank from each of those places today.'],
      ['Fix what Google reads first', 'Profile categories, services, photos and hours, then listings across the web.'],
      ['Build local pages', 'Pages on your site for your services and the parts of Richmond you serve, written for people, not robots.'],
      ['Earn reviews and links', 'A steady review habit, and mentions from Richmond groups, partners and events you are already part of.'],
    ],
    faqs: [
      { q: 'Can you get me to #1 in all of Richmond?', a: "No one honest can promise that, because the map changes with where each person searches. We'll show you where you can realistically win first and build out from there." },
      { q: 'Why not hire a big Richmond agency?', a: "If you're a regional brand, you might. If you're one or two locations, you want someone who does the hands-on work for your size of business, at a monthly price you can see before you call." },
      { q: 'Do you work in Henrico?', a: 'Yes. Henrico, the city and Chesterfield are all in our regular area.' },
    ],
  },
  {
    slug: 'midlothian-va',
    kind: 'place',
    name: 'Midlothian, VA',
    title: 'Local SEO in Midlothian, VA',
    description:
      'Organic local SEO for small businesses in Midlothian, VA: Google Business Profile, listings, reviews and website fixes for Midlothian Turnpike, Hull Street and the neighborhoods around them. No ads.',
    eyebrow: 'Local SEO / Midlothian, VA',
    h1: 'Midlothian,',
    accent: 'on the map.',
    lede: "Midlothian is full of service businesses competing for the same neighborhoods. We help you show up when someone in Brandermill, Woodlake or along the Turnpike searches for what you do. No ads.",
    areaServed: ['Midlothian, VA', 'Chesterfield County, VA'],
    context: [
      {
        heading: 'Home services live and die by the map',
        body: "In Midlothian a lot of searches are for people who come to you: plumbers, cleaners, landscapers, painters, pet care. Those businesses usually have no storefront, so the service area on your Google profile and the pages on your website carry the whole load.",
      },
      {
        heading: 'Two very different corridors',
        body: "Midlothian Turnpike and Hull Street Road pull different shoppers and different searches. A business near Westchester Commons and one near Charter Colony compete with different neighbors, and we plan for whichever one is yours.",
      },
      {
        heading: 'Reviews do the convincing',
        body: 'Midlothian customers compare. When three similar businesses show up, the one with more recent reviews and real replies usually gets the call. We set up an easy way to ask for them and reply to every one.',
      },
    ],
    firstSteps: [
      ['Check your service area', 'Make sure Google knows every neighborhood you serve, and that it matches your site.'],
      ['Fix the profile', 'Categories, services, photos and hours that match what Midlothian people search.'],
      ['Write service pages', 'One clear page per main service, so you can show up for the specific job, not just your trade.'],
      ['Grow reviews', 'A link and a card for every finished job, and a reply to every review within two days.'],
    ],
    faqs: [
      { q: "I don't have a storefront. Can I still show up on the map?", a: "Yes. Google lets service businesses hide their address and list the areas they serve. We set that up correctly, which a lot of profiles get wrong." },
      { q: 'Is Midlothian part of your regular area?', a: "Yes. We're in nearby Chester and work across Chesterfield County." },
    ],
  },
  {
    slug: 'restaurants',
    kind: 'industry',
    name: 'Restaurants & food trucks',
    title: 'Restaurant & Food Truck SEO in Richmond & Chester, VA',
    description:
      'Local SEO for restaurants and food trucks in Richmond and Chester, VA: Google profile, menu, photos, hours and reviews that put you on the map when people search for food nearby. No ads.',
    eyebrow: 'Local SEO / Restaurants & food trucks',
    h1: 'Hungry people',
    accent: 'search first.',
    lede: "\"Tacos near me.\" \"Lunch Chester.\" \"Food truck catering Richmond.\" Food searches are decided on the Google map in seconds. We make sure yours is the pin people pick, starting with our own family's taco truck.",
    areaServed: ['Chester, VA', 'Chesterfield County, VA', 'Richmond, VA'],
    context: [
      {
        heading: 'Your profile is your menu board',
        body: 'Most people choose where to eat from the Google profile: photos, hours, menu, price and the latest reviews. If the hours are wrong or the menu is missing, they pick the next pin. We keep all of it current, including holiday hours.',
      },
      {
        heading: 'Categories decide what you show up for',
        body: "A taco truck listed only as \"Restaurant\" misses \"taco restaurant\", \"Mexican restaurant\" and \"caterer\" searches. Choosing the right primary and secondary categories is often the single fastest win we find.",
      },
      {
        heading: "We're doing it for our own family",
        body: "Tacontigo, our family's taco truck in Chester, is our first case study. We fixed its categories, hours, phone number, menu link and website in the first week, and we publish the results every month.",
      },
    ],
    firstSteps: [
      ['Fix categories and hours', 'The right food categories, regular and holiday hours, and the same phone number everywhere.'],
      ['Connect your menu', 'Your online ordering menu linked to Google so dishes and prices show on your profile.'],
      ['Photos every week', 'Real dishes, the truck or dining room, and the crew. Fresh photos keep people clicking.'],
      ['Review habit', 'A QR card at the window or on the receipt, and a reply to every review in your own voice.'],
    ],
    faqs: [
      { q: 'Does a food truck really need SEO?', a: "If people search for you by food type or by town, yes. Even a truck that parks in one spot gets found on the map, and catering searches are worth a lot." },
      { q: 'Can you handle DoorDash, Uber Eats and Toast too?', a: "We make sure your name, hours and phone match on every platform, and we link your ordering page from Google. We don't run paid promotions on those apps." },
    ],
  },
  {
    slug: 'home-services',
    kind: 'industry',
    name: 'Home services',
    title: 'Local SEO for Contractors & Home Services in Richmond, VA',
    description:
      'Local SEO for contractors, cleaners, landscapers and other home service businesses in Richmond and Chesterfield, VA. Show up on the map for the jobs you want, without paying for leads or ads.',
    eyebrow: 'Local SEO / Contractors & home services',
    h1: 'Stop paying',
    accent: 'for leads.',
    lede: "Lead sites charge you for every call and sell the same lead to three competitors. A strong Google profile brings people who searched for you, and the calls are yours alone. We build that for contractors, cleaners and crews across Richmond and Chesterfield.",
    areaServed: ['Richmond, VA', 'Chesterfield County, VA', 'Midlothian, VA', 'Henrico, VA'],
    context: [
      {
        heading: 'One more job a week pays for it',
        body: "For most trades, a single extra job a month covers a monthly plan. That's the math we start from, and the monthly report shows calls and direction requests from Google so you can check it.",
      },
      {
        heading: 'Service areas, set up right',
        body: "Most home service businesses run from a home address. Google lets you hide it and list the areas you serve instead. Getting this wrong is one of the most common reasons good crews don't show up on the map.",
      },
      {
        heading: 'Photos of real jobs win',
        body: 'Before-and-after photos from your own jobs, posted weekly, do more for a contractor profile than any slogan. We make posting them a two-minute habit.',
      },
    ],
    firstSteps: [
      ['Pick the jobs you want', 'Which services pay best, and where you rank for each one today.'],
      ['Fix the profile and service area', 'Categories, services, hidden address and service areas set correctly.'],
      ['One page per service', 'A clear page on your site for each main job, so Google can match specific searches.'],
      ['Reviews after every job', 'A text with your review link when the job is done, and a reply to every review.'],
    ],
    faqs: [
      { q: 'Do you work with Angi, Thumbtack or HomeAdvisor?', a: "We don't run those for you. Many of our clients keep them while their own Google profile grows, then cut back once the free calls are coming in." },
      { q: 'Can you set up missed-call text back too?', a: 'Yes. When you are on a ladder and miss a call, the caller gets a text right away so they don\'t call the next company. See our practical AI page.' },
    ],
  },
];

export const landingBySlug = (slug: string) => landings.find((l) => l.slug === slug);
