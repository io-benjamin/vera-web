import type { AiEvent, AiRun, AiTask } from '@/lib/portal/activity-types';
import { CHANNEL_LABELS, OUTCOME_LABELS, formatWhen } from '@/lib/portal/activity-types';
import { resolveTask } from '../ai-actions';

// The AI activity log in the portal: the Needs you list and the run-by-run
// feed. The client view and the team's audit page share these; `team` adds the
// hidden steps, errors and the AI model.

const btn = 'min-h-[36px] px-3 py-1.5 text-sm font-semibold';

/** Things a person has to do: callbacks, approvals, failures. */
export function NeedsYouList({ tasks, back, team = false, empty }: { tasks: AiTask[]; back: string; team?: boolean; empty?: string }) {
  if (!tasks.length) {
    return <p className="text-sm text-portal-muted">{empty ?? 'Nothing needs you right now.'}</p>;
  }
  return (
    <ul className="divide-y divide-portal-line">
      {tasks.map((t) => (
        <li key={t.id} className="flex flex-wrap items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-center gap-2 text-xs text-portal-muted">
              {team && <span className="font-semibold text-portal-ink">{t.clientName}</span>}
              {t.automationName && <span>{t.automationName}</span>}
              <span>· {formatWhen(t.createdAt)}</span>
              {t.kind === 'approval' && <span className="portal-tint-accent px-1.5 py-0.5 font-semibold text-portal-accent">Needs your OK</span>}
              {team && <span className={`px-1.5 py-0.5 font-semibold ${t.assignee === 'vera' ? 'portal-tint-warn text-portal-warn' : 'bg-portal-sunken'}`}>{t.assignee === 'vera' ? 'For Vera' : 'For the client'}</span>}
            </p>
            <p className="mt-1 font-medium text-portal-ink">{t.title}</p>
            {t.detail && <p className="mt-1 whitespace-pre-line text-sm">{t.detail}</p>}
          </div>
          <form action={resolveTask} className="portal-noprint flex shrink-0 flex-wrap gap-2">
            <input type="hidden" name="task" value={t.id} />
            <input type="hidden" name="back" value={back} />
            {t.kind === 'approval' ? (
              <>
                <button name="status" value="approved" className={`${btn} bg-portal-ink text-portal-bg hover:bg-portal-accent`}>
                  Approve
                </button>
                <button name="status" value="declined" className={`${btn} border-[1.5px] border-portal-ink hover:bg-portal-sunken`}>
                  Decline
                </button>
              </>
            ) : (
              <button name="status" value="done" className={`${btn} bg-portal-ink text-portal-bg hover:bg-portal-accent`}>
                Mark done
              </button>
            )}
            {team && (
              <button name="status" value="dismissed" className={`${btn} text-portal-muted underline hover:text-portal-ink`}>
                Dismiss
              </button>
            )}
          </form>
        </li>
      ))}
    </ul>
  );
}

const OUTCOME_TONE: Record<string, string> = {
  handled: 'text-portal-good',
  booked: 'text-portal-good',
  handed_off: 'text-portal-warn',
  no_reply: 'text-portal-muted',
  failed: 'text-portal-bad',
};

function RunStatus({ run, team }: { run: AiRun; team: boolean }) {
  if (team && run.hasError) return <span className="text-xs font-semibold text-portal-bad">Error</span>;
  if (run.outcome) return <span className={`text-xs font-semibold ${OUTCOME_TONE[run.outcome]}`}>{OUTCOME_LABELS[run.outcome]}</span>;
  if (run.needsHuman) return <span className="text-xs font-semibold text-portal-warn">Needs a person</span>;
  return <span className="text-xs text-portal-muted">In progress</span>;
}

function Step({ e, team }: { e: AiEvent; team: boolean }) {
  const time = <span className="portal-mono text-[11px] text-portal-muted">{formatWhen(e.occurredAt, false)}</span>;
  const hidden = team && !e.visibleToClient ? <span className="portal-mono ml-2 bg-portal-sunken px-1 text-[10px] uppercase">Hidden from client</span> : null;

  if (e.kind === 'message_in') {
    return (
      <li className="flex flex-col items-start gap-1">
        <p className="text-xs text-portal-muted">
          {e.contactName ?? e.contactHandle ?? 'Customer'} {time}
          {hidden}
        </p>
        <p className="max-w-[85%] whitespace-pre-line border border-portal-line bg-portal-bg px-3 py-2 text-sm">{e.input ?? e.summary}</p>
      </li>
    );
  }
  if (e.kind === 'ai_reply' || (e.output && (e.kind === 'handoff' || e.kind === 'action') && e.channel !== 'google')) {
    return (
      <li className="flex flex-col items-end gap-1">
        <p className="text-right text-xs text-portal-muted">
          {hidden}
          {e.kind === 'handoff' ? 'AI, then passed to you' : e.kind === 'action' ? e.summary : 'AI'} {time}
          {team && e.model && <span className="portal-mono ml-2 text-[10px]">{e.model}</span>}
        </p>
        <p className="portal-tint-accent max-w-[85%] whitespace-pre-line px-3 py-2 text-sm text-portal-ink">{e.output ?? e.summary}</p>
      </li>
    );
  }
  const tone = e.kind === 'error' ? 'text-portal-bad' : e.kind === 'handoff' ? 'text-portal-warn' : 'text-portal-muted';
  return (
    <li className="text-sm">
      <p className={tone}>
        <span aria-hidden>{e.kind === 'error' ? '✕' : e.kind === 'trigger' ? '→' : '·'}</span> {e.summary} {time}
        {hidden}
      </p>
      {e.input && <p className="mt-1 whitespace-pre-line border-l-2 border-portal-line pl-3 text-sm">{e.input}</p>}
      {e.output && <p className="mt-1 whitespace-pre-line border-l-2 border-portal-line pl-3 text-sm">{e.output}</p>}
    </li>
  );
}

/** One run per row; open it to see every step, the conversation included. */
export function RunList({ runs, team = false, empty }: { runs: AiRun[]; team?: boolean; empty?: string }) {
  if (!runs.length) return <p className="text-sm text-portal-muted">{empty ?? 'Nothing yet. Each job shows here as soon as it runs.'}</p>;
  return (
    <ul className="divide-y divide-portal-line">
      {runs.map((r) => (
        <li key={r.key}>
          <details className="group py-3">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-2 text-xs text-portal-muted">
                  <span className="portal-mono">{formatWhen(r.startedAt)}</span>
                  {team && <span className="font-semibold text-portal-ink">{r.clientName}</span>}
                  <span>{r.automationName}</span>
                  {r.channel && <span>· {CHANNEL_LABELS[r.channel]}</span>}
                </p>
                <p className="mt-0.5 font-medium text-portal-ink">
                  {r.headline}
                  {(r.contactName || r.contactHandle) && <span className="font-normal text-portal-muted"> · {[r.contactName, r.contactHandle].filter(Boolean).join(', ')}</span>}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <RunStatus run={r} team={team} />
                <span aria-hidden className="text-portal-muted transition group-open:rotate-90">›</span>
              </div>
            </summary>
            <ol className="mt-3 space-y-3 border-l-2 border-portal-accent py-1 pl-4">
              {r.events.map((e) => (
                <Step key={e.id} e={e} team={team} />
              ))}
            </ol>
            {team && (
              <p className="portal-mono mt-2 text-[10px] text-portal-muted">
                run {r.runId} · {r.events.length} steps{r.hasHidden ? ' · some hidden from client' : ''}
              </p>
            )}
          </details>
        </li>
      ))}
    </ul>
  );
}
