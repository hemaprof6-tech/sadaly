
import React from 'react';
import { AppView } from '../types';

interface HeroProps {
  setView: (view: AppView) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  return (
    <div className="relative overflow-hidden bg-white pt-32 pb-20 md:pt-48 md:pb-32">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
          مستقبلك في <span className="text-emerald-600">الصيدلة</span> يبدأ من هنا
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          المنصة التعليمية الأولى لطلبة الصيدلة. شروحات تفصيلية للمواد، دليل أدوية ذكي، ومجتمع أكاديمي متكامل.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => setView('levels')}
            className="w-full sm:w-auto px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all transform hover:-translate-y-1"
          >
            استكشف المواد الدراسية
          </button>
          <button 
            onClick={() => setView('drugs')}
            className="w-full sm:w-auto px-8 py-4 bg-white text-emerald-600 border-2 border-emerald-600 rounded-2xl font-bold text-lg hover:bg-emerald-50 transition-all"
          >
            ابحث عن دواء
          </button>
        </div>
        
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'طالب مسجل', value: '15,000+' },
            { label: 'مادة دراسية', value: '50+' },
            { label: 'دواء مشروح', value: '2,000+' },
            { label: 'نسبة النجاح', value: '98%' },
          ].map((stat, idx) => (
            <div key={idx} className="p-6 glass-morphism rounded-3xl">
              <div className="text-3xl font-bold text-emerald-600 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
