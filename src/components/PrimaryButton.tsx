import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import { PrimaryButtonProps } from '../types';
import commonStyles, { colors, spacing } from '../styles/common';

/**
 * Reusable Primary Button Component
 */
const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  title,
  onPress,
  style,
  disabled = false,
  loading = false,
}) => {
  return (
    <TouchableOpacity
      style={[
        commonStyles.button,
        disabled && commonStyles.buttonDisabled,
        style as ViewStyle,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={colors.white} size="small" />
      ) : (
        <Text style={commonStyles.buttonText}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

export default PrimaryButton;
