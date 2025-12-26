import React from 'react';
import { BrainCircuit, Bookmark } from 'lucide-react';

export const ExtractEmptyState = () => (
  <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl h-[600px] flex flex-col items-center justify-center text-slate-400">
    <BrainCircuit size={64} className="mb-4 opacity-10" />
    <p className="font-bold text-lg">AI가 학습을 도울 준비가 되어있습니다!</p>
    <p className="text-sm mt-1 px-10 text-center">
      B1+ 단어 추출, 문장 해석, 그리고 맞춤형 문법 리포트를 제공합니다.
    </p>
  </div>
);

export const VocabEmptyState = ({ onNavigate }) => (
  <div className="bg-white rounded-[40px] p-20 text-center border-2 border-dashed border-slate-200">
    <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
      <Bookmark size={40} className="text-slate-300" />
    </div>
    <h3 className="text-xl font-black text-slate-700">
      저장된 지식이 없습니다.
    </h3>
    <button
      onClick={onNavigate}
      className="mt-4 text-indigo-600 font-bold hover:underline"
    >
      학습하러 가기 &rarr;
    </button>
  </div>
);
