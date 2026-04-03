const KEYS = {
  lastEntry: 'system_last_entry',
  lastConfirmation: 'system_last_confirmation',
  lastDecision: 'system_last_decision',
} as const;

export function setLastEntry(pillarKey: string): void {
  localStorage.setItem(KEYS.lastEntry, pillarKey);
}

export function setLastConfirmation(pillarKey: string): void {
  localStorage.setItem(KEYS.lastConfirmation, pillarKey);
}

export function setLastDecision(decision: 'yes' | 'not_sure' | 'no'): void {
  localStorage.setItem(KEYS.lastDecision, decision);
}

export function getLastEntry(): string | null {
  return localStorage.getItem(KEYS.lastEntry);
}

export function getLastConfirmation(): string | null {
  return localStorage.getItem(KEYS.lastConfirmation);
}

export function getLastDecision(): string | null {
  return localStorage.getItem(KEYS.lastDecision);
}
