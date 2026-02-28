import { StyleSheet } from 'react-native';

/**
 * Color Palette
 */
export const colors = {
  primary: '#007BFF',
  primaryDark: '#0056B3',
  secondary: '#6C757D',
  success: '#28A745',
  warning: '#FFC107',
  danger: '#DC3545',
  light: '#F8F9FA',
  white: '#FFFFFF',
  dark: '#212529',
  
  // Status colors
  normal: '#28A745',
  normalBg: '#D4EDDA',
  normalText: '#155724',
  
  mild: '#FFC107',
  mildBg: '#FFF3CD',
  mildText: '#856404',
  
  moderate: '#FD7E14',
  moderateBg: '#FFE5CC',
  moderateText: '#D39E00',
  
  severe: '#DC3545',
  severeBg: '#F8D7DA',
  severeText: '#721C24',
  
  border: '#E9ECEF',
  text: '#212529',
  textSecondary: '#6C757D',
  background: '#F5F5F5',
};

/**
 * Typography
 */
export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    lineHeight: 36,
  },
  h3: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  body1: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  body2: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
};

/**
 * Spacing
 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

/**
 * Component Styles
 */
const commonStyles = StyleSheet.create({
  // Container styles
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
  },
  
  containerCentered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
  },
  
  safeContainer: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },

  // Text styles
  title: {
    ...typography.h2,
    color: colors.dark,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },

  subtitle: {
    ...typography.h3,
    color: colors.dark,
    marginBottom: spacing.md,
    textAlign: 'center',
  },

  heading: {
    ...typography.body1,
    color: colors.dark,
    fontWeight: '600' as const,
    marginBottom: spacing.sm,
  },

  body: {
    ...typography.body1,
    color: colors.text,
  },

  bodySecondary: {
    ...typography.body2,
    color: colors.textSecondary,
  },

  caption: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  // Button styles
  button: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.sm,
    minHeight: 48,
  },

  buttonText: {
    ...typography.button,
    color: colors.white,
  },

  buttonSecondary: {
    backgroundColor: colors.secondary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.sm,
    minHeight: 48,
  },

  buttonDisabled: {
    backgroundColor: colors.border,
    opacity: 0.6,
  },

  buttonOutline: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.sm,
    minHeight: 48,
  },

  buttonOutlineText: {
    ...typography.button,
    color: colors.primary,
  },

  // Card styles
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    marginVertical: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  cardDark: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    marginVertical: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },

  // Risk card styles
  riskCard: {
    marginVertical: spacing.lg,
    borderLeftWidth: 4,
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  // Input styles
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    ...typography.body1,
    color: colors.text,
    marginVertical: spacing.sm,
  },

  inputFocused: {
    borderColor: colors.primary,
  },

  // List styles
  listItem: {
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Alert styles
  alertBox: {
    backgroundColor: colors.severeBg,
    borderLeftWidth: 4,
    borderLeftColor: colors.severe,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginVertical: spacing.md,
    borderRadius: 8,
  },

  alertText: {
    ...typography.body2,
    color: colors.severeText,
    fontWeight: '600' as const,
  },

  // Info box styles
  infoBox: {
    backgroundColor: colors.light,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginVertical: spacing.md,
    borderRadius: 8,
  },

  infoText: {
    ...typography.body2,
    color: colors.dark,
  },

  // Loading and state styles
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },

  emptyStateText: {
    ...typography.body1,
    color: colors.textSecondary,
    textAlign: 'center',
  },

  // Row and spacing
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  spaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.md,
  },
});

export default commonStyles;
