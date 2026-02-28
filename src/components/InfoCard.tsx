import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { InfoCardProps } from '../types';
import commonStyles, { colors, spacing, typography } from '../styles/common';

/**
 * Info Card Component - Displays lists of information
 */
const InfoCard: React.FC<InfoCardProps> = ({ title, items, variant = 'steps' }) => {
  const getVariantColor = () => {
    switch (variant) {
      case 'recommend':
        return colors.success;
      case 'avoid':
        return colors.danger;
      case 'steps':
      default:
        return colors.primary;
    }
  };

  const variantColor = getVariantColor();

  const styles = StyleSheet.create({
    card: {
      ...commonStyles.card,
    },
    title: {
      ...typography.h3,
      color: colors.dark,
      marginBottom: spacing.md,
      borderBottomWidth: 2,
      borderBottomColor: variantColor,
      paddingBottom: spacing.md,
      fontWeight: '600' as const,
    },
    listContainer: {
      paddingVertical: spacing.sm,
    },
    listItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginVertical: spacing.sm,
    },
    bullet: {
      ...typography.body1,
      color: variantColor,
      fontWeight: 'bold' as const,
      marginRight: spacing.md,
      marginTop: 2,
    },
    itemText: {
      ...typography.body1,
      color: colors.text,
      flex: 1,
      flexWrap: 'wrap',
    },
  });

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.listContainer}>
        {items.map((item, index) => (
          <View key={index} style={styles.listItem}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.itemText}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default InfoCard;
