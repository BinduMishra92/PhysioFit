/**
 * PhysioFit - Pose Overlay Component
 * Renders pose landmarks and feedback over camera view
 */

import React from 'react';
import {View, StyleSheet} from 'react-native';
import Svg, {Circle, Line, Text as SvgText} from 'react-native-svg';
import {colors} from '../theme/theme';

const PoseOverlay = ({pose, feedback, style}) => {
  if (!pose || !pose.landmarks) {
    return null;
  }

  const {landmarks} = pose;
  const viewBox = "0 0 1 1"; // Normalized coordinates

  // Define pose connections for skeleton visualization
  const poseConnections = [
    // Face
    [0, 1], [1, 2], [2, 3], [3, 7], // nose to left ear
    [0, 4], [4, 5], [5, 6], [6, 8], // nose to right ear
    
    // Torso
    [11, 12], // shoulders
    [11, 23], [12, 24], // shoulders to hips
    [23, 24], // hips
    
    // Left arm
    [11, 13], [13, 15], [15, 17], [15, 19], [15, 21],
    
    // Right arm
    [12, 14], [14, 16], [16, 18], [16, 20], [16, 22],
    
    // Left leg
    [23, 25], [25, 27], [27, 29], [27, 31],
    
    // Right leg
    [24, 26], [26, 28], [28, 30], [28, 32]
  ];

  const getLandmarkColor = (index, feedback) => {
    if (!feedback || !feedback.keyLandmarks) {
      return colors.accent;
    }

    // Color landmarks based on feedback
    const landmarkNames = Object.keys(feedback.keyLandmarks);
    const isKeyLandmark = landmarkNames.some(name => {
      const landmarkIndex = getLandmarkIndex(name);
      return landmarkIndex === index;
    });

    if (isKeyLandmark) {
      if (feedback.accuracy >= 80) return colors.success;
      if (feedback.accuracy >= 60) return colors.warning;
      return colors.error;
    }

    return colors.neutral;
  };

  const getLandmarkIndex = (name) => {
    const landmarkMap = {
      'nose': 0, 'left_eye_inner': 1, 'left_eye': 2, 'left_eye_outer': 3,
      'right_eye_inner': 4, 'right_eye': 5, 'right_eye_outer': 6,
      'left_ear': 7, 'right_ear': 8, 'mouth_left': 9, 'mouth_right': 10,
      'left_shoulder': 11, 'right_shoulder': 12, 'left_elbow': 13, 'right_elbow': 14,
      'left_wrist': 15, 'right_wrist': 16, 'left_pinky': 17, 'right_pinky': 18,
      'left_index': 19, 'right_index': 20, 'left_thumb': 21, 'right_thumb': 22,
      'left_hip': 23, 'right_hip': 24, 'left_knee': 25, 'right_knee': 26,
      'left_ankle': 27, 'right_ankle': 28, 'left_heel': 29, 'right_heel': 30,
      'left_foot_index': 31, 'right_foot_index': 32
    };
    return landmarkMap[name];
  };

  const renderLandmarks = () => {
    return landmarks.map((landmark, index) => {
      if (landmark.visibility < 0.5) return null;

      const color = getLandmarkColor(index, feedback);
      const radius = feedback && feedback.keyLandmarks && 
                   Object.values(feedback.keyLandmarks).some(kl => 
                     Math.abs(kl.x - landmark.x) < 0.01 && Math.abs(kl.y - landmark.y) < 0.01
                   ) ? 0.008 : 0.005;

      return (
        <Circle
          key={index}
          cx={landmark.x}
          cy={landmark.y}
          r={radius}
          fill={color}
          stroke={colors.onPrimary}
          strokeWidth="0.001"
        />
      );
    });
  };

  const renderConnections = () => {
    return poseConnections.map((connection, index) => {
      const [startIdx, endIdx] = connection;
      const startLandmark = landmarks[startIdx];
      const endLandmark = landmarks[endIdx];

      if (!startLandmark || !endLandmark || 
          startLandmark.visibility < 0.5 || endLandmark.visibility < 0.5) {
        return null;
      }

      return (
        <Line
          key={index}
          x1={startLandmark.x}
          y1={startLandmark.y}
          x2={endLandmark.x}
          y2={endLandmark.y}
          stroke={colors.accent}
          strokeWidth="0.002"
          opacity={0.7}
        />
      );
    });
  };

  const renderAngleIndicators = () => {
    if (!feedback || !feedback.angle) return null;

    // Render angle indicators for specific exercises
    const shoulderMidpoint = {
      x: (landmarks[11]?.x + landmarks[12]?.x) / 2,
      y: (landmarks[11]?.y + landmarks[12]?.y) / 2
    };

    return (
      <SvgText
        x={shoulderMidpoint.x}
        y={shoulderMidpoint.y - 0.05}
        fontSize="0.03"
        fill={colors.onPrimary}
        textAnchor="middle">
        {`${feedback.angle}°`}
      </SvgText>
    );
  };

  return (
    <View style={[styles.container, style]}>
      <Svg style={styles.svg} viewBox={viewBox}>
        {/* Render pose connections */}
        {renderConnections()}
        
        {/* Render landmarks */}
        {renderLandmarks()}
        
        {/* Render angle indicators */}
        {renderAngleIndicators()}
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  svg: {
    flex: 1,
  },
});

export default PoseOverlay;
