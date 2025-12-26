import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import LanguageSelector from './LanguageSelector';

const TextInput = ({
  inputText,
  setInputText,
  language,
  setLanguage,
  isExtracting,
  onExtract,
}) => {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 sticky top-24">
      <LanguageSelector language={language} setLanguage={setLanguage} />

      <label className="block text-sm font-bold text-slate-700 mb-2">
        분석할 텍스트
      </label>
      <textarea
        className="w-full h-80 p-5 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 transition-all resize-none text-slate-800 leading-relaxed"
        placeholder="원문을 입력하세요.."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />

      <button
        onClick={onExtract}
        disabled={isExtracting || !inputText.trim()}
        className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-black py-4 rounded-2xl flex justify-center items-center gap-3 transition-all shadow-xl shadow-indigo-100"
      >
        {isExtracting ? (
          <>
            <Loader2 className="animate-spin" size={20} /> AI 정밀 분석 중..
          </>
        ) : (
          <>
            <Sparkles size={20} /> AI 학습 분석 실행
          </>
        )}
      </button>
    </div>
  );
};

export default TextInput;
