import { useMemo, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { AssessmentResultScreen } from '../screens/AssessmentResultScreen';
import { EventTimelineScreen } from '../screens/EventTimelineScreen';
import { EventTypeSelectScreen } from '../screens/EventTypeSelectScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { PetProfileScreen } from '../screens/PetProfileScreen';
import { PhotoUploadScreen } from '../screens/PhotoUploadScreen';
import { SymptomQuestionsScreen } from '../screens/SymptomQuestionsScreen';
import { VetSummaryScreen } from '../screens/VetSummaryScreen';
import type { Navigation, Route, RouteName, RouteParams } from './types';

const titles: Record<RouteName, string> = {
  Home: 'Pet Health',
  PetProfile: 'Pet profile',
  EventTypeSelect: 'New event',
  PhotoUpload: 'Add photos',
  SymptomQuestions: 'Symptom notes',
  AssessmentResult: 'Risk review',
  EventTimeline: 'Timeline',
  VetSummary: 'Vet summary',
};

const initialRoute: Route<'Home'> = {
  name: 'Home',
  params: undefined,
};

export function RootNavigator() {
  const [stack, setStack] = useState<Route[]>([initialRoute]);
  const currentRoute = stack[stack.length - 1];

  const navigation = useMemo<Navigation>(
    () => ({
      back: () => {
        setStack((current) => (current.length > 1 ? current.slice(0, -1) : current));
      },
      navigate: <TName extends RouteName>(
        name: TName,
        params: RouteParams[TName],
      ) => {
        setStack((current) => [...current, { name, params } as Route]);
      },
      reset: <TName extends RouteName>(
        name: TName,
        params: RouteParams[TName],
      ) => {
        setStack([{ name, params } as Route]);
      },
    }),
    [],
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {stack.length > 1 ? (
          <TouchableOpacity
            accessibilityRole="button"
            onPress={navigation.back}
            style={styles.backButton}
          >
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.backButton} />
        )}
        <Text style={styles.title}>{titles[currentRoute.name]}</Text>
        <View style={styles.backButton} />
      </View>
      <View style={styles.content}>{renderScreen(currentRoute, navigation)}</View>
    </View>
  );
}

function renderScreen(route: Route, navigation: Navigation) {
  switch (route.name) {
    case 'Home':
      return <HomeScreen route={route} navigation={navigation} />;
    case 'PetProfile':
      return <PetProfileScreen route={route} navigation={navigation} />;
    case 'EventTypeSelect':
      return <EventTypeSelectScreen route={route} navigation={navigation} />;
    case 'PhotoUpload':
      return <PhotoUploadScreen route={route} navigation={navigation} />;
    case 'SymptomQuestions':
      return <SymptomQuestionsScreen route={route} navigation={navigation} />;
    case 'AssessmentResult':
      return <AssessmentResultScreen route={route} navigation={navigation} />;
    case 'EventTimeline':
      return <EventTimelineScreen route={route} navigation={navigation} />;
    case 'VetSummary':
      return <VetSummaryScreen route={route} navigation={navigation} />;
    default:
      return null;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderBottomColor: '#E2E8F0',
    borderBottomWidth: 1,
    flexDirection: 'row',
    minHeight: 56,
    paddingHorizontal: 16,
  },
  backButton: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    minHeight: 44,
    width: 72,
  },
  backText: {
    color: '#2563EB',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    color: '#111827',
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
});
