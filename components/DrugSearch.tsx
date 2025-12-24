
import React, { useState } from 'react';
import { getDrugDetails } from '../services/geminiService';
import { DrugInfo } from '../types';

const DrugSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DrugInfo | null>(null);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    setError('');
    setResult(null);
    
    const details = await getDrugDetails(query);
    if (details) {
      setResult(details);
    } else {
      setError('عذراً، لم نتمكن من العثور على معلومات دقيقة لهذا الدواء. تأكد من الاسم.');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-6">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">دليل الأدوية الذكي</h2>
        <p className="text-slate-600">ابحث عن أي دواء للحصول على تفاصيل المادة الفعالة، الآلية، والتحذيرات.</p>
      </div>

      <form onSubmit={handleSearch} className="mb-12 relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="أدخل اسم الدواء (مثلاً: Aspirin, Metformin...)"
          className="w-full px-8 py-5 rounded-3xl border-2 border-emerald-100 bg-white text-lg shadow-sm focus:outline-none focus:border-emerald-500 transition-all pr-14"
        />
        <button
          type="submit"
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-emerald-600 text-white p-3 rounded-2xl hover:bg-emerald-700 transition-colors"
          disabled={loading}
        >
          {loading ? (
            <div className="animate-spin h-6 w-6 border-2 border-white border-t-transparent rounded-full" />
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          )}
        </button>
      </form>

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-center mb-8">
          {error}
        </div>
      )}

      {result && (
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-50">
          <div className="bg-emerald-600 p-8 text-white">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="text-3xl font-bold">{result.name}</h3>
                <p className="opacity-90 mt-1">المادة الفعالة: {result.genericName}</p>
              </div>
              <span className="bg-white/20 px-4 py-1 rounded-full text-sm font-bold backdrop-blur-sm">
                {result.class}
              </span>
            </div>
          </div>
          
          <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <section>
              <h4 className="text-lg font-bold text-emerald-800 mb-3 flex items-center gap-2">
                <span>📋</span> الاستخدامات (Indications)
              </h4>
              <ul className="space-y-2">
                {result.indications.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700">
                    <span className="text-emerald-500 mt-1">•</span> {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="text-lg font-bold text-emerald-800 mb-3 flex items-center gap-2">
                <span>⚙️</span> آلية العمل (Mechanism)
              </h4>
              <p className="text-slate-700 leading-relaxed text-sm">
                {result.mechanismOfAction}
              </p>
            </section>

            <section>
              <h4 className="text-lg font-bold text-orange-800 mb-3 flex items-center gap-2">
                <span>⚠️</span> الآثار الجانبية
              </h4>
              <div className="flex flex-wrap gap-2">
                {result.sideEffects.map((item, i) => (
                  <span key={i} className="bg-orange-50 text-orange-700 px-3 py-1 rounded-lg text-sm border border-orange-100">
                    {item}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-lg font-bold text-red-800 mb-3 flex items-center gap-2">
                <span>🚫</span> موانع الاستعمال
              </h4>
              <ul className="space-y-2">
                {result.contraindications.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700 text-sm">
                    <span className="text-red-500 mt-1">•</span> {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
          
          <div className="p-8 pt-0">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-2">💡 معلومات الجرعة:</h4>
              <p className="text-slate-600 italic text-sm">{result.dosage}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DrugSearch;
