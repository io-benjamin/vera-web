import type { AiEvent, AiTask } from '../activity-types';

// Made-up AI activity for the demo portal, so the Less busywork section and the
// team's activity page have something to show before a real automation runs.
// Customers and numbers are fictional (555 numbers).

const base = { clientSlug: 'tacontigo', clientName: 'Tacontigo', model: null } as const;

function ev(e: Partial<AiEvent> & Pick<AiEvent, 'id' | 'runId' | 'occurredAt' | 'kind' | 'summary'>): AiEvent {
  return {
    ...base,
    automationSlug: null,
    automationName: null,
    channel: null,
    contactName: null,
    contactHandle: null,
    input: null,
    output: null,
    outcome: null,
    needsHuman: false,
    visibleToClient: true,
    ...e,
  };
}

const missed = { automationSlug: 'missed-call', automationName: 'Missed-call text back' };
const catering = { automationSlug: 'catering-follow-up', automationName: 'Catering requests answered' };
const reviews = { automationSlug: 'review-ask', automationName: 'Review requests' };
const posts = { automationSlug: 'post-drafts', automationName: 'Weekly Google posts drafted' };

export const tacontigoEvents: AiEvent[] = [
  // A missed call during the dinner rush, answered by text.
  ev({ ...missed, id: 's1', runId: 'demo-call-1', occurredAt: '2026-12-07T22:42:10Z', kind: 'trigger', channel: 'call', contactName: 'Maria', contactHandle: '(804) 555-0118', summary: 'Missed call while the truck was busy' }),
  ev({ ...missed, id: 's2', runId: 'demo-call-1', occurredAt: '2026-12-07T22:42:31Z', kind: 'ai_reply', channel: 'sms', contactName: 'Maria', contactHandle: '(804) 555-0118', summary: 'Texted the menu and order link', output: "Hi, it's Tacontigo! Sorry we missed your call, we're slammed right now. You can see tonight's menu and order ahead on our website. Reply here with any questions." , model: 'claude' }),
  ev({ ...missed, id: 's3', runId: 'demo-call-1', occurredAt: '2026-12-07T22:44:02Z', kind: 'message_in', channel: 'sms', contactName: 'Maria', contactHandle: '(804) 555-0118', summary: 'Customer replied', input: 'Are you open until 8:30 tonight?' }),
  ev({ ...missed, id: 's4', runId: 'demo-call-1', occurredAt: '2026-12-07T22:44:09Z', kind: 'ai_reply', channel: 'sms', contactName: 'Maria', contactHandle: '(804) 555-0118', summary: 'Answered from the posted hours', input: 'Are you open until 8:30 tonight?', output: 'Yes! We serve until 8:30 PM tonight. See you soon.', outcome: 'handled', model: 'claude' }),

  // A catering request that needs a person for the price.
  ev({ ...catering, id: 's5', runId: 'demo-catering-1', occurredAt: '2026-12-07T15:05:00Z', kind: 'trigger', channel: 'web_form', contactName: 'Jordan', contactHandle: 'jordan@example.com', summary: 'Catering request from the website', input: 'Birthday party for about 40 people on Dec 20 in Chester. Can you bring the truck?' }),
  ev({ ...catering, id: 's6', runId: 'demo-catering-1', occurredAt: '2026-12-07T15:06:12Z', kind: 'ai_reply', channel: 'email', contactName: 'Jordan', contactHandle: 'jordan@example.com', summary: 'Asked for the time and address', output: "Thanks for thinking of Tacontigo! Dec 20 looks possible. What time would you like us there, and what's the address? We'll send a quote once we have those.", model: 'claude' }),
  ev({ ...catering, id: 's7', runId: 'demo-catering-1', occurredAt: '2026-12-07T16:20:40Z', kind: 'message_in', channel: 'email', contactName: 'Jordan', contactHandle: 'jordan@example.com', summary: 'Customer sent details', input: '5 to 8 PM, 12 Main St, Chester. How much would that be?' }),
  ev({ ...catering, id: 's8', runId: 'demo-catering-1', occurredAt: '2026-12-07T16:21:03Z', kind: 'handoff', channel: 'email', contactName: 'Jordan', contactHandle: 'jordan@example.com', summary: 'Asked for a price, passed to you', output: "Got it, thank you! The owner will email you a quote today.", outcome: 'handed_off', needsHuman: true, model: 'claude' }),

  // A review request the day after a catering order.
  ev({ ...reviews, id: 's9', runId: 'demo-review-1', occurredAt: '2026-12-06T17:00:00Z', kind: 'action', channel: 'sms', contactName: 'Chris', contactHandle: '(804) 555-0177', summary: 'Sent the Google review link after Friday’s catering order', output: 'Thanks again for having Tacontigo at your event! If you have a minute, a Google review helps a small truck a lot: (review link)', outcome: 'handled' }),

  // A text that couldn't be delivered. Team only.
  ev({ ...missed, id: 's10', runId: 'demo-call-2', occurredAt: '2026-12-06T23:15:00Z', kind: 'trigger', channel: 'call', contactHandle: '(804) 555-0190', summary: 'Missed call while the truck was busy', visibleToClient: false }),
  ev({ ...missed, id: 's11', runId: 'demo-call-2', occurredAt: '2026-12-06T23:15:04Z', kind: 'error', channel: 'sms', contactHandle: '(804) 555-0190', summary: "Text not sent: the number is a landline", output: 'Twilio error 30006 (landline or unreachable carrier)', outcome: 'failed', visibleToClient: false }),

  // A weekly post drafted for approval.
  ev({ ...posts, id: 's12', runId: 'demo-post-1', occurredAt: '2026-12-08T13:00:00Z', kind: 'action', channel: 'google', summary: 'Drafted this week’s Google post for your OK', output: 'Birria Saturday is back! Find the truck from 11:30 to 8:30 and order ahead on our website.', needsHuman: true, model: 'claude' }),
];

export const tacontigoTasks: AiTask[] = [
  {
    id: 'demo-task-1',
    clientSlug: 'tacontigo',
    clientName: 'Tacontigo',
    automationName: 'Catering requests answered',
    runId: 'demo-catering-1',
    kind: 'callback',
    assignee: 'client',
    title: 'Send Jordan a catering quote: about 40 people, Dec 20, 5 to 8 PM',
    detail: 'Address: 12 Main St, Chester. Reply to jordan@example.com.',
    proposedAction: null,
    status: 'open',
    createdAt: '2026-12-07T16:21:03Z',
    resolvedAt: null,
  },
  {
    id: 'demo-task-2',
    clientSlug: 'tacontigo',
    clientName: 'Tacontigo',
    automationName: 'Weekly Google posts drafted',
    runId: 'demo-post-1',
    kind: 'approval',
    assignee: 'client',
    title: 'OK this week’s Google post',
    detail: 'Birria Saturday is back! Find the truck from 11:30 to 8:30 and order ahead on our website.',
    proposedAction: { type: 'google_post' },
    status: 'open',
    createdAt: '2026-12-08T13:00:00Z',
    resolvedAt: null,
  },
  {
    id: 'demo-task-3',
    clientSlug: 'tacontigo',
    clientName: 'Tacontigo',
    automationName: 'Missed-call text back',
    runId: 'demo-call-2',
    kind: 'fix',
    assignee: 'vera',
    title: "Text back failed for (804) 555-0190 (landline)",
    detail: 'Skip landlines before texting, or leave a voicemail instead.',
    proposedAction: null,
    status: 'open',
    createdAt: '2026-12-06T23:15:04Z',
    resolvedAt: null,
  },
];
