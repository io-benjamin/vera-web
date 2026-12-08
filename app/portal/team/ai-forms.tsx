'use client';

import { useFormState, useFormStatus } from 'react-dom';
import type { AiAutomationRow } from '@/lib/portal/activity-types';
import { createIngestKey, saveAutomation, type KeyFormState } from '../ai-actions';
import { input, label } from './forms';

function Submit({ idle, busy }: { idle: string; busy: string }) {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="min-h-[44px] bg-portal-ink px-4 py-2.5 text-sm font-semibold text-portal-bg hover:bg-portal-accent disabled:opacity-60">
      {pending ? busy : idle}
    </button>
  );
}

function Message({ state }: { state: KeyFormState }) {
  if (!state || (!state.error && !state.ok)) return null;
  return (
    <p className={`text-sm ${state.error ? 'text-portal-bad' : 'text-portal-good'}`} role={state.error ? 'alert' : 'status'}>
      {state.error ?? state.ok}
    </p>
  );
}

/** Makes a key for this client's automations and shows it once. */
export function NewKeyForm({ slug, disabledReason }: { slug: string; disabledReason?: string }) {
  const [state, action] = useFormState(createIngestKey, undefined);
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="slug" value={slug} />
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[200px] flex-1">
          <label htmlFor="key-label" className={label}>New key for</label>
          <input id="key-label" name="label" placeholder="Twilio text-back function" className={input} />
        </div>
        {disabledReason ? null : <Submit idle="Make key" busy="Making…" />}
      </div>
      {disabledReason && <p className="text-sm text-portal-muted">{disabledReason}</p>}
      <Message state={state} />
      {state?.key && (
        <p className="portal-mono break-all border-[1.5px] border-portal-ink bg-portal-bg px-3 py-2 text-xs text-portal-ink" aria-label="New key">
          {state.key}
        </p>
      )}
    </form>
  );
}

/** Adds an automation, or edits one when `automation` is given. */
export function AutomationForm({ slug, automation, disabled }: { slug: string; automation?: AiAutomationRow; disabled?: boolean }) {
  const [state, action] = useFormState(saveAutomation, undefined);
  const id = automation?.id ?? 'new';
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-[2fr_3fr_1fr_1fr_auto] sm:items-start">
      <input type="hidden" name="slug" value={slug} />
      {automation && <input type="hidden" name="id" value={automation.id} />}
      <div>
        <label htmlFor={`name-${id}`} className={label}>Name</label>
        <input id={`name-${id}`} name="name" required defaultValue={automation?.name} placeholder={automation ? undefined : 'Missed-call text back'} className={input} />
        {!automation && (
          <>
            <label htmlFor={`auto-slug-${id}`} className={`${label} mt-3`}>Id the code sends</label>
            <input id={`auto-slug-${id}`} name="autoSlug" required placeholder="missed-call" className={`${input} portal-mono text-sm`} />
          </>
        )}
        {automation && <p className="portal-mono mt-1 text-[11px] text-portal-muted">id: {automation.slug}</p>}
      </div>
      <div>
        <label htmlFor={`does-${id}`} className={label}>What it does (client sees this)</label>
        <input id={`does-${id}`} name="does" defaultValue={automation?.does} placeholder={automation ? undefined : 'Texts anyone whose call goes unanswered.'} className={input} />
      </div>
      <div>
        <label htmlFor={`status-${id}`} className={label}>Status</label>
        <select id={`status-${id}`} name="status" defaultValue={automation?.status ?? 'setting_up'} className={input}>
          <option value="live">Running</option>
          <option value="setting_up">Setting up</option>
          <option value="paused">Paused</option>
        </select>
      </div>
      <div>
        <label htmlFor={`minutes-${id}`} className={label}>Min saved / run</label>
        <input id={`minutes-${id}`} name="minutes" type="number" min={0} max={600} defaultValue={automation?.minutesPerRun ?? 3} className={input} />
      </div>
      {disabled ? <span /> : <div className="sm:pt-[22px]"><Submit idle={automation ? 'Save' : 'Add'} busy="Saving…" /></div>}
      <div className="sm:col-span-5">
        <Message state={state} />
      </div>
    </form>
  );
}
