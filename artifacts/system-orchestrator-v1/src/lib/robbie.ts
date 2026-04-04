export type RobbieMode =
  | 'silent'
  | 'stabilise'
  | 'orient'
  | 'focus'
  | 'reflect'
  | 'invite';

export interface RobbieState {
  mode: RobbieMode;
  last_event: string | null;
  has_spoken: {
    stabilise: boolean;
    orient: boolean;
    focus: Record<string, boolean>;
    reflect: Record<string, boolean>;
    invite: boolean;
  };
}

const ROBBIE_KEY = 'ROBBIE_STATE';

const VALID_MODES: RobbieMode[] = [
  'silent',
  'stabilise',
  'orient',
  'focus',
  'reflect',
  'invite',
];

function isValidMode(m: unknown): m is RobbieMode {
  return typeof m === 'string' && (VALID_MODES as string[]).includes(m);
}

function initRobbieState(): RobbieState {
  return {
    mode: 'silent',
    last_event: null,
    has_spoken: {
      stabilise: false,
      orient: false,
      focus: {},
      reflect: {},
      invite: false,
    },
  };
}

export function getRobbieState(): RobbieState {
  const raw = localStorage.getItem(ROBBIE_KEY);
  if (!raw) return initRobbieState();
  try {
    const parsed = JSON.parse(raw) as RobbieState;
    if (!isValidMode(parsed.mode)) {
      parsed.mode = 'silent';
    }
    return parsed;
  } catch {
    return initRobbieState();
  }
}

function save(state: RobbieState): void {
  localStorage.setItem(ROBBIE_KEY, JSON.stringify(state));
}

export function clearRobbieState(): void {
  localStorage.removeItem(ROBBIE_KEY);
}

export const ROBBIE_MESSAGES: Record<Exclude<RobbieMode, 'silent'>, string[]> = {
  stabilise: [
    "You've already done the hard part.",
    "You can now see where pressure is coming from.",
    "We don't need to fix everything.\nWe just need to choose where to act first.",
    "I'll stay with you while we do that.",
  ],
  orient: [
    "You don't need to get this perfect.",
    "Just start where the pressure feels most visible.",
  ],
  focus: [
    "We'll stay here.",
    "No need to look elsewhere while this is active.",
  ],
  reflect: [
    "That's now visible.",
    "You've reduced pressure here.",
    "We don't need to rush the next step.",
  ],
  invite: [
    "If something else is still creating pressure, we can look at that next.",
  ],
};

export function triggerStabilise(): RobbieMode {
  const state = getRobbieState();
  if (!state.has_spoken.stabilise) {
    state.mode = 'stabilise';
    state.last_event = 'decision_proceed';
    state.has_spoken.stabilise = true;
    save(state);
  }
  return state.mode;
}

export function triggerOrient(): RobbieMode | null {
  const state = getRobbieState();
  if (!state.has_spoken.orient) {
    state.mode = 'orient';
    state.last_event = 'orchestrator_idle';
    state.has_spoken.orient = true;
    save(state);
    return 'orient';
  }
  return null;
}

export function triggerFocus(pillarKey: string): RobbieMode | null {
  const state = getRobbieState();
  if (!state.has_spoken.focus[pillarKey]) {
    state.mode = 'focus';
    state.last_event = 'pillar_selected';
    state.has_spoken.focus[pillarKey] = true;
    save(state);
    return 'focus';
  }
  return null;
}

export function triggerReflect(pillarKey: string): RobbieMode | null {
  const state = getRobbieState();
  if (!state.has_spoken.reflect[pillarKey]) {
    state.mode = 'reflect';
    state.last_event = 'pillar_return';
    state.has_spoken.reflect[pillarKey] = true;
    save(state);
    return 'reflect';
  }
  return null;
}

export function triggerInvite(): RobbieMode | null {
  const state = getRobbieState();
  if (!state.has_spoken.invite) {
    state.mode = 'invite';
    state.last_event = 'post_reflection_idle';
    state.has_spoken.invite = true;
    save(state);
    return 'invite';
  }
  return null;
}
