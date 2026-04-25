import type { InputLead, ResearchResult, Dossier, LeadStatus } from '../../types';

interface ScoreComponents {
  objection_reversal: number;
  trigger_strength: number;
  product_fit: number;
  evidence_quality: number;
  outreach_timing: number;
}

function assessObjectionReversal(lostReason: string, research: ResearchResult): number {
  const reason = lostReason.toLowerCase();
  
  const objectionMap: Record<string, (r: ResearchResult) => number> = {
    'too small': (r) => {
      const hasGrowth = r.current_signals.some(s => 
        /expand|grow|new location|multiple|hiring|growth|4x|scale/i.test(s)
      );
      return hasGrowth ? 25 : 5;
    },
    'no budget': (r) => {
      const hasBudgetSignal = r.current_signals.some(s =>
        /funding|hired|investing|expand|budget|growth/i.test(s)
      );
      return hasBudgetSignal ? 18 : 5;
    },
    'bad timing': (r) => {
      const hasTimingSignal = r.current_signals.some(s =>
        /expand|launch|hired|completed|open|new|operational|settled/i.test(s)
      );
      return hasTimingSignal ? 20 : 5;
    },
    'already using competitor': (r) => {
      const hasSwitchSignal = r.current_signals.some(s =>
        /renew|evaluat|explor|moderniz|disappointed|unhappy|replacing|transition/i.test(s)
      );
      return hasSwitchSignal ? 15 : 3;
    },
    'not enough urgency': (r) => {
      const hasUrgencySignal = r.current_signals.some(s =>
        /scaling fast|hiring rapidly|expanding|growth pains|chaos|struggling|overwhelm|need better/i.test(s)
      );
      return hasUrgencySignal ? 22 : 5;
    },
    'no decision maker': (r) => {
      const hasNewDMMsignal = r.current_signals.some(s =>
        /newhire|promoted|joined|leadership|executive|director|vice president|COO|CTO|CFO/i.test(s)
      );
      return hasNewDMMsignal ? 20 : 3;
    },
    'contract locked': (r) => {
      const hasExpirySignal = r.current_signals.some(s =>
        /renew|expir|window|approaching|ending|months away/i.test(s)
      );
      return hasExpirySignal ? 20 : 5;
    },
    'missing feature': (r) => {
      const hasFeatureSignal = r.current_signals.some(s =>
        /integrat|API|custom|build|implement|replace|upgrade|modern/i.test(s)
      );
      return hasFeatureSignal ? 12 : 3;
    },
    'contact changed': (r) => {
      const hasNewContactSignal = r.current_signals.some(s =>
        /newhire|new admin|joined|left|departed|replaced/i.test(s)
      );
      return hasNewContactSignal ? 15 : 5;
    },
    'inactive': (r) => {
      const isActive = r.summary && !/inactive|shutdown|closed|layoff|struggling|closed/.test(r.summary.toLowerCase());
      return isActive ? 15 : 3;
    }
  };

  for (const [key, assessor] of Object.entries(objectionMap)) {
    if (reason.includes(key)) {
      return assessor(research);
    }
  }
  return 5;
}

function assessTriggerStrength(signals: string[]): number {
  if (signals.length === 0) return 0;
  
  const urgencyKeywords = [
    'hiring rapidly', 'scaling fast', 'growth pains', 'chaos', 'struggling',
    'overwhelmed', 'nightmare', 'disaster', 'breaking', 'crisis',
    'expanding now', 'urgently', 'asap', 'critical'
  ];
  
  const growthKeywords = [
    'expanded', 'growing', 'hiring', 'new location', 'multiple locations',
    'acquired', 'funding', 'series', 'invested', 'scale', '4x', '3x'
  ];

  const operationalKeywords = [
    'inventory management', 'scheduling nightmare', 'workflow', 'processes',
    'systems', 'upgrading', 'modernizing', 'replacing', 'transitioning'
  ];

  let score = 0;
  const combinedText = signals.join(' ').toLowerCase();

  const urgencyCount = urgencyKeywords.filter(k => combinedText.includes(k)).length;
  const growthCount = growthKeywords.filter(k => combinedText.includes(k)).length;
  const operationalCount = operationalKeywords.filter(k => combinedText.includes(k)).length;

  score += Math.min(urgencyCount * 5, 12);
  score += Math.min(growthCount * 4, 8);
  score += Math.min(operationalCount * 3, 5);

  return Math.min(score, 25);
}

function assessProductFit(productContext: string, research: ResearchResult): number {
  const productLower = productContext.toLowerCase();
  const signalsText = research.summary.toLowerCase() + ' ' + research.current_signals.join(' ');
  
  const fitKeywords: Record<string, string[]> = {
    'practice management': ['scheduling', 'patient', 'clinic', 'front desk', 'multi-location', 'locations'],
    'LMS': ['training', 'learning', 'course', 'instructional', 'corporate training', 'scaling programs'],
    'fleet': ['fleet', 'route', 'driver', 'logistics', 'vehicle', 'transport'],
    'inventory': ['inventory', 'supply chain', 'brewery', 'manufacturing', 'stock'],
    'compliance': ['compliance', 'SEC', 'regulatory', 'document', 'reporting'],
    'shop management': ['shop', 'auto care', 'DMS', 'appointment', 'service'],
    'intake': ['client intake', 'session', 'therapist', 'patient', 'scheduling'],
    'production': ['production', 'quality', 'manufacturing', 'tracking', 'forge'],
    'CRM': ['HubSpot', 'marketing', 'sales engagement', 'pipeline'],
    'sales engagement': ['sales', 'pipeline', 'reps', 'conversion', 'engagement'],
    'procurement': ['procurement', 'vendor', 'supply', 'purchasing'],
    'project management': ['project', 'collaboration', 'client portal', 'deliverable']
  };

  for (const [product, keywords] of Object.entries(fitKeywords)) {
    if (productLower.includes(product)) {
      const matches = keywords.filter(k => signalsText.includes(k)).length;
      return Math.min(matches * 7, 20);
    }
  }
  return 8;
}

function assessEvidenceQuality(evidenceLinks: { label: string; url: string }[]): number {
  if (evidenceLinks.length === 0) return 0;
  return Math.min(evidenceLinks.length * 6, 15);
}

function assessOutreachTiming(lostReason: string, research: ResearchResult): number {
  const reason = lostReason.toLowerCase();
  const signalsText = research.summary + ' ' + research.current_signals.join(' ');
  
  let score = 8;

  // Immediate urgency signals
  if (/nightmare|chaos|crisis|urgent|critical|asap/i.test(signalsText)) {
    score = 15;
  }
  
  // Contract/timing windows about to close
  if (/expir|renew|months away|approaching/i.test(signalsText)) {
    score = Math.max(score, 10);
  }
  
  // Long timing delays reduce urgency
  if (/not immediate|wait|nothing new|stable/i.test(signalsText)) {
    score = Math.max(score - 5, 3);
  }

  // Recent positive change is a strong signal
  if (/just hired|just expanded|just launched|just completed|recently/.test(signalsText)) {
    score = Math.max(score, 12);
  }

  return Math.min(score, 15);
}

function decideStatus(score: ScoreComponents, research: ResearchResult): LeadStatus {
  const total = score.objection_reversal + score.trigger_strength + score.product_fit + score.evidence_quality + score.outreach_timing;
  
  // Must have meaningful objection reversal to contact now
  if (score.objection_reversal < 15) {
    return 'SKIP';
  }
  
  // Strong trigger + good timing
  if (score.trigger_strength >= 15 && score.outreach_timing >= 10) {
    return 'CONTACT_NOW';
  }
  
  // Moderate overall, good signals
  if (total >= 55 && score.objection_reversal >= 15) {
    return 'CONTACT_NOW';
  }
  
  // Decent reversal but weak timing
  if (score.objection_reversal >= 15 && score.outreach_timing < 8) {
    return 'NURTURE';
  }
  
  // Weak signals across the board
  if (total < 45) {
    return 'SKIP';
  }
  
  return 'NURTURE';
}

function buildOutreachAngle(lostReason: string, research: ResearchResult, productContext: string): string {
  const reason = lostReason.toLowerCase();
  const signals = research.current_signals;
  
  if (reason.includes('too small') && signals.some(s => /location|expanding|growing/i.test(s))) {
    return "Saw you're now operating multiple locations — that's exactly the scale our multi-location scheduling handles. Wanted to revisit the conversation with your current reality in mind.";
  }
  
  if (reason.includes('bad timing') && signals.some(s => /complete|settled|launched|open|hired/i.test(s))) {
    const completedAction = signals.find(s => /completed|launched|open|settled/.test(s));
    return completedAction 
      ? `Heard you ${completedAction.slice(0, 50).toLowerCase()} — timing might be better now. We'd love to take another look.`
      : "Expansion season tends to surface what's actually working in ops. Curious if that's surfaced any gaps worth revisiting.";
  }
  
  if (reason.includes('no budget')) {
    return "Not sure if the budget situation has shifted, but we typically help companies see ROI within the first quarter. Worth a quick conversation to see if the math makes sense now.";
  }
  
  if (reason.includes('contract')) {
    return "Competitor contract coming up for renewal soon — this is usually when teams take another look at their options. No pressure, just wanted to be top of mind.";
  }
  
  if (reason.includes('already using')) {
    return "Not sure if your needs have evolved since the HubSpot evaluation, but we've helped similar companies handle specific gaps. Happy to share what's changed on our end.";
  }
  
  if (reason.includes('no decision maker')) {
    const newLeader = signals.find(s => /hired|promoted|joined|new.*leadership/.test(s));
    if (newLeader) {
      return `Saw ${newLeader.slice(0, 60)} — sometimes new leadership means a fresh look at tools. Worth a conversation?`;
    }
    return "Sometimes the right moment is when there's new energy in leadership. Wanted to check in case that's relevant to you.";
  }
  
  if (reason.includes('not enough urgency')) {
    return "Heard your team is scaling fast — that tends to change urgency levels quickly. Wanted to check if that's surfaced any new needs.";
  }
  
  return "Following up from our last conversation — curious if anything has shifted on your end that might make this more relevant now.";
}

function buildEmailDraft(
  lead: InputLead, 
  research: ResearchResult, 
  angle: string,
  productContext: string
): string {
  const firstName = lead.contact_name.split(' ')[0];
  const company = lead.company;
  
  const strongSignal = research.current_signals[0] || '';
  
  return `Hi ${firstName},

${strongSignal ? `Saw something at ${company} that made me think of you — ${strongSignal.slice(0, 100)}.

` : ''}Following up on our earlier conversation about ${productContext.split(' ')[0]}.

${angle}

${strongSignal ? '' : 'Happy to work around your schedule either way.'}

Best,
Jordan`;
}

function buildCRMNote(lead: InputLead, research: ResearchResult, dossier: Dossier): string {
  return `[REVIVAL SCORE: ${dossier.revival_score}/100] Original lost: ${lead.lost_reason}. 

What changed: ${dossier.what_changed}

Key evidence: ${dossier.evidence_links.map(e => e.label).join(', ')}

Recommended angle: ${dossier.outreach_angle}

DO NOT SAY: ${dossier.do_not_say.join('; ')}

Risk flags: ${dossier.risk_flags.join('; ') || 'None'}

Confidence: ${dossier.confidence.toUpperCase()} — ${dossier.score_breakdown.total}/100 total score`;
}

export function classifyLead(lead: InputLead, research: ResearchResult): Dossier {
  const scores: ScoreComponents = {
    objection_reversal: assessObjectionReversal(lead.lost_reason, research),
    trigger_strength: assessTriggerStrength(research.current_signals),
    product_fit: assessProductFit(lead.product_context, research),
    evidence_quality: assessEvidenceQuality(research.evidence_links),
    outreach_timing: assessOutreachTiming(lead.lost_reason, research)
  };

  const total = scores.objection_reversal + scores.trigger_strength + scores.product_fit + scores.evidence_quality + scores.outreach_timing;
  const decision = decideStatus(scores, research);
  
  const outreachAngle = buildOutreachAngle(lead.lost_reason, research, lead.product_context);
  
  // Build what_changed from reversal assessment
  const whatChanged = research.current_signals.length > 0 
    ? research.current_signals.slice(0, 3).join('. ')
    : 'No significant changes detected.';

  // Build do_not_say based on original objections
  const doNotSay: string[] = [];
  const reason = lead.lost_reason.toLowerCase();
  
  if (reason.includes('too small')) {
    doNotSay.push("Don't lead with enterprise pricing or enterprise features");
    doNotSay.push("Don't imply they should have been ready for this sooner");
  }
  if (reason.includes('budget')) {
    doNotSay.push("Don't lead with cost — lead with ROI and time-to-value");
    doNotSay.push("Don't ask 'is budget available now'");
  }
  if (reason.includes('competitor')) {
    doNotSay.push("Don't badmouth their current vendor");
    doNotSay.push("Don't imply they're unhappy with their current setup");
  }
  if (reason.includes('no decision maker')) {
    doNotSay.push("Don't push to speak to the new person immediately — earn the introduction first");
  }

  const confidence: 'high' | 'medium' | 'low' = 
    scores.evidence_quality >= 12 && research.current_signals.length >= 3 ? 'high' :
    scores.evidence_quality >= 6 && research.current_signals.length >= 1 ? 'medium' : 'low';

  return {
    company: lead.company,
    contact: lead.contact_name,
    contact_email: lead.contact_email,
    title: lead.title,
    old_lost_reason: lead.lost_reason,
    revival_score: total,
    decision,
    score_breakdown: {
      ...scores,
      total
    },
    what_changed: whatChanged,
    evidence_links: research.evidence_links,
    why_now: research.summary,
    outreach_angle: outreachAngle,
    email_draft: buildEmailDraft(lead, research, outreachAngle, lead.product_context),
    crm_note: '',
    do_not_say: doNotSay,
    confidence,
    risk_flags: research.risks,
    product_context: lead.product_context
  };
}
