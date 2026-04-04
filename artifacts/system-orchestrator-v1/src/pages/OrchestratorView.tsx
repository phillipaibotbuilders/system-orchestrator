import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import {
  getOrchestratorState,
  setPillarFocus,
  setPillarEntered,
  clearOrchestratorSession,
  type OrchestratorState,
} from '@/lib/orchestrator';
import { TOP_LEVEL_ENTRIES, getTopLevelLabelForPillar, type TopLevelEntry } from '@/lib/entries';
import { setLastEntry } from '@/lib/storage';
import { getPillar, type PillarKey } from '@/lib/pillars';
import {
  getRobbieState,
  triggerOrient,
  triggerFocus,
  triggerReflect,
  triggerInvite,
  ROBBIE_MESSAGES,
  type RobbieMode,
} from '@/lib/robbie';

function RobbieLayer({ mode }: { mode: RobbieMode }) {
  if (mode === 'silent') return null;
  const lines = ROBBIE_MESSAGES[mode];
  return (
    <div className="border-l border-muted-foreground/20 pl-4 mb-10 space-y-3">
      <p className="text-xs font-medium text-muted-foreground/50 uppercase tracking-widest">
        Robbie
      </p>
      <div className="space-y-2">
        {lines.map((line, i) => (
          <p key={i} className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function OrchestratorView() {
  const [, navigate] = useLocation();
  const [orchState, setOrchState] = useState<OrchestratorState | null>(
    () => getOrchestratorState()
  );
  const [robbieMode, setRobbieMode] = useState<RobbieMode>(
    () => getRobbieState().mode
  );

  const isActive = orchState?.active === true;
  const pillarFocus = orchState?.pillar_focus ?? null;
  const pillarEntered = orchState?.pillar_entered ?? false;

  useEffect(() => {
    if (!isActive) navigate('/');
  }, [isActive, navigate]);

  useEffect(() => {
    if (!isActive || pillarFocus) return;
    const timer = setTimeout(() => {
      const result = triggerOrient();
      if (result) setRobbieMode(result);
    }, 8000);
    return () => clearTimeout(timer);
  }, [isActive, pillarFocus]);

  useEffect(() => {
    if (!isActive || !pillarFocus || !pillarEntered) return;
    const result = triggerReflect(pillarFocus);
    if (result) setRobbieMode(result);
  }, [isActive, pillarFocus, pillarEntered]);

  useEffect(() => {
    if (robbieMode !== 'reflect') return;
    const timer = setTimeout(() => {
      const result = triggerInvite();
      if (result) setRobbieMode(result);
    }, 8000);
    return () => clearTimeout(timer);
  }, [robbieMode]);

  if (!isActive) return null;

  function handlePillarSelect(entry: TopLevelEntry) {
    if (entry.type === 'group') {
      navigate(`/sub/${entry.id}`);
    } else {
      setPillarFocus(entry.pillarKey);
      setLastEntry(entry.pillarKey);
      const result = triggerFocus(entry.pillarKey);
      if (result) setRobbieMode(result);
      setOrchState(getOrchestratorState());
    }
  }

  function handleStartHere() {
    if (!pillarFocus) return;
    setPillarEntered();
    setLastEntry(pillarFocus as PillarKey);
    navigate(`/confirm/${pillarFocus}`);
  }

  function handleExit() {
    clearOrchestratorSession();
    navigate('/');
  }

  if (!pillarFocus) {
    return (
      <div className="min-h-screen bg-background flex flex-col px-5 pt-14 pb-10">
        <RobbieLayer mode={robbieMode} />

        <div className="mb-8">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">
            System Orchestrator
          </p>
          <h1 className="text-xl font-semibold text-foreground tracking-tight leading-snug">
            Where is the pressure you want to act on first?
          </h1>
        </div>

        <div className="flex flex-col gap-3">
          {TOP_LEVEL_ENTRIES.map((entry) => (
            <button
              key={entry.id}
              onClick={() => handlePillarSelect(entry)}
              className="w-full text-left bg-card border border-border rounded-lg px-5 py-4 active:opacity-60 transition-opacity flex items-center justify-between gap-3"
            >
              <p className="text-base text-foreground leading-snug">{entry.label}</p>
              {entry.type === 'group' && (
                <span className="text-muted-foreground text-base shrink-0">›</span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const pillar = getPillar(pillarFocus);
  const contextLabel = getTopLevelLabelForPillar(pillarFocus as PillarKey);

  return (
    <div className="min-h-screen bg-background flex flex-col px-5 pt-14 pb-10">
      <RobbieLayer mode={robbieMode} />

      <div className="flex-1 flex flex-col">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">
          System Orchestrator
        </p>

        <div className="mb-10">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2">
            Active System Context
          </p>
          <h2 className="text-xl font-semibold text-foreground tracking-tight leading-snug">
            {contextLabel}
          </h2>
          {pillar && (
            <p className="mt-1 text-xs text-muted-foreground uppercase tracking-widest">
              {pillar.name}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={handleStartHere}
          className="w-full bg-foreground text-background font-semibold rounded-lg px-5 py-4 text-sm active:opacity-70 transition-opacity"
        >
          Start here
        </button>
        {pillarEntered && (
          <button
            onClick={handleExit}
            className="w-full text-center text-sm text-muted-foreground active:opacity-60 transition-opacity py-2"
          >
            Exit session
          </button>
        )}
      </div>
    </div>
  );
}
