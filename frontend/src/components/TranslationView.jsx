import React from 'react';
import { Volume2, ChevronRight } from 'lucide-react';

const TranslationView = ({ translations, playingId, onPlay }) => {
  return (
    <div className="space-y-4">
      {translations.map((item, idx) => (
        <div
          key={idx}
          className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 group"
        >
          <div className="flex gap-4">
            <div className="bg-slate-100 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-slate-400 shrink-0">
              {idx + 1}
            </div>
            <div className="space-y-3 flex-1">
              <div className="flex justify-between items-start gap-4">
                <p className="text-slate-800 font-medium text-lg leading-relaxed">
                  {item.original}
                </p>
                <button
                  onClick={() => onPlay(item.original, `trans-${idx}`)}
                  className={`p-2 rounded-xl shrink-0 transition-colors ${
                    playingId === `trans-${idx}`
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-50 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600'
                  }`}
                >
                  <Volume2 size={16} />
                </button>
              </div>
              <div className="flex items-center gap-2 text-indigo-600 py-1 border-t border-slate-50">
                <ChevronRight size={14} />
                <p className="text-indigo-700 font-bold">{item.translated}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TranslationView;
