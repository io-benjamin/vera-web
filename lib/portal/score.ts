import type { CheckCategory, CheckStatus, ScoreCheck, ScorePoint } from './types';
import { CATEGORY_LABELS } from './types';

// The Vera Score (0–100) is the weighted share of audit checks a client passes.
// A pass earns a check's full weight, a partial earns half, a fail earns nothing.

const CREDIT: Record<CheckStatus, number> = { pass: 1, partial: 0.5, fail: 0 };

function totalWeight(checks: ScoreCheck[]) {
  return checks.reduce((sum, c) => sum + c.weight, 0);
}

export function computeScore(checks: ScoreCheck[], use: 'status' | 'baselineStatus' = 'status'): number {
  const total = totalWeight(checks);
  if (total === 0) return 0;
  const earned = checks.reduce((sum, c) => sum + c.weight * CREDIT[(use === 'baselineStatus' ? c.baselineStatus : undefined) ?? c.status], 0);
  return Math.round((earned / total) * 100);
}

export interface CategoryScore {
  category: CheckCategory;
  label: string;
  score: number; // 0–100 within the category
  earned: number; // points of the overall score
  possible: number; // points of the overall score
}

export function scoreByCategory(checks: ScoreCheck[]): CategoryScore[] {
  const total = totalWeight(checks);
  const order = Object.keys(CATEGORY_LABELS) as CheckCategory[];
  return order
    .map((category) => {
      const inCat = checks.filter((c) => c.category === category);
      const weight = totalWeight(inCat);
      const earnedWeight = inCat.reduce((s, c) => s + c.weight * CREDIT[c.status], 0);
      return {
        category,
        label: CATEGORY_LABELS[category],
        score: weight ? Math.round((earnedWeight / weight) * 100) : 0,
        earned: total ? (earnedWeight / total) * 100 : 0,
        possible: total ? (weight / total) * 100 : 0,
      };
    })
    .filter((c) => c.possible > 0);
}

export interface RankedFix {
  check: ScoreCheck;
  /** Score points the client gains when this check passes. */
  impact: number;
  effortHours: number;
  /** Points per hour; what the list is sorted by. */
  priority: number;
}

/** Every open check, ranked by score points gained per hour of work. */
export function rankFixes(checks: ScoreCheck[]): RankedFix[] {
  const total = totalWeight(checks);
  if (total === 0) return [];
  return checks
    .filter((c) => c.status !== 'pass')
    .map((check) => {
      const impact = ((check.weight * (1 - CREDIT[check.status])) / total) * 100;
      const effortHours = Math.max(check.effortHours ?? 1, 0.25);
      return { check, impact, effortHours, priority: impact / effortHours };
    })
    .sort((a, b) => b.priority - a.priority || b.impact - a.impact);
}

/** Past scores plus today's, oldest first. */
export function scoreTrend(history: ScorePoint[], checks: ScoreCheck[], today: string): ScorePoint[] {
  return [...history, { date: today, score: computeScore(checks), label: 'Now' }];
}

export function scoreBand(score: number): { label: string; tone: 'good' | 'warn' | 'bad' } {
  if (score >= 80) return { label: 'Strong', tone: 'good' };
  if (score >= 55) return { label: 'Getting there', tone: 'warn' };
  return { label: 'Needs work', tone: 'bad' };
}
