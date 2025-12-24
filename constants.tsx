
import React from 'react';
import { Level } from './types';

export const LEVELS: Level[] = [
  {
    id: 1,
    title: "المستوى الأول (تأسيس)",
    subjects: [
      { id: 'math', name: 'رياضيات صيدلانية', description: 'أساسيات الحسابات الصيدلانية', icon: '🧮' },
      { id: 'bio', name: 'بيولوجيا الخلية', description: 'دراسة الخلية ومكوناتها', icon: '🧬' },
      { id: 'gen-chem', name: 'كيمياء عامة', description: 'مبادئ الكيمياء والروابط', icon: '🧪' },
      { id: 'botany', name: 'عقاقير (نباتات طبية)', description: 'التعرف على النباتات الطبية', icon: '🌿' }
    ]
  },
  {
    id: 2,
    title: "المستوى الثاني (تخصصي)",
    subjects: [
      { id: 'org-chem', name: 'كيمياء عضوية', description: 'دراسة المركبات الكربونية', icon: '💠' },
      { id: 'physiology', name: 'علم وظائف الأعضاء', description: 'كيفية عمل أجهزة الجسم', icon: '🫀' },
      { id: 'anatomy', name: 'تشريح', description: 'هيكل جسم الإنسان', icon: '🦴' },
      { id: 'phys-pharm', name: 'صيدلة فيزيائية', description: 'الخواص الفيزيائية للأدوية', icon: '⚖️' }
    ]
  },
  {
    id: 3,
    title: "المستوى الثالث (سريري)",
    subjects: [
      { id: 'pharmacology-1', name: 'علم الأدوية 1', description: 'آليات عمل الأدوية الأساسية', icon: '💊' },
      { id: 'microbiology', name: 'ميكروبيولوجيا', description: 'علم الأحياء الدقيقة', icon: '🦠' },
      { id: 'biochem', name: 'كيمياء حيوية', description: 'العمليات الحيوية داخل الجسم', icon: '✨' },
      { id: 'pathology', name: 'علم الأمراض', description: 'دراسة التغيرات المرضية', icon: '🔬' }
    ]
  },
  {
    id: 4,
    title: "المستوى الرابع (متقدم)",
    subjects: [
      { id: 'pharmacology-2', name: 'علم الأدوية 2', description: 'تطبيقات إكلينيكية متقدمة', icon: '🏥' },
      { id: 'pharmaceutics', name: 'صيدلانيات', description: 'تصنيع الأشكال الصيدلانية', icon: '🏭' },
      { id: 'med-chem', name: 'كيمياء دوائية', description: 'تصميم وتصنيع الأدوية', icon: '🧪' },
      { id: 'toxicology', name: 'علم السموم', description: 'تأثير السموم والعلاجات', icon: '⚠️' }
    ]
  },
  {
    id: 5,
    title: "المستوى الخامس (تخرج)",
    subjects: [
      { id: 'clinical-pharm', name: 'صيدلة إكلينيكية', description: 'ممارسة الصيدلة في المستشفى', icon: '👨‍⚕️' },
      { id: 'quality-control', name: 'رقابة جودة', description: 'ضمان جودة المنتج الدوائي', icon: '✅' },
      { id: 'pharm-law', name: 'تشريعات صيدلانية', description: 'أخلاقيات وقوانين المهنة', icon: '⚖️' },
      { id: 'therapeutics', name: 'علاجات', description: 'الخطة العلاجية للمرضى', icon: '📝' }
    ]
  }
];
