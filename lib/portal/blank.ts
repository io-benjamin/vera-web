import type { ClientSnapshot, ClientStatus } from './types';

export interface NewClientInput {
  name: string;
  slug: string;
  businessType: string;
  location: string;
  website: string;
  phone: string;
  plan: string;
  status: ClientStatus;
  contactName: string;
  contactEmail: string;
}

/** A first snapshot for a client we just signed: no audit yet, nothing connected. */
export function blankSnapshot(input: NewClientInput, today: string): ClientSnapshot {
  return {
    ...input,
    period: today.slice(0, 7),
    updatedAt: today,
    rankingsCheckedFrom: input.location,
    takeaway: "Welcome to Vera. We're starting with a full audit of how you show up on Google. Your results will appear here.",
    checks: [],
    scoreHistory: [],
    metrics: [],
    rankings: [],
    reviews: { rating: 0, count: 0, previousCount: null, repliedShare: null, praise: [], complaints: [], source: 'manual' },
    competitors: [],
    workDone: [],
    workNext: [{ date: today, title: 'Full local SEO audit' }],
    notes: [],
    searchQueries: null,
    connections: [
      { id: 'google_business_profile', label: 'Google Business Profile', status: 'not_connected' },
      { id: 'search_console', label: 'Google Search Console', status: 'not_connected' },
      { id: 'analytics', label: 'Google Analytics 4', status: 'not_connected' },
      { id: 'website', label: 'Website', status: 'not_connected' },
    ],
  };
}

export function slugify(name: string) {
  return name
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export const RESERVED_SLUGS = ['team', 'login', 'auth', 'new', 'set-password'];
