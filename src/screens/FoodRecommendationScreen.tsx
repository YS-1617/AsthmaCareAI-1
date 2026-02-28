import React from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import InfoCard from '../components/InfoCard';
import PrimaryButton from '../components/PrimaryButton';
import commonStyles, { colors, spacing, typography } from '../styles/common';
import { Prediction } from '../types';

type RootStackParamList = {
  Home: undefined;
  Record: undefined;
  Result: { prediction: string; confidence: number };
  FoodRecommendation: { prediction: string };
  FirstAid: undefined;
  History: undefined;
  EmergencyContact: undefined;
};

type FoodRecommendationScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'FoodRecommendation'
>;

/**
 * Food Recommendation Screen - Provides dietary guidance based on prediction
 */
const FoodRecommendationScreen: React.FC<FoodRecommendationScreenProps> = ({
  route,
  navigation,
}) => {
  const { prediction } = route.params;
  const typedPrediction = prediction as Prediction;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.lg,
    },
    header: {
      alignItems: 'center',
      marginBottom: spacing.xl,
    },
    title: {
      ...typography.h2,
      color: colors.dark,
      marginBottom: spacing.sm,
      textAlign: 'center',
    },
    subtitle: {
      ...typography.body1,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: spacing.lg,
    },
    buttonContainer: {
      marginVertical: spacing.md,
    },
    contentSpacing: {
      marginBottom: spacing.lg,
    },
  });

  /**
   * Get recommendations based on prediction severity
   */
  const getRecommendations = () => {
    switch (typedPrediction) {
      case 'severe':
        return {
          recommend: [
            'Ginger tea',
            'Turmeric milk',
            'Warm fluids',
            'Honey',
            'Soups and broths',
          ],
          avoid: [
            'Cold drinks',
            'Fried food',
            'Spicy food',
            'Processed foods',
            'Dairy (may increase mucus)',
          ],
        };
      case 'moderate':
        return {
          recommend: [
            'Anti-inflammatory foods',
            'Omega-3 rich foods (fish, nuts)',
            'Fruits and vegetables',
            'Warm herbal teas',
            'Plenty of water',
          ],
          avoid: [
            'Fried foods',
            'Processed snacks',
            'High-sodium foods',
            'Sugary drinks',
            'Potential allergens',
          ],
        };
      case 'mild':
        return {
          recommend: [
            'Balanced diet',
            'Fresh fruits and vegetables',
            'Whole grains',
            'Lean proteins',
            'Regular hydration (2-3L water daily)',
          ],
          avoid: [
            'Excessive fried foods',
            'Very spicy foods',
            'High-sodium processed foods',
          ],
        };
      case 'normal':
      default:
        return {
          recommend: [
            'Balanced, varied diet',
            'Include all food groups',
            'Fresh fruits and vegetables',
            'Lean proteins',
            'Stay hydrated',
          ],
          avoid: [
            'Extreme dietary restrictions',
            'Focus on healthy habits',
          ],
        };
    }
  };

  const recommendations = getRecommendations();

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Food Recommendations</Text>
        <Text style={styles.subtitle}>
          Based on your {typedPrediction} risk assessment
        </Text>
      </View>

      {/* Recommended Foods */}
      <View style={styles.contentSpacing}>
        <InfoCard
          title="✅ Foods to Include"
          items={recommendations.recommend}
          variant="recommend"
        />
      </View>

      {/* Foods to Avoid */}
      <View style={styles.contentSpacing}>
        <InfoCard
          title="⛔ Foods to Avoid"
          items={recommendations.avoid}
          variant="avoid"
        />
      </View>

      {/* General Tips */}
      <View style={styles.contentSpacing}>
        <InfoCard
          title="💡 General Tips"
          items={[
            'Eat small, frequent meals',
            'Avoid eating 2-3 hours before bed',
            'Stay well hydrated throughout the day',
            'Keep a food diary to identify triggers',
            'Consult with a nutritionist if needed',
          ]}
          variant="steps"
        />
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="🏥 Back to First Aid"
          onPress={() => navigation.navigate('FirstAid')}
        />
      </View>

      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="🏠 Back to Home"
          onPress={() => navigation.navigate('Home')}
        />
      </View>
    </ScrollView>
  );
};

export default FoodRecommendationScreen;