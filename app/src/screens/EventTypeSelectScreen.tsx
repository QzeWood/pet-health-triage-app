import { Text, TouchableOpacity } from 'react-native';

import { eventTypeLabels } from '../data/mockData';
import type { EventType } from '../domain/types';
import type { ScreenProps } from '../navigation/types';
import { BodyText, Card, Screen, SectionTitle, sharedStyles } from './shared';

const eventTypes = Object.keys(eventTypeLabels) as EventType[];

export function EventTypeSelectScreen({
  navigation,
  route,
}: ScreenProps<'EventTypeSelect'>) {
  return (
    <Screen>
      <Card>
        <SectionTitle>Select event type</SectionTitle>
        <BodyText>Choose the closest category so the next notes stay focused.</BodyText>
      </Card>

      {eventTypes.map((eventType) => (
        <TouchableOpacity
          accessibilityRole="button"
          key={eventType}
          onPress={() =>
            navigation.navigate('PhotoUpload', {
              petId: route.params.petId,
              eventType,
            })
          }
        >
          <Card>
            <Text style={sharedStyles.sectionTitle}>{eventTypeLabels[eventType]}</Text>
            <BodyText>Continue to optional photos and symptom notes.</BodyText>
          </Card>
        </TouchableOpacity>
      ))}
    </Screen>
  );
}
