import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppContextValue, HistoryRecord, Prediction } from '../types';

/**
 * App Context for global state management
 */
const AppContext = createContext<AppContextValue | undefined>(undefined);

/**
 * App Context Provider Component
 */
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [prediction, setPredictionState] = useState<Prediction | null>(null);
  const [confidence, setConfidenceState] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [emergencyContact, setEmergencyContactState] = useState<string | null>(null);

  // Load initial data from AsyncStorage
  useEffect(() => {
    loadStoredData();
  }, []);

  /**
   * Load history and emergency contact from AsyncStorage
   */
  const loadStoredData = async () => {
    try {
      const [storedHistory, storedContact] = await Promise.all([
        AsyncStorage.getItem('asthmacare_history'),
        AsyncStorage.getItem('asthmacare_emergency_contact'),
      ]);

      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
      if (storedContact) {
        setEmergencyContactState(storedContact);
      }
    } catch (error) {
      console.error('Error loading stored data:', error);
    }
  };

  /**
   * Set prediction and confidence
   */
  const setPrediction = (newPrediction: Prediction | null, newConfidence: number | null) => {
    setPredictionState(newPrediction);
    setConfidenceState(newConfidence);
  };

  /**
   * Add record to history and save to AsyncStorage
   */
  const addToHistory = async (record: HistoryRecord) => {
    try {
      const updatedHistory = [record, ...history];
      setHistory(updatedHistory);
      await AsyncStorage.setItem('asthmacare_history', JSON.stringify(updatedHistory));
    } catch (error) {
      console.error('Error adding to history:', error);
    }
  };

  /**
   * Clear history and update AsyncStorage
   */
  const clearHistory = async () => {
    try {
      setHistory([]);
      await AsyncStorage.removeItem('asthmacare_history');
    } catch (error) {
      console.error('Error clearing history:', error);
    }
  };

  /**
   * Set emergency contact and save to AsyncStorage
   */
  const setEmergencyContact = async (contact: string) => {
    try {
      setEmergencyContactState(contact);
      await AsyncStorage.setItem('asthmacare_emergency_contact', contact);
    } catch (error) {
      console.error('Error setting emergency contact:', error);
    }
  };

  /**
   * Get emergency contact from storage
   */
  const getEmergencyContact = async (): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem('asthmacare_emergency_contact');
    } catch (error) {
      console.error('Error getting emergency contact:', error);
      return null;
    }
  };

  const value: AppContextValue = {
    prediction,
    confidence,
    history,
    emergencyContact,
    setPrediction,
    addToHistory,
    clearHistory,
    setEmergencyContact,
    getEmergencyContact,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

/**
 * Custom hook to use App Context
 */
export const useAppContext = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
