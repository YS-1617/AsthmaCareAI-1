# AsthmaCare AI

AsthmaCare AI is a mobile application designed to assist users in managing asthma through audio analysis and providing food recommendations and first aid steps.

## Features

- **Record Breathing Audio**: Users can record their breathing sounds for analysis.
- **Analyze Audio**: The app analyzes the recorded audio to predict asthma severity.
- **Food Recommendations**: Based on the analysis, users receive dietary suggestions.
- **First Aid Guidance**: Provides essential steps to take during an asthma attack.

## Technologies Used

- **React Native**: For building the mobile application.
- **Expo**: For easy development and deployment.
- **TypeScript**: For type safety and better development experience.
- **React Navigation**: For handling navigation between screens.
- **expo-av**: For audio recording functionality.

## Folder Structure

```
AsthmaCareAI
├── src
│   ├── screens
│   │   ├── HomeScreen.tsx
│   │   ├── RecordScreen.tsx
│   │   ├── ResultScreen.tsx
│   │   ├── FoodRecommendationScreen.tsx
│   │   └── FirstAidScreen.tsx
│   ├── navigation
│   │   └── RootNavigator.tsx
│   ├── services
│   │   └── api.ts
│   ├── types
│   │   └── index.ts
│   └── styles
│       └── common.ts
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/AsthmaCareAI.git
   ```
2. Navigate to the project directory:
   ```
   cd AsthmaCareAI
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   expo start
   ```

## Usage

- Launch the app on your mobile device or emulator.
- Use the "Record Audio" button to start recording your breathing sounds.
- After recording, click "Analyze" to get the prediction and confidence level.
- View food suggestions based on the analysis results.
- Follow the first aid steps if necessary.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.