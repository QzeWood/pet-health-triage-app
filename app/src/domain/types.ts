export type EventType =
  | 'general'
  | 'digestive'
  | 'skin'
  | 'injury';

export type RiskLevel = 'low' | 'watch' | 'urgent' | 'emergency';

export type Pet = {
  id: string;
  name: string;
  species: 'dog' | 'cat' | 'other';
  breed?: string;
  sex: 'female' | 'male' | 'unknown';
  ageYears?: number;
  weightKg?: number;
  notes?: string;
};

export type SymptomAnswer = {
  id: string;
  questionId: string;
  question: string;
  answer: string;
};

export type AssessmentResult = {
  id: string;
  riskLevel: RiskLevel;
  summary: string;
  nextSteps: string[];
  createdAt: string;
};

export type HealthEvent = {
  id: string;
  petId: string;
  type: EventType;
  title: string;
  startedAt: string;
  notes: string;
  photoUris: string[];
  symptomAnswers: SymptomAnswer[];
  assessment?: AssessmentResult;
};
