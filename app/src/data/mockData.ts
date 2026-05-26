import type { AssessmentResult, EventType, HealthEvent, Pet } from '../domain/types';

export const mockPets: Pet[] = [
  {
    id: 'pet-momo',
    name: 'Momo',
    species: 'dog',
    breed: 'Mixed breed',
    sex: 'female',
    ageYears: 5,
    weightKg: 12.4,
    notes: 'Sensitive stomach. Keep meals simple when logging digestive events.',
  },
];

export const eventTypeLabels: Record<EventType, string> = {
  general: 'General change',
  digestive: 'Digestive concern',
  skin: 'Skin or coat',
  injury: 'Minor injury',
};

export const mockAssessment: AssessmentResult = {
  id: 'assessment-1',
  riskLevel: 'watch',
  summary: 'Monitor closely and keep notes updated for the next 24 hours.',
  nextSteps: [
    'Record appetite, water intake, energy level, and bathroom changes.',
    'Save clear photos if the visible condition changes.',
    'Contact a veterinary professional if symptoms worsen or new warning signs appear.',
  ],
  createdAt: '2026-05-26T09:00:00.000Z',
};

export const mockHealthEvents: HealthEvent[] = [
  {
    id: 'event-1',
    petId: 'pet-momo',
    type: 'digestive',
    title: 'Lower appetite after breakfast',
    startedAt: '2026-05-26T07:30:00.000Z',
    notes: 'Ate about half of the usual meal and rested more than usual.',
    photoUris: [],
    symptomAnswers: [
      {
        id: 'answer-1',
        questionId: 'energy',
        question: 'Energy level',
        answer: 'Lower than usual',
      },
      {
        id: 'answer-2',
        questionId: 'water',
        question: 'Water intake',
        answer: 'Normal',
      },
    ],
    assessment: mockAssessment,
  },
  {
    id: 'event-2',
    petId: 'pet-momo',
    type: 'skin',
    title: 'Small red spot on front leg',
    startedAt: '2026-05-24T18:10:00.000Z',
    notes: 'No change in activity. Added a photo placeholder for tracking.',
    photoUris: ['mock-photo-1'],
    symptomAnswers: [],
  },
];
