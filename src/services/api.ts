import axios from 'axios';
import { PredictionResponse, Prediction } from '../types';

/**
 * Mock predictions for testing
 */
const mockPredictions: Prediction[] = ['normal', 'mild', 'moderate', 'severe'];
const mockConfidences = [45, 68, 82, 95];

/**
 * Predict asthma severity from audio
 * Currently returns mock data with 1 second delay
 * In production, this would send audio to backend ML service
 */
export async function predictAsthma(audioUri: string): Promise<PredictionResponse> {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Return mock response
    const randomIndex = Math.floor(Math.random() * mockPredictions.length);
    
    return {
      prediction: mockPredictions[randomIndex],
      confidence: mockConfidences[randomIndex],
    };
  } catch (error) {
    console.error('Error predicting asthma:', error);
    throw new Error('Failed to analyze audio. Please try again.');
  }
}