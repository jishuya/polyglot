import React from 'react';
import { LayoutDashboard, FileText, GraduationCap } from 'lucide-react';

const ViewTabs = ({ viewMode, setViewMode, wordsCount }) => {
  const tabs = [
    { id: 'words', label: '고급 단어', icon: LayoutDashboard, count: wordsCount },
    { id: 'translation', label: '문장별 해석', icon: FileText },
    { id: 'report', label: 'AI 리포트', icon: GraduationCap },
  ];

  return (
    <div className="flex bg-slate-200/50 p-1.5 rounded-2xl w-fit mb-4 overflow-x-auto">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => setViewMode(tab.id)}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap ${
              viewMode === tab.id
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Icon size={14} />
            {tab.label}
            {tab.count !== undefined && ` (${tab.count})`}
          </button>
        );
      })}
    </div>
  );
};

export default ViewTabs;
