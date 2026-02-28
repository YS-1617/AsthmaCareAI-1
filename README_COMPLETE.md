# AsthmaCare AI - React Native Mobile App

A comprehensive, production-ready React Native mobile application built with Expo and TypeScript for asthma care management and monitoring.

## 🎯 Features

### Core Functionality
- **Audio Recording & Analysis**: Record breathing samples and analyze them with mock AI predictions
- **Risk Assessment**: Get severity predictions (normal, mild, moderate, severe)
- **Health Monitoring**: Track assessment history with date, prediction, and confidence scores
- **Food Recommendations**: Receive dietary guidance based on risk level
- **First Aid Guide**: Emergency procedures and step-by-step instructions
- **Emergency Contact**: Save and quick-call emergency contacts

## 🏗️ Architecture

### Project Structure
```
src/
├── components/              # Reusable UI components
│   ├── PrimaryButton.tsx
│   ├── RiskCard.tsx
│   └── InfoCard.tsx
├── context/                # State management
│   └── AppContext.tsx      # Global app context (Redux-like)
├── navigation/             # Navigation setup
│   └── RootNavigator.tsx   # Native Stack Navigator
├── screens/                # Screen components
│   ├── HomeScreen.tsx
│   ├── RecordScreen.tsx
│   ├── ResultScreen.tsx
│   ├── FoodRecommendationScreen.tsx
│   ├── FirstAidScreen.tsx
│   ├── HistoryScreen.tsx
│   └── EmergencyContactScreen.tsx
├── services/               # API & external services
│   └── api.ts             # ML prediction API (mock)
├── styles/                # Global styles
│   └── common.ts          # Design system & shared styles
├── types/                 # TypeScript type definitions
│   └── index.ts           # All app types & interfaces
└── utils/                 # Utility functions
    └── riskCalculator.ts  # Risk assessment utilities

App.tsx                    # Main app component
```

## 🛠️ Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript (strict mode)
- **Navigation**: React Navigation (Native Stack)
- **State Management**: Context API (useReducer pattern + AsyncStorage)
- **Audio**: expo-av (recording & playback)
- **Storage**: AsyncStorage (persistent data)
- **Networking**: Axios
- **Styling**: React Native StyleSheet (no inline styles)

## 📋 Setup & Installation

### Prerequisites
- Node.js 14+ and npm/yarn
- Expo CLI installed globally
- Physical device or emulator (iOS/Android)

### Installation Steps

1. **Clone/Navigate to Project**
```bash
cd AsthmaCareAI-1
```

2. **Install Dependencies**
```bash
npm install
# or
yarn install
```

3. **Start Development Server**
```bash
npm start
# or
expo start
```

4. **Run on Device/Emulator**
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Or scan QR code with Expo Go app

## 📱 App Screens

### 1. Home Screen
Main landing page with navigation to all features
- Record Audio button
- Food Recommendations
- First Aid Guide
- View History
- Emergency Contact

### 2. Record Screen
Audio recording interface
- Start/stop recording
- Visual recording indicator
- Analyze button
- Record again option

### 3. Result Screen
Displays analysis results
- Risk card with color coding
- Confidence score with progress bar
- Health alert (if moderate/severe)
- Navigation to recommendations & first aid

### 4. Food Recommendation Screen
Personalized dietary advice
- Foods to include (variant-specific)
- Foods to avoid
- General eating tips
- Recommendations based on risk level

### 5. First Aid Screen
Emergency procedures
- Step-by-step emergency guide
- Warning signs requiring help
- Recovery steps
- Important medical numbers

### 6. History Screen
Past assessment records
- Date/time formatted
- Prediction severity
- Confidence percentage
- Clear history option

### 7. Emergency Contact Screen
Emergency contact management
- Save emergency contact number
- Quick call functionality
- Call 911 option
- Emergency tips

## 🎨 Design System

### Colors
- **Primary**: #007BFF (Blue)
- **Status Colors**:
  - Normal: #28A745 (Green)
  - Mild: #FFC107 (Yellow)
  - Moderate: #FD7E14 (Orange)
  - Severe: #DC3545 (Red)

### Typography
- **H1**: 32px, bold
- **H2**: 28px, bold
- **H3**: 24px, semi-bold
- **Body**: 16px, regular
- **Small**: 12px, regular

### Spacing
- **XS**: 4px
- **SM**: 8px
- **MD**: 16px
- **LG**: 24px
- **XL**: 32px
- **XXL**: 48px

## 🔄 State Management

### AppContext
Global state using Context API:
```typescript
- prediction: Prediction | null          // Current prediction
- confidence: number | null              // Confidence score
- history: HistoryRecord[]               // Past assessments
- emergencyContact: string | null        // Saved emergency number

Actions:
- setPrediction()                        // Update prediction
- addToHistory()                         // Save to history & AsyncStorage
- clearHistory()                         // Clear assessment history
- setEmergencyContact()                  // Save emergency contact
- getEmergencyContact()                  // Retrieve from storage
```

## 🧪 Testing

### Type Safety
The app uses strict TypeScript configuration to catch errors early:
```bash
npx tsc --noEmit  # Type check without compilation
```

### Testing Recording Feature
- Grant microphone permissions when prompted
- Record 10-15 seconds of audio
- App will show mock analysis results

### Testing Emergency Contact
- Save a contact number
- App stores it in AsyncStorage
- Can call directly from app

## 📦 API Integration

### Current Implementation
The `predictAsthma()` function returns mock data with simulated delay:
```typescript
// Mock response
{
  prediction: "normal" | "mild" | "moderate" | "severe",
  confidence: 0-100
}
```

### Production Integration
Replace mock data in `src/services/api.ts`:
```typescript
export async function predictAsthma(audioUri: string) {
  const formData = new FormData();
  formData.append('audio', {
    uri: audioUri,
    type: 'audio/wav',
    name: 'breathing-sample.wav',
  });

  const response = await axios.post(
    'YOUR_ML_API_ENDPOINT',
    formData,
    { headers: { 'Content-Type': 'multipart/form-data' } }
  );

  return response.data;
}
```

## 💾 Data Persistence

### AsyncStorage
All data is persisted locally:
- **History**: `asthmacare_history` (JSON array)
- **Emergency Contact**: `asthmacare_emergency_contact` (string)

Data is automatically synced on app start and after every change.

## 🚀 Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

### Web (Experimental)
```bash
expo build:web
```

## ⚙️ Configuration

### tsconfig.json
Strict TypeScript configuration for type safety.

### app.json
Expo configuration with app metadata, permissions, and build settings.

### babel.config.js
Babel configuration for Expo transpilation.

## 📝 Code Quality

### Best Practices Implemented
- ✅ No inline styles (uses StyleSheet)
- ✅ Reusable components with proper props
- ✅ Comprehensive TypeScript typing
- ✅ No unused variables or imports
- ✅ Consistent naming conventions
- ✅ JSDoc comments on important functions
- ✅ Error handling with user feedback
- ✅ Responsive design
- ✅ Dark/light theme ready
- ✅ Well-organized folder structure

## 🐛 Debugging

### Enable Redux DevTools (if using Redux later)
```bash
npm install redux-devtools-extension
```

### View AsyncStorage Content
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// View all keys
const keys = await AsyncStorage.getAllKeys();
console.log(keys);

// View specific value
const value = await AsyncStorage.getItem('asthmacare_history');
console.log(JSON.parse(value));
```

## 📱 Device Testing

### iPhone Simulator
```bash
expo start --ios
```

### Android Emulator
```bash
expo start --android
```

### Physical Device
1. Install Expo Go app
2. Run `expo start`
3. Scan QR code

## 🔐 Permissions

Required permissions (auto-requested):
- **Microphone**: For audio recording
- **Camera**: For potential future features
- **Phone**: For emergency calls

## 📚 Learning Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📄 License

MIT License - Feel free to use for personal or commercial projects.

## 👨‍💻 Support

For issues or feature requests, please create an issue or contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Status**: Production Ready ✅
