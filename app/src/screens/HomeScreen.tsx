import { Text, View } from 'react-native';

import { mockHealthEvents, mockPets } from '../data/mockData';
import type { ScreenProps } from '../navigation/types';
import { BodyText, Card, PrimaryButton, Screen, SectionTitle, sharedStyles } from './shared';

export function HomeScreen({ navigation }: ScreenProps<'Home'>) {
  const pet = mockPets[0];
  const latestEvent = mockHealthEvents[0];

  return (
    <Screen>
      <Card>
        <SectionTitle>{pet.name}</SectionTitle>
        <BodyText>
          {pet.breed} · {pet.ageYears} years · {pet.weightKg} kg
        </BodyText>
        <PrimaryButton
          label="Open profile"
          onPress={() => navigation.navigate('PetProfile', { petId: pet.id })}
        />
      </Card>

      <Card>
        <SectionTitle>Quick actions</SectionTitle>
        <PrimaryButton
          label="Log new event"
          onPress={() => navigation.navigate('EventTypeSelect', { petId: pet.id })}
        />
        <PrimaryButton
          label="View timeline"
          onPress={() => navigation.navigate('EventTimeline', { petId: pet.id })}
          variant="secondary"
        />
      </Card>

      <Card>
        <SectionTitle>Latest note</SectionTitle>
        <BodyText>{latestEvent.title}</BodyText>
        <View>
          <Text style={sharedStyles.bodyText}>{latestEvent.notes}</Text>
        </View>
        <PrimaryButton
          label="Open risk review"
          onPress={() => navigation.navigate('AssessmentResult', { eventId: latestEvent.id })}
          variant="secondary"
        />
      </Card>
    </Screen>
  );
}
