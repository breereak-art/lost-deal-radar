import type { Dossier } from '../types';

interface DossierViewProps {
  dossier: Dossier;
  onClose: () => void;
}

function Section({ title, children, badge }: { title: string; children: React.ReactNode; badge?: string }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-2">
        <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide">{title}</h3>
        {badge && (
          <span className="px-2 py-0.5 rounded text-xs bg-zinc-800 text-zinc-400">{badge}</span>
        )}
      </div>
      <div className="text-zinc-300 leading-relaxed">{children}</div>
    </div>
  );
}

function EvidenceLink({ label, url }: { label: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 px-2 py-1 bg-zinc-800 hover:bg-zinc-700 rounded text-sm text-amber-400 transition-colors"
    >
      {label}
      <span className="text-zinc-500">↗</span>
    </a>
  );
}

function ScoreRow({ label, score, max }: { label: string; score: number; max: number }) {
  const pct = Math.round((score / max) * 100);
  const color = pct >= 70 ? 'bg-emerald-500' : pct >= 40 ? 'bg-amber-500' : 'bg-zinc-600';

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-zinc-400 w-36">{label}</span>
      <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
        <div className={`h-full ${color} transition-all`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-sm font-mono text-zinc-500 w-12">{score}/{max}</span>
    </div>
  );
}

export default function DossierView({ dossier, onClose }: DossierViewProps) {
  const { score_breakdown } = dossier;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="max-w-3xl mx-auto my-8 bg-[#111114] border border-zinc-800 rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-b border-zinc-800 p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold">{dossier.company}</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  dossier.decision === 'CONTACT_NOW' ? 'bg-emerald-500/30 text-emerald-400' :
                  dossier.decision === 'NURTURE' ? 'bg-amber-500/30 text-amber-400' :
                  'bg-zinc-500/30 text-zinc-400'
                }`}>
                  {dossier.decision.replace('_', ' ')}
                </span>
              </div>
              <p className="text-zinc-400">
                {dossier.contact} · {dossier.title}
              </p>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>

          {/* Score */}
          <div className="flex items-end gap-4">
            <div className="text-5xl font-bold text-white">{dossier.revival_score}</div>
            <div className="text-zinc-500 mb-1">/100</div>
            <div className={`ml-auto text-sm px-3 py-1 rounded ${
              dossier.confidence === 'high' ? 'bg-emerald-500/30 text-emerald-400' :
              dossier.confidence === 'medium' ? 'bg-amber-500/30 text-amber-400' :
              'bg-zinc-500/30 text-zinc-400'
            }`}>
              {dossier.confidence.toUpperCase()} CONFIDENCE
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {/* Score Breakdown */}
          <div className="mb-8 bg-zinc-900/50 rounded-xl p-5 border border-zinc-800">
            <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide mb-4">Score Breakdown</h3>
            <div className="space-y-3">
              <ScoreRow label="Objection Reversal" score={score_breakdown.objection_reversal} max={25} />
              <ScoreRow label="Trigger Strength" score={score_breakdown.trigger_strength} max={25} />
              <ScoreRow label="Product Fit" score={score_breakdown.product_fit} max={20} />
              <ScoreRow label="Evidence Quality" score={score_breakdown.evidence_quality} max={15} />
              <ScoreRow label="Outreach Timing" score={score_breakdown.outreach_timing} max={15} />
            </div>
          </div>

          {/* Original Objection */}
          <Section title="Original Lost Reason">
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-zinc-300">
              "{dossier.old_lost_reason}"
            </div>
          </Section>

          {/* What Changed */}
          <Section title="What Changed">
            <p>{dossier.what_changed}</p>
          </Section>

          {/* Why Now */}
          <Section title="Why Now">
            <p>{dossier.why_now}</p>
          </Section>

          {/* Evidence */}
          <Section title="Evidence Links">
            <div className="flex flex-wrap gap-2">
              {dossier.evidence_links.map((link, i) => (
                <EvidenceLink key={i} label={link.label} url={link.url} />
              ))}
            </div>
          </Section>

          {/* Outreach Angle */}
          <Section title="Recommended Outreach Angle">
            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg italic text-zinc-300">
              "{dossier.outreach_angle}"
            </div>
          </Section>

          {/* Email Draft */}
          <Section title="Email Draft">
            <div className="p-4 bg-zinc-900 border border-zinc-700 rounded-lg font-mono text-sm whitespace-pre-wrap text-zinc-300">
              {dossier.email_draft}
            </div>
          </Section>

          {/* Do Not Say */}
          <Section title="Do Not Say" badge="IMPORTANT">
            <ul className="space-y-1">
              {dossier.do_not_say.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-red-400">
                  <span>✗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Risk Flags */}
          {dossier.risk_flags.length > 0 && (
            <Section title="Risk Flags" badge="CAUTION">
              <ul className="space-y-1">
                {dossier.risk_flags.map((risk, i) => (
                  <li key={i} className="flex items-start gap-2 text-amber-400">
                    <span>⚠</span>
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* CRM Note */}
          <Section title="CRM Note">
            <div className="p-4 bg-zinc-900 border border-zinc-700 rounded-lg font-mono text-xs whitespace-pre-wrap text-zinc-400">
              {dossier.crm_note}
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
