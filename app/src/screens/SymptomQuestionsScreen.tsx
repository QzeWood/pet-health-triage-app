import { Text } from 'react-native';

import { eventTypeLabels, mockHealthEvents } from '../data/mockData';
import type { ScreenProps } from '../navigation/types';
import { BodyText, Card, PrimaryButton, Screen, SectionTitle, sharedStyles } from './shared';

const questionPrompts = [
  'Energy level',
  'Appetite',
  'Water intake',
  'Bathroom changes',
  'Visible changes',
];

export function SymptomQuestionsScreen({
  navigation,
  route,
}: ScreenProps<'SymptomQuestions'>) {
  const event = mockHealthEvents[0];

  return (
    <Screen>
      <Card>
        <SectionTitle>{eventTypeLabels[route.params.eventType]}</SectionTitle>
        <BodyText>
          Capture short observations. Answers are mocked until the question flow engine is added.
        </BodyText>
      </Card>

      <Card>
        <SectionTitle>Questions</SectionTitle>
        {questionPrompts.map((prompt) => (
          <Text key={prompt} style={sharedStyles.bodyText}>
            {prompt}: Mock answer
          </Text>
        ))}
        <PrimaryButton
          label="Review risk"
          onPress={() => navigation.navigate('AssessmentResult', { eventId: event.id })}
        />
      </Card>
    </Screen>
  );
}
