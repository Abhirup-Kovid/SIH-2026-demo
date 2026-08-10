import React, { useState } from 'react';
import { Sparkles, Loader2, FileText, Type, Layers } from 'lucide-react';

const SAMPLE_TEXT = `Photosynthesis is a process used by plants and other organisms to convert light energy into chemical energy that, through cellular respiration, can later be released to fuel the organism's activities. This chemical energy is stored in carbohydrate molecules, such as sugars and starches, which are synthesized from carbon dioxide and water. In most cases, oxygen is also released as a waste product. Most plants, algae, and cyanobacteria perform photosynthesis; such organisms are called photoautotrophs.`;

export default function NoteForm({ onNoteCreated }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [cardCount, setCardCount] = useState(5);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsLoading(true);
    await onNoteCreated({ title, content, cardCount });
    setTitle('');
    setContent('');
    setCardCount(5);
    setIsLoading(false);
  };

  const loadSample = () => {
    setTitle('Photosynthesis Basics');
    setContent(SAMPLE_TEXT);
  };

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold flex items-center gap-2 text-slate-100">
          <FileText className="w-5 h-5 text-indigo-400" />
          New Study Note
        </h2>
        <button
          type="button"
          onClick={loadSample}
          className="text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer"
        >
          Load Sample
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Note Title</label>
          <div className="relative">
            <Type className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., No-Confidence Motion, Newton's Laws, or Photosynthesis"
              className="w-full bg-slate-900/50 border border-slate-700/50 text-slate-100 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-slate-600"
              required
              disabled={isLoading}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Number of Cards</label>
          <div className="relative">
            <Layers className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <select
              value={cardCount}
              onChange={(e) => setCardCount(Number(e.target.value))}
              className="w-full bg-slate-900/50 border border-slate-700/50 text-slate-100 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all cursor-pointer appearance-none"
              disabled={isLoading}
            >
              <option value={3}>3 Cards</option>
              <option value={5}>5 Cards</option>
              <option value={10}>10 Cards</option>
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5 ml-1">
            <label className="block text-sm font-medium text-slate-400">Study Text</label>
            <span className="text-xs text-slate-500">{content.length} chars</span>
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="(Optional) Paste specific notes or leave blank for full AI topic generation..."
            className="w-full bg-slate-900/50 border border-slate-700/50 text-slate-100 rounded-xl px-4 py-3 min-h-[160px] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder:text-slate-600 resize-y"
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !title.trim()}
          className={`w-full relative group overflow-hidden rounded-xl font-medium text-white transition-all duration-300 cursor-pointer ${
            isLoading 
              ? 'bg-indigo-600 cursor-not-allowed' 
              : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]'
          }`}
        >
          <div className="px-6 py-3.5 flex items-center justify-center gap-2 relative z-10">
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="animate-pulse">Extracting Concepts...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Flashcards</span>
              </>
            )}
          </div>
        </button>
      </form>
    </div>
  );
}
