// Type definitions for AsthmaCare AI application

/**
 * Prediction severity levels
 */
export type Prediction = 'normal' | 'mild' | 'moderate' | 'severe';

/**
 * Risk levels based on confidence score
 */
export type RiskLevel = 'low' | 'medium' | 'high';

/**
 * Navigation parameters for Result screen
 */
export interface ResultParams {
  prediction: Prediction;
  confidence: number;
}

/**
 * API response from prediction service
 */
export interface PredictionResponse {
  prediction: Prediction;
  confidence: number;
}

/**
 * Historical prediction record
 */
export interface HistoryRecord {
  id: string;
  date: string;
  prediction: Prediction;
  confidence: number;
  audioUri?: string;
}

/**
 * Food recommendations based on severity
 */
export interface FoodRecommendations {
  severe: {
    recommend: string[];
    avoid: string[];
  };
  mild: {
    recommend: string[];
    avoid: string[];
  };
  normal: {
    recommend: string[];
    avoid: string[];
  };
}

/**
 * Component props type for PrimaryButton
 */
export interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  style?: any;
  disabled?: boolean;
  loading?: boolean;
}

/**
 * Component props type for RiskCard
 */
export interface RiskCardProps {
  prediction: Prediction;
  confidence: number;
}

/**
 * Component props type for InfoCard
 */
export interface InfoCardProps {
  title: string;
  items: string[];
  variant?: 'recommend' | 'avoid' | 'steps';
}

/**
 * App context state shape
 */
export interface AppContextState {
  prediction: Prediction | null;
  confidence: number | null;
  history: HistoryRecord[];
  emergencyContact: string | null;
}

/**
 * App context actions
 */
export interface AppContextActions {
  setPrediction: (prediction: Prediction | null, confidence: number | null) => void;
  addToHistory: (record: HistoryRecord) => void;
  clearHistory: () => void;
  setEmergencyContact: (contact: string) => void;
  getEmergencyContact: () => Promise<string | null>;
}

/**
 * Combined App context value
 */
export interface AppContextValue extends AppContextState, AppContextActions {}