import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PrimaryButton from '../components/PrimaryButton';
import commonStyles, { colors, spacing, typography } from '../styles/common';

type RootStackParamList = {
  Home: undefined;
  Record: undefined;
  Result: { prediction: string; confidence: number };
  FoodRecommendation: { prediction: string };
  FirstAid: undefined;
  History: undefined;
  EmergencyContact: undefined;
};

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

/**
 * Home Screen - Main landing page with navigation buttons
 */
const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const styles = StyleSheet.create({
    scrollContainer: {
      flex: 1,
      backgroundColor: colors.background,
    },
    contentContainer: {
      paddingTop: spacing.xl,
      paddingHorizontal: spacing.md,
      paddingBottom: spacing.xl,
    },
    header: {
      alignItems: 'center',
      marginBottom: spacing.xxl,
    },
    title: {
      ...typography.h1,
      color: colors.primary,
      marginBottom: spacing.sm,
      textAlign: 'center',
    },
    subtitle: {
      ...typography.body1,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    buttonContainer: {
      marginBottom: spacing.lg,
    },
    infoCard: {
      ...commonStyles.card,
      marginTop: spacing.xl,
      backgroundColor: colors.light,
    },
    infoTitle: {
      ...typography.h3,
      color: colors.dark,
      marginBottom: spacing.sm,
    },
    infoText: {
      ...typography.body2,
      color: colors.textSecondary,
      lineHeight: 22,
    },
  });

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.contentContainer}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>AsthmaCare AI</Text>
          <Text style={styles.subtitle}>
            Your Personal Asthma Health Assistant
          </Text>
        </View>

        {/* Main Action Button */}
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="🎤 Record Audio"
            onPress={() => navigation.navigate('Record')}
          />
        </View>

        {/* Secondary Buttons */}
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="🥗 Food Recommendations"
            onPress={() => navigation.navigate('FoodRecommendation')}
          />
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="🏥 First Aid Guide"
            onPress={() => navigation.navigate('FirstAid')}
          />
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="📋 View History"
            onPress={() => navigation.navigate('History')}
          />
        </View>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="🚨 Emergency Contact"
            onPress={() => navigation.navigate('EmergencyContact')}
          />
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>📌 How It Works</Text>
          <Text style={styles.infoText}>
            Record a short audio sample of your breathing. Our AI will analyze
            it and provide a risk assessment. Get personalized recommendations
            based on the results.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
