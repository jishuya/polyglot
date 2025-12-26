import React from 'react';
import { LANGUAGES, LANGUAGE_CODES } from '../config/constants';

const LanguageSelector = ({ language, setLanguage }) => {
  return (
    <div>
      <label className="block text-sm font-bold text-slate-700 mb-3">
        학습 언어
      </label>
      <div className="grid grid-cols-3 gap-2 mb-6">
        {LANGUAGES.map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`py-2.5 rounded-xl border-2 text-sm transition-all ${
              language === lang
                ? 'bg-indigo-50 border-indigo-500 text-indigo-700 font-black'
                : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300'
            }`}
          >
            {LANGUAGE_CODES[lang]}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;
