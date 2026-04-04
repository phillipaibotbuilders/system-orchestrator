import type { PillarKey } from './pillars';

export interface DirectEntry {
  type: 'direct';
  id: string;
  label: string;
  pillarKey: PillarKey;
}

export interface SubOption {
  label: string;
  sublabel: string;
  pillarKey: PillarKey;
}

export interface GroupEntry {
  type: 'group';
  id: string;
  label: string;
  subQuestion: string;
  children: SubOption[];
}

export type TopLevelEntry = DirectEntry | GroupEntry;

export const TOP_LEVEL_ENTRIES: TopLevelEntry[] = [
  {
    type: 'group',
    id: 'work-visibility',
    label: 'Work Visibility & Flow',
    subQuestion: 'What part of work visibility is under pressure?',
    children: [
      {
        label: 'Work coming in is unclear',
        sublabel: 'Work Intake',
        pillarKey: 'capture',
      },
      {
        label: 'Jobs are unclear or not moving',
        sublabel: 'Work Control',
        pillarKey: 'control',
      },
      {
        label: 'Patterns are unclear',
        sublabel: 'Work Clarity',
        pillarKey: 'sense',
      },
    ],
  },
  {
    type: 'direct',
    id: 'customer-communication',
    label: 'Customer Communication & Response',
    pillarKey: 'respond',
  },
  {
    type: 'direct',
    id: 'admin-operations',
    label: 'Admin & Internal Operations',
    pillarKey: 'admin',
  },
  {
    type: 'direct',
    id: 'workforce-allocation',
    label: 'Workforce & Job Allocation',
    pillarKey: 'allocate',
  },
  {
    type: 'direct',
    id: 'scheduling-time',
    label: 'Scheduling & Time Control',
    pillarKey: 'schedule',
  },
  {
    type: 'direct',
    id: 'pricing-profit',
    label: 'Pricing & Profit Control',
    pillarKey: 'commercial',
  },
  {
    type: 'direct',
    id: 'knowledge-training',
    label: 'Knowledge, Training & Consistency',
    pillarKey: 'knowledge',
  },
];

export function getGroupEntry(id: string): GroupEntry | null {
  const entry = TOP_LEVEL_ENTRIES.find((e) => e.type === 'group' && e.id === id);
  return entry && entry.type === 'group' ? entry : null;
}

export function getTopLevelLabelForPillar(pillarKey: PillarKey): string {
  for (const entry of TOP_LEVEL_ENTRIES) {
    if (entry.type === 'direct' && entry.pillarKey === pillarKey) {
      return entry.label;
    }
    if (entry.type === 'group') {
      for (const child of entry.children) {
        if (child.pillarKey === pillarKey) {
          return entry.label;
        }
      }
    }
  }
  return pillarKey;
}
