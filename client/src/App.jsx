import React, { useState, useEffect } from 'react';
import { Layers, Zap } from 'lucide-react';
import Header from './components/Header';
import NoteForm from './components/NoteForm';
import NoteCard from './components/NoteCard';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [isFetching, setIsFetching] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? '' : 'http://localhost:5000');

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await fetch(`${API_URL}/api/notes`);
      if (!res.ok) throw new Error('Failed to fetch notes');
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsFetching(false);
    }
  };

  const handleNoteCreated = async (newNoteData) => {
    try {
      const res = await fetch(`${API_URL}/api/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newNoteData)
      });
      if (!res.ok) throw new Error('Failed to create note');
      
      const createdNote = await res.json();
      setNotes(prev => [createdNote, ...prev]);
    } catch (err) {
      alert(`Error creating note: ${err.message}`);
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/notes/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Failed to delete note');
      
      setNotes(prev => prev.filter(note => note.id !== id));
    } catch (err) {
      alert(`Error deleting note: ${err.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans relative overflow-x-hidden pb-12">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-slate-900/50 blur-[120px]" />
      </div>

      <div className="relative z-10">
        <Header />

        <main className="max-w-7xl mx-auto px-4 py-8">
          {error && (
            <div className="mb-8 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm flex items-center justify-between">
              <span>{error}</span>
              <button onClick={() => setError(null)} className="hover:text-rose-300 cursor-pointer">Dismiss</button>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column - Form */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <NoteForm onNoteCreated={handleNoteCreated} />
            </div>

            {/* Right Column - Feed */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-semibold text-slate-200">Your Study Library</h2>
                <span className="text-sm font-medium text-slate-500 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800">
                  {notes.length} {notes.length === 1 ? 'Note' : 'Notes'}
                </span>
              </div>

              {isFetching ? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                  <Zap className="w-8 h-8 animate-pulse mb-4 text-indigo-500/50" />
                  <p>Loading your library...</p>
                </div>
              ) : notes.length === 0 ? (
                <div className="glass rounded-2xl p-12 flex flex-col items-center justify-center text-center border-dashed border-2 border-slate-700/50">
                  <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                    <Layers className="w-8 h-8 text-indigo-400/50" />
                  </div>
                  <h3 className="text-xl font-medium text-slate-300 mb-2">Your library is empty</h3>
                  <p className="text-slate-500 text-sm max-w-sm mb-6">
                    Create your first study note using the form to automatically generate AI-powered flashcards.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {notes.map(note => (
                    <NoteCard key={note.id} note={note} onDelete={handleDeleteNote} />
                  ))}
                </div>
              )}
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
