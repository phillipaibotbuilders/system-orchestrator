import { useLocation } from 'wouter';
import { PILLARS, PILLAR_ORDER, type PillarKey } from '@/lib/pillars';
import { setLastEntry } from '@/lib/storage';

export default function Entry() {
  const [, navigate] = useLocation();

  function handleSelect(key: PillarKey) {
    setLastEntry(key);
    navigate(`/confirm/${key}`);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col px-5 pt-14 pb-10">
      <div className="mb-10">
        <h1 className="text-2xl font-semibold text-foreground tracking-tight leading-tight">
          Where is the pressure?
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Choose what is breaking first.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {PILLAR_ORDER.map((key) => {
          const pillar = PILLARS[key];
          return (
            <button
              key={key}
              onClick={() => handleSelect(key)}
              className="w-full text-left bg-card border border-border rounded-lg px-5 py-4 active:opacity-60 transition-opacity"
            >
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-1">
                {pillar.name}
              </p>
              <p className="text-base text-foreground leading-snug">
                {pillar.entryLabel}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
