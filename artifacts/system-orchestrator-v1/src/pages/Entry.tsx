import { useLocation } from 'wouter';
import { TOP_LEVEL_ENTRIES, type TopLevelEntry } from '@/lib/entries';
import { setLastEntry } from '@/lib/storage';

export default function Entry() {
  const [, navigate] = useLocation();

  function handleSelect(entry: TopLevelEntry) {
    if (entry.type === 'group') {
      navigate(`/sub/${entry.id}`);
    } else {
      setLastEntry(entry.pillarKey);
      navigate(`/confirm/${entry.pillarKey}`);
    }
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
        {TOP_LEVEL_ENTRIES.map((entry) => (
          <button
            key={entry.id}
            onClick={() => handleSelect(entry)}
            className="w-full text-left bg-card border border-border rounded-lg px-5 py-4 active:opacity-60 transition-opacity flex items-center justify-between gap-3"
          >
            <p className="text-base text-foreground leading-snug">
              {entry.label}
            </p>
            {entry.type === 'group' && (
              <span className="text-muted-foreground text-base shrink-0">›</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
