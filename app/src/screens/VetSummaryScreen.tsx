import { Text } from 'react-native';

import { eventTypeLabels, mockAssessment, mockHealthEvents, mockPets } from '../data/mockData';
import type { ScreenProps } from '../navigation/types';
import { BodyText, Card, Screen, SectionTitle, sharedStyles } from './shared';

export function VetSummaryScreen({ route }: ScreenProps<'VetSummary'>) {
  const event = mockHealthEvents.find((item) => item.id === route.params.eventId) ?? mockHealthEvents[0];
  const pet = mockPets.find((item) => item.id === event.petId) ?? mockPets[0];
  const assessment = event.assessment ?? mockAssessment;

  return (
    <Screen>
      <Card>
        <SectionTitle>Pet</SectionTitle>
        <Text style={sharedStyles.bodyText}>{pet.name}</Text>
        <Text style={sharedStyles.bodyText}>
          {pet.species} · {pet.breed ?? 'Breed not set'} · {pet.ageYears ?? 'Age not set'} years
        </Text>
      </Card>

      <Card>
        <SectionTitle>Event</SectionTitle>
        <Text style={sharedStyles.bodyText}>{eventTypeLabels[event.type]}</Text>
        <Text style={sharedStyles.bodyText}>{new Date(event.startedAt).toLocaleString()}</Text>
        <BodyText>{event.notes}</BodyText>
      </Card>

      <Card>
        <SectionTitle>Observed answers</SectionTitle>
        {event.symptomAnswers.map((answer) => (
          <Text key={answer.id} style={sharedStyles.bodyText}>
            {answer.question}: {answer.answer}
          </Text>
        ))}
      </Card>

      <Card>
        <SectionTitle>Risk review</SectionTitle>
        <BodyText>{assessment.summary}</BodyText>
      </Card>
    </Screen>
  );
}
