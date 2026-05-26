import type { EventType } from '../domain/types';

export type RouteName =
  | 'Home'
  | 'PetProfile'
  | 'EventTypeSelect'
  | 'PhotoUpload'
  | 'SymptomQuestions'
  | 'AssessmentResult'
  | 'EventTimeline'
  | 'VetSummary';

export type RouteParams = {
  Home: undefined;
  PetProfile: { petId: string };
  EventTypeSelect: { petId: string };
  PhotoUpload: { petId: string; eventType: EventType };
  SymptomQuestions: { petId: string; eventType: EventType };
  AssessmentResult: { eventId: string };
  EventTimeline: { petId: string };
  VetSummary: { eventId: string };
};

export type Route<TName extends RouteName = RouteName> = TName extends RouteName
  ? {
      name: TName;
      params: RouteParams[TName];
    }
  : never;

export type Navigation = {
  back: () => void;
  navigate: <TName extends RouteName>(
    name: TName,
    params: RouteParams[TName],
  ) => void;
  reset: <TName extends RouteName>(
    name: TName,
    params: RouteParams[TName],
  ) => void;
};

export type ScreenProps<TName extends RouteName> = {
  navigation: Navigation;
  route: Route<TName>;
};
