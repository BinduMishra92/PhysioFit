# PhysioFit Deployment Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- React Native development environment set up
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)
- Firebase account

### Initial Setup
1. **Clone and Install**
   ```bash
   cd PhysioFit
   npm run setup  # Runs the automated setup script
   ```

2. **Environment Configuration**
   - Copy `.env.example` to `.env`
   - Update with your Firebase configuration:
     ```
     FIREBASE_API_KEY=your_api_key
     FIREBASE_PROJECT_ID=your_project_id
     # ... other Firebase configs
     ```

3. **Firebase Setup**
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init
   ```

### Development

#### Start Metro Bundler
```bash
npm start
# or
npx react-native start
```

#### Run on Android
```bash
npm run android
# or
npx react-native run-android
```

#### Run on iOS
```bash
npm run ios
# or
npx react-native run-ios
```

#### Run on Web (Expo)
```bash
npm run web
# or
expo start --web
```

### Testing
```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run linting
npm run lint

# Fix linting issues
npm run lint:fix
```

### Building for Production

#### Android APK
```bash
cd android
./gradlew assembleRelease
```

#### Android AAB (Play Store)
```bash
cd android
./gradlew bundleRelease
```

#### iOS (Xcode required)
```bash
npx react-native run-ios --configuration Release
```

### Firebase Deployment
```bash
# Deploy Firestore rules and indexes
firebase deploy --only firestore

# Deploy storage rules
firebase deploy --only storage

# Deploy all
firebase deploy
```

## 🔧 Configuration

### Firebase Configuration
1. Create a new Firebase project
2. Enable Authentication (Email/Password, Google, Phone)
3. Create Firestore database
4. Enable Storage
5. Add your app's bundle ID/package name
6. Download configuration files:
   - `google-services.json` → `android/app/`
   - `GoogleService-Info.plist` → `ios/PhysioFit/`

### API Keys
- **MediaPipe**: Required for pose detection
- **TensorFlow.js**: For AI model inference
- **Firebase**: For backend services

### Platform-Specific Setup

#### Android
- Minimum SDK: 21 (Android 5.0)
- Target SDK: 33 (Android 13)
- Required permissions: Camera, Microphone, Storage

#### iOS
- Minimum iOS: 11.0
- Required permissions: Camera, Microphone, Photo Library

## 📱 Features Overview

### Core Features
- ✅ AI-powered movement analysis
- ✅ Real-time pose detection and feedback
- ✅ Comprehensive exercise library
- ✅ Personalized exercise plans
- ✅ Progress tracking and analytics
- ✅ Guided sessions with virtual assistant
- ✅ Multi-language support (English, Hindi, Tamil, Telugu, Marathi)
- ✅ Secure data encryption
- ✅ Firebase authentication and storage

### AI Capabilities
- Real-time pose estimation using MediaPipe
- Exercise form analysis and correction
- Movement quality scoring
- Personalized feedback and recommendations

### User Experience
- Intuitive navigation with bottom tabs
- Dark/light theme support
- Offline functionality
- Voice guidance and haptic feedback
- Progress visualization with charts

## 🔒 Security Features

- AES-256 encryption for sensitive data
- Firebase security rules
- Secure authentication flow
- Data privacy compliance (GDPR, Indian data laws)
- Local data encryption

## 🌐 Internationalization

Supported languages:
- English (default)
- Hindi (हिंदी)
- Tamil (தமிழ்)
- Telugu (తెలుగు)
- Marathi (मराठी)

## 📊 Analytics & Monitoring

- Firebase Analytics integration
- Crashlytics for error reporting
- Performance monitoring
- User engagement tracking

## 🚨 Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android build issues**
   ```bash
   cd android && ./gradlew clean
   ```

3. **iOS build issues**
   ```bash
   cd ios && pod install
   ```

4. **Permission issues**
   - Ensure all required permissions are granted
   - Check platform-specific permission settings

### Performance Optimization
- Enable Hermes engine (Android)
- Optimize bundle size with ProGuard/R8
- Use lazy loading for screens
- Implement proper image caching

## 📈 Monitoring & Analytics

### Key Metrics to Track
- User engagement and retention
- Exercise completion rates
- AI accuracy and feedback quality
- App performance and crash rates
- Feature usage analytics

### Firebase Analytics Events
- Exercise started/completed
- AI analysis accuracy
- User progress milestones
- Feature interactions

## 🔄 Updates & Maintenance

### Regular Tasks
- Update dependencies monthly
- Monitor Firebase usage and costs
- Review and update exercise library
- Analyze user feedback and ratings
- Update AI models for better accuracy

### Version Management
- Use semantic versioning (MAJOR.MINOR.PATCH)
- Maintain changelog
- Test thoroughly before releases
- Gradual rollout for major updates

## 📞 Support & Documentation

- Technical documentation in `/docs`
- API documentation for integrations
- User guide and tutorials
- Developer setup guide
- Troubleshooting FAQ

---

**PhysioFit** - Democratizing access to effective physiotherapy through AI-powered technology.

For technical support or questions, please refer to the README.md or create an issue in the project repository.
