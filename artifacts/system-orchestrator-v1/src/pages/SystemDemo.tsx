import { useEffect } from 'react';
import { useLocation, useSearch } from 'wouter';
import { createOrchestratorSession, setPillarFocus } from '@/lib/orchestrator';
import { triggerStabilise, triggerFocus } from '@/lib/robbie';
import { getPillar } from '@/lib/pillars';

export default function SystemDemo() {
  const [, navigate] = useLocation();
  const search = useSearch();

  useEffect(() => {
    const params = new URLSearchParams(search);
    const pillarParam = params.get('pillar') ?? '';
    const pillar = pillarParam ? getPillar(pillarParam) : null;

    createOrchestratorSession();
    triggerStabilise();

    if (pillar) {
      setPillarFocus(pillar.key);
      triggerFocus(pillar.key);
    }

    navigate('/system-orchestrator');
  }, []);

  return null;
}
