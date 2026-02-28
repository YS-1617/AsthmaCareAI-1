import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../styles/common';

// Screens
import HomeScreen from '../screens/HomeScreen';
import RecordScreen from '../screens/RecordScreen';
import ResultScreen from '../screens/ResultScreen';
import FoodRecommendationScreen from '../screens/FoodRecommendationScreen';
import FirstAidScreen from '../screens/FirstAidScreen';
import HistoryScreen from '../screens/HistoryScreen';
import EmergencyContactScreen from '../screens/EmergencyContactScreen';

/**
 * Root navigation parameter list
 */
export type RootStackParamList = {
  Home: undefined;
  Record: undefined;
  Result: { prediction: string; confidence: number };
  FoodRecommendation: { prediction: string };
  FirstAid: undefined;
  History: undefined;
  EmergencyContact: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * Root Navigator - Main navigation stack
 */
const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.white,
        headerTitleStyle: {
          fontWeight: '600' as const,
          fontSize: 18,
        },
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'AsthmaCare AI',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="Record"
        component={RecordScreen}
        options={{
          title: 'Record Audio',
        }}
      />
      <Stack.Screen
        name="Result"
        component={ResultScreen}
        options={{
          title: 'Analysis Result',
        }}
      />
      <Stack.Screen
        name="FoodRecommendation"
        component={FoodRecommendationScreen}
        options={{
          title: 'Food Recommendations',
        }}
      />
      <Stack.Screen
        name="FirstAid"
        component={FirstAidScreen}
        options={{
          title: 'First Aid Guide',
        }}
      />
      <Stack.Screen
        name="History"
        component={HistoryScreen}
        options={{
          title: 'Assessment History',
        }}
      />
      <Stack.Screen
        name="EmergencyContact"
        component={EmergencyContactScreen}
        options={{
          title: 'Emergency Contact',
        }}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;