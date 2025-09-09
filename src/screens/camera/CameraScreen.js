/**
 * PhysioFit - Camera Screen
 * Real-time AI movement analysis and exercise feedback
 */

import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
  StatusBar,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Camera, useCameraDevices} from 'react-native-vision-camera';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import {Card} from 'react-native-paper';

import PoseAnalyzer from '../../ai/PoseAnalyzer';
import ExerciseFeedback from '../../components/ExerciseFeedback';
import PoseOverlay from '../../components/PoseOverlay';
import {colors, typography, spacing, borderRadius} from '../../theme/theme';

const {width, height} = Dimensions.get('window');

const CameraScreen = ({navigation, route}) => {
  const {exercise} = route.params || {};
  
  const [hasPermission, setHasPermission] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [cameraType, setCameraType] = useState('front');
  const [poseData, setPoseData] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [exerciseProgress, setExerciseProgress] = useState({
    currentRep: 0,
    targetReps: 10,
    accuracy: 0,
    duration: 0,
  });

  const cameraRef = useRef(null);
  const poseAnalyzer = useRef(new PoseAnalyzer());
  const devices = useCameraDevices();
  const device = cameraType === 'front' ? devices.front : devices.back;

  useEffect(() => {
    checkCameraPermission();
    return () => {
      setIsActive(false);
    };
  }, []);

  useEffect(() => {
    if (isActive) {
      startPoseDetection();
    }
  }, [isActive]);

  const checkCameraPermission = async () => {
    try {
      const cameraPermission = await Camera.getCameraPermissionStatus();
      const microphonePermission = await Camera.getMicrophonePermissionStatus();

      if (cameraPermission !== 'authorized') {
        const newCameraPermission = await Camera.requestCameraPermission();
        if (newCameraPermission !== 'authorized') {
          Alert.alert(
            'Camera Permission Required',
            'PhysioFit needs camera access to analyze your movements.',
            [
              {text: 'Cancel', onPress: () => navigation.goBack()},
              {text: 'Settings', onPress: () => {}},
            ]
          );
          return;
        }
      }

      setHasPermission(true);
    } catch (error) {
      console.error('Camera permission error:', error);
      Alert.alert('Error', 'Failed to check camera permissions');
    }
  };

  const startPoseDetection = async () => {
    try {
      await poseAnalyzer.current.initialize();
    } catch (error) {
      console.error('Pose detection initialization error:', error);
      Alert.alert('Error', 'Failed to initialize AI analysis');
    }
  };

  const onFrameProcessor = (frame) => {
    'worklet';
    
    try {
      // Process frame for pose detection
      const poses = poseAnalyzer.current.detectPose(frame);
      
      if (poses && poses.length > 0) {
        const pose = poses[0];
        
        // Analyze exercise form
        const analysis = poseAnalyzer.current.analyzeExercise(pose, exercise);
        
        // Update state on main thread
        runOnJS(updatePoseData)(pose, analysis);
      }
    } catch (error) {
      console.error('Frame processing error:', error);
    }
  };

  const updatePoseData = (pose, analysis) => {
    setPoseData(pose);
    
    if (analysis) {
      setFeedback(analysis.feedback);
      setExerciseProgress(prev => ({
        ...prev,
        accuracy: analysis.accuracy,
        currentRep: analysis.repCount,
      }));
    }
  };

  const toggleCamera = () => {
    setCameraType(prev => prev === 'front' ? 'back' : 'front');
  };

  const startRecording = async () => {
    if (!cameraRef.current) return;

    try {
      setIsRecording(true);
      
      const video = await cameraRef.current.startRecording({
        quality: 'hd',
        onRecordingFinished: (video) => {
          console.log('Recording finished:', video.path);
          setIsRecording(false);
        },
        onRecordingError: (error) => {
          console.error('Recording error:', error);
          setIsRecording(false);
        },
      });
    } catch (error) {
      console.error('Start recording error:', error);
      setIsRecording(false);
    }
  };

  const stopRecording = async () => {
    if (!cameraRef.current || !isRecording) return;

    try {
      await cameraRef.current.stopRecording();
    } catch (error) {
      console.error('Stop recording error:', error);
    }
  };

  const handleClose = () => {
    setIsActive(false);
    navigation.goBack();
  };

  if (!hasPermission) {
    return (
      <View style={styles.permissionContainer}>
        <LottieView
          source={require('../../assets/animations/camera-permission.json')}
          autoPlay
          loop
          style={styles.permissionAnimation}
        />
        <Text style={styles.permissionTitle}>Camera Access Required</Text>
        <Text style={styles.permissionText}>
          PhysioFit needs camera access to analyze your movements and provide real-time feedback.
        </Text>
        <TouchableOpacity onPress={checkCameraPermission} style={styles.permissionButton}>
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!device) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Camera not available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      
      {/* Camera View */}
      <Camera
        ref={cameraRef}
        style={styles.camera}
        device={device}
        isActive={isActive}
        frameProcessor={onFrameProcessor}
        frameProcessorFps={30}
      />

      {/* Pose Overlay */}
      {poseData && (
        <PoseOverlay
          pose={poseData}
          feedback={feedback}
          style={styles.poseOverlay}
        />
      )}

      {/* Top Controls */}
      <SafeAreaView style={styles.topControls}>
        <TouchableOpacity onPress={handleClose} style={styles.controlButton}>
          <Icon name="close" size={24} color={colors.onPrimary} />
        </TouchableOpacity>
        
        <View style={styles.exerciseInfo}>
          <Text style={styles.exerciseTitle}>
            {exercise?.name || 'AI Analysis'}
          </Text>
          <Text style={styles.exerciseSubtitle}>
            Follow the guidance for proper form
          </Text>
        </View>

        <TouchableOpacity onPress={toggleCamera} style={styles.controlButton}>
          <Icon name="flip-camera-ios" size={24} color={colors.onPrimary} />
        </TouchableOpacity>
      </SafeAreaView>

      {/* Exercise Progress */}
      <View style={styles.progressContainer}>
        <Card style={styles.progressCard}>
          <View style={styles.progressContent}>
            <View style={styles.progressItem}>
              <Text style={styles.progressValue}>
                {exerciseProgress.currentRep}/{exerciseProgress.targetReps}
              </Text>
              <Text style={styles.progressLabel}>Reps</Text>
            </View>
            <View style={styles.progressItem}>
              <Text style={[
                styles.progressValue,
                {color: exerciseProgress.accuracy >= 80 ? colors.success : 
                        exerciseProgress.accuracy >= 60 ? colors.warning : colors.error}
              ]}>
                {Math.round(exerciseProgress.accuracy)}%
              </Text>
              <Text style={styles.progressLabel}>Accuracy</Text>
            </View>
            <View style={styles.progressItem}>
              <Text style={styles.progressValue}>
                {Math.floor(exerciseProgress.duration / 60)}:{String(exerciseProgress.duration % 60).padStart(2, '0')}
              </Text>
              <Text style={styles.progressLabel}>Time</Text>
            </View>
          </View>
        </Card>
      </View>

      {/* Feedback Display */}
      {feedback && (
        <ExerciseFeedback
          feedback={feedback}
          style={styles.feedbackContainer}
        />
      )}

      {/* Bottom Controls */}
      <View style={styles.bottomControls}>
        <TouchableOpacity
          onPress={isRecording ? stopRecording : startRecording}
          style={[
            styles.recordButton,
            {backgroundColor: isRecording ? colors.error : colors.primary}
          ]}>
          <Icon
            name={isRecording ? 'stop' : 'fiber-manual-record'}
            size={32}
            color={colors.onPrimary}
          />
        </TouchableOpacity>
      </View>

      {/* Recording Indicator */}
      {isRecording && (
        <View style={styles.recordingIndicator}>
          <View style={styles.recordingDot} />
          <Text style={styles.recordingText}>Recording</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.onSurface,
  },
  camera: {
    flex: 1,
  },
  poseOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  topControls: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  controlButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseInfo: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: spacing.md,
  },
  exerciseTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onPrimary,
    textAlign: 'center',
  },
  exerciseSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.onPrimary,
    opacity: 0.9,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  progressContainer: {
    position: 'absolute',
    top: 120,
    left: spacing.lg,
    right: spacing.lg,
  },
  progressCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: borderRadius.md,
  },
  progressContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  progressItem: {
    alignItems: 'center',
  },
  progressValue: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
  },
  progressLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  feedbackContainer: {
    position: 'absolute',
    bottom: 120,
    left: spacing.lg,
    right: spacing.lg,
  },
  bottomControls: {
    position: 'absolute',
    bottom: spacing.xl,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  recordButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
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
  recordingIndicator: {
    position: 'absolute',
    top: 80,
    left: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(244, 67, 54, 0.9)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.onPrimary,
    marginRight: spacing.sm,
  },
  recordingText: {
    fontSize: typography.fontSize.sm,
    color: colors.onPrimary,
    fontWeight: '600',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    backgroundColor: colors.background,
  },
  permissionAnimation: {
    width: 200,
    height: 200,
    marginBottom: spacing.xl,
  },
  permissionTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: 'bold',
    color: colors.onSurface,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  permissionText: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: typography.lineHeight.md,
    marginBottom: spacing.xl,
  },
  permissionButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
  },
  permissionButtonText: {
    fontSize: typography.fontSize.md,
    fontWeight: 'bold',
    color: colors.onPrimary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  errorText: {
    fontSize: typography.fontSize.lg,
    color: colors.error,
    textAlign: 'center',
  },
});

export default CameraScreen;
