/**
 * PhysioFit - Exercise Feedback Component
 * Real-time feedback display during exercise sessions
 */

import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LottieView from 'lottie-react-native';
import {colors, typography, spacing, borderRadius} from '../theme/theme';

const {width} = Dimensions.get('window');

const ExerciseFeedback = ({feedback, style}) => {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

  useEffect(() => {
    if (feedback) {
      // Animate feedback appearance
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto-hide after 3 seconds for info messages
      if (feedback.type === 'info') {
        setTimeout(() => {
          Animated.parallel([
            Animated.timing(fadeAnim, {
              toValue: 0,
              duration: 300,
              useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
              toValue: 50,
              duration: 300,
              useNativeDriver: true,
            }),
          ]).start();
        }, 3000);
      }
    }
  }, [feedback]);

  if (!feedback) {
    return null;
  }

  const getFeedbackColor = () => {
    switch (feedback.type) {
      case 'success':
        return [colors.success, colors.success + '80'];
      case 'warning':
        return [colors.warning, colors.warning + '80'];
      case 'error':
        return [colors.error, colors.error + '80'];
      default:
        return [colors.accent, colors.accent + '80'];
    }
  };

  const getFeedbackIcon = () => {
    switch (feedback.type) {
      case 'success':
        return 'check-circle';
      case 'warning':
        return 'warning';
      case 'error':
        return 'error';
      default:
        return 'info';
    }
  };

  const getFeedbackAnimation = () => {
    switch (feedback.type) {
      case 'success':
        return require('../assets/animations/success.json');
      case 'warning':
        return require('../assets/animations/warning.json');
      case 'error':
        return require('../assets/animations/error.json');
      default:
        return require('../assets/animations/info.json');
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        style,
        {
          opacity: fadeAnim,
          transform: [{translateY: slideAnim}],
        },
      ]}>
      <LinearGradient
        colors={getFeedbackColor()}
        style={styles.feedbackCard}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}>
        
        {/* Feedback Icon/Animation */}
        <View style={styles.iconContainer}>
          {feedback.showAnimation ? (
            <LottieView
              source={getFeedbackAnimation()}
              autoPlay
              loop={false}
              style={styles.feedbackAnimation}
            />
          ) : (
            <Icon
              name={getFeedbackIcon()}
              size={24}
              color={colors.onPrimary}
            />
          )}
        </View>

        {/* Feedback Content */}
        <View style={styles.contentContainer}>
          <Text style={styles.feedbackText}>
            {feedback.message}
          </Text>
          
          {/* Additional feedback details */}
          {feedback.details && (
            <Text style={styles.feedbackDetails}>
              {feedback.details}
            </Text>
          )}

          {/* Progress indicator for timed exercises */}
          {feedback.progress !== undefined && (
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill,
                    {width: `${feedback.progress}%`}
                  ]} 
                />
              </View>
              <Text style={styles.progressText}>
                {Math.round(feedback.progress)}%
              </Text>
            </View>
          )}
        </View>

        {/* Voice feedback indicator */}
        {feedback.hasVoice && (
          <View style={styles.voiceIndicator}>
            <LottieView
              source={require('../assets/animations/voice-wave.json')}
              autoPlay
              loop
              style={styles.voiceAnimation}
            />
          </View>
        )}
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.md,
    marginVertical: spacing.sm,
  },
  feedbackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  iconContainer: {
    marginRight: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedbackAnimation: {
    width: 32,
    height: 32,
  },
  contentContainer: {
    flex: 1,
  },
  feedbackText: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onPrimary,
    lineHeight: typography.lineHeight.md,
  },
  feedbackDetails: {
    fontSize: typography.fontSize.sm,
    color: colors.onPrimary,
    opacity: 0.9,
    marginTop: spacing.xs,
    lineHeight: typography.lineHeight.sm,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    marginRight: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.onPrimary,
    borderRadius: 2,
  },
  progressText: {
    fontSize: typography.fontSize.xs,
    color: colors.onPrimary,
    fontWeight: '600',
    minWidth: 35,
    textAlign: 'right',
  },
  voiceIndicator: {
    marginLeft: spacing.sm,
  },
  voiceAnimation: {
    width: 24,
    height: 24,
  },
});

export default ExerciseFeedback;
