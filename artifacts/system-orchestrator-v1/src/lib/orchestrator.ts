import { clearRobbieState } from './robbie';

export interface OrchestratorState {
  active: boolean;
  origin: string;
  pillar_focus: string | null;
  pillar_entered: boolean;
  guidance_layer: string;
  mode: string;
}

const ORCHESTRATOR_KEY = 'ORCHESTRATOR_STATE';

export function createOrchestratorSession(): void {
  clearRobbieState();
  const state: OrchestratorState = {
    active: true,
    origin: 'post_diagnostic',
    pillar_focus: null,
    pillar_entered: false,
    guidance_layer: 'robbie',
    mode: 'single_pillar_control',
  };
  localStorage.setItem(ORCHESTRATOR_KEY, JSON.stringify(state));
}

export function getOrchestratorState(): OrchestratorState | null {
  const raw = localStorage.getItem(ORCHESTRATOR_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as OrchestratorState;
  } catch {
    return null;
  }
}

export function setPillarFocus(pillarKey: string): void {
  const state = getOrchestratorState();
  if (!state) return;
  state.pillar_focus = pillarKey;
  localStorage.setItem(ORCHESTRATOR_KEY, JSON.stringify(state));
}

export function setPillarEntered(): void {
  const state = getOrchestratorState();
  if (!state) return;
  state.pillar_entered = true;
  localStorage.setItem(ORCHESTRATOR_KEY, JSON.stringify(state));
}

export function clearOrchestratorSession(): void {
  localStorage.removeItem(ORCHESTRATOR_KEY);
  clearRobbieState();
}

export function isOrchestratorActive(): boolean {
  const state = getOrchestratorState();
  return state?.active === true;
}
