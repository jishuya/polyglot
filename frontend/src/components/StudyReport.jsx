import React from 'react';
import { FileText, GraduationCap, Lightbulb } from 'lucide-react';

const StudyReport = ({ report }) => {
  if (!report) return null;

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
            <FileText size={20} />
          </div>
          <h3 className="text-lg font-black text-slate-800">지문 요약</h3>
        </div>
        <p className="text-slate-600 leading-relaxed font-medium">
          {report.summary}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Grammar Tips */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600">
              <GraduationCap size={20} />
            </div>
            <h3 className="text-lg font-black text-slate-800">문법 포인트</h3>
          </div>
          <ul className="space-y-3">
            {report.grammar_tips.map((tip, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm text-slate-600 font-medium"
              >
                <span className="text-indigo-400">•</span> {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Cultural Notes */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-rose-100 p-2 rounded-lg text-rose-600">
              <Lightbulb size={20} />
            </div>
            <h3 className="text-lg font-black text-slate-800">문화적 배학</h3>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed font-medium">
            {report.cultural_notes}
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudyReport;
