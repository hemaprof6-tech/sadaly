
import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import DrugSearch from './components/DrugSearch';
import LevelExplorer from './components/LevelExplorer';
import SubjectDetail from './components/SubjectDetail';
import ChatBot from './components/ChatBot';
import { AppView, Subject } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  const handleSubjectSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    setView('subject-detail');
  };

  const renderContent = () => {
    switch (view) {
      case 'home':
        return <Hero setView={setView} />;
      case 'drugs':
        return <DrugSearch />;
      case 'levels':
        return <LevelExplorer onSubjectSelect={handleSubjectSelect} />;
      case 'subject-detail':
        return selectedSubject ? (
          <SubjectDetail subject={selectedSubject} setView={setView} />
        ) : (
          <LevelExplorer onSubjectSelect={handleSubjectSelect} />
        );
      default:
        return <Hero setView={setView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navigation currentView={view} setView={setView} />
      
      <main className="flex-grow pt-10 pb-20">
        {renderContent()}
      </main>

      <footer className="bg-white py-10 border-t border-slate-200">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">ص</div>
            <span className="text-xl font-bold text-slate-900">صيدلي</span>
          </div>
          <p className="text-slate-500 text-sm">جميع الحقوق محفوظه لطلاب تعليم مدمج كلية جنوب قنا كلية تربية نوعيه قسم تكنولوجيا التعليم</p>
          <div className="flex justify-center gap-6 mt-6">
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">عن المنصة</a>
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">سياسة الخصوصية</a>
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors">اتصل بنا</a>
          </div>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
};

export default App;
