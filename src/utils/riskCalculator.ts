import { RiskLevel, Prediction } from '../types';

/**
 * Calculate risk level based on confidence score
 * 0-40: low risk
 * 41-70: medium risk
 * 71-100: high risk
 */
export function calculateRisk(confidence: number): RiskLevel {
  if (confidence <= 40) {
    return 'low';
  } else if (confidence <= 70) {
    return 'medium';
  } else {
    return 'high';
  }
}

/**
 * Get background color based on prediction severity
 */
export function getPredictionColor(prediction: Prediction): string {
  const colorMap: Record<Prediction, string> = {
    normal: '#D4EDDA',      // Light green
    mild: '#FFF3CD',        // Light yellow
    moderate: '#FFE5CC',    // Light orange
    severe: '#F8D7DA',      // Light red
  };
  return colorMap[prediction];
}

/**
 * Get text color based on prediction severity
 */
export function getPredictionTextColor(prediction: Prediction): string {
  const colorMap: Record<Prediction, string> = {
    normal: '#155724',      // Dark green
    mild: '#856404',        // Dark yellow
    moderate: '#D39E00',    // Dark orange
    severe: '#721C24',      // Dark red
  };
  return colorMap[prediction];
}

/**
 * Get border color based on prediction severity
 */
export function getPredictionBorderColor(prediction: Prediction): string {
  const colorMap: Record<Prediction, string> = {
    normal: '#28A745',      // Green
    mild: '#FFC107',        // Yellow
    moderate: '#FD7E14',    // Orange
    severe: '#DC3545',      // Red
  };
  return colorMap[prediction];
}

/**
 * Get alert message based on prediction
 */
export function getAlertMessage(prediction: Prediction): string | null {
  if (prediction === 'moderate' || prediction === 'severe') {
    return 'Possible asthma risk. Keep inhaler nearby.';
  }
  return null;
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return dateString;
  }
}
