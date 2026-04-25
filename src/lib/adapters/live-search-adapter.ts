import type { ResearchAdapter, ResearchResult } from '../../types';
// Note: LiveSearchAdapter requires a runtime web search implementation
// For the demo, we use CachedDemoAdapter which has pre-researched data

export class LiveSearchAdapter implements ResearchAdapter {
  name = 'Live Web Search';

  async research(company: string, website: string, _oldNotes: string): Promise<ResearchResult> {
    // This is a stub - in production, implement actual web search here
    // using your tool of choice (serpapi, Tavily, etc.)
    return {
      company,
      current_signals: [],
      evidence_links: [],
      summary: 'Live search not yet implemented. Use CachedDemoAdapter for demo.',
      risks: ['No research performed']
    };
  }
}
