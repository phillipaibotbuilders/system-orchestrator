import { useLocation } from 'wouter';
import {
  getOrchestratorState,
  setPillarFocus,
  setPillarEntered,
  clearOrchestratorSession,
} from '@/lib/orchestrator';
import { TOP_LEVEL_ENTRIES, getTopLevelLabelForPillar, type TopLevelEntry } from '@/lib/entries';
import { setLastEntry } from '@/lib/storage';
import { getPillar, type PillarKey } from '@/lib/pillars';

function RobbieLayer() {
  return (
    <div className="border-l border-muted-foreground/20 pl-4 mb-10 space-y-3">
      <p className="text-xs font-medium text-muted-foreground/50 uppercase tracking-widest">
        Robbie
      </p>
      <p className="text-xs text-muted-foreground/60 leading-relaxed">
        You chose to continue.
      </p>
      <div className="space-y-2">
        <p className="text-sm text-muted-foreground leading-relaxed">
          You've already done the hard part.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          You can now see where pressure is coming from.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          We don't need to fix everything.<br />
          We just need to choose where to act first.
        </p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          I'll stay with you while we do that.
        </p>
      </div>
    </div>
  );
}

export default function OrchestratorView() {
  const [, navigate] = useLocation();
  const state = getOrchestratorState();

  if (!state?.active) {
    navigate('/');
    return null;
  }

  function handlePillarSelect(entry: TopLevelEntry) {
    if (entry.type === 'group') {
      navigate(`/sub/${entry.id}`);
    } else {
      setPillarFocus(entry.pillarKey);
      setLastEntry(entry.pillarKey);
      navigate(`/confirm/${entry.pillarKey}`);
    }
  }

  function handleStartHere() {
    if (!state?.pillar_focus) return;
    setPillarEntered();
    setLastEntry(state.pillar_focus as PillarKey);
    navigate(`/confirm/${state.pillar_focus}`);
  }

  function handleExit() {
    clearOrchestratorSession();
    navigate('/');
  }

  if (!state.pillar_focus) {
    return (
      <div className="min-h-screen bg-background flex flex-col px-5 pt-14 pb-10">
        <RobbieLayer />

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

  const pillar = getPillar(state.pillar_focus);
  const contextLabel = getTopLevelLabelForPillar(state.pillar_focus as PillarKey);

  return (
    <div className="min-h-screen bg-background flex flex-col px-5 pt-14 pb-10">
      <RobbieLayer />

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
        {state.pillar_entered && (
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
