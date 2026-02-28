import React from 'react';
import { View, ScrollView, Text, StyleSheet, FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import PrimaryButton from '../components/PrimaryButton';
import { useAppContext } from '../context/AppContext';
import { formatDate } from '../utils/riskCalculator';
import commonStyles, { colors, spacing, typography } from '../styles/common';
import { HistoryRecord, Prediction } from '../types';

type RootStackParamList = {
  Home: undefined;
  Record: undefined;
  Result: { prediction: string; confidence: number };
  FoodRecommendation: { prediction: string };
  FirstAid: undefined;
  History: undefined;
  EmergencyContact: undefined;
};

type HistoryScreenProps = NativeStackScreenProps<RootStackParamList, 'History'>;

/**
 * History Screen - Displays past prediction records
 */
const HistoryScreen: React.FC<HistoryScreenProps> = ({ navigation }) => {
  const { history, clearHistory } = useAppContext();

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
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: spacing.xl,
    },
    emptyText: {
      ...typography.body1,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    historyItem: {
      ...commonStyles.card,
      marginVertical: spacing.md,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    historyContent: {
      flex: 1,
    },
    historyDate: {
      ...typography.caption,
      color: colors.textSecondary,
      marginBottom: spacing.xs,
    },
    historyPrediction: {
      ...typography.h3,
      color: colors.dark,
      marginBottom: spacing.xs,
      textTransform: 'capitalize',
    },
    historyConfidence: {
      ...typography.body2,
      color: colors.textSecondary,
    },
    predictionBadge: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: 8,
      marginLeft: spacing.md,
    },
    predictionBadgeText: {
      ...typography.caption,
      fontWeight: '600' as const,
    },
    listContent: {
      paddingBottom: spacing.lg,
    },
    buttonContainer: {
      marginVertical: spacing.md,
    },
  });

  const getPredictionColor = (prediction: Prediction) => {
    const colorMap: Record<Prediction, { bg: string; text: string }> = {
      normal: { bg: colors.normalBg, text: colors.normalText },
      mild: { bg: colors.mildBg, text: colors.mildText },
      moderate: { bg: colors.moderateBg, text: colors.moderateText },
      severe: { bg: colors.severeBg, text: colors.severeText },
    };
    return colorMap[prediction];
  };

  const handleClearHistory = () => {
    if (history.length === 0) return;
    clearHistory();
  };

  const renderHistoryItem = ({ item }: { item: HistoryRecord }) => {
    const colors = getPredictionColor(item.prediction);
    return (
      <View style={styles.historyItem}>
        <View style={styles.historyContent}>
          <Text style={styles.historyDate}>{formatDate(item.date)}</Text>
          <Text style={styles.historyPrediction}>{item.prediction}</Text>
          <Text style={styles.historyConfidence}>
            Confidence: {item.confidence}%
          </Text>
        </View>
        <View
          style={[
            styles.predictionBadge,
            { backgroundColor: colors.bg },
          ]}
        >
          <Text style={[styles.predictionBadgeText, { color: colors.text }]}>
            {item.confidence}%
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>📋 Assessment History</Text>
        <Text style={styles.subtitle}>
          Your past breathing assessments
        </Text>
      </View>

      {/* History List */}
      {history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No assessment history yet.{'\n\n'}Start by recording your first breathing assessment.
          </Text>
        </View>
      ) : (
        <FlatList
          data={history}
          renderItem={renderHistoryItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="🎤 New Assessment"
          onPress={() => navigation.navigate('Record')}
        />
      </View>

      {history.length > 0 && (
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="🗑️ Clear History"
            onPress={handleClearHistory}
          />
        </View>
      )}

      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="🏠 Back to Home"
          onPress={() => navigation.navigate('Home')}
        />
      </View>
    </View>
  );
};

export default HistoryScreen;
