import { useState } from 'react';
import { useLocation } from 'wouter';
import { createOrchestratorSession } from '@/lib/orchestrator';

type Phase = 'decision' | 'robbie';

export default function Decision() {
  const [phase, setPhase] = useState<Phase>('decision');
  const [, navigate] = useLocation();

  function handleProceed() {
    createOrchestratorSession();
    setPhase('robbie');
  }

  function handleContinue() {
    navigate('/system-orchestrator');
  }

  if (phase === 'robbie') {
    return (
      <div className="min-h-screen bg-background flex flex-col px-5 pt-14 pb-10">
        <div className="flex-1 flex flex-col justify-center max-w-sm">
          <div className="space-y-6">
            <p className="text-lg font-medium text-foreground leading-relaxed">
              You've already done the hard part.
            </p>
            <p className="text-sm text-foreground leading-relaxed">
              You can now see where pressure is coming from.
            </p>
            <p className="text-sm text-foreground leading-relaxed">
              We don't need to fix everything.<br />
              We just need to choose where to act first.
            </p>
            <p className="text-sm text-foreground leading-relaxed">
              I'll stay with you while we do that.
            </p>
          </div>
        </div>
        <button
          onClick={handleContinue}
          className="w-full bg-foreground text-background font-semibold rounded-lg px-5 py-4 text-sm active:opacity-70 transition-opacity"
        >
          Continue
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col px-5 pt-14 pb-10">
      <div className="flex-1 flex flex-col justify-center">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4">
          System Orchestrator
        </p>
        <h1 className="text-2xl font-semibold text-foreground tracking-tight leading-tight mb-4">
          Your diagnostic is complete.
        </h1>
        <p className="text-sm text-muted-foreground leading-relaxed">
          You can now see where the pressure is coming from. When you're ready, proceed to choose where to act.
        </p>
      </div>
      <button
        onClick={handleProceed}
        className="w-full bg-foreground text-background font-semibold rounded-lg px-5 py-4 text-sm active:opacity-70 transition-opacity"
      >
        Proceed
      </button>
    </div>
  );
}
