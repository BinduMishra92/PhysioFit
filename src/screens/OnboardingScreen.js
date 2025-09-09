/**
 * PhysioFit - Onboarding Screen
 * Introduces users to the app features and benefits
 */

import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {colors, typography, spacing, borderRadius} from '../theme/theme';

const {width, height} = Dimensions.get('window');

const onboardingData = [
  {
    id: 1,
    title: 'AI-Powered Movement Analysis',
    subtitle: 'Real-time feedback on your exercise form',
    description: 'Our advanced AI analyzes your movements using your phone camera, providing instant feedback to ensure proper exercise technique and prevent injuries.',
    animation: require('../assets/animations/ai-analysis.json'),
    gradient: [colors.primary, colors.primaryLight],
  },
  {
    id: 2,
    title: 'Personalized Exercise Plans',
    subtitle: 'Tailored rehabilitation programs',
    description: 'Get customized exercise routines based on your specific condition, progress, and goals. Our AI adapts your plan as you improve.',
    animation: require('../assets/animations/exercise-plan.json'),
    gradient: [colors.secondary, colors.secondaryLight],
  },
  {
    id: 3,
    title: 'Track Your Progress',
    subtitle: 'Monitor recovery and improvements',
    description: 'Visualize your rehabilitation journey with detailed analytics, progress reports, and shareable insights for your healthcare provider.',
    animation: require('../assets/animations/progress.json'),
    gradient: [colors.accent, colors.accentLight],
  },
  {
    id: 4,
    title: 'Accessible Healthcare',
    subtitle: 'Quality physiotherapy for everyone',
    description: 'Breaking barriers to healthcare access across India. Get expert-guided physiotherapy from the comfort of your home.',
    animation: require('../assets/animations/accessibility.json'),
    gradient: [colors.primary, colors.accent],
  },
];

const OnboardingScreen = ({navigation}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      scrollViewRef.current?.scrollTo({
        x: nextIndex * width,
        animated: true,
      });
    } else {
      navigation.navigate('Auth');
    }
  };

  const handleSkip = () => {
    navigation.navigate('Auth');
  };

  const handleScroll = (event) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(slideIndex);
  };

  const renderSlide = (item, index) => (
    <LinearGradient
      key={item.id}
      colors={item.gradient}
      style={[styles.slide, {width}]}
      start={{x: 0, y: 0}}
      end={{x: 1, y: 1}}>
      <View style={styles.slideContent}>
        {/* Animation */}
        <View style={styles.animationContainer}>
          <LottieView
            source={item.animation}
            autoPlay
            loop
            style={styles.animation}
          />
        </View>

        {/* Content */}
        <View style={styles.textContent}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </View>
    </LinearGradient>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Slides */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}>
        {onboardingData.map((item, index) => renderSlide(item, index))}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        {/* Pagination Dots */}
        <View style={styles.pagination}>
          {onboardingData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    index === currentIndex ? colors.primary : colors.neutral,
                  width: index === currentIndex ? 24 : 8,
                },
              ]}
            />
          ))}
        </View>

        {/* Next Button */}
        <TouchableOpacity onPress={handleNext} style={styles.nextButton}>
          <LinearGradient
            colors={[colors.primary, colors.primaryLight]}
            style={styles.nextButtonGradient}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}>
            <Text style={styles.nextButtonText}>
              {currentIndex === onboardingData.length - 1 ? 'Get Started' : 'Next'}
            </Text>
            <Icon
              name={currentIndex === onboardingData.length - 1 ? 'check' : 'arrow-forward'}
              size={20}
              color={colors.onPrimary}
              style={styles.nextButtonIcon}
            />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  skipButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  skipText: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  slideContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  animationContainer: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    width: width * 0.7,
    height: width * 0.7,
  },
  textContent: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: typography.fontSize.xxl,
    fontWeight: 'bold',
    color: colors.onPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.fontSize.lg,
    color: colors.onPrimary,
    opacity: 0.9,
    textAlign: 'center',
    marginBottom: spacing.md,
    fontWeight: '600',
  },
  description: {
    fontSize: typography.fontSize.md,
    color: colors.onPrimary,
    opacity: 0.8,
    textAlign: 'center',
    lineHeight: typography.lineHeight.lg,
  },
  footer: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
    backgroundColor: colors.neutral,
  },
  nextButton: {
    width: '100%',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  nextButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  nextButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onPrimary,
  },
  nextButtonIcon: {
    marginLeft: spacing.sm,
  },
});

export default OnboardingScreen;
