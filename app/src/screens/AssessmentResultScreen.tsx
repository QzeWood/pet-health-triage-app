import { Text } from 'react-native';

import { mockAssessment, mockHealthEvents } from '../data/mockData';
import type { ScreenProps } from '../navigation/types';
import { BodyText, Card, PrimaryButton, Screen, SectionTitle, sharedStyles } from './shared';

const riskCopy = {
  low: 'Low attention',
  watch: 'Watch closely',
  urgent: 'Contact a veterinary professional soon',
  emergency: 'Seek immediate veterinary help',
};

export function AssessmentResultScreen({
  navigation,
  route,
}: ScreenProps<'AssessmentResult'>) {
  const event = mockHealthEvents.find((item) => item.id === route.params.eventId) ?? mockHealthEvents[0];
  const assessment = event.assessment ?? mockAssessment;

  return (
    <Screen>
      <Card>
        <SectionTitle>{riskCopy[assessment.riskLevel]}</SectionTitle>
        <BodyText>{assessment.summary}</BodyText>
      </Card>

      <Card>
        <SectionTitle>Next steps</SectionTitle>
        {assessment.nextSteps.map((step) => (
          <Text key={step} style={sharedStyles.bodyText}>
            • {step}
          </Text>
        ))}
      </Card>

      <PrimaryButton
        label="Open timeline"
        onPress={() => navigation.navigate('EventTimeline', { petId: event.petId })}
      />
      <PrimaryButton
        label="Prepare vet summary"
        onPress={() => navigation.navigate('VetSummary', { eventId: event.id })}
        variant="secondary"
      />
    </Screen>
  );
}
