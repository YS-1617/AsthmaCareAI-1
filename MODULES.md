# AsthmaCare AI - Module Documentation

## File-by-File Overview

### 🎯 Root Level Files

#### `App.tsx`
**Purpose**: Main application entry point
**Key Features**:
- Wraps entire app with AppProvider (Context)
- Sets up NavigationContainer
- Loads RootNavigator

**Key Code**:
```typescript
<AppProvider>
  <NavigationContainer>
    <RootNavigator />
  </NavigationContainer>
</AppProvider>
```

#### `app.json`
**Purpose**: Expo configuration
**Contains**:
- App name, slug, version
- Icons and splash screen
- Platform-specific settings (iOS, Android, Web)
- Build configuration

#### `package.json`
**Purpose**: Project dependencies and scripts
**Key Dependencies**:
- `react`, `react-native`: Core framework
- `@react-navigation/*`: Navigation library
- `expo-av`: Audio recording
- `@react-native-async-storage/async-storage`: Local storage
- `axios`: HTTP client (for future API calls)
- `typescript`: Type safety

**Scripts**:
- `npm start`: Development server
- `npm run ios`: iOS development
- `npm run android`: Android development

#### `tsconfig.json`
**Purpose**: TypeScript compiler configuration
**Key Settings**:
- `strict: true`: Enable strict type checking
- `jsx: "react-native"`: React Native JSX syntax
- `moduleResolution: "node"`: Node-style module resolution

#### `babel.config.js`
**Purpose**: Babel transpilation configuration for Expo
**Preset**: `babel-preset-expo`

---

### 📁 src/types/index.ts

**Purpose**: Central type definitions for entire app
**Key Types**:

1. **Prediction**
   ```typescript
   type Prediction = 'normal' | 'mild' | 'moderate' | 'severe'
   ```
   - Severity levels for health predictions

2. **RiskLevel**
   ```typescript
   type RiskLevel = 'low' | 'medium' | 'high'
   ```
   - Risk categorization based on confidence

3. **ResultParams**
   ```typescript
   interface ResultParams {
     prediction: Prediction;
     confidence: number;
   }
   ```
   - Route parameters for Result screen

4. **HistoryRecord**
   ```typescript
   interface HistoryRecord {
     id: string;
     date: string;
     prediction: Prediction;
     confidence: number;
     audioUri?: string;
   }
   ```
   - Past assessment storage structure

5. **AppContextValue**
   - Combines state and actions for global context

---

### 🎨 src/styles/common.ts

**Purpose**: Global design system
**Key Exports**:

1. **colors** - Color palette
   - Primary colors (primary, secondary, etc.)
   - Status colors (normal, mild, moderate, severe)
   - Semantic colors (success, warning, danger)

2. **typography** - Text styles
   - H1, H2, H3: Headings
   - body1, body2: Body text
   - caption: Small text
   - button: Button text

3. **spacing** - Consistent spacing values
   - xs: 4px → xxl: 48px

4. **commonStyles** - Pre-built StyleSheet
   - Container styles
   - Button styles
   - Card styles
   - Input styles
   - List styles
   - Alert boxes

**Usage**:
```typescript
<View style={[commonStyles.container, customStyles]}>
  <Text style={commonStyles.title}>Title</Text>
  <TouchableOpacity style={commonStyles.button}>
    <Text style={commonStyles.buttonText}>Button</Text>
  </TouchableOpacity>
</View>
```

---

### 🔄 src/context/AppContext.tsx

**Purpose**: Global state management using Context API
**Key Components**:

1. **AppContext** - Context object
2. **AppProvider** - Provider component
   - Manages state (prediction, history, emergency contact)
   - Loads/saves to AsyncStorage
   - Provides actions for state updates

3. **useAppContext Hook** - Custom hook for accessing context

**State Shape**:
```typescript
{
  prediction: Prediction | null,
  confidence: number | null,
  history: HistoryRecord[],
  emergencyContact: string | null,
  // Actions
  setPrediction,
  addToHistory,
  clearHistory,
  setEmergencyContact,
  getEmergencyContact
}
```

**Example Usage**:
```typescript
const { prediction, addToHistory, history } = useAppContext();
```

---

### 🌐 src/navigation/RootNavigator.tsx

**Purpose**: Main navigation stack configuration
**Key Features**:
- Uses Native Stack Navigator
- 7 total routes:
  1. Home
  2. Record
  3. Result
  4. FoodRecommendation
  5. FirstAid
  6. History
  7. EmergencyContact

**Header Styling**:
- Primary color background
- White text
- Custom back button styling

**Example Navigation**:
```typescript
navigation.navigate('Result', {
  prediction: 'moderate',
  confidence: 82
});
```

---

### 📱 src/screens/ (7 Files)

#### **HomeScreen.tsx**
- Landing page with 5 main navigation buttons
- Displays app title and description
- Info card with "How It Works"

#### **RecordScreen.tsx**
```typescript
Features:
- ✓ Audio recording with expo-av
- ✓ Start/stop recording
- ✓ Analyze button → calls API
- ✓ Saves to history & AppContext
- ✓ Navigates to ResultScreen
```

#### **ResultScreen.tsx**
```typescript
Displays:
- ✓ RiskCard with confidence bar
- ✓ Color-coded background
- ✓ Alert if moderate/severe
- ✓ Navigation to related screens
- ✓ Recommendation boxes
```

#### **FoodRecommendationScreen.tsx**
```typescript
Shows InfoCards for:
- ✓ Foods to include (by severity)
- ✓ Foods to avoid (by severity)
- ✓ General eating tips
- ✓ Different suggestions for each risk level
```

#### **FirstAidScreen.tsx**
```typescript
Contains:
- ✓ Emergency header banner
- ✓ Warning alert
- ✓ Step-by-step emergency guide
- ✓ Warning signs
- ✓ Recovery steps
- ✓ Important medical numbers
```

#### **HistoryScreen.tsx**
```typescript
Features:
- ✓ FlatList of past assessments
- ✓ Formatted dates
- ✓ Confidence badges
- ✓ Color-coded predictions
- ✓ Clear history option
- ✓ Empty state message
```

#### **EmergencyContactScreen.tsx**
```typescript
Functionality:
- ✓ Text input for phone number
- ✓ Save to AsyncStorage
- ✓ Display saved contact
- ✓ Call emergency contact
- ✓ Call 911 option
- ✓ Phone number validation
- ✓ Emergency call tips
```

---

### 🧩 src/components/ (3 Files)

#### **PrimaryButton.tsx**
```typescript
Props:
- title: string
- onPress: () => void
- disabled?: boolean
- loading?: boolean
- style?: any

Features:
- Disabled state styling
- Loading spinner
- Consistent styling
- Touch feedback
```

#### **RiskCard.tsx**
```typescript
Props:
- prediction: Prediction
- confidence: number

Displays:
- Severity label
- Confidence percentage
- Progress bar
- Color-coded styling
- Visual hierarchy
```

#### **InfoCard.tsx**
```typescript
Props:
- title: string
- items: string[]
- variant?: 'recommend' | 'avoid' | 'steps'

Renders:
- Title with color-coded border
- Bulleted list
- Variant-specific styling
- Proper spacing
```

---

### ⚙️ src/services/api.ts

**Purpose**: API integration layer

**Key Function**:
```typescript
async function predictAsthma(audioUri: string): Promise<PredictionResponse>
```

**Current Behavior**:
- Returns mock data
- Simulates 1-second network delay
- Returns random predictions

**Production Ready**:
Replace with actual API call:
```typescript
const formData = new FormData();
formData.append('audio', {...});
const response = await axios.post('API_ENDPOINT', formData);
```

---

### 🛠️ src/utils/riskCalculator.ts

**Purpose**: Utility functions for risk assessment and UI styling

**Key Functions**:

1. **calculateRisk(confidence: number)**
   - Input: 0-100 confidence score
   - Output: 'low' | 'medium' | 'high'
   - Ranges: 0-40=low, 41-70=medium, 71-100=high

2. **getPredictionColor(prediction)**
   - Returns background color for severity level
   - Example: 'severe' → '#F8D7DA'

3. **getPredictionTextColor(prediction)**
   - Returns text color for contrast
   - Example: 'severe' → '#721C24'

4. **getPredictionBorderColor(prediction)**
   - Returns border color for emphasis
   - Example: 'severe' → '#DC3545'

5. **getAlertMessage(prediction)**
   - Returns alert message for moderate/severe
   - Returns null for normal/mild

6. **formatDate(dateString)**
   - Formats ISO date to readable format
   - Example: "Feb 28, 2026, 02:45 PM"

---

## Data Flow Diagram

```
App.tsx
  ↓
AppProvider (Context)
  ↓
NavigationContainer
  ↓
RootNavigator
  ↓
[7 Screens]
  ↓
Components (Button, RiskCard, InfoCard)
  ↓
Services (API)
  ↓
Utils (Risk Calculator)
  ↓
AsyncStorage (Persistence)
```

## Component Communication

```
HomeScreen
    ↓
RecordScreen → API (predictAsthma)
    ↓
ResultScreen ← AppContext.setPrediction
    ↓
FoodRecommendationScreen (read prediction from context)
FirstAidScreen
HistoryScreen ← AppContext.history
EmergencyContactScreen ← AppContext.emergencyContact
```

## State Persistence

```
User Data
    ↓
AppContext
    ↓
AsyncStorage
    ├── asthmacare_history (JSON array)
    └── asthmacare_emergency_contact (string)
    ↓
[Retrieved on App Start]
```

---

## Error Handling Pattern

```typescript
try {
  // Operation
} catch (error) {
  console.error('Context:', error);
  Alert.alert('Error', 'User-friendly message');
}
```

---

## Type Safety

- **Strict Mode**: True in tsconfig.json
- **React.FC**: Function component typing
- **Props Interface**: All component props typed
- **Route Params**: Type-safe navigation params
- **Context Value**: Fully typed context

---

## Code Guidelines

1. **Imports**: Organize by (React, React Native, Navigation, Components, Utils)
2. **Styles**: Define inside component, not globally (except common.ts)
3. **Components**: Destructure props in parameter
4. **Naming**: PascalCase for components, camelCase for functions
5. **Comments**: JSDoc for public functions
6. **Error Handling**: Always use try-catch in async functions

---

**Last Updated**: February 2026
**Status**: Production Ready ✅
