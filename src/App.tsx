import './App.css';
import { useState, useCallback } from 'react';
import UploadCSV from './components/UploadCSV';
import ProcessingView from './components/ProcessingView';
import ResultsDashboard from './components/ResultsDashboard';
import DossierView from './components/DossierView';
import { CachedDemoAdapter } from './lib/adapters/cached-adapter';
import { parseCSV, processBatch } from './lib/pipeline/orchestrator';
import type { Dossier, ProcessedBatch, InputLead } from './types';

type Stage = 'upload' | 'processing' | 'results';

export default function App() {
  const [stage, setStage] = useState<Stage>('upload');
  const [progress, setProgress] = useState({ current: 0, total: 0, company: '' });
  const [results, setResults] = useState<ProcessedBatch | null>(null);
  const [selectedDossier, setSelectedDossier] = useState<Dossier | null>(null);
  const [rawLeads, setRawLeads] = useState<InputLead[]>([]);

  const handleUpload = useCallback(async (file: File) => {
    const text = await file.text();
    const leads = await parseCSV(text);
    setRawLeads(leads);
    setStage('processing');
    setProgress({ current: 0, total: leads.length, company: '' });

    const adapter = new CachedDemoAdapter();
    const batch = await processBatch(leads, {
      adapter,
      onProgress: (current, total, company) => {
        setProgress({ current, total, company });
      }
    });

    setResults(batch);
    setStage('results');
  }, []);

  const handleReset = useCallback(() => {
    setStage('upload');
    setProgress({ current: 0, total: 0, company: '' });
    setResults(null);
    setSelectedDossier(null);
    setRawLeads([]);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-[#0f0f14]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
              <span className="text-xl">📡</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">Lost Deal Radar</h1>
              <p className="text-xs text-zinc-500">Find the old leads whose "no" may have expired</p>
            </div>
          </div>
          {stage === 'results' && (
            <button
              onClick={handleReset}
              className="px-4 py-2 text-sm bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
            >
              Upload New CSV
            </button>
          )}
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {stage === 'upload' && <UploadCSV onUpload={handleUpload} />}
        {stage === 'processing' && (
          <ProcessingView progress={progress} />
        )}
        {stage === 'results' && results && (
          <ResultsDashboard
            batch={results}
            onSelectDossier={setSelectedDossier}
          />
        )}
      </main>

      {/* Dossier Modal */}
      {selectedDossier && (
        <DossierView
          dossier={selectedDossier}
          onClose={() => setSelectedDossier(null)}
        />
      )}
    </div>
  );
}
