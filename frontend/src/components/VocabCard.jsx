import React from 'react';
import { Volume2, Trash2, Loader2, Image as ImageIcon } from 'lucide-react';

const VocabCard = ({
  item,
  playingId,
  onPlay,
  onDelete,
  wordImage,
  generatingImageId,
  onGenerateImage,
}) => {
  return (
    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col justify-between group hover:border-indigo-300 transition-all overflow-hidden relative">
      {/* Visual Memory Image */}
      <div className="mb-4 h-32 rounded-2xl bg-slate-50 overflow-hidden flex items-center justify-center relative group/img">
        {wordImage ? (
          <img
            src={wordImage}
            alt={item.word}
            className="w-full h-full object-cover"
          />
        ) : (
          <button
            onClick={() => onGenerateImage(item.word, item.basic_meaning, item.id)}
            disabled={generatingImageId === item.id}
            className="flex flex-col items-center gap-2 text-slate-300 hover:text-indigo-400 transition-colors"
          >
            {generatingImageId === item.id ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <ImageIcon size={24} />
            )}
            <span className="text-[10px] font-black uppercase tracking-tighter">
              시각적 기억 이미지 생성
            </span>
          </button>
        )}
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <span
            className={`text-[10px] font-black px-2 py-0.5 rounded text-white ${
              item.language === 'English'
                ? 'bg-blue-500'
                : item.language === 'Spanish'
                ? 'bg-amber-500'
                : 'bg-rose-500'
            }`}
          >
            {item.language.substring(0, 2).toUpperCase()} {item.cefr_level || 'B1+'}
          </span>
          <button
            onClick={() => onDelete(item.id)}
            className="p-1.5 text-slate-300 hover:text-red-500 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>

        {/* Word */}
        <div className="flex items-center gap-2 mb-2">
          <h3 className="text-lg font-black text-slate-900">{item.word}</h3>
          <button
            onClick={() => onPlay(item.word, item.id, item.language)}
            className={`p-1.5 rounded-full transition-colors ${
              playingId === item.id
                ? 'bg-indigo-600 text-white animate-pulse'
                : 'bg-slate-50 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600'
            }`}
          >
            <Volume2 size={12} />
          </button>
        </div>

        {/* Meanings */}
        <p className="text-slate-700 text-sm font-bold mb-3">
          {item.basic_meaning}{' '}
          <span className="text-slate-300 mx-1">|</span>{' '}
          <span className="text-indigo-600">{item.contextual_meaning}</span>
        </p>

        {/* Example */}
        <p className="text-xs text-slate-400 italic bg-slate-50 p-3 rounded-xl line-clamp-3">
          "{item.example_phrase}"
        </p>
      </div>
    </div>
  );
};

export default VocabCard;
