import { useLocation, useParams } from 'wouter';
import { getGroupEntry } from '@/lib/entries';
import { setLastEntry } from '@/lib/storage';
import type { PillarKey } from '@/lib/pillars';
import { isOrchestratorActive, setPillarFocus } from '@/lib/orchestrator';
import { triggerFocus } from '@/lib/robbie';

export default function SubEntry() {
  const params = useParams<{ group: string }>();
  const [, navigate] = useLocation();

  const entry = getGroupEntry(params.group ?? '');

  if (!entry) {
    navigate('/');
    return null;
  }

  const orchestratorActive = isOrchestratorActive();

  function handleSelect(pillarKey: PillarKey) {
    setLastEntry(pillarKey);
    if (orchestratorActive) {
      setPillarFocus(pillarKey);
      triggerFocus(pillarKey);
      navigate('/system-orchestrator');
    } else {
      navigate(`/confirm/${pillarKey}`);
    }
  }

  const backTarget = orchestratorActive ? '/system-orchestrator' : '/';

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
          {entry.label}
        </p>
        <h2 className="text-xl font-semibold text-foreground tracking-tight leading-snug">
          {entry.subQuestion}
        </h2>
      </div>

      <div className="flex flex-col gap-3">
        {entry.children.map((child) => (
          <button
            key={child.pillarKey}
            onClick={() => handleSelect(child.pillarKey)}
            className="w-full text-left bg-card border border-border rounded-lg px-5 py-4 active:opacity-60 transition-opacity"
          >
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-1">
              {child.sublabel}
            </p>
            <p className="text-base text-foreground leading-snug">
              {child.label}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
