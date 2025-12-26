import React from 'react';
import { BookOpen, Languages, Bookmark } from 'lucide-react';

const Header = ({ activeTab, setActiveTab, savedVocabCount }) => {
  return (
    <header className="bg-white border-b sticky top-0 z-30 px-6 py-4 flex justify-between items-center shadow-sm">
      <div className="flex items-center gap-2">
        <div className="bg-indigo-600 p-2 rounded-xl shadow-indigo-200 shadow-lg">
          <BookOpen className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 uppercase tracking-tight">
            Polyglot AI
          </h1>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            Powered by Gemini 2.5
          </p>
        </div>
      </div>

      <div className="flex gap-1 bg-slate-100 p-1.5 rounded-2xl">
        <button
          onClick={() => setActiveTab('extract')}
          className={`px-5 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeTab === 'extract'
              ? 'bg-white shadow-md text-indigo-600 font-bold'
              : 'text-slate-500'
          }`}
        >
          <Languages size={18} /> 학습 도우미
        </button>
        <button
          onClick={() => setActiveTab('vocab')}
          className={`px-5 py-2 rounded-xl flex items-center gap-2 transition-all ${
            activeTab === 'vocab'
              ? 'bg-white shadow-md text-indigo-600 font-bold'
              : 'text-slate-500'
          }`}
        >
          <Bookmark size={18} /> 나의 보카
          {savedVocabCount > 0 && (
            <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full">
              {savedVocabCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
