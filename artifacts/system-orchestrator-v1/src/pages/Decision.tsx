import { useLocation } from 'wouter';
import { createOrchestratorSession } from '@/lib/orchestrator';
import { triggerStabilise } from '@/lib/robbie';

export default function Decision() {
  const [, navigate] = useLocation();

  function handleProceed() {
    createOrchestratorSession();
    triggerStabilise();
    navigate('/system-orchestrator');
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
