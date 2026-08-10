import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';

export default function Flashcard({ question, answer, index, total }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="relative w-full h-64 perspective-1000 group">
      {/* Badge Indicator */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 flex gap-1">
        {Array.from({ length: total }).map((_, i) => (
          <div 
            key={i} 
            className={`w-8 h-1 rounded-full transition-colors ${i === index ? 'bg-indigo-500' : 'bg-slate-700'}`}
          />
        ))}
      </div>

      <div 
        className={`w-full h-full relative transition-transform duration-500 transform-style-3d cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* Front Side (Question) */}
        <div className="absolute inset-0 backface-hidden bg-indigo-950/40 border border-indigo-800/50 rounded-2xl p-6 flex flex-col shadow-xl">
          <div className="inline-flex px-2 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-bold rounded w-fit mb-4 border border-indigo-500/30">
            QUESTION
          </div>
          <div className="flex-1 flex items-center justify-center">
            <h3 className="text-xl font-medium text-center text-slate-100 leading-snug">
              {question}
            </h3>
          </div>
          <div className="text-center text-slate-500 text-sm mt-4 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <RotateCw className="w-4 h-4" /> Click to flip
          </div>
        </div>

        {/* Back Side (Answer) */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-emerald-950/40 border border-emerald-800/50 rounded-2xl p-6 flex flex-col shadow-xl">
          <div className="inline-flex px-2 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold rounded w-fit mb-4 border border-emerald-500/30">
            ANSWER
          </div>
          <div className="flex-1 flex items-center justify-center overflow-hidden">
            <p className="text-lg text-center text-emerald-50 leading-relaxed overflow-y-auto w-full h-full flex items-center justify-center">
              {answer}
            </p>
          </div>
          <div className="text-center text-slate-500 text-sm mt-4 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <RotateCw className="w-4 h-4" /> Click to flip back
          </div>
        </div>
      </div>
    </div>
  );
}
