import { useLocation, useParams, useSearch } from 'wouter';
import { getPillar, buildOutboundUrl } from '@/lib/pillars';
import { getLastEntry } from '@/lib/storage';

export default function Transition() {
  const params = useParams<{ pillar: string }>();
  const search = useSearch();
  const [, navigate] = useLocation();

  const pillar = getPillar(params.pillar ?? '');
  const viaNo = search.includes('via=no');

  const lastEntryKey = getLastEntry();
  const lastPillar = lastEntryKey ? getPillar(lastEntryKey) : null;

  if (!pillar) {
    navigate('/');
    return null;
  }

  function handleEnter() {
    window.location.href = buildOutboundUrl(pillar!);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col px-5 pt-14 pb-10">
      <button
        onClick={() => navigate(`/confirm/${pillar.key}`)}
        className="text-xs text-muted-foreground uppercase tracking-widest mb-10 text-left active:opacity-60 transition-opacity"
      >
        ← Back
      </button>

      <div className="flex-1 flex flex-col">

        {/* Header */}
        <div className="mb-10">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-3">
            You are entering
          </p>
          <h2 className="text-2xl font-semibold text-foreground tracking-tight">
            {pillar.name}
          </h2>
        </div>

        {/* Robbie framing block */}
        <div className="mb-8 border-l-2 border-border pl-4 space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-3">
            Robbie
          </p>
          {pillar.transitionBody.map((line, i) => (
            <p key={i} className="text-sm text-foreground leading-relaxed">
              {line}
            </p>
          ))}
        </div>

        {/* Fixed footer line */}
        <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
          This does not fix the system.<br />
          It shows you where to act.
        </p>

        {/* Optional previous entry context */}
        {lastPillar && (
          <p className="text-xs text-muted-foreground mb-8">
            You previously entered: {lastPillar.name}
          </p>
        )}

        {/* No-path warning */}
        {viaNo && (
          <div className="mb-8 border border-border rounded-lg px-5 py-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              This may not be the main pressure.<br />
              You can continue or return.
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto flex flex-col gap-3">
          <button
            onClick={handleEnter}
            className="w-full bg-foreground text-background font-semibold rounded-lg px-5 py-4 text-sm active:opacity-70 transition-opacity"
          >
            Enter {pillar.name}
          </button>
          {viaNo && (
            <button
              onClick={() => navigate('/')}
              className="w-full text-muted-foreground text-sm py-3 active:opacity-60 transition-opacity"
            >
              Return to start
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
