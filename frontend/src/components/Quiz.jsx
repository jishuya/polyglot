import React from 'react';
import { Sparkles } from 'lucide-react';

const Quiz = ({
  quiz,
  currentIndex,
  score,
  finished,
  onAnswer,
  onClose,
}) => {
  if (finished) {
    return (
      <div className="bg-indigo-600 rounded-[3rem] p-12 text-center text-white shadow-xl">
        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Sparkles size={40} />
        </div>
        <h3 className="text-3xl font-black mb-2">학습 챌린지 완료!</h3>
        <p className="text-indigo-100 mb-8 font-bold">
          당신의 점수는 {score} / {quiz.length} 입니다!
        </p>
        <button
          onClick={onClose}
          className="bg-white text-indigo-600 px-8 py-3 rounded-2xl font-black hover:shadow-lg transition-all"
        >
          단어장으로 돌아가기
        </button>
      </div>
    );
  }

  const currentQuestion = quiz[currentIndex];

  return (
    <div className="bg-white border-4 border-indigo-600 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 text-indigo-100 font-black text-6xl opacity-20">
        {currentIndex + 1} / {quiz.length}
      </div>

      <div className="relative z-10">
        <span className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-xs font-black mb-4 inline-block">
          DAILY CHALLENGE
        </span>
        <h3 className="text-2xl font-black text-slate-800 mb-8">
          {currentQuestion.question}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => onAnswer(idx)}
              className="bg-slate-50 hover:bg-indigo-50 border-2 border-slate-100 hover:border-indigo-200 p-5 rounded-2xl text-left font-bold text-slate-700 transition-all flex items-center gap-4 group"
            >
              <span className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {String.fromCharCode(65 + idx)}
              </span>
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
