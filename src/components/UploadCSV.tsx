import { useState, useRef } from 'react';

interface UploadCSVProps {
  onUpload: (file: File) => void;
}

export default function UploadCSV({ onUpload }: UploadCSVProps) {
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateCSV = (file: File): boolean => {
    if (!file.name.endsWith('.csv')) {
      setError('Please upload a CSV file');
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File must be under 5MB');
      return false;
    }
    setError(null);
    return true;
  };

  const handleFile = (file: File) => {
    if (validateCSV(file)) {
      onUpload(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div className="max-w-2xl mx-auto py-16 text-center">
      <div className="mb-8">
        <h2 className="text-4xl font-bold mb-3">Upload Your Stale Leads</h2>
        <p className="text-zinc-400">
          CSV with company, contact, website, last contacted date, and lost reason.
          We'll find which ones are worth reviving.
        </p>
      </div>

      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`
          border-2 border-dashed rounded-2xl p-16 cursor-pointer transition-all
          ${dragging ? 'border-amber-500 bg-amber-500/10' : 'border-zinc-700 hover:border-zinc-600 hover:bg-zinc-900/50'}
        `}
      >
        <div className="text-5xl mb-4">📄</div>
        <p className="text-lg font-medium mb-2">
          Drag and drop your CSV or click to browse
        </p>
        <p className="text-sm text-zinc-500">
          Maximum file size: 5MB
        </p>
        <input
          ref={inputRef}
          type="file"
          accept=".csv"
          onChange={handleChange}
          className="hidden"
        />
      </div>

      {error && (
        <div className="mt-4 px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      <div className="mt-12 text-left bg-zinc-900/50 rounded-xl p-6 border border-zinc-800">
        <h3 className="font-semibold mb-3 text-zinc-300">Expected CSV columns:</h3>
        <div className="grid grid-cols-2 gap-2 text-sm font-mono">
          {['company', 'contact_name', 'contact_email', 'title', 'website', 'last_contacted', 'old_status', 'lost_reason', 'old_notes', 'product_context'].map(col => (
            <div key={col} className="text-zinc-400">
              <span className="text-amber-500">•</span> {col}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
