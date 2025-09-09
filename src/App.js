/**
 * PhysioFit - Main App Component
 * Root component that sets up navigation, providers, and app initialization
 */

import React, {useEffect, useState} from 'react';
import {StatusBar, LogBox} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {Provider as PaperProvider} from 'react-native-paper';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';

// Navigation
import AppNavigator from './navigation/AppNavigator';

// Services
import {initializeFirebase} from './services/firebase';
import {initializeI18n} from './localization/i18n';

// Theme
import {theme} from './theme/theme';

// Utils
import {setupErrorHandling} from './utils/errorHandler';

// Ignore specific warnings for development
LogBox.ignoreLogs([
  'Warning: componentWillReceiveProps',
  'Warning: componentWillMount',
  'Remote debugger',
]);

const App = () => {
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Initialize Firebase
        await initializeFirebase();
        
        // Initialize internationalization
        await initializeI18n();
        
        // Setup error handling
        setupErrorHandling();
        
        setIsInitialized(true);
      } catch (error) {
        console.error('App initialization failed:', error);
        // Still set initialized to true to show error screen
        setIsInitialized(true);
      }
    };

    initializeApp();
  }, []);

  if (!isInitialized) {
    // You can replace this with a proper loading screen component
    return null;
  }

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <PaperProvider theme={theme}>
          <NavigationContainer>
            <StatusBar
              barStyle="dark-content"
              backgroundColor={theme.colors.surface}
              translucent={false}
            />
            <AppNavigator />
          </NavigationContainer>
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
