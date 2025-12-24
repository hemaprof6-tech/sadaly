
export interface DrugInfo {
  name: string;
  genericName: string;
  class: string;
  indications: string[];
  mechanismOfAction: string;
  sideEffects: string[];
  contraindications: string[];
  dosage: string;
}

export interface Subject {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Level {
  id: number;
  title: string;
  subjects: Subject[];
}

export type AppView = 'home' | 'drugs' | 'levels' | 'subject-detail';
