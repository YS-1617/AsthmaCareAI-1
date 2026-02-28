import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TextInput,
  Linking,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PrimaryButton from '../components/PrimaryButton';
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

type EmergencyContactScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'EmergencyContact'
>;

/**
 * Emergency Contact Screen - Manage emergency contact number
 */
const EmergencyContactScreen: React.FC<EmergencyContactScreenProps> = ({
  navigation,
}) => {
  const [contactNumber, setContactNumber] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const { emergencyContact, setEmergencyContact, getEmergencyContact } =
    useAppContext();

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
      paddingVertical: spacing.lg,
      backgroundColor: colors.light,
      borderRadius: 12,
      paddingHorizontal: spacing.md,
    },
    title: {
      ...typography.h2,
      color: colors.dark,
      marginBottom: spacing.sm,
      textAlign: 'center',
    },
    subtitle: {
      ...typography.body1,
      color: colors.text,
      textAlign: 'center',
    },
    section: {
      marginBottom: spacing.lg,
    },
    sectionTitle: {
      ...typography.h3,
      color: colors.dark,
      marginBottom: spacing.md,
    },
    input: {
      ...commonStyles.input,
      marginBottom: spacing.md,
    },
    inputLabel: {
      ...typography.body2,
      color: colors.dark,
      fontWeight: '600' as const,
      marginBottom: spacing.sm,
    },
    infoCard: {
      ...commonStyles.infoBox,
      marginVertical: spacing.lg,
    },
    infoText: {
      ...typography.body2,
      color: colors.dark,
      lineHeight: 22,
    },
    savedContact: {
      ...commonStyles.card,
      backgroundColor: colors.normalBg,
      marginVertical: spacing.lg,
    },
    savedContactLabel: {
      ...typography.body2,
      color: colors.normalText,
      marginBottom: spacing.sm,
    },
    savedContactNumber: {
      ...typography.h3,
      color: colors.normalText,
      fontFamily: 'monospace',
    },
    buttonContainer: {
      marginVertical: spacing.md,
    },
    emergencyButtonLayout: {
      flexDirection: 'row',
      gap: spacing.md,
    },
  });

  // Load emergency contact on mount
  useEffect(() => {
    const loadContact = async () => {
      const contact = await getEmergencyContact();
      if (contact) {
        setContactNumber(contact);
        setIsSaved(true);
      }
    };
    loadContact();
  }, [getEmergencyContact]);

  /**
   * Validate phone number format
   */
  const validatePhoneNumber = (phone: string): boolean => {
    // Simple validation: at least 10 digits
    const digitsOnly = phone.replace(/\D/g, '');
    return digitsOnly.length >= 10;
  };

  /**
   * Save emergency contact
   */
  const handleSaveContact = async () => {
    if (!contactNumber.trim()) {
      Alert.alert('Error', 'Please enter a phone number');
      return;
    }

    if (!validatePhoneNumber(contactNumber)) {
      Alert.alert('Error', 'Please enter a valid phone number (at least 10 digits)');
      return;
    }

    try {
      await setEmergencyContact(contactNumber);
      setIsSaved(true);
      Alert.alert('Success', 'Emergency contact saved successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to save emergency contact');
    }
  };

  /**
   * Call emergency contact
   */
  const handleCallContact = () => {
    const numberToCall = isSaved ? emergencyContact : contactNumber;

    if (!numberToCall) {
      Alert.alert('Error', 'No emergency contact number available');
      return;
    }

    const phoneNumber = `tel:${numberToCall.replace(/\D/g, '')}`;
    Linking.openURL(phoneNumber).catch((err) =>
      Alert.alert('Error', 'Failed to make call')
    );
  };

  /**
   * Call 911
   */
  const handleCall911 = () => {
    const phoneNumber = 'tel:911';
    Linking.openURL(phoneNumber).catch((err) =>
      Alert.alert('Error', 'Failed to make call')
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🚨 Emergency Contact</Text>
        <Text style={styles.subtitle}>
          Save a trusted contact for emergencies
        </Text>
      </View>

      {/* Emergency Info */}
      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          Save the number of a trusted family member or friend who should be contacted in case of an asthma emergency.
        </Text>
      </View>

      {/* Input Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <Text style={styles.inputLabel}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter phone number (e.g., +1 234-567-8900)"
          value={contactNumber}
          onChangeText={setContactNumber}
          keyboardType="phone-pad"
          editable={!isSaved}
        />
      </View>

      {/* Saved Contact Display */}
      {isSaved && (
        <View style={styles.savedContact}>
          <Text style={styles.savedContactLabel}>✅ Saved Emergency Contact</Text>
          <Text style={styles.savedContactNumber}>{emergencyContact}</Text>
        </View>
      )}

      {/* Action Buttons for Saved Contact */}
      {isSaved && (
        <>
          <View style={styles.buttonContainer}>
            <PrimaryButton
              title="📞 Call Emergency Contact"
              onPress={handleCallContact}
            />
          </View>

          <View style={styles.buttonContainer}>
            <PrimaryButton
              title="✏️ Change Contact"
              onPress={() => {
                setIsSaved(false);
                setContactNumber('');
              }}
            />
          </View>
        </>
      )}

      {/* Save Button */}
      {!isSaved && (
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="💾 Save Contact"
            onPress={handleSaveContact}
          />
        </View>
      )}

      {/* Emergency Buttons */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Emergency Options</Text>
        <View style={styles.buttonContainer}>
          <PrimaryButton
            title="🚑 Call 911"
            onPress={handleCall911}
          />
        </View>
      </View>

      {/* Safety Tips */}
      <View style={styles.infoCard}>
        <Text style={[styles.infoText, { fontWeight: '600' as const, marginBottom: spacing.sm }]}>
          📱 Emergency Call Tips:
        </Text>
        <Text style={styles.infoText}>
          • Keep calm and describe your symptoms clearly{'\n'}
          • Tell them you're having an asthma emergency{'\n'}
          • Stay on the line with the dispatcher{'\n'}
          • Have your address ready to give{'\n'}
          • If with someone, tell them to call 911 immediately
        </Text>
      </View>

      {/* Navigation Button */}
      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="🏠 Back to Home"
          onPress={() => navigation.navigate('Home')}
        />
      </View>
    </ScrollView>
  );
};

export default EmergencyContactScreen;
