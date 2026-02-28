import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RiskCardProps } from '../types';
import {
  getPredictionColor,
  getPredictionTextColor,
  getPredictionBorderColor,
} from '../utils/riskCalculator';
import commonStyles, { colors, spacing, typography } from '../styles/common';

/**
 * Risk Card Component - Displays prediction results
 */
const RiskCard: React.FC<RiskCardProps> = ({ prediction, confidence }) => {
  const bgColor = getPredictionColor(prediction);
  const textColor = getPredictionTextColor(prediction);
  const borderColor = getPredictionBorderColor(prediction);

  const predictionLabel: Record<string, string> = {
    normal: 'Normal',
    mild: 'Mild Risk',
    moderate: 'Moderate Risk',
    severe: 'Severe Risk',
  };

  const styles = StyleSheet.create({
    card: {
      ...commonStyles.riskCard,
      backgroundColor: bgColor,
      borderLeftColor: borderColor,
    },
    title: {
      ...typography.h3,
      color: textColor,
      marginBottom: spacing.sm,
    },
    confidenceRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: spacing.md,
    },
    confidenceLabel: {
      ...typography.body2,
      color: textColor,
      fontWeight: '600' as const,
    },
    confidenceValue: {
      fontSize: typography.h3.fontSize,
      color: textColor,
      fontWeight: '600' as const,
      lineHeight: typography.h3.lineHeight,
    },
    confidenceBar: {
      height: 8,
      backgroundColor: colors.border,
      borderRadius: 4,
      marginTop: spacing.md,
      overflow: 'hidden',
    },
    confidenceBarFill: {
      height: '100%',
      backgroundColor: borderColor,
      borderRadius: 4,
    },
  });

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{predictionLabel[prediction]}</Text>
      <View style={styles.confidenceRow}>
        <Text style={styles.confidenceLabel}>Confidence:</Text>
        <Text style={styles.confidenceValue}>{confidence}%</Text>
      </View>
      <View style={styles.confidenceBar}>
        <View
          style={[
            styles.confidenceBarFill,
            { width: `${confidence}%` },
          ]}
        />
      </View>
    </View>
  );
};

export default RiskCard;
