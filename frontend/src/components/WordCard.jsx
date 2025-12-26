import React from 'react';
import { Volume2, Plus, CheckCircle2 } from 'lucide-react';

const WordCard = ({
  wordObj,
  index,
  isSaved,
  playingId,
  onPlay,
  onSave,
}) => {
  const id = `ext-${index}`;

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all group relative overflow-hidden">
      {/* CEFR Level Badge */}
      <div className="absolute top-0 right-0 p-1">
        <span
          className={`text-[10px] font-black px-2 py-0.5 rounded-bl-xl text-white ${
            wordObj.cefr_level?.startsWith('C') ? 'bg-purple-600' : 'bg-indigo-500'
          }`}
        >
          {wordObj.cefr_level || 'B1+'}
        </span>
      </div>

      {/* Word Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-black text-slate-900">{wordObj.word}</h3>
          <button
            onClick={() => onPlay(wordObj.word, id)}
            className={`p-1.5 rounded-full transition-colors ${
              playingId === id
                ? 'bg-indigo-600 text-white animate-pulse'
                : 'bg-slate-100 text-slate-400 hover:bg-indigo-100 hover:text-indigo-600'
            }`}
          >
            <Volume2 size={14} />
          </button>
        </div>
        <button
          onClick={() => onSave(wordObj)}
          disabled={isSaved}
          className={`p-2 rounded-xl transition-all ${
            isSaved
              ? 'bg-green-50 text-green-600'
              : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white'
          }`}
        >
          {isSaved ? <CheckCircle2 size={18} /> : <Plus size={18} />}
        </button>
      </div>

      {/* Meanings */}
      <div className="space-y-1.5 mb-4">
        <p className="text-sm font-bold text-slate-700">
          {wordObj.basic_meaning}
        </p>
        <p className="text-xs text-indigo-600 font-semibold bg-indigo-50 inline-block px-2 py-0.5 rounded">
          문맥: {wordObj.contextual_meaning}
        </p>
      </div>

      {/* Example */}
      <div className="p-3 bg-slate-50 rounded-xl border-l-4 border-indigo-200">
        <p className="text-xs italic text-slate-500 leading-relaxed">
          "{wordObj.example_phrase}"
        </p>
      </div>
    </div>
  );
};

export default WordCard;
