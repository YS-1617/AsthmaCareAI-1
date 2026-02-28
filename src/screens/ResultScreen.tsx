import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import RiskCard from '../components/RiskCard';
import PrimaryButton from '../components/PrimaryButton';
import { useAppContext } from '../context/AppContext';
import { getAlertMessage } from '../utils/riskCalculator';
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

type ResultScreenProps = NativeStackScreenProps<RootStackParamList, 'Result'>;

/**
 * Result Screen - Displays analysis results and alerts
 */
const ResultScreen: React.FC<ResultScreenProps> = ({ route, navigation }) => {
  const { prediction, confidence } = route.params;
  const { setPrediction } = useAppContext();

  // Ensure prediction is properly typed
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
    },
    resultContent: {
      flex: 1,
    },
    alertBox: {
      ...commonStyles.alertBox,
      marginVertical: spacing.lg,
    },
    alertText: {
      ...commonStyles.alertText,
    },
    recommendationBox: {
      ...commonStyles.card,
      backgroundColor: colors.light,
      marginVertical: spacing.lg,
    },
    recommendationTitle: {
      ...typography.h3,
      color: colors.dark,
      marginBottom: spacing.sm,
    },
    recommendationText: {
      ...typography.body2,
      color: colors.text,
      lineHeight: 22,
    },
    buttonContainer: {
      marginVertical: spacing.md,
    },
  });

  useEffect(() => {
    // Show alert if risk is moderate or severe
    const alertMsg = getAlertMessage(typedPrediction);
    if (alertMsg) {
      Alert.alert('⚠️ Health Alert', alertMsg, [{ text: 'OK' }]);
    }
  }, [typedPrediction]);

  const navigateToFoodRecommendation = () => {
    navigation.navigate('FoodRecommendation', { prediction: typedPrediction });
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Analysis Results</Text>
        <Text style={styles.subtitle}>
          Your breathing assessment has been completed
        </Text>
      </View>

      {/* Risk Card */}
      <View style={styles.resultContent}>
        <RiskCard prediction={typedPrediction} confidence={confidence} />

        {/* Alert for Moderate or Severe */}
        {(typedPrediction === 'moderate' || typedPrediction === 'severe') && (
          <View style={styles.alertBox}>
            <Text style={styles.alertText}>
              ⚠️ Possible asthma risk detected. Keep your inhaler nearby and monitor your breathing.
            </Text>
          </View>
        )}

        {/* Recommendation */}
        <View style={styles.recommendationBox}>
          <Text style={styles.recommendationTitle}>📋 Recommendations</Text>
          <Text style={styles.recommendationText}>
            {typedPrediction === 'normal'
              ? 'Your breathing assessment looks normal. Continue with regular exercise and healthy habits.'
              : typedPrediction === 'mild'
                ? 'Consider avoiding triggers and following basic preventive measures. Consult with your doctor if symptoms persist.'
                : typedPrediction === 'moderate'
                  ? 'It is recommended to follow first aid procedures and consult with a healthcare professional.'
                  : 'Seek immediate medical attention if you experience difficulty breathing.'}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="🥗 Food Recommendations"
            onPress={navigateToFoodRecommendation}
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
            title="🏠 Back to Home"
            onPress={() => navigation.navigate('Home')}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default ResultScreen;