import type { ReactNode } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type ScreenProps = {
  children: ReactNode;
};

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
};

type CardProps = {
  children: ReactNode;
};

export function Screen({ children }: ScreenProps) {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      {children}
    </ScrollView>
  );
}

export function Card({ children }: CardProps) {
  return <View style={styles.card}>{children}</View>;
}

export function PrimaryButton({ label, onPress, variant = 'primary' }: ButtonProps) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.button, variant === 'secondary' && styles.secondaryButton]}
    >
      <Text style={[styles.buttonText, variant === 'secondary' && styles.secondaryText]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export function SectionTitle({ children }: CardProps) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

export function BodyText({ children }: CardProps) {
  return <Text style={styles.bodyText}>{children}</Text>;
}

const styles = StyleSheet.create({
  screen: {
    gap: 16,
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    padding: 16,
  },
  sectionTitle: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '700',
  },
  bodyText: {
    color: '#4B5563',
    fontSize: 15,
    lineHeight: 22,
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 8,
    minHeight: 46,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  secondaryButton: {
    backgroundColor: '#E0F2FE',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryText: {
    color: '#075985',
  },
});

export const sharedStyles = styles;
