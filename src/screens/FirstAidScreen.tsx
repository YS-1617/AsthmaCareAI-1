import React from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import InfoCard from '../components/InfoCard';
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

type FirstAidScreenProps = NativeStackScreenProps<RootStackParamList, 'FirstAid'>;

/**
 * First Aid Screen - Provides emergency procedures for asthma attacks
 */
const FirstAidScreen: React.FC<FirstAidScreenProps> = ({ navigation }) => {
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
      paddingVertical: spacing.lg,
      backgroundColor: colors.severeBg,
      borderRadius: 12,
      paddingHorizontal: spacing.md,
    },
    title: {
      ...typography.h2,
      color: colors.severeText,
      marginBottom: spacing.sm,
      textAlign: 'center',
    },
    subtitle: {
      ...typography.body1,
      color: colors.severeText,
      textAlign: 'center',
    },
    contentSpacing: {
      marginBottom: spacing.lg,
    },
    buttonContainer: {
      marginVertical: spacing.md,
    },
    warningCard: {
      ...commonStyles.alertBox,
      marginVertical: spacing.lg,
    },
    warningText: {
      ...commonStyles.alertText,
    },
  });

  return (
    <ScrollView style={styles.container}>
      {/* Emergency Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🚨 Asthma Emergency First Aid</Text>
        <Text style={styles.subtitle}>Follow these steps immediately</Text>
      </View>

      {/* Warning Alert */}
      <View style={styles.warningCard}>
        <Text style={styles.warningText}>
          ⚠️ If symptoms do not improve within 5-15 minutes after using your rescue inhaler, CALL EMERGENCY SERVICES IMMEDIATELY (911)
        </Text>
      </View>

      {/* Emergency Steps */}
      <View style={styles.contentSpacing}>
        <InfoCard
          title="🆘 Emergency Steps"
          items={[
            'Sit upright - do not lie down',
            'Stay calm and breathe slowly',
            'Use rescue inhaler (blue) immediately',
            'Wait 5-15 minutes for improvement',
            'Call doctor or emergency if no relief',
            'Have someone stay with you',
            'Move to fresh air if possible',
          ]}
          variant="steps"
        />
      </View>

      {/* Warning Signs */}
      <View style={styles.contentSpacing}>
        <InfoCard
          title="⚠️ Seek Help If"
          items={[
            'Difficulty speaking full sentences',
            'Severe shortness of breath',
            'Blue lips or fingernails',
            'No improvement after 15 minutes',
            'Severe chest pain',
            'Loss of consciousness',
            'Wheezing does not improve',
          ]}
          variant="avoid"
        />
      </View>

      {/* Recovery Tips */}
      <View style={styles.contentSpacing}>
        <InfoCard
          title="💊 Recovery Steps"
          items={[
            'Rest in a comfortable position',
            'Drink water slowly',
            'Monitor breathing carefully',
            'Keep inhaler within reach',
            'Avoid triggers for 24 hours',
            'Notify healthcare provider',
            'Schedule follow-up appointment',
          ]}
          variant="recommend"
        />
      </View>

      {/* Important Contacts */}
      <View style={styles.contentSpacing}>
        <InfoCard
          title="📱 Important Numbers"
          items={[
            'Emergency: 911',
            'Poison Control: 1-800-222-1222',
            'Asthma & Allergy: 1-800-7-ASTHMA',
            'Your Doctor: [Add in settings]',
            'Local Hospital: [Add nearby hospital]',
          ]}
          variant="steps"
        />
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="📞 Emergency Contact"
          onPress={() => navigation.navigate('EmergencyContact')}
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

export default FirstAidScreen;