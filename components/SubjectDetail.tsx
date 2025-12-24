
import React, { useEffect, useState } from 'react';
import { Subject, AppView } from '../types';
import { getSubjectExplanation } from '../services/geminiService';

interface SubjectDetailProps {
  subject: Subject;
  setView: (view: AppView) => void;
}

const SubjectDetail: React.FC<SubjectDetailProps> = ({ subject, setView }) => {
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExplanation = async () => {
      setLoading(true);
      const text = await getSubjectExplanation(subject.name);
      setExplanation(text);
      setLoading(false);
    };
    fetchExplanation();
  }, [subject]);

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <button 
        onClick={() => setView('levels')}
        className="mb-8 flex items-center gap-2 text-slate-500 hover:text-emerald-600 font-bold transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        العودة للمستويات
      </button>

      <div className="flex items-center gap-6 mb-12">
        <div className="text-6xl p-6 bg-white rounded-3xl shadow-sm border border-slate-100">
          {subject.icon}
        </div>
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">{subject.name}</h1>
          <p className="text-slate-500">{subject.description}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 min-h-[400px]">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="animate-spin h-12 w-12 border-4 border-emerald-600 border-t-transparent rounded-full" />
            <p className="text-slate-500 animate-pulse">جاري تحضير المادة العلمية...</p>
          </div>
        ) : (
          <div className="prose prose-emerald max-w-none prose-headings:text-emerald-900 prose-p:text-slate-700 prose-li:text-slate-700">
             {/* Basic rendering of markdown-like text */}
             <div className="whitespace-pre-wrap leading-relaxed text-lg">
                {explanation}
             </div>
          </div>
        )}
      </div>

      {!loading && (
        <div className="mt-12 p-8 bg-emerald-900 text-white rounded-3xl shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4">هل لديك سؤال محدد في هذه المادة؟</h3>
            <p className="mb-6 opacity-90">مساعدنا الذكي متاح للإجابة على جميع استفساراتك الدوائية والأكاديمية.</p>
            <button className="px-6 py-3 bg-white text-emerald-900 rounded-xl font-bold hover:bg-emerald-50 transition-colors">
              ابدأ المحادثة الآن
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectDetail;
