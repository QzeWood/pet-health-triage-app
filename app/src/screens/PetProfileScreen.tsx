import { Text } from 'react-native';

import { mockPets } from '../data/mockData';
import type { ScreenProps } from '../navigation/types';
import { BodyText, Card, PrimaryButton, Screen, SectionTitle, sharedStyles } from './shared';

export function PetProfileScreen({
  navigation,
  route,
}: ScreenProps<'PetProfile'>) {
  const pet = mockPets.find((item) => item.id === route.params.petId) ?? mockPets[0];

  return (
    <Screen>
      <Card>
        <SectionTitle>{pet.name}</SectionTitle>
        <Text style={sharedStyles.bodyText}>Species: {pet.species}</Text>
        <Text style={sharedStyles.bodyText}>Breed: {pet.breed ?? 'Not set'}</Text>
        <Text style={sharedStyles.bodyText}>Sex: {pet.sex}</Text>
        <Text style={sharedStyles.bodyText}>Age: {pet.ageYears ?? 'Not set'} years</Text>
        <Text style={sharedStyles.bodyText}>Weight: {pet.weightKg ?? 'Not set'} kg</Text>
      </Card>

      <Card>
        <SectionTitle>Care notes</SectionTitle>
        <BodyText>{pet.notes ?? 'No notes yet.'}</BodyText>
        <PrimaryButton
          label="Log new event"
          onPress={() => navigation.navigate('EventTypeSelect', { petId: pet.id })}
        />
      </Card>
    </Screen>
  );
}
