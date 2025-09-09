/**
 * PhysioFit - Guided Session Screen
 * Interactive exercise session with virtual assistant
 */

import React, {useState, useEffect, useRef, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  BackHandler,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Camera} from 'expo-camera';
import {Card, Button, ProgressBar} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTranslation} from 'react-i18next';

import VirtualAssistant from '../../components/VirtualAssistant';
import PoseOverlay from '../../components/PoseOverlay';
import ExerciseFeedback from '../../components/ExerciseFeedback';
import PoseAnalyzer from '../../ai/PoseAnalyzer';
import {AuthContext} from '../../context/AuthContext';
import {colors, typography, spacing, borderRadius, shadows} from '../../theme/theme';

const GuidedSessionScreen = ({route, navigation}) => {
  const {t} = useTranslation();
  const {user, updateProfile} = useContext(AuthContext);
  const {exercisePlan, selectedExercise} = route.params || {};

  const [sessionState, setSessionState] = useState('preparing'); // preparing, active, paused, completed
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [sessionTimer, setSessionTimer] = useState(0);
  const [exerciseTimer, setExerciseTimer] = useState(0);
  const [sessionData, setSessionData] = useState({
    startTime: null,
    exercises: [],
    totalScore: 0,
    feedback: [],
  });

  // Camera and AI
  const [hasPermission, setHasPermission] = useState(null);
  const [cameraType, setCameraType] = useState(Camera.Constants.Type.front);
  const [poses, setPoses] = useState([]);
  const [feedback, setFeedback] = useState({});
  
  const cameraRef = useRef(null);
  const poseAnalyzer = useRef(new PoseAnalyzer()).current;
  const sessionTimerRef = useRef(null);
  const exerciseTimerRef = useRef(null);

  const exercises = exercisePlan?.exercises || [selectedExercise].filter(Boolean);
  const currentExercise = exercises[currentExerciseIndex];

  useEffect(() => {
    requestCameraPermission();
    initializeSession();
    
    const backHandler = BackHandler.addEventListener('hardwareBackPress', handleBackPress);
    
    return () => {
      cleanup();
      backHandler.remove();
    };
  }, []);

  useEffect(() => {
    if (sessionState === 'active') {
      startTimers();
    } else {
      stopTimers();
    }
  }, [sessionState]);

  const requestCameraPermission = async () => {
    const {status} = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === 'granted');
  };

  const initializeSession = () => {
    setSessionData({
      startTime: new Date(),
      exercises: [],
      totalScore: 0,
      feedback: [],
    });
  };

  const startTimers = () => {
    sessionTimerRef.current = setInterval(() => {
      setSessionTimer(prev => prev + 1);
    }, 1000);
    
    exerciseTimerRef.current = setInterval(() => {
      setExerciseTimer(prev => prev + 1);
    }, 1000);
  };

  const stopTimers = () => {
    if (sessionTimerRef.current) {
      clearInterval(sessionTimerRef.current);
    }
    if (exerciseTimerRef.current) {
      clearInterval(exerciseTimerRef.current);
    }
  };

  const cleanup = () => {
    stopTimers();
    if (poseAnalyzer) {
      poseAnalyzer.cleanup();
    }
  };

  const handleBackPress = () => {
    if (sessionState === 'active') {
      pauseSession();
      Alert.alert(
        'Exit Session?',
        'Your progress will be saved. Do you want to exit the session?',
        [
          {text: 'Continue', onPress: () => resumeSession()},
          {text: 'Exit', onPress: () => endSession(), style: 'destructive'},
        ]
      );
      return true;
    }
    return false;
  };

  const startSession = () => {
    setSessionState('active');
    setSessionData(prev => ({
      ...prev,
      startTime: new Date(),
    }));
  };

  const pauseSession = () => {
    setSessionState('paused');
  };

  const resumeSession = () => {
    setSessionState('active');
  };

  const endSession = async () => {
    setSessionState('completed');
    
    const sessionSummary = {
      ...sessionData,
      endTime: new Date(),
      duration: sessionTimer,
      completedExercises: currentExerciseIndex + (currentStep > 0 ? 1 : 0),
      totalExercises: exercises.length,
    };

    // Save session to user profile
    try {
      const updatedSessions = [...(user.sessions || []), sessionSummary];
      await updateProfile({sessions: updatedSessions});
    } catch (error) {
      console.error('Error saving session:', error);
    }

    navigation.navigate('SessionSummary', {sessionSummary});
  };

  const handleStepComplete = (nextStep) => {
    setCurrentStep(nextStep);
    
    // Record step completion
    const stepData = {
      exerciseId: currentExercise.id,
      step: currentStep,
      completedAt: new Date(),
      score: feedback.score || 0,
      feedback: feedback.message || '',
    };
    
    setSessionData(prev => ({
      ...prev,
      feedback: [...prev.feedback, stepData],
    }));
  };

  const handleExerciseComplete = () => {
    // Record exercise completion
    const exerciseData = {
      exerciseId: currentExercise.id,
      completedAt: new Date(),
      duration: exerciseTimer,
      steps: currentStep + 1,
      averageScore: sessionData.feedback
        .filter(f => f.exerciseId === currentExercise.id)
        .reduce((sum, f) => sum + f.score, 0) / (currentStep + 1),
    };
    
    setSessionData(prev => ({
      ...prev,
      exercises: [...prev.exercises, exerciseData],
    }));

    // Move to next exercise or complete session
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
      setCurrentStep(0);
      setExerciseTimer(0);
    } else {
      endSession();
    }
  };

  const handleCameraReady = async () => {
    if (poseAnalyzer && currentExercise) {
      await poseAnalyzer.initialize();
    }
  };

  const handlePoseDetected = async (poses) => {
    setPoses(poses);
    
    if (poseAnalyzer && currentExercise && poses.length > 0) {
      const analysis = await poseAnalyzer.analyzeExercise(currentExercise.id, poses[0]);
      setFeedback(analysis);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getSessionProgress = () => {
    const totalSteps = exercises.reduce((sum, ex) => sum + (ex.instructions?.length || 1), 0);
    const completedSteps = exercises.slice(0, currentExerciseIndex).reduce((sum, ex) => sum + (ex.instructions?.length || 1), 0) + currentStep;
    return completedSteps / totalSteps;
  };

  if (hasPermission === null) {
    return (
      <View style={styles.centerContainer}>
        <Text>Requesting camera permission...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.centerContainer}>
        <Text>Camera access is required for guided sessions</Text>
        <Button onPress={requestCameraPermission}>Grant Permission</Button>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={handleBackPress}>
          <Icon name="close" size={24} color={colors.onSurface} />
        </TouchableOpacity>
        
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>
            {currentExercise?.name || 'Guided Session'}
          </Text>
          <Text style={styles.headerSubtitle}>
            Exercise {currentExerciseIndex + 1} of {exercises.length}
          </Text>
        </View>
        
        <TouchableOpacity
          style={styles.headerButton}
          onPress={sessionState === 'active' ? pauseSession : resumeSession}>
          <Icon 
            name={sessionState === 'active' ? 'pause' : 'play-arrow'} 
            size={24} 
            color={colors.onSurface} 
          />
        </TouchableOpacity>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <ProgressBar
          progress={getSessionProgress()}
          color={colors.primary}
          style={styles.progressBar}
        />
        <Text style={styles.progressText}>
          {Math.round(getSessionProgress() * 100)}% Complete
        </Text>
      </View>

      {/* Camera View */}
      <View style={styles.cameraContainer}>
        <Camera
          ref={cameraRef}
          style={styles.camera}
          type={cameraType}
          onCameraReady={handleCameraReady}
          onFacesDetected={handlePoseDetected}>
          
          {/* Pose Overlay */}
          <PoseOverlay
            poses={poses}
            feedback={feedback}
            style={styles.overlay}
          />
          
          {/* Exercise Feedback */}
          <ExerciseFeedback
            feedback={feedback}
            style={styles.feedbackOverlay}
          />
        </Camera>

        {/* Camera Controls */}
        <View style={styles.cameraControls}>
          <TouchableOpacity
            style={styles.cameraButton}
            onPress={() => setCameraType(
              cameraType === Camera.Constants.Type.back
                ? Camera.Constants.Type.front
                : Camera.Constants.Type.back
            )}>
            <Icon name="flip-camera-ios" size={24} color={colors.onPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Session Info */}
      <Card style={styles.infoCard}>
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Icon name="timer" size={20} color={colors.primary} />
            <Text style={styles.infoLabel}>Session</Text>
            <Text style={styles.infoValue}>{formatTime(sessionTimer)}</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Icon name="fitness-center" size={20} color={colors.primary} />
            <Text style={styles.infoLabel}>Exercise</Text>
            <Text style={styles.infoValue}>{formatTime(exerciseTimer)}</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Icon name="trending-up" size={20} color={colors.primary} />
            <Text style={styles.infoLabel}>Score</Text>
            <Text style={styles.infoValue}>{Math.round(feedback.score || 0)}%</Text>
          </View>
        </View>
      </Card>

      {/* Virtual Assistant */}
      <VirtualAssistant
        isActive={sessionState === 'active'}
        exercise={currentExercise}
        currentStep={currentStep}
        onStepComplete={handleStepComplete}
        onSessionComplete={handleExerciseComplete}
        voiceEnabled={user?.settings?.voiceFeedback !== false}
        style={styles.assistant}
      />

      {/* Session Controls */}
      {sessionState === 'paused' && (
        <View style={styles.pausedOverlay}>
          <Card style={styles.pausedCard}>
            <Text style={styles.pausedTitle}>Session Paused</Text>
            <Text style={styles.pausedSubtitle}>
              Take a break and resume when you're ready
            </Text>
            <View style={styles.pausedButtons}>
              <Button
                mode="outlined"
                onPress={endSession}
                style={styles.pausedButton}>
                End Session
              </Button>
              <Button
                mode="contained"
                onPress={resumeSession}
                style={styles.pausedButton}>
                Resume
              </Button>
            </View>
          </Card>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    ...shadows.sm,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: spacing.md,
  },
  headerTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
  },
  headerSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  progressContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
  },
  progressText: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  feedbackOverlay: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
  },
  cameraControls: {
    position: 'absolute',
    bottom: spacing.lg,
    right: spacing.lg,
  },
  cameraButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.md,
  },
  infoCard: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  infoValue: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  assistant: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  pausedOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pausedCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    margin: spacing.lg,
    alignItems: 'center',
    ...shadows.lg,
  },
  pausedTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginBottom: spacing.sm,
  },
  pausedSubtitle: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  pausedButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  pausedButton: {
    minWidth: 120,
  },
});

export default GuidedSessionScreen;
