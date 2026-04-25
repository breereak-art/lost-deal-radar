import type { ProcessedBatch, Dossier } from '../types';

interface ResultsDashboardProps {
  batch: ProcessedBatch;
  onSelectDossier: (dossier: Dossier) => void;
}

function StatusBadge({ decision }: { decision: Dossier['decision'] }) {
  const configs = {
    CONTACT_NOW: { label: 'Contact Now', class: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50' },
    NURTURE: { label: 'Nurture', class: 'bg-amber-500/20 text-amber-400 border-amber-500/50' },
    SKIP: { label: 'Skip', class: 'bg-zinc-500/20 text-zinc-400 border-zinc-500/50' }
  };
  const config = configs[decision];

  return (
    <span className={`px-2 py-1 rounded text-xs font-mono border ${config.class}`}>
      {config.label}
    </span>
  );
}

function ScoreBar({ score }: { score: number }) {
  const color = score >= 70 ? 'bg-emerald-500' : score >= 50 ? 'bg-amber-500' : 'bg-zinc-500';

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} transition-all duration-500`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="text-sm font-mono text-zinc-400 w-12">{score}</span>
    </div>
  );
}

export default function ResultsDashboard({ batch, onSelectDossier }: ResultsDashboardProps) {
  const { summary, leads } = batch;

  const hotLeads = leads.filter(d => d.decision === 'CONTACT_NOW');
  const nurtureLeads = leads.filter(d => d.decision === 'NURTURE');
  const skipLeads = leads.filter(d => d.decision === 'SKIP');

  return (
    <div>
      {/* Summary Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Revival Analysis Complete</h2>
        <p className="text-zinc-400">
          {leads.length} leads analyzed — {summary.contact_now} worth reviving, {summary.nurture} to nurture, {summary.skip} to skip
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        <button
          onClick={() => hotLeads[0] && onSelectDossier(hotLeads[0])}
          className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 text-left hover:bg-emerald-500/20 transition-colors group"
        >
          <div className="text-4xl font-bold text-emerald-400 mb-1">{summary.contact_now}</div>
          <div className="text-sm text-emerald-400/70">Contact Now</div>
          <div className="text-xs text-zinc-500 mt-2 group-hover:text-emerald-400/70 transition-colors">
            {summary.contact_now > 0 ? 'Click to open top dossier →' : ''}
          </div>
        </button>

        <button
          onClick={() => nurtureLeads[0] && onSelectDossier(nurtureLeads[0])}
          className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6 text-left hover:bg-amber-500/20 transition-colors group"
        >
          <div className="text-4xl font-bold text-amber-400 mb-1">{summary.nurture}</div>
          <div className="text-sm text-amber-400/70">Nurture</div>
          <div className="text-xs text-zinc-500 mt-2 group-hover:text-amber-400/70 transition-colors">
            {summary.nurture > 0 ? 'Click to open top dossier →' : ''}
          </div>
        </button>

        <button
          onClick={() => skipLeads[0] && onSelectDossier(skipLeads[0])}
          className="bg-zinc-500/10 border border-zinc-500/30 rounded-xl p-6 text-left hover:bg-zinc-500/20 transition-colors group"
        >
          <div className="text-4xl font-bold text-zinc-400 mb-1">{summary.skip}</div>
          <div className="text-sm text-zinc-400/70">Skip</div>
          <div className="text-xs text-zinc-500 mt-2 group-hover:text-zinc-400/70 transition-colors">
            Thoughtful rejections — here's why
          </div>
        </button>
      </div>

      {/* Lead Table */}
      <div className="bg-zinc-900/50 rounded-xl border border-zinc-800 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800 text-left">
              <th className="px-4 py-3 text-sm font-semibold text-zinc-400">Company</th>
              <th className="px-4 py-3 text-sm font-semibold text-zinc-400">Contact</th>
              <th className="px-4 py-3 text-sm font-semibold text-zinc-400">Score</th>
              <th className="px-4 py-3 text-sm font-semibold text-zinc-400">Decision</th>
              <th className="px-4 py-3 text-sm font-semibold text-zinc-400">Confidence</th>
              <th className="px-4 py-3 text-sm font-semibold text-zinc-400"></th>
            </tr>
          </thead>
          <tbody>
            {leads
              .sort((a, b) => {
                const order = { CONTACT_NOW: 0, NURTURE: 1, SKIP: 2 };
                return order[a.decision] - order[b.decision];
              })
              .map((dossier, i) => (
                <tr
                  key={dossier.company}
                  className={`border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors ${
                    dossier.decision === 'CONTACT_NOW' ? 'bg-emerald-500/5' : ''
                  }`}
                >
                  <td className="px-4 py-4">
                    <div className="font-medium">{dossier.company}</div>
                    <div className="text-xs text-zinc-500 mt-0.5">{dossier.old_lost_reason.slice(0, 50)}...</div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="text-sm">{dossier.contact}</div>
                    <div className="text-xs text-zinc-500">{dossier.title}</div>
                  </td>
                  <td className="px-4 py-4 w-32">
                    <ScoreBar score={dossier.revival_score} />
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge decision={dossier.decision} />
                  </td>
                  <td className="px-4 py-4">
                    <span className={`text-xs px-2 py-1 rounded ${
                      dossier.confidence === 'high' ? 'bg-emerald-500/20 text-emerald-400' :
                      dossier.confidence === 'medium' ? 'bg-amber-500/20 text-amber-400' :
                      'bg-zinc-500/20 text-zinc-400'
                    }`}>
                      {dossier.confidence}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button
                      onClick={() => onSelectDossier(dossier)}
                      className="text-sm text-amber-500 hover:text-amber-400 transition-colors"
                    >
                      View Dossier →
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Footer note */}
      <div className="mt-6 text-center text-sm text-zinc-500">
        {summary.skip} of {summary.total} leads thoughtfully rejected. Quality over quantity.
      </div>
    </div>
  );
}
