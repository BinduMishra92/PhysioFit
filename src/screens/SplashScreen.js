/**
 * PhysioFit - Splash Screen
 * Initial loading screen with app branding
 */

import React, {useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import {colors, typography, spacing} from '../theme/theme';

const {width, height} = Dimensions.get('window');

const SplashScreen = () => {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <LinearGradient
      colors={[colors.primary, colors.primaryLight, colors.accent]}
      style={styles.container}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{scale: scaleAnim}],
          },
        ]}>
        {/* App Logo/Animation */}
        <View style={styles.logoContainer}>
          <LottieView
            source={require('../assets/animations/physio-logo.json')}
            autoPlay
            loop
            style={styles.logo}
          />
        </View>

        {/* App Name */}
        <Text style={styles.appName}>PhysioFit</Text>
        <Text style={styles.tagline}>AI-Powered Physiotherapy</Text>

        {/* Loading Animation */}
        <View style={styles.loadingContainer}>
          <LottieView
            source={require('../assets/animations/loading.json')}
            autoPlay
            loop
            style={styles.loading}
          />
        </View>

        {/* Made in India Badge */}
        <View style={styles.madeInIndia}>
          <Text style={styles.madeInIndiaText}>🇮🇳 Made for India</Text>
        </View>
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  logoContainer: {
    marginBottom: spacing.xl,
  },
  logo: {
    width: 120,
    height: 120,
  },
  appName: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.onPrimary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  tagline: {
    fontSize: typography.fontSize.lg,
    color: colors.onPrimary,
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  loadingContainer: {
    marginTop: spacing.xxl,
  },
  loading: {
    width: 60,
    height: 60,
  },
  madeInIndia: {
    position: 'absolute',
    bottom: spacing.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
  },
  madeInIndiaText: {
    color: colors.onPrimary,
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
  },
});

export default SplashScreen;
