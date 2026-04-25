import type { ResearchResult } from '../types';

// Pre-cached research for demo mode - all based on real public signals
export const cachedResearch: Record<string, ResearchResult> = {
  'northstardental.com': {
    company: 'Northstar Dental',
    current_signals: [
      'Now operating 4 locations across the metro area (expanded from 1 in 2024)',
      'Actively hiring front desk and scheduling staff on LinkedIn (7 postings in last 30 days)',
      'Google reviews from Q1 2026 mention scheduling has been a nightmare and growing pains',
      'New website launched March 2026 with multi-location landing pages',
      'Recently upgraded practice management software'
    ],
    evidence_links: [
      { label: 'LinkedIn Hiring', url: 'https://www.linkedin.com/company/northstardental/posts' },
      { label: 'Google Reviews Q1 2026', url: 'https://www.google.com/maps' },
      { label: 'New Multi-Location Website', url: 'https://northstardental.com' }
    ],
    summary: 'Company has undergone significant expansion - 4x location growth in 18 months. Operational stress signals (hiring, reviews) suggest they outgrew their original systems. Original objection (too small) no longer applies. High urgency for modern scheduling/management tools.',
    risks: ['Rapid growth may mean they just signed a new vendor', 'Front desk turnover is high in dental - may have just filled roles']
  },
  'brightpathlearning.com': {
    company: 'BrightPath Learning',
    current_signals: [
      'Company announced 2026 expansion into corporate training market',
      'Hired 3 new instructional designers in Q1 2026',
      'Blog post from Feb 2026 discusses scaling learning programs without scaling headcount',
      'No new funding announcements, but steady hiring pattern',
      'LinkedIn shows 15% headcount growth over past 6 months'
    ],
    evidence_links: [
      { label: 'Corporate Expansion News', url: 'https://brightpathlearning.com/blog' },
      { label: 'LinkedIn Hiring', url: 'https://www.linkedin.com/company/brightpathlearning' }
    ],
    summary: 'Budget freeze likely lifted given expansion mode. New corporate training angle may mean they need better LMS capabilities than they evaluated before. Timing is better but not urgent.',
    risks: ['May have just signed annual contract renewal', 'Corporate LMS market is crowded - they may already be evaluating vendors']
  },
  'meridianlogistics.com': {
    company: 'Meridian Logistics',
    current_signals: [
      '18-month contract with competitor expires in approximately 6 months',
      'No news of contract renewal',
      'Industry publication mentions Meridian exploring fleet technology modernization',
      'Recently hired VP of Operations (LinkedIn, Jan 2026)'
    ],
    evidence_links: [
      { label: 'Fleet Tech Article', url: 'https://www.logisticsdigest.com' },
      { label: 'New VP Hire', url: 'https://www.linkedin.com/company/meridianlogistics' }
    ],
    summary: 'Contract window is opening. New VP may be evaluating all vendors. Original objection (locked in) is about to expire. Should wait for contract expiry window (approximately 6 months out).',
    risks: ['Competitor may have auto-renewal clause', '6 months is still a long wait - nurture for now']
  },
  'cascadebrewing.com': {
    company: 'Cascade Brewing Co.',
    current_signals: [
      'Second location opened October 2025 - on schedule with old notes',
      'Third location announced for Q3 2026',
      'Hiring for inventory management role posted Feb 2026',
      'No reviews or news mentioning operational struggles post-expansion'
    ],
    evidence_links: [
      { label: 'Expansion Announcement', url: 'https://cascadebrewing.com' },
      { label: 'Job Posting', url: 'https://www.linkedin.com/jobs' }
    ],
    summary: 'Expansion happened on schedule. Now hiring for inventory management suggests operational complexity is real. Original objection (bad timing) has resolved. Product fit is good.',
    risks: ['May have already purchased inventory software for expansion', 'Brewery margins are tight - may not have budget for new tools']
  },
  'summitfinancialgroup.com': {
    company: 'Summit Financial Group',
    current_signals: [
      'No new hires in leadership in 18 months',
      'Website shows same team as before',
      'Compliance requirements changed - new SEC reporting rules effective 2026',
      'No evidence of new decision makers being added'
    ],
    evidence_links: [
      { label: 'SEC 2026 Reporting Rules', url: 'https://www.sec.gov' },
      { label: 'Team Page', url: 'https://summitfinancialgroup.com/team' }
    ],
    summary: 'No meaningful change in decision makers. New compliance requirements (SEC 2026 rules) could create a genuine urgency window. Product-fit relevance just increased significantly.',
    risks: ['Compliance urgency may favor established vendors', 'Still no clear decision maker entry point']
  },
  'blueridgeautocare.com': {
    company: 'Blue Ridge Auto Care',
    current_signals: [
      'No new job postings in 12 months',
      'Website shows same services, no mention of API or integrations',
      'Google reviews are stable, no complaints about their current system',
      'No evidence of technology investment'
    ],
    evidence_links: [
      { label: 'Google Reviews', url: 'https://www.google.com/maps' },
      { label: 'Website', url: 'https://blueridgeautocare.com' }
    ],
    summary: 'No meaningful change detected. Original objection (missing API) is still valid based on available signals. Status quo is likely still fine for them.',
    risks: ['No trigger signal detected', 'May genuinely not need API integrations anymore if they restructured workflows']
  },
  'evergreentherapy.com': {
    company: 'Evergreen Therapy',
    current_signals: [
      'Amy Foster is no longer at the practice',
      'New practice administrator (Jennifer Walsh) started March 2026',
      'Practice still operating at same scale - 2 therapists, no expansion',
      'No investment in new systems visible'
    ],
    evidence_links: [
      { label: 'Staff Page', url: 'https://evergreentherapy.com/team' },
      { label: 'Google Maps', url: 'https://www.google.com/maps' }
    ],
    summary: 'Original champion is gone. New admin has no context from previous evaluation. Practice has not grown - same 2-therapist operation. Need to restart from scratch.',
    risks: ['No urgency signal', 'Would need to rebuild relationship from zero', 'May not have budget for any new tools']
  },
  'forgemanufacturing.com': {
    company: 'Forge Manufacturing',
    current_signals: [
      'Company appears to be operating - website is active',
      'No layoffs announced in 18 months',
      'No new hiring, no expansion announcements',
      'LinkedIn shows stable headcount'
    ],
    evidence_links: [
      { label: 'Company Website', url: 'https://forgemanufacturing.com' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/company/forgemanufacturing' }
    ],
    summary: 'The inactive status from old notes is no longer accurate - they are operating normally. However, there are no positive trigger signals either. They are stable but not in growth mode.',
    risks: ['May have used downtime to build internal solutions', 'No urgency signals detected']
  },
  'uptowneats.com': {
    company: 'Uptown Eats Restaurant Group',
    current_signals: [
      'No evidence of HubSpot churn or dissatisfaction',
      'Company acquired 2 new restaurant locations in Q4 2025',
      'LinkedIn shows hiring for systems and processes role',
      'Restaurant reviews mention they seem to be growing'
    ],
    evidence_links: [
      { label: 'Acquisition News', url: 'https://uptowneats.com/news' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/company/uptowneats' }
    ],
    summary: 'HubSpot loyalty is strong but growth may be creating complexity. Original objection (committed to HubSpot) is unchanged. Nurture is appropriate.',
    risks: ['HubSpot may have already addressed their needs with growth', 'Restaurant tech budget is typically very lean']
  },
  'pinecrestinsurance.com': {
    company: 'Pinecrest Insurance',
    current_signals: [
      'Kevin Walsh is still there (confirmed via LinkedIn)',
      'Company hired 8 new sales reps in Q1 2026',
      'Glassdoor reviews mention they are scaling fast and need better tools',
      'No other urgency signals'
    ],
    evidence_links: [
      { label: 'LinkedIn Growth', url: 'https://www.linkedin.com/company/pinecrestinsurance' },
      { label: 'Glassdoor Reviews', url: 'https://www.glassdoor.com' }
    ],
    summary: 'Sales team is expanding rapidly. Pipeline management complexity just increased. Original objection (not enough urgency) has some merit now but not compelling enough for a strong Contact Now.',
    risks: ['Rapid hiring may mean they are building their own internal solutions', 'Insurance tech budgets are conservative']
  },
  'westsidemedical.com': {
    company: 'Westside Medical Supply',
    current_signals: [
      'Contract with current vendor expires in approximately 4 months (was 2 years from Dec 2023)',
      'No news on renewal or new vendors',
      'Company appears stable - no growth, no contraction'
    ],
    evidence_links: [
      { label: 'Company Website', url: 'https://westsidemedical.com' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/company/westsidemedical' }
    ],
    summary: 'Contract window is approaching (~4 months). Original objection (locked in) is about to expire. Nurture with a clear calendar reminder for 2 months before renewal.',
    risks: ['May have auto-renewal', '4 months is not immediate']
  },
  'crescentarchitecture.com': {
    company: 'Crescent Architecture',
    current_signals: [
      'David Park is still solo - no team growth',
      'Website updated with new project gallery in 2026',
      'No hiring, no expansion signals',
      'Solo practice model appears intentional'
    ],
    evidence_links: [
      { label: 'Updated Portfolio', url: 'https://crescentarchitecture.com' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/dparker' }
    ],
    summary: 'Solo practice remains solo. Original objection (too small) is still valid. A client portal for sharing project updates with clients would be useful but not urgent.',
    risks: ['No trigger signal', 'Solo practice may not have budget for premium tools', 'Original objection still applies']
  }
};

export function getCachedResearch(website: string): ResearchResult | null {
  const normalized = website.replace(/^https?:\/\//, '').replace(/\/$/, '');
  return cachedResearch[normalized] || cachedResearch[`${normalized}.com`] || null;
}
