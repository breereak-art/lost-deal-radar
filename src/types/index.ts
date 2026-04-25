export type LeadStatus = 'CONTACT_NOW' | 'NURTURE' | 'SKIP';

export interface InputLead {
  company: string;
  contact_name: string;
  contact_email: string;
  title: string;
  website: string;
  last_contacted: string;
  old_status: string;
  lost_reason: string;
  old_notes: string;
  product_context: string;
}

export interface ResearchResult {
  company: string;
  current_signals: string[];
  evidence_links: { label: string; url: string }[];
  summary: string;
  risks: string[];
}

export interface Dossier {
  company: string;
  contact: string;
  contact_email: string;
  title: string;
  old_lost_reason: string;
  revival_score: number;
  decision: LeadStatus;
  score_breakdown: {
    objection_reversal: number;
    trigger_strength: number;
    product_fit: number;
    evidence_quality: number;
    outreach_timing: number;
    total: number;
  };
  what_changed: string;
  evidence_links: { label: string; url: string }[];
  why_now: string;
  outreach_angle: string;
  email_draft: string;
  crm_note: string;
  do_not_say: string[];
  confidence: 'high' | 'medium' | 'low';
  risk_flags: string[];
  product_context: string;
}

export interface ProcessedBatch {
  leads: Dossier[];
  summary: {
    contact_now: number;
    nurture: number;
    skip: number;
    total: number;
  };
  processed_at: string;
}

export interface ResearchAdapter {
  name: string;
  research(company: string, website: string, oldNotes: string): Promise<ResearchResult>;
}