import React, { useState } from 'react';
import { Calendar, Trash2, ChevronDown, ChevronUp, Layers } from 'lucide-react';
import Flashcard from './Flashcard';

export default function NoteCard({ note, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const date = new Date(note.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className="glass rounded-2xl overflow-hidden group/card transition-all duration-300 hover:border-slate-700/80">
      {/* Header */}
      <div className="p-5 border-b border-slate-800/60 bg-slate-900/30">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-slate-100 mb-2">{note.title}</h3>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {date}
              </span>
              <span className="flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-indigo-400/90 font-medium">{note.flashcards?.length || 0} Cards</span>
              </span>
            </div>
          </div>
          <button
            onClick={() => onDelete(note.id)}
            className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors opacity-0 group-hover/card:opacity-100 focus:opacity-100"
            title="Delete Note"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Flashcards Carousel */}
      {note.flashcards && note.flashcards.length > 0 && (
        <div className="p-6 bg-slate-950/30">
          <Flashcard 
            question={note.flashcards[currentCardIndex].question}
            answer={note.flashcards[currentCardIndex].answer}
            index={currentCardIndex}
            total={note.flashcards.length}
          />
          
          {/* Carousel Controls */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={() => setCurrentCardIndex(prev => Math.max(0, prev - 1))}
              disabled={currentCardIndex === 0}
              className="px-4 py-2 text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
            >
              Previous
            </button>
            <span className="text-sm font-medium text-slate-500">
              {currentCardIndex + 1} / {note.flashcards.length}
            </span>
            <button
              onClick={() => setCurrentCardIndex(prev => Math.min(note.flashcards.length - 1, prev + 1))}
              disabled={currentCardIndex === note.flashcards.length - 1}
              className="px-4 py-2 text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Expandable Content Snippet */}
      <div className="border-t border-slate-800/60 p-4">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between text-sm text-slate-400 hover:text-slate-200 transition-colors py-1 cursor-pointer"
        >
          <span className="font-medium">Original Source Text</span>
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        
        {isExpanded && (
          <div className="mt-4 p-4 rounded-xl bg-slate-950/50 border border-slate-800/50">
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
              {note.content}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
