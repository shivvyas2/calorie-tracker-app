# Calorie Tracker App

A comprehensive fitness and calorie tracking mobile application built with React Native and Expo. This app helps users track their workouts, monitor their progress, participate in challenges, and connect with a fitness community.

## 📱 Features

- **Activity Tracking**: Track cycling, running, walking, and other activities with real-time GPS mapping
- **Calorie Monitoring**: Monitor daily calorie intake and expenditure
- **Workout Management**: Access various workout routines and track progress
- **Challenges**: Participate in fitness challenges and compete with others
- **Social Features**: Connect with friends, share stories, and view club activities
- **Progress Analytics**: View detailed charts and statistics of your fitness journey
- **Profile Management**: Customize your profile with personal information and achievements

## 🏗️ Project Structure

```
calorie-tracker-app/
├── assets/                 # Images, fonts, and static assets
│   ├── avatars/           # User avatar images
│   ├── challenges/        # Challenge-related images
│   ├── font/              # Custom Gilroy font family
│   ├── icons/             # App icons and UI elements
│   ├── profile/           # Profile-related images
│   └── workout/           # Workout-related images
├── components/            # Reusable React components
│   ├── _types/           # TypeScript interfaces for components
│   ├── unboarding/       # Onboarding carousel components
│   ├── Barchart.tsx      # Bar chart component for analytics
│   ├── Button.tsx        # Custom button component
│   ├── CircularProgress.tsx  # Circular progress indicator
│   ├── input.tsx         # Custom input component
│   ├── Linechart.tsx     # Line chart component
│   ├── Linechart2.tsx    # Alternative line chart component
│   ├── Navigation.tsx    # Navigation component
│   ├── NavigationTab.tsx # Bottom tab navigation
│   ├── Piechart.tsx      # Pie chart component
│   ├── WaterProgress.tsx # Water intake progress tracker
│   └── WorkoutProgress.tsx # Workout progress tracker
├── constants/             # App constants and configurations
│   └── unboardingCarousel.ts  # Onboarding carousel data
├── helper/                # Utility functions
│   ├── _types/           # TypeScript interfaces for helpers
│   ├── map.ts            # Map-related utility functions
│   ├── responsiveImage.tsx  # Responsive image helper
│   ├── responsiveStyleSheet.tsx  # Responsive styling helper
│   └── svg.ts            # SVG utility functions
├── map/                   # Map configuration
│   └── Mapstyle.ts       # Map styling configuration
├── pages/                 # Screen components (main app pages)
│   ├── _types/           # TypeScript interfaces for pages
│   ├── Challenges.tsx    # Challenges screen
│   ├── Club.tsx          # Club/community screen
│   ├── Clubmap.tsx       # Club map with member locations
│   ├── Congratulation.tsx  # Achievement celebration screen
│   ├── Cycling.tsx       # Cycling activity tracking screen
│   ├── Height.tsx        # Height input screen (onboarding)
│   ├── Home.tsx          # Home dashboard screen
│   ├── Name.tsx          # Name/birthday input (onboarding)
│   ├── Profile.tsx       # User profile screen
│   ├── Result.tsx        # Activity result screen
│   ├── Stories.tsx       # Social stories feed
│   ├── Today.tsx         # Today's activities screen
│   ├── Unboarding.tsx    # Onboarding carousel screen
│   ├── Weight.tsx        # Weight input screen (onboarding)
│   └── Workout.tsx       # Workout routines screen
├── static/                # Static data and mock data
│   ├── Challenges.ts     # Challenge data
│   ├── Club.ts           # Club data
│   ├── Clubmap.ts        # Club map data
│   ├── Cycling.ts        # Cycling data
│   ├── Home.ts           # Home screen data
│   ├── Profile.ts        # Profile data
│   ├── Result.ts         # Result data
│   ├── Stories.ts        # Stories data
│   └── Today.ts          # Today screen data
├── App.tsx                # Main app component with navigation
├── index.tsx              # App entry point
├── babel.config.js        # Babel configuration
├── package.json           # Dependencies and scripts
└── tsconfig.json         # TypeScript configuration
```

## 🧩 Components Overview

### Navigation Components
- **NavigationTab**: Custom bottom tab bar with icons for Home, Club, Challenges, and Today
- **Navigation**: Additional navigation utilities

### Chart Components
- **Barchart**: Displays data in bar chart format for analytics
- **Linechart**: Line chart for trend visualization
- **Linechart2**: Alternative line chart implementation
- **Piechart**: Pie chart for data distribution visualization

### Progress Components
- **CircularProgress**: Circular progress indicator
- **WaterProgress**: Water intake tracking component
- **WorkoutProgress**: Workout completion progress tracker

### Form Components
- **Button**: Custom styled button component
- **input**: Custom input field component

### Onboarding Components
- **unboarding/carousel/**: Carousel components for the onboarding flow
  - `item.tsx`: Individual carousel item
  - `navigation.tsx`: Carousel navigation controls
  - `skip.tsx`: Skip button component

## 📄 Pages Overview

### Onboarding Flow
1. **Unboarding**: Multi-step onboarding carousel introducing the app
2. **Name**: User name and birthday input
3. **Weight**: User weight input
4. **Height**: User height input

### Main App Screens
1. **Home**: Main dashboard with activity overview, progress charts, and quick actions
2. **Club**: Community hub showing club members, activities, and social features
3. **Clubmap**: Interactive map showing club member locations
4. **Stories**: Social stories feed similar to Instagram stories
5. **Cycling**: Cycling activity tracker with GPS, timer, and route mapping
6. **Challenges**: Fitness challenges and competitions
7. **Today**: Today's activities, workouts, and progress summary
8. **Workout**: Workout routines and exercise library
9. **Profile**: User profile with achievements, stats, and settings
10. **Result**: Activity completion results and statistics
11. **Congratulation**: Achievement celebration screen

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (for Mac) or Android Studio (for Android development)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/calorie-tracker-app.git
cd calorie-tracker-app
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm start
# or
yarn start
```

4. Run on your preferred platform:
```bash
# iOS
npm run ios
# or
yarn ios

# Android
npm run android
# or
yarn android

# Web
npm run web
# or
yarn web
```

## 🛠️ Technology Stack

- **Framework**: React Native 0.74.1
- **Build Tool**: Expo SDK 51
- **Navigation**: React Navigation v6
  - Stack Navigator
  - Bottom Tab Navigator
- **Maps**: React Native Maps
- **Animations**: React Native Reanimated
- **Charts**: Custom chart components
- **Language**: TypeScript
- **Styling**: React Native StyleSheet with custom responsive helpers

## 📦 Key Dependencies

### Core
- `expo`: Expo SDK for React Native development
- `react-native`: React Native framework
- `@react-navigation/native`: Navigation library
- `@react-navigation/stack`: Stack navigation
- `@react-navigation/bottom-tabs`: Bottom tab navigation

### UI & Styling
- `expo-linear-gradient`: Gradient backgrounds
- `expo-blur`: Blur effects
- `react-native-svg`: SVG support
- `react-native-maps`: Map integration

### Animations
- `react-native-reanimated`: Advanced animations
- `react-native-gesture-handler`: Gesture handling

### Utilities
- `babel-plugin-module-resolver`: Path aliasing (@components, @pages, etc.)

## 🗺️ Navigation Structure

The app uses a nested navigation structure:

```
Main Stack Navigator
├── Unboarding Stack
│   ├── Unboarding (Carousel)
│   ├── Name
│   ├── Weight
│   └── Height
├── Home Tab Navigator
│   ├── HomePage
│   ├── Club
│   ├── Challenges
│   └── Today
├── Club Stack Navigator
│   ├── Clubmap
│   ├── Stories
│   ├── Cycling
│   ├── Congratulation
│   └── Result
├── Workout (Stack Screen)
└── Profile (Stack Screen)
```

## 🎨 Path Aliases

The project uses path aliases for cleaner imports:

- `@components` → `./components`
- `@pages` → `./pages`
- `@assets` → `./assets`
- `@constants` → `./constants`
- `@helper` → `./helper`

Example usage:
```typescript
import Home from "@pages/Home";
import Button from "@components/Button";
import logo from "@assets/applogo.png";
```

## 📝 TypeScript

The project is fully typed with TypeScript. Type definitions are located in:
- `components/_types/` - Component prop interfaces
- `pages/_types/` - Page prop interfaces
- `helper/_types/` - Helper function types

## 🎯 Development Scripts

- `npm start` - Start Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run on web browser
- `npm run ts:check` - Type check TypeScript files

## 📱 Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

**Note**: For production builds with MapView, ensure you have configured the appropriate API keys:
- iOS: Configure in `app.json` or through Expo's build service
- Android: Add Google Maps API key to `app.json`

See [Expo MapView deployment guide](https://docs.expo.io/versions/latest/sdk/map-view/#deploying-to-a-standalone-app-on-android) for details.

## 🔧 Configuration

### Babel Configuration
The app uses Babel with the following plugins:
- `babel-preset-expo`: Expo preset
- `react-native-reanimated/plugin`: Reanimated plugin
- `babel-plugin-module-resolver`: Path aliasing

### Fonts
The app uses the custom Gilroy font family with multiple weights:
- Light, Regular, Medium, SemiBold, Bold, ExtraBold, Black
- Light Italic variant

Fonts are loaded asynchronously on app startup.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 👥 Credits

A Product By OneRed

## 📞 Support

For support, please open an issue in the GitHub repository.

---

**Note**: This app requires proper API keys for map functionality in production. Make sure to configure them before deploying to app stores.
