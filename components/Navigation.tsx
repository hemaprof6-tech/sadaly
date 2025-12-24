
import React from 'react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'home', label: 'الرئيسية', icon: '🏠' },
    { id: 'drugs', label: 'دليل الأدوية', icon: '💊' },
    { id: 'levels', label: 'المستويات الدراسية', icon: '📚' },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 glass-morphism rounded-full shadow-2xl flex items-center gap-8 md:bottom-auto md:top-6 md:translate-y-0">
      <div className="flex items-center gap-2 mr-4 ml-8">
        <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white text-xl font-bold shadow-lg">ص</div>
        <span className="text-xl font-extrabold text-emerald-900 hidden md:block">صيدلي</span>
      </div>
      <div className="flex gap-4 md:gap-8">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as AppView)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
              currentView === item.id 
              ? 'bg-emerald-600 text-white shadow-md' 
              : 'text-slate-600 hover:bg-emerald-50'
            }`}
          >
            <span>{item.icon}</span>
            <span className="font-medium whitespace-nowrap">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
