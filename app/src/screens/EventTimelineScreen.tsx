import { Text } from 'react-native';

import { eventTypeLabels, mockHealthEvents, mockPets } from '../data/mockData';
import type { ScreenProps } from '../navigation/types';
import { BodyText, Card, PrimaryButton, Screen, SectionTitle, sharedStyles } from './shared';

export function EventTimelineScreen({
  navigation,
  route,
}: ScreenProps<'EventTimeline'>) {
  const pet = mockPets.find((item) => item.id === route.params.petId) ?? mockPets[0];
  const events = mockHealthEvents.filter((event) => event.petId === pet.id);

  return (
    <Screen>
      <Card>
        <SectionTitle>{pet.name}'s timeline</SectionTitle>
        <BodyText>Mock event history for the V1 app skeleton.</BodyText>
      </Card>

      {events.map((event) => (
        <Card key={event.id}>
          <SectionTitle>{event.title}</SectionTitle>
          <Text style={sharedStyles.bodyText}>{eventTypeLabels[event.type]}</Text>
          <Text style={sharedStyles.bodyText}>{new Date(event.startedAt).toLocaleString()}</Text>
          <BodyText>{event.notes}</BodyText>
          <PrimaryButton
            label="Open risk review"
            onPress={() => navigation.navigate('AssessmentResult', { eventId: event.id })}
            variant="secondary"
          />
        </Card>
      ))}
    </Screen>
  );
}
