// Data model for the Vera client portal.
//
// One `ClientSnapshot` holds everything both portal views need for a client.
// In phase 1 Vera keeps it up to date by hand (or by seeding it); phase 2's
// automated checks will write the same shape.

export type CheckStatus = 'pass' | 'partial' | 'fail';

export type CheckCategory =
  | 'google_profile'
  | 'reviews'
  | 'listings'
  | 'website'
  | 'social';

/** Who has to act for a fix to happen. */
export type Owner = 'vera' | 'client' | 'both';

/** Where a number came from, so sample or hand-entered data is never mistaken for live data. */
export type DataSource = 'sample' | 'manual' | 'google_business_profile' | 'search_console' | 'analytics';

/** One audit check. Every check feeds the Vera Score in proportion to its weight. */
export interface ScoreCheck {
  id: string;
  category: CheckCategory;
  label: string;
  /** How much this check counts toward the score (relative points). */
  weight: number;
  status: CheckStatus;
  /** Status at the audit baseline, used for the "since we started" trend. */
  baselineStatus?: CheckStatus;
  /** What we found, in plain words (internal). */
  finding: string;
  /** The fix, written as an action. Omit on checks that pass. */
  fix?: string;
  /** Estimated hours to fix. */
  effortHours?: number;
  owner?: Owner;
  /** Anything that has to happen first, such as "Manager access to the Google profile". */
  blockedBy?: string;
}

export interface Metric {
  id: string;
  label: string;
  value: number | null;
  previous: number | null;
  unit?: string;
  source: DataSource;
  /** Higher is better unless false. */
  higherIsBetter?: boolean;
}

export interface RankingRow {
  query: string;
  /** Map pack position (1–3), or null when not in the map pack. */
  mapPack: number | null;
  /** Position of the client's own website in organic results, or null when not on page 1. */
  organic: number | null;
  leader: string;
  previousMapPack?: number | null;
}

export interface Competitor {
  name: string;
  rating: number;
  reviews: number;
  category: string;
  note?: string;
}

export interface ReviewSummary {
  rating: number;
  count: number;
  previousCount: number | null;
  repliedShare: number | null; // 0–1
  praise: string[];
  complaints: string[];
  source: DataSource;
}

export interface WorkItem {
  date: string; // ISO date
  title: string;
  detail?: string;
}

export interface SearchQueryRow {
  query: string;
  clicks: number;
  impressions: number;
  position: number;
}

export interface ScorePoint {
  date: string;
  score: number;
  label: string;
}

export interface ClientSnapshot {
  slug: string;
  name: string;
  businessType: string;
  location: string;
  website: string;
  plan: string;
  /** Where the client is with Vera. Missing means active. */
  status?: ClientStatus;
  phone?: string;
  /** The person Vera deals with, and the email their portal invite goes to. */
  contactName?: string;
  contactEmail?: string;
  /** The month the snapshot reports on, e.g. "2026-12". */
  period: string;
  updatedAt: string;
  /** Where rankings were checked from; local results depend on it. */
  rankingsCheckedFrom: string;
  /** One plain-language line for the owner. */
  takeaway: string;
  checks: ScoreCheck[];
  /** Earlier scores, oldest first. The current score is computed from `checks`. */
  scoreHistory: ScorePoint[];
  metrics: Metric[];
  rankings: RankingRow[];
  reviews: ReviewSummary;
  competitors: Competitor[];
  workDone: WorkItem[];
  workNext: WorkItem[];
  /** Internal notes, never shown to the client. */
  notes: string[];
  searchQueries: SearchQueryRow[] | null;
  connections: Connection[];
}

export type ClientStatus = 'onboarding' | 'active' | 'paused';

export const CLIENT_STATUS_LABELS: Record<ClientStatus, string> = { onboarding: 'Onboarding', active: 'Active', paused: 'Paused' };

export interface Connection {
  id: 'search_console' | 'analytics' | 'google_business_profile' | 'website';
  label: string;
  status: 'connected' | 'not_connected' | 'error' | 'pending_approval';
  detail?: string;
}

export const CATEGORY_LABELS: Record<CheckCategory, string> = {
  google_profile: 'Google profile',
  reviews: 'Reviews',
  listings: 'Listings',
  website: 'Website',
  social: 'Social',
};
