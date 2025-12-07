import React, { useState } from 'react';
import { X, Sparkles, Loader2 } from 'lucide-react';
import { analyzeGriefProfile } from '../services/geminiService';

interface IntakeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const IntakeModal: React.FC<IntakeModalProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    const result = await analyzeGriefProfile(input);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#111] border border-gray-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h3 className="text-xl font-serif text-white">Pet Memory Intake</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {!analysis ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-gray-400 text-sm">
                Tell us about your pet. What was their name? What is the one habit or "little thing" you miss seeing them do the most?
                <br/>
                <span className="text-xs text-gray-600">Our AI uses this to customize the memorial experience.</span>
              </p>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full h-32 bg-[#0A0A0A] border border-gray-700 rounded-lg p-3 text-gray-200 focus:outline-none focus:border-orange-500 transition-colors placeholder-gray-700"
                placeholder="My golden retriever, Max. I miss how he used to wait by the back door every day at 5 PM wagging his tail..."
              />
              <button
                type="submit"
                disabled={loading || !input}
                className="w-full bg-white text-black font-medium py-3 rounded-lg hover:bg-orange-50 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                {loading ? "Analyzing Memory..." : "Create Memorial Plan"}
              </button>
            </form>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-2 text-orange-400 mb-2">
                <Sparkles size={18} />
                <span className="text-sm font-medium uppercase tracking-wider">SoulPet Plan</span>
              </div>
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 leading-relaxed">
                {analysis}
              </div>
              <button
                onClick={() => { setAnalysis(null); setInput(''); }}
                className="w-full mt-6 border border-gray-700 text-gray-400 py-2 rounded-lg hover:text-white hover:border-white transition-colors text-sm"
              >
                Start New Assessment
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};