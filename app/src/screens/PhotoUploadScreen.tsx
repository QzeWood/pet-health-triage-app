import { Text, View } from 'react-native';

import { eventTypeLabels } from '../data/mockData';
import type { ScreenProps } from '../navigation/types';
import { BodyText, Card, PrimaryButton, Screen, SectionTitle, sharedStyles } from './shared';

export function PhotoUploadScreen({
  navigation,
  route,
}: ScreenProps<'PhotoUpload'>) {
  return (
    <Screen>
      <Card>
        <SectionTitle>{eventTypeLabels[route.params.eventType]}</SectionTitle>
        <BodyText>
          Add clear photos when they help track a visible change. This skeleton uses mock
          placeholders for now.
        </BodyText>
      </Card>

      <Card>
        <SectionTitle>Photo placeholders</SectionTitle>
        <View>
          <Text style={sharedStyles.bodyText}>No photos added yet.</Text>
        </View>
        <PrimaryButton
          label="Continue"
          onPress={() =>
            navigation.navigate('SymptomQuestions', {
              petId: route.params.petId,
              eventType: route.params.eventType,
            })
          }
        />
      </Card>
    </Screen>
  );
}
