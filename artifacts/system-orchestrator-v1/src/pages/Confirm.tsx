import { useState } from 'react';
import { useLocation, useParams } from 'wouter';
import { getPillar } from '@/lib/pillars';
import { setLastConfirmation, setLastDecision } from '@/lib/storage';
import { isOrchestratorActive } from '@/lib/orchestrator';

export default function Confirm() {
  const params = useParams<{ pillar: string }>();
  const [, navigate] = useLocation();
  const [showWarning, setShowWarning] = useState(false);

  const pillar = getPillar(params.pillar ?? '');
  const orchestratorActive = isOrchestratorActive();
  const backTarget = orchestratorActive ? '/system-orchestrator' : '/';

  if (!pillar) {
    navigate('/');
    return null;
  }

  function handleDecision(decision: 'yes' | 'not_sure' | 'no') {
    setLastConfirmation(pillar!.key);
    setLastDecision(decision);
    if (decision === 'no') {
      setShowWarning(true);
    } else {
      navigate(`/transition/${pillar!.key}`);
    }
  }

  function handleContinueAnyway() {
    navigate(`/transition/${pillar!.key}?via=no`);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col px-5 pt-14 pb-10">
      <button
        onClick={() => navigate(backTarget)}
        className="text-xs text-muted-foreground uppercase tracking-widest mb-10 text-left active:opacity-60 transition-opacity"
      >
        ← Back
      </button>

      <div className="mb-10">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-3">
          {pillar.name}
        </p>
        <h2 className="text-xl font-semibold text-foreground tracking-tight leading-snug">
          {pillar.confirmQuestion}
        </h2>
      </div>

      {!showWarning ? (
        <div className="flex flex-col gap-3">
          <button
            onClick={() => handleDecision('yes')}
            className="w-full bg-foreground text-background font-medium rounded-lg px-5 py-4 text-sm active:opacity-70 transition-opacity"
          >
            Yes
          </button>
          <button
            onClick={() => handleDecision('not_sure')}
            className="w-full bg-card border border-border text-foreground font-medium rounded-lg px-5 py-4 text-sm active:opacity-70 transition-opacity"
          >
            Not sure
          </button>
          <button
            onClick={() => handleDecision('no')}
            className="w-full bg-card border border-border text-muted-foreground font-medium rounded-lg px-5 py-4 text-sm active:opacity-70 transition-opacity"
          >
            No
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-8">
          <p className="text-sm text-muted-foreground leading-relaxed">
            This may not be where the main pressure sits.
          </p>
          <div className="flex flex-col gap-3">
            <button
              onClick={handleContinueAnyway}
              className="w-full bg-card border border-border text-foreground font-medium rounded-lg px-5 py-4 text-sm active:opacity-70 transition-opacity"
            >
              Continue anyway
            </button>
            <button
              onClick={() => navigate(backTarget)}
              className="w-full text-muted-foreground text-sm py-3 active:opacity-60 transition-opacity"
            >
              Go back
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
