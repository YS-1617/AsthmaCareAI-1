import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Audio } from 'expo-av';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PrimaryButton from '../components/PrimaryButton';
import { predictAsthma } from '../services/api';
import { useAppContext } from '../context/AppContext';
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

type RecordScreenProps = NativeStackScreenProps<RootStackParamList, 'Record'>;

/**
 * Record Screen - Audio recording interface
 */
const RecordScreen: React.FC<RecordScreenProps> = ({ navigation }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const recordingRef = useRef<Audio.Recording | null>(null);
  const { setPrediction, addToHistory } = useAppContext();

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
    recordingContainer: {
      ...commonStyles.card,
      alignItems: 'center',
      marginBottom: spacing.lg,
      paddingVertical: spacing.xxl,
    },
    recordingIndicator: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors.danger,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: spacing.lg,
      borderWidth: 4,
      borderColor: colors.severeBg,
    },
    recordingText: {
      ...typography.body1,
      color: colors.dark,
      marginBottom: spacing.sm,
    },
    recordingTime: {
      ...typography.h3,
      color: colors.danger,
    },
    infoCard: {
      ...commonStyles.infoBox,
      marginBottom: spacing.lg,
    },
    infoText: {
      ...typography.body2,
      color: colors.dark,
    },
    buttonRow: {
      marginBottom: spacing.md,
    },
  });

  /**
   * Request audio permissions
   */
  const requestPermissions = async () => {
    try {
      const permission = await Audio.requestPermissionsAsync();
      return permission.granted;
    } catch (error) {
      console.error('Error requesting audio permissions:', error);
      return false;
    }
  };

  /**
   * Start recording audio
   */
  const handleStartRecording = async () => {
    try {
      const hasPermission = await requestPermissions();
      if (!hasPermission) {
        Alert.alert('Permission Required', 'Audio recording permission is required.');
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const recording = new Audio.Recording();
      await recording.prepareToRecordAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      await recording.startAsync();
      recordingRef.current = recording;
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
      Alert.alert('Error', 'Failed to start recording. Please try again.');
    }
  };

  /**
   * Stop recording and save audio
   */
  const handleStopRecording = async () => {
    try {
      if (!recordingRef.current) return;

      await recordingRef.current.stopAndUnloadAsync();
      const uri = recordingRef.current.getURI();
      setAudioUri(uri);
      setIsRecording(false);
      recordingRef.current = null;
    } catch (error) {
      console.error('Error stopping recording:', error);
      Alert.alert('Error', 'Failed to stop recording.');
    }
  };

  /**
   * Analyze the recorded audio
   */
  const handleAnalyzeAudio = async () => {
    if (!audioUri) {
      Alert.alert('Error', 'No audio recorded. Please record audio first.');
      return;
    }

    try {
      setIsAnalyzing(true);
      const result = await predictAsthma(audioUri);

      // Save to context and history
      setPrediction(result.prediction, result.confidence);
      const historyRecord = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        prediction: result.prediction,
        confidence: result.confidence,
        audioUri,
      };
      await addToHistory(historyRecord);

      // Navigate to result screen
      navigation.navigate('Result', {
        prediction: result.prediction,
        confidence: result.confidence,
      });
    } catch (error) {
      console.error('Error analyzing audio:', error);
      Alert.alert('Error', 'Failed to analyze audio. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  /**
   * Reset recording
   */
  const handleReset = () => {
    setAudioUri(null);
    recordingRef.current = null;
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Record Your Breathing</Text>
        <Text style={styles.subtitle}>
          Record a short audio sample for analysis
        </Text>
      </View>

      {/* Recording Container */}
      <View style={styles.recordingContainer}>
        {isRecording && (
          <View style={styles.recordingIndicator}>
            <ActivityIndicator color={colors.white} size="large" />
          </View>
        )}
        <Text style={styles.recordingText}>
          {isRecording
            ? 'Recording in progress...'
            : audioUri
              ? 'Audio recorded successfully'
              : 'Ready to record'}
        </Text>
      </View>

      {/* Instructions */}
      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          📌 <Text style={{ fontWeight: '600' as const }}>How to record:</Text>
          {'\n'}• Sit in a quiet place{'\n'}• Hold your phone steady{'\n'}
          • Record for 10-15 seconds{'\n'}• Breathe normally
        </Text>
      </View>

      {/* Recording Button */}
      {!isRecording && !audioUri && (
        <View style={styles.buttonRow}>
          <PrimaryButton
            title="🎤 Start Recording"
            onPress={handleStartRecording}
          />
        </View>
      )}

      {/* Stop Recording Button */}
      {isRecording && (
        <View style={styles.buttonRow}>
          <PrimaryButton
            title="⏹ Stop Recording"
            onPress={handleStopRecording}
          />
        </View>
      )}

      {/* Analyze Button */}
      {audioUri && (
        <>
          <View style={styles.buttonRow}>
            <PrimaryButton
              title="🔍 Analyze Audio"
              onPress={handleAnalyzeAudio}
              loading={isAnalyzing}
              disabled={isAnalyzing}
            />
          </View>

          <View style={styles.buttonRow}>
            <PrimaryButton
              title="🔄 Record Again"
              onPress={handleReset}
            />
          </View>
        </>
      )}
    </ScrollView>
  );
};

export default RecordScreen;