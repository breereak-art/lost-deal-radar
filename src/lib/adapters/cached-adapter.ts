import type { ResearchAdapter, ResearchResult } from '../../types';
import { getCachedResearch } from '../../data/cached-research';

export class CachedDemoAdapter implements ResearchAdapter {
  name = 'Demo Cache';

  async research(company: string, website: string, _oldNotes: string): Promise<ResearchResult> {
    const cached = getCachedResearch(website);
    
    if (cached) {
      return cached;
    }

    // Fallback for any unmapped leads
    return {
      company,
      current_signals: [],
      evidence_links: [],
      summary: 'No cached research available for this company.',
      risks: ['No trigger signals found']
    };
  }
}