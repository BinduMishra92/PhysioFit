/**
 * PhysioFit - Pose Analyzer
 * AI-powered pose detection and exercise analysis using MediaPipe
 */

import {Pose} from '@mediapipe/pose';
import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-react-native';

class PoseAnalyzer {
  constructor() {
    this.pose = null;
    this.isInitialized = false;
    this.exerciseTemplates = new Map();
    this.currentExercise = null;
    this.repCounter = 0;
    this.lastPoseState = null;
    
    // Initialize exercise templates
    this.initializeExerciseTemplates();
  }

  async initialize() {
    try {
      // Initialize TensorFlow.js
      await tf.ready();
      
      // Initialize MediaPipe Pose
      this.pose = new Pose({
        locateFile: (file) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
        }
      });

      this.pose.setOptions({
        modelComplexity: 1,
        smoothLandmarks: true,
        enableSegmentation: false,
        smoothSegmentation: false,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
      });

      this.pose.onResults(this.onResults.bind(this));
      
      this.isInitialized = true;
      console.log('PoseAnalyzer initialized successfully');
    } catch (error) {
      console.error('PoseAnalyzer initialization error:', error);
      throw error;
    }
  }

  initializeExerciseTemplates() {
    // Define exercise templates with key pose landmarks and movement patterns
    this.exerciseTemplates.set('neck_stretch', {
      name: 'Neck Stretch',
      keyLandmarks: ['nose', 'left_ear', 'right_ear', 'left_shoulder', 'right_shoulder'],
      movementPattern: 'lateral_flexion',
      targetAngle: { min: 15, max: 45 },
      holdTime: 3000, // 3 seconds
      feedback: {
        correct: 'Great! Hold this position',
        tooFar: 'Gentle stretch - don\'t overdo it',
        notEnough: 'Stretch a bit more to feel the tension',
        wrongDirection: 'Move your head to the side, not forward'
      }
    });

    this.exerciseTemplates.set('shoulder_rolls', {
      name: 'Shoulder Rolls',
      keyLandmarks: ['left_shoulder', 'right_shoulder', 'left_elbow', 'right_elbow'],
      movementPattern: 'circular',
      targetReps: 10,
      speed: { min: 1000, max: 3000 }, // 1-3 seconds per roll
      feedback: {
        correct: 'Perfect circular motion!',
        tooFast: 'Slow down for better muscle engagement',
        tooSlow: 'Keep the movement flowing',
        incomplete: 'Complete the full circle'
      }
    });

    this.exerciseTemplates.set('back_extension', {
      name: 'Back Extension',
      keyLandmarks: ['nose', 'left_shoulder', 'right_shoulder', 'left_hip', 'right_hip'],
      movementPattern: 'extension',
      targetAngle: { min: 10, max: 30 },
      holdTime: 2000, // 2 seconds
      feedback: {
        correct: 'Excellent back extension!',
        tooFar: 'Don\'t arch too much - protect your spine',
        notEnough: 'Extend a bit more to engage your back muscles',
        wrongPlane: 'Keep the movement in the sagittal plane'
      }
    });

    this.exerciseTemplates.set('arm_raises', {
      name: 'Arm Raises',
      keyLandmarks: ['left_shoulder', 'right_shoulder', 'left_elbow', 'right_elbow', 'left_wrist', 'right_wrist'],
      movementPattern: 'elevation',
      targetAngle: { min: 80, max: 180 },
      targetReps: 15,
      feedback: {
        correct: 'Great arm elevation!',
        asymmetric: 'Keep both arms at the same height',
        tooLow: 'Raise your arms higher',
        tooFast: 'Control the movement - slow and steady'
      }
    });
  }

  onResults(results) {
    if (results.poseLandmarks && this.currentExercise) {
      const analysis = this.analyzeExercise(results.poseLandmarks, this.currentExercise);
      // Emit results to the camera screen
      if (this.onAnalysisCallback) {
        this.onAnalysisCallback(analysis);
      }
    }
  }

  detectPose(frame) {
    if (!this.isInitialized || !this.pose) {
      return null;
    }

    try {
      // Convert frame to ImageData format for MediaPipe
      const imageData = this.frameToImageData(frame);
      this.pose.send({image: imageData});
      
      // Return will be handled by onResults callback
      return null;
    } catch (error) {
      console.error('Pose detection error:', error);
      return null;
    }
  }

  frameToImageData(frame) {
    // Convert React Native Vision Camera frame to ImageData
    // This is a simplified implementation - actual implementation would depend on frame format
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = frame.width;
    canvas.height = frame.height;
    
    // Draw frame data to canvas (implementation depends on frame format)
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    return imageData;
  }

  analyzeExercise(landmarks, exercise) {
    if (!landmarks || !exercise) {
      return null;
    }

    const template = this.exerciseTemplates.get(exercise.id);
    if (!template) {
      return {
        accuracy: 0,
        feedback: {
          type: 'error',
          message: 'Exercise template not found'
        },
        repCount: this.repCounter
      };
    }

    // Analyze based on exercise type
    switch (template.movementPattern) {
      case 'lateral_flexion':
        return this.analyzeLateralFlexion(landmarks, template);
      case 'circular':
        return this.analyzeCircularMovement(landmarks, template);
      case 'extension':
        return this.analyzeExtension(landmarks, template);
      case 'elevation':
        return this.analyzeElevation(landmarks, template);
      default:
        return this.analyzeGeneral(landmarks, template);
    }
  }

  analyzeLateralFlexion(landmarks, template) {
    // Calculate neck lateral flexion angle
    const nose = landmarks[0];
    const leftEar = landmarks[7];
    const rightEar = landmarks[8];
    const leftShoulder = landmarks[11];
    const rightShoulder = landmarks[12];

    // Calculate head tilt angle
    const headVector = {
      x: rightEar.x - leftEar.x,
      y: rightEar.y - leftEar.y
    };
    
    const shoulderVector = {
      x: rightShoulder.x - leftShoulder.x,
      y: rightShoulder.y - leftShoulder.y
    };

    const angle = this.calculateAngleBetweenVectors(headVector, shoulderVector);
    const targetAngle = template.targetAngle;
    
    let feedback = {
      type: 'info',
      message: template.feedback.correct
    };
    
    let accuracy = 100;

    if (angle < targetAngle.min) {
      feedback.message = template.feedback.notEnough;
      accuracy = (angle / targetAngle.min) * 80;
    } else if (angle > targetAngle.max) {
      feedback.message = template.feedback.tooFar;
      accuracy = Math.max(60, 100 - ((angle - targetAngle.max) / targetAngle.max) * 40);
    }

    return {
      accuracy: Math.round(accuracy),
      feedback,
      repCount: this.repCounter,
      angle: Math.round(angle),
      landmarks: this.extractKeyLandmarks(landmarks, template.keyLandmarks)
    };
  }

  analyzeCircularMovement(landmarks, template) {
    const leftShoulder = landmarks[11];
    const rightShoulder = landmarks[12];
    
    // Track shoulder movement pattern for circular motion
    const currentPosition = {
      left: {x: leftShoulder.x, y: leftShoulder.y},
      right: {x: rightShoulder.x, y: rightShoulder.y}
    };

    // Detect rep completion based on circular pattern
    if (this.detectCircularRep(currentPosition)) {
      this.repCounter++;
    }

    const accuracy = this.calculateCircularAccuracy(currentPosition, template);
    
    let feedback = {
      type: 'info',
      message: template.feedback.correct
    };

    if (accuracy < 70) {
      feedback.message = template.feedback.incomplete;
    }

    return {
      accuracy: Math.round(accuracy),
      feedback,
      repCount: this.repCounter,
      landmarks: this.extractKeyLandmarks(landmarks, template.keyLandmarks)
    };
  }

  analyzeExtension(landmarks, template) {
    // Calculate spine extension angle
    const nose = landmarks[0];
    const leftShoulder = landmarks[11];
    const rightShoulder = landmarks[12];
    const leftHip = landmarks[23];
    const rightHip = landmarks[24];

    const shoulderMidpoint = {
      x: (leftShoulder.x + rightShoulder.x) / 2,
      y: (leftShoulder.y + rightShoulder.y) / 2
    };

    const hipMidpoint = {
      x: (leftHip.x + rightHip.x) / 2,
      y: (leftHip.y + rightHip.y) / 2
    };

    // Calculate trunk angle
    const trunkVector = {
      x: shoulderMidpoint.x - hipMidpoint.x,
      y: shoulderMidpoint.y - hipMidpoint.y
    };

    const verticalVector = {x: 0, y: 1};
    const angle = this.calculateAngleBetweenVectors(trunkVector, verticalVector);
    
    const targetAngle = template.targetAngle;
    let accuracy = 100;
    let feedback = {
      type: 'info',
      message: template.feedback.correct
    };

    if (angle < targetAngle.min) {
      feedback.message = template.feedback.notEnough;
      accuracy = (angle / targetAngle.min) * 80;
    } else if (angle > targetAngle.max) {
      feedback.message = template.feedback.tooFar;
      accuracy = Math.max(60, 100 - ((angle - targetAngle.max) / targetAngle.max) * 40);
    }

    return {
      accuracy: Math.round(accuracy),
      feedback,
      repCount: this.repCounter,
      angle: Math.round(angle),
      landmarks: this.extractKeyLandmarks(landmarks, template.keyLandmarks)
    };
  }

  analyzeElevation(landmarks, template) {
    const leftShoulder = landmarks[11];
    const rightShoulder = landmarks[12];
    const leftElbow = landmarks[13];
    const rightElbow = landmarks[14];
    const leftWrist = landmarks[15];
    const rightWrist = landmarks[16];

    // Calculate arm elevation angles
    const leftArmAngle = this.calculateArmElevationAngle(leftShoulder, leftElbow, leftWrist);
    const rightArmAngle = this.calculateArmElevationAngle(rightShoulder, rightElbow, rightWrist);
    
    const avgAngle = (leftArmAngle + rightArmAngle) / 2;
    const asymmetry = Math.abs(leftArmAngle - rightArmAngle);
    
    const targetAngle = template.targetAngle;
    let accuracy = 100;
    let feedback = {
      type: 'info',
      message: template.feedback.correct
    };

    if (avgAngle < targetAngle.min) {
      feedback.message = template.feedback.tooLow;
      accuracy = (avgAngle / targetAngle.min) * 80;
    } else if (asymmetry > 20) {
      feedback.message = template.feedback.asymmetric;
      accuracy = Math.max(70, 100 - asymmetry * 2);
    }

    // Detect rep completion
    if (this.detectElevationRep(avgAngle, targetAngle)) {
      this.repCounter++;
    }

    return {
      accuracy: Math.round(accuracy),
      feedback,
      repCount: this.repCounter,
      leftAngle: Math.round(leftArmAngle),
      rightAngle: Math.round(rightArmAngle),
      landmarks: this.extractKeyLandmarks(landmarks, template.keyLandmarks)
    };
  }

  analyzeGeneral(landmarks, template) {
    // General analysis for exercises without specific patterns
    return {
      accuracy: 85,
      feedback: {
        type: 'info',
        message: 'Keep maintaining good form'
      },
      repCount: this.repCounter,
      landmarks: this.extractKeyLandmarks(landmarks, template.keyLandmarks)
    };
  }

  calculateAngleBetweenVectors(v1, v2) {
    const dot = v1.x * v2.x + v1.y * v2.y;
    const mag1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y);
    const mag2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y);
    
    const cosAngle = dot / (mag1 * mag2);
    return Math.acos(Math.max(-1, Math.min(1, cosAngle))) * (180 / Math.PI);
  }

  calculateArmElevationAngle(shoulder, elbow, wrist) {
    const armVector = {
      x: wrist.x - shoulder.x,
      y: wrist.y - shoulder.y
    };
    
    const horizontalVector = {x: 1, y: 0};
    return this.calculateAngleBetweenVectors(armVector, horizontalVector);
  }

  detectCircularRep(currentPosition) {
    // Simplified circular motion detection
    // In a real implementation, this would track the complete circular path
    if (!this.lastPoseState) {
      this.lastPoseState = currentPosition;
      return false;
    }

    // Check if shoulders have completed a circular motion
    const movement = {
      x: currentPosition.left.x - this.lastPoseState.left.x,
      y: currentPosition.left.y - this.lastPoseState.left.y
    };

    this.lastPoseState = currentPosition;
    
    // Simplified rep detection - would need more sophisticated tracking
    return Math.abs(movement.x) > 0.05 && Math.abs(movement.y) > 0.05;
  }

  detectElevationRep(currentAngle, targetAngle) {
    // Detect when arms go from low to high position
    if (!this.lastPoseState) {
      this.lastPoseState = {angle: currentAngle, direction: 'up'};
      return false;
    }

    const wasLow = this.lastPoseState.angle < targetAngle.min;
    const isHigh = currentAngle >= targetAngle.min;
    
    if (wasLow && isHigh && this.lastPoseState.direction === 'up') {
      this.lastPoseState = {angle: currentAngle, direction: 'down'};
      return true;
    }

    this.lastPoseState.angle = currentAngle;
    return false;
  }

  calculateCircularAccuracy(currentPosition, template) {
    // Simplified accuracy calculation for circular movements
    // In a real implementation, this would analyze the smoothness and completeness of the circle
    return 85; // Placeholder
  }

  extractKeyLandmarks(landmarks, keyLandmarkNames) {
    // Extract only the landmarks relevant to the current exercise
    const landmarkMap = {
      'nose': 0, 'left_eye': 1, 'right_eye': 2, 'left_ear': 7, 'right_ear': 8,
      'left_shoulder': 11, 'right_shoulder': 12, 'left_elbow': 13, 'right_elbow': 14,
      'left_wrist': 15, 'right_wrist': 16, 'left_hip': 23, 'right_hip': 24
    };

    const keyLandmarks = {};
    keyLandmarkNames.forEach(name => {
      const index = landmarkMap[name];
      if (index !== undefined && landmarks[index]) {
        keyLandmarks[name] = landmarks[index];
      }
    });

    return keyLandmarks;
  }

  setCurrentExercise(exercise) {
    this.currentExercise = exercise;
    this.repCounter = 0;
    this.lastPoseState = null;
  }

  setAnalysisCallback(callback) {
    this.onAnalysisCallback = callback;
  }

  reset() {
    this.repCounter = 0;
    this.lastPoseState = null;
    this.currentExercise = null;
  }

  dispose() {
    if (this.pose) {
      this.pose.close();
    }
    this.isInitialized = false;
  }
}

export default PoseAnalyzer;
