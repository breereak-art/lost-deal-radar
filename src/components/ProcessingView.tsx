interface ProcessingViewProps {
  progress: { current: number; total: number; company: string };
}

export default function ProcessingView({ progress }: ProcessingViewProps) {
  const percentage = Math.round((progress.current / progress.total) * 100);

  return (
    <div className="max-w-xl mx-auto py-24 text-center">
      <div className="mb-8">
        <div className="text-6xl mb-4 animate-pulse">🔍</div>
        <h2 className="text-3xl font-bold mb-3">Analyzing Your Leads</h2>
        <p className="text-zinc-400">
          Researching each company for signals that the original "no" may have expired
        </p>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-orange-600 transition-all duration-300 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-sm text-zinc-500">
          <span>{progress.company || 'Starting...'}</span>
          <span>{progress.current} / {progress.total}</span>
        </div>
      </div>

      {/* Current step */}
      <div className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800">
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-zinc-300">
            Researching <span className="text-amber-500 font-medium">{progress.company}</span>
          </span>
        </div>
      </div>

      {/* What we're looking for */}
      <div className="mt-8 text-left bg-zinc-900/30 rounded-xl p-5 border border-zinc-800/50">
        <h3 className="text-sm font-semibold text-zinc-400 mb-3">WHAT WE'RE LOOKING FOR:</h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-start gap-2">
            <span className="text-amber-500 mt-0.5">→</span>
            <span className="text-zinc-300">Objection reversal — has the original "no" changed?</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-amber-500 mt-0.5">→</span>
            <span className="text-zinc-300">Trigger signals — new hires, expansion, funding</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-amber-500 mt-0.5">→</span>
            <span className="text-zinc-300">Timing — is this the right window to reach out?</span>
          </div>
        </div>
      </div>
    </div>
  );
}
