
import React, { useState } from 'react';
import { LEVELS } from '../constants';
import { Subject, AppView } from '../types';
import { getSubjectExplanation } from '../services/geminiService';

interface LevelExplorerProps {
  onSubjectSelect: (subject: Subject) => void;
}

const LevelExplorer: React.FC<LevelExplorerProps> = ({ onSubjectSelect }) => {
  const [activeLevel, setActiveLevel] = useState(1);

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">المستويات الدراسية</h2>
        <p className="text-slate-600">اختر مستواك الحالي لاستكشاف المواد التعليمية المصممة خصيصاً لك.</p>
      </div>

      {/* Level Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-16">
        {LEVELS.map((level) => (
          <button
            key={level.id}
            onClick={() => setActiveLevel(level.id)}
            className={`px-6 py-3 rounded-2xl font-bold transition-all ${
              activeLevel === level.id 
              ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-200' 
              : 'bg-white text-slate-600 hover:bg-emerald-50 border border-slate-200'
            }`}
          >
            السنة {level.id}
          </button>
        ))}
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {LEVELS.find(l => l.id === activeLevel)?.subjects.map((subject) => (
          <div 
            key={subject.id}
            className="group p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-2"
            onClick={() => onSubjectSelect(subject)}
          >
            <div className="text-5xl mb-6 bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-emerald-50 transition-colors">
              {subject.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{subject.name}</h3>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">
              {subject.description}
            </p>
            <div className="flex items-center text-emerald-600 font-bold text-sm">
              عرض التفاصيل
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 group-hover:mr-2 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LevelExplorer;
