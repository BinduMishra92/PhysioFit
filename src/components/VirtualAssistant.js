/**
 * PhysioFit - Virtual Assistant Component
 * AI-powered virtual assistant for guided exercise sessions
 */

import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LottieView from 'lottie-react-native';
import Sound from 'react-native-sound';
import {useTranslation} from 'react-i18next';

import {colors, typography, spacing, borderRadius} from '../theme/theme';

const {width} = Dimensions.get('window');

const VirtualAssistant = ({
  isActive = false,
  exercise = null,
  currentStep = 0,
  onStepComplete = () => {},
  onSessionComplete = () => {},
  voiceEnabled = true,
  style,
}) => {
  const {t} = useTranslation();
  const [assistantState, setAssistantState] = useState('idle'); // idle, speaking, listening, thinking
  const [currentInstruction, setCurrentInstruction] = useState('');
  const [sessionProgress, setSessionProgress] = useState(0);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  
  const speechSound = useRef(null);

  useEffect(() => {
    if (isActive) {
      startSession();
    } else {
      endSession();
    }
    
    return () => {
      if (speechSound.current) {
        speechSound.current.release();
      }
    };
  }, [isActive]);

  useEffect(() => {
    if (exercise && currentStep < exercise.instructions.length) {
      updateInstruction(exercise.instructions[currentStep]);
    }
  }, [exercise, currentStep]);

  const startSession = () => {
    setAssistantState('speaking');
    
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Welcome message
    const welcomeMessage = exercise 
      ? `Welcome! Let's start with ${exercise.name}. I'll guide you through each step.`
      : 'Welcome to your exercise session! I\'m here to help you.';
    
    speakInstruction(welcomeMessage);
  };

  const endSession = () => {
    setAssistantState('idle');
    
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const updateInstruction = (instruction) => {
    setCurrentInstruction(instruction);
    
    if (voiceEnabled) {
      speakInstruction(instruction);
    }
    
    // Update progress
    const progress = ((currentStep + 1) / (exercise?.instructions.length || 1)) * 100;
    setSessionProgress(progress);
  };

  const speakInstruction = (text) => {
    if (!voiceEnabled) return;

    setAssistantState('speaking');
    
    // Start pulse animation while speaking
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // In a real implementation, this would use Text-to-Speech
    // For now, we'll simulate speech with a sound effect
    if (speechSound.current) {
      speechSound.current.play();
    }

    // Simulate speech duration
    setTimeout(() => {
      setAssistantState('listening');
      pulseAnim.stopAnimation();
      pulseAnim.setValue(1);
    }, text.length * 50); // Rough estimate of speech time
  };

  const handleNextStep = () => {
    if (currentStep < (exercise?.instructions.length || 0) - 1) {
      onStepComplete(currentStep + 1);
    } else {
      // Session complete
      const completionMessage = 'Great job! You\'ve completed all the exercises. Keep up the excellent work!';
      speakInstruction(completionMessage);
      onSessionComplete();
    }
  };

  const handleRepeatInstruction = () => {
    if (currentInstruction) {
      speakInstruction(currentInstruction);
    }
  };

  const getAssistantAnimation = () => {
    switch (assistantState) {
      case 'speaking':
        return require('../assets/animations/assistant-speaking.json');
      case 'listening':
        return require('../assets/animations/assistant-listening.json');
      case 'thinking':
        return require('../assets/animations/assistant-thinking.json');
      default:
        return require('../assets/animations/assistant-idle.json');
    }
  };

  const getAssistantMessage = () => {
    switch (assistantState) {
      case 'speaking':
        return 'Speaking...';
      case 'listening':
        return 'Listening for your movement...';
      case 'thinking':
        return 'Analyzing your form...';
      default:
        return 'Ready to help!';
    }
  };

  if (!isActive) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        style,
        {
          opacity: fadeAnim,
          transform: [
            {scale: scaleAnim},
            {scale: pulseAnim},
          ],
        },
      ]}>
      
      {/* Assistant Avatar */}
      <View style={styles.avatarContainer}>
        <LottieView
          source={getAssistantAnimation()}
          autoPlay
          loop
          style={styles.avatar}
        />
        <View style={[
          styles.statusIndicator,
          {backgroundColor: getStatusColor()}
        ]} />
      </View>

      {/* Assistant Message */}
      <View style={styles.messageContainer}>
        <Text style={styles.statusText}>
          {getAssistantMessage()}
        </Text>
        
        {currentInstruction && (
          <Text style={styles.instructionText}>
            {currentInstruction}
          </Text>
        )}
        
        {/* Progress Bar */}
        {exercise && (
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill,
                  {width: `${sessionProgress}%`}
                ]} 
              />
            </View>
            <Text style={styles.progressText}>
              Step {currentStep + 1} of {exercise.instructions.length}
            </Text>
          </View>
        )}
      </View>

      {/* Control Buttons */}
      <View style={styles.controlsContainer}>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={handleRepeatInstruction}>
          <Icon name="replay" size={24} color={colors.onPrimary} />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.controlButton, styles.primaryButton]}
          onPress={handleNextStep}>
          <Icon 
            name={currentStep < (exercise?.instructions.length || 0) - 1 ? "skip-next" : "check"} 
            size={24} 
            color={colors.onPrimary} 
          />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  function getStatusColor() {
    switch (assistantState) {
      case 'speaking':
        return colors.primary;
      case 'listening':
        return colors.success;
      case 'thinking':
        return colors.warning;
      default:
        return colors.neutral;
    }
  }
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    margin: spacing.md,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.surface,
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  statusText: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  instructionText: {
    fontSize: typography.fontSize.md,
    color: colors.onSurface,
    textAlign: 'center',
    lineHeight: typography.lineHeight.md,
    marginBottom: spacing.md,
  },
  progressContainer: {
    width: '100%',
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 4,
    backgroundColor: colors.surfaceVariant,
    borderRadius: 2,
    marginBottom: spacing.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  progressText: {
    fontSize: typography.fontSize.xs,
    color: colors.onSurfaceVariant,
  },
  controlsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  controlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
});

export default VirtualAssistant;
