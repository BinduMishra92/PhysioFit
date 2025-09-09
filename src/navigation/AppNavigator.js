/**
 * PhysioFit - Main App Navigator
 * Handles authentication flow and main app navigation
 */

import React, {useContext} from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createDrawerNavigator} from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialIcons';

// Screens
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import ExerciseLibraryScreen from '../screens/exercise/ExerciseLibraryScreen';
import ExerciseDetailScreen from '../screens/exercise/ExerciseDetailScreen';
import CameraScreen from '../screens/camera/CameraScreen';
import ProgressScreen from '../screens/progress/ProgressScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';

// Context
import {AuthContext} from '../context/AuthContext';

// Theme
import {colors} from '../theme/theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Auth Stack Navigator
const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      cardStyle: {backgroundColor: colors.background},
    }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
  </Stack.Navigator>
);

// Exercise Stack Navigator
const ExerciseStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: {
        backgroundColor: colors.primary,
      },
      headerTintColor: colors.onPrimary,
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    }}>
    <Stack.Screen 
      name="ExerciseLibrary" 
      component={ExerciseLibraryScreen}
      options={{title: 'Exercise Library'}}
    />
    <Stack.Screen 
      name="ExerciseDetail" 
      component={ExerciseDetailScreen}
      options={{title: 'Exercise Details'}}
    />
    <Stack.Screen 
      name="Camera" 
      component={CameraScreen}
      options={{title: 'AI Analysis', headerShown: false}}
    />
  </Stack.Navigator>
);

// Main Tab Navigator
const MainTabs = () => (
  <Tab.Navigator
    screenOptions={({route}) => ({
      tabBarIcon: ({focused, color, size}) => {
        let iconName;

        switch (route.name) {
          case 'Home':
            iconName = 'home';
            break;
          case 'Exercises':
            iconName = 'fitness-center';
            break;
          case 'Progress':
            iconName = 'trending-up';
            break;
          case 'Profile':
            iconName = 'person';
            break;
          default:
            iconName = 'circle';
        }

        return <Icon name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.onSurfaceVariant,
      tabBarStyle: {
        backgroundColor: colors.surface,
        borderTopColor: colors.surfaceVariant,
        paddingBottom: 5,
        height: 60,
      },
      headerStyle: {
        backgroundColor: colors.primary,
      },
      headerTintColor: colors.onPrimary,
      headerTitleStyle: {
        fontWeight: 'bold',
      },
    })}>
    <Tab.Screen 
      name="Home" 
      component={HomeScreen}
      options={{title: 'PhysioFit'}}
    />
    <Tab.Screen 
      name="Exercises" 
      component={ExerciseStack}
      options={{headerShown: false}}
    />
    <Tab.Screen 
      name="Progress" 
      component={ProgressScreen}
      options={{title: 'My Progress'}}
    />
    <Tab.Screen 
      name="Profile" 
      component={ProfileScreen}
      options={{title: 'Profile'}}
    />
  </Tab.Navigator>
);

// Main App Navigator
const AppNavigator = () => {
  const {user, isLoading} = useContext(AuthContext);

  if (isLoading) {
    return (
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Splash" component={SplashScreen} />
      </Stack.Navigator>
    );
  }

  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      {user ? (
        <>
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Auth" component={AuthStack} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;
