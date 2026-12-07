'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useState } from 'react';
import { slugify } from '@/lib/portal/blank';
import { addClient, inviteOwner, type FormState } from './actions';

export const input =
  'mt-1.5 w-full border-[1.5px] border-portal-ink bg-portal-surface px-3 py-2.5 text-portal-ink outline-none focus:border-portal-accent';
export const label = 'portal-mono block text-xs uppercase tracking-[0.08em] text-portal-muted';

function Submit({ idle, busy }: { idle: string; busy: string }) {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="min-h-[44px] bg-portal-ink px-5 py-2.5 font-semibold text-portal-bg hover:bg-portal-accent disabled:opacity-60">
      {pending ? busy : idle}
    </button>
  );
}

function Message({ state }: { state: FormState }) {
  if (!state) return null;
  return (
    <p className={`text-sm ${state.error ? 'text-portal-bad' : 'text-portal-good'}`} role={state.error ? 'alert' : 'status'}>
      {state.error ?? state.ok}
    </p>
  );
}

const PLANS = ['SEO Audit', 'Foundation', 'Maintain', 'Grow', 'Foundation + Maintain', 'AI Single job', 'AI Front desk', 'AI Custom'];

export function AddClientForm() {
  const [state, action] = useFormState(addClient, undefined);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const field = (id: string, text: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={id} className={label}>{text}</label>
      <input id={id} name={id} className={input} {...props} />
    </div>
  );
  return (
    <form action={action} className="space-y-8">
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="portal-display mb-4 text-2xl">The business</legend>
        <div className="sm:col-span-2">
          <label htmlFor="name" className={label}>Business name</label>
          <input id="name" name="name" required value={name} onChange={(e) => setName(e.target.value)} className={input} placeholder="Tacontigo" />
        </div>
        {field('businessType', 'What they do', { placeholder: 'Mexican food truck' })}
        {field('location', 'Town', { placeholder: 'Chester, VA' })}
        {field('website', 'Website', { placeholder: 'example.com' })}
        {field('phone', 'Phone', { type: 'tel', placeholder: '(804) 555-0100' })}
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="portal-display mb-4 text-2xl">Their work with Vera</legend>
        <div>
          <label htmlFor="plan" className={label}>Plan</label>
          <select id="plan" name="plan" className={input} defaultValue="Foundation">
            {PLANS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="status" className={label}>Status</label>
          <select id="status" name="status" className={input} defaultValue="onboarding">
            <option value="onboarding">Onboarding</option>
            <option value="active">Active</option>
            <option value="paused">Paused</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="slug" className={label}>Portal address</label>
          <div className="mt-1.5 flex items-stretch border-[1.5px] border-portal-ink bg-portal-surface">
            <span className="portal-mono flex items-center bg-portal-sunken px-3 text-xs text-portal-muted">tryvera.dev/portal/</span>
            <input
              id="slug"
              name="slug"
              value={slug}
              placeholder={slugify(name) || 'business-name'}
              onChange={(e) => setSlug(slugify(e.target.value))}
              className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-portal-ink outline-none"
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="portal-display mb-1 text-2xl">Main contact</legend>
        <p className="text-sm text-portal-muted sm:col-span-2">Optional. Nothing is emailed now; you can invite them to the portal from their page when you&apos;re ready.</p>
        {field('contactName', 'Name')}
        {field('contactEmail', 'Email', { type: 'email' })}
      </fieldset>

      <div className="flex flex-wrap items-center gap-4 border-t border-portal-line pt-6">
        <Submit idle="Add client" busy="Adding…" />
        <Message state={state} />
      </div>
    </form>
  );
}

export function InviteForm({ slug, defaultEmail, disabledReason }: { slug: string; defaultEmail?: string; disabledReason?: string }) {
  const [state, action] = useFormState(inviteOwner, undefined);
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="slug" value={slug} />
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[220px] flex-1">
          <label htmlFor="invite-email" className={label}>Owner&apos;s email</label>
          <input id="invite-email" name="email" type="email" required defaultValue={defaultEmail} className={input} />
        </div>
        <Submit idle="Send invite" busy="Sending…" />
      </div>
      {disabledReason && !state && <p className="text-sm text-portal-muted">{disabledReason}</p>}
      <Message state={state} />
    </form>
  );
}
