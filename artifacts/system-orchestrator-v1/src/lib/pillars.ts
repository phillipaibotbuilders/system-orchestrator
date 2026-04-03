export type PillarKey =
  | 'capture'
  | 'control'
  | 'sense'
  | 'respond'
  | 'admin'
  | 'allocate'
  | 'schedule'
  | 'commercial'
  | 'knowledge';

export interface Pillar {
  key: PillarKey;
  name: string;
  entryLabel: string;
  url: string;
  confirmQuestion: string;
  transitionBody: string[];
}

export const PILLARS: Record<PillarKey, Pillar> = {
  capture: {
    key: 'capture',
    name: 'CAPTURE',
    entryLabel: 'Work coming in is unclear',
    url: 'https://repo-tracker.replit.app',
    confirmQuestion: 'Are enquiries being missed, forgotten, or not recorded?',
    transitionBody: [
      'This is where incoming work becomes visible.',
      'It does not control or assign work.',
      'It makes demand visible.',
    ],
  },
  control: {
    key: 'control',
    name: 'CONTROL',
    entryLabel: 'Jobs are unclear or not moving',
    url: 'https://asset-control-flow.replit.app',
    confirmQuestion: 'Is active work already happening, but hard to see or move clearly?',
    transitionBody: [
      'This is where work becomes controlled.',
      'It does not assign or schedule work.',
      'It makes work movement visible.',
    ],
  },
  sense: {
    key: 'sense',
    name: 'SENSE',
    entryLabel: 'Patterns are unclear',
    url: 'https://sense-clarity.replit.app',
    confirmQuestion: 'Are you seeing recurring problems or unclear trends that are hard to act on?',
    transitionBody: [
      'This is where patterns in the business become visible.',
      'It does not manage or assign work.',
      'It makes trends and signals visible.',
    ],
  },
  respond: {
    key: 'respond',
    name: 'RESPOND',
    entryLabel: 'Messages are being missed or delayed',
    url: 'https://customer-response-layer.replit.app',
    confirmQuestion: 'Are customer messages being replied to inconsistently or too slowly?',
    transitionBody: [
      'This is where communication becomes consistent.',
      'It does not change the work itself.',
      'It makes response visible.',
    ],
  },
  admin: {
    key: 'admin',
    name: 'ADMIN',
    entryLabel: 'Internal work is unclear',
    url: 'https://attached-assets-phillipaibotbui.replit.app',
    confirmQuestion: 'Are internal tasks, paperwork, or follow-ups being lost or held in memory?',
    transitionBody: [
      'This is where internal work becomes visible.',
      'It does not control jobs.',
      'It makes support work visible.',
    ],
  },
  allocate: {
    key: 'allocate',
    name: 'ALLOCATE',
    entryLabel: 'Ownership of work is unclear',
    url: 'https://workforce-allocator.replit.app',
    confirmQuestion: 'Is it unclear who is responsible for specific work right now?',
    transitionBody: [
      'This is where work gets ownership.',
      'It does not schedule or move jobs.',
      'It makes responsibility visible.',
    ],
  },
  schedule: {
    key: 'schedule',
    name: 'SCHEDULE',
    entryLabel: 'Time is unclear or overloaded',
    url: 'https://code-scheduler.replit.app',
    confirmQuestion: 'Is work being placed into time informally, causing clashes or uncertainty?',
    transitionBody: [
      'This is where work is placed into time.',
      'It does not change the work itself.',
      'It makes time visible.',
    ],
  },
  commercial: {
    key: 'commercial',
    name: 'COMMERCIAL',
    entryLabel: 'Pricing and profit are unclear',
    url: 'https://placeholder-commercial.replit.app',
    confirmQuestion: "Are you unsure what to charge or what you're actually making?",
    transitionBody: [
      'This is where money becomes controlled and visible.',
      'It does not change work delivery or scheduling.',
      'It makes pricing and margin visible.',
    ],
  },
  knowledge: {
    key: 'knowledge',
    name: 'KNOWLEDGE',
    entryLabel: 'Work is inconsistent or relies on memory',
    url: 'https://placeholder-knowledge.replit.app',
    confirmQuestion: 'Are tasks being done differently each time or relying on memory?',
    transitionBody: [
      'This is where the business remembers how it works.',
      'It does not control jobs or schedules.',
      'It makes process and training visible.',
    ],
  },
};

export function getPillar(key: string): Pillar | null {
  return (PILLARS as Record<string, Pillar>)[key] ?? null;
}

export function buildOutboundUrl(pillar: Pillar): string {
  const base = pillar.url;
  const separator = base.includes('?') ? '&' : '?';
  return `${base}${separator}source=system_v1`;
}
