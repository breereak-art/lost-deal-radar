import Papa from 'papaparse';
import type { InputLead, ProcessedBatch, ResearchAdapter, Dossier } from '../../types';
import { classifyLead } from './classifier';

export interface PipelineConfig {
  adapter: ResearchAdapter;
  onProgress?: (current: number, total: number, company: string) => void;
}

export async function parseCSV(fileContent: string): Promise<InputLead[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<InputLead>(fileContent, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          console.warn('CSV parse warnings:', results.errors);
        }
        resolve(results.data);
      },
      error: (error: Error) => {
        reject(new Error(`CSV parse failed: ${error.message}`));
      }
    });
  });
}

export async function processBatch(
  leads: InputLead[],
  config: PipelineConfig
): Promise<ProcessedBatch> {
  const results: Dossier[] = [];
  
  for (let i = 0; i < leads.length; i++) {
    const lead = leads[i];
    
    config.onProgress?.(i + 1, leads.length, lead.company);
    
    // Run research
    const research = await config.adapter.research(
      lead.company,
      lead.website,
      lead.old_notes
    );

    // Run classification
    const dossier = classifyLead(lead, research);
    
    // Attach CRM note
    dossier.crm_note = buildCRMNote(lead, dossier);
    
    results.push(dossier);
    
    // Small delay for demo visibility
    await sleep(100);
  }

  const summary = {
    contact_now: results.filter(d => d.decision === 'CONTACT_NOW').length,
    nurture: results.filter(d => d.decision === 'NURTURE').length,
    skip: results.filter(d => d.decision === 'SKIP').length,
    total: results.length
  };

  return {
    leads: results,
    summary,
    processed_at: new Date().toISOString()
  };
}

function buildCRMNote(lead: InputLead, dossier: Dossier): string {
  return `[REVIVAL SCORE: ${dossier.revival_score}/100] Original lost: ${lead.lost_reason}. 

What changed: ${dossier.what_changed}

Key evidence: ${dossier.evidence_links.map((e: { label: string }) => e.label).join(', ') || 'None'}

Recommended angle: ${dossier.outreach_angle}

DO NOT SAY: ${dossier.do_not_say.join('; ') || 'None'}

Risk flags: ${dossier.risk_flags.join('; ') || 'None'}

Confidence: ${dossier.confidence.toUpperCase()} — ${dossier.score_breakdown.total}/100 total score`;
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
