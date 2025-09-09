/**
 * PhysioFit - Exercise Detail Screen
 * Detailed view of exercise with instructions and AI analysis option
 */

import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Card, Chip, Button} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import Video from 'react-native-video';

import {colors, typography, spacing, borderRadius, shadows} from '../../theme/theme';

const {width, height} = Dimensions.get('window');

const ExerciseDetailScreen = ({navigation, route}) => {
  const {exercise} = route.params;
  const [currentStep, setCurrentStep] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);

  useEffect(() => {
    navigation.setOptions({
      title: exercise.name,
      headerRight: () => (
        <TouchableOpacity
          onPress={handleFavorite}
          style={styles.headerButton}>
          <Icon name="favorite-border" size={24} color={colors.onPrimary} />
        </TouchableOpacity>
      ),
    });
  }, [navigation, exercise]);

  const handleFavorite = () => {
    // Add to favorites functionality
    Alert.alert('Added to Favorites', 'Exercise saved to your favorites list');
  };

  const handleStartExercise = () => {
    navigation.navigate('Camera', {exercise});
  };

  const handleWatchDemo = () => {
    setIsVideoPlaying(true);
  };

  const getDifficultyColor = () => {
    switch (exercise.difficulty) {
      case 'beginner':
        return colors.success;
      case 'intermediate':
        return colors.warning;
      case 'advanced':
        return colors.error;
      default:
        return colors.neutral;
    }
  };

  const renderInstructionStep = (instruction, index) => (
    <TouchableOpacity
      key={index}
      onPress={() => setCurrentStep(index)}
      style={[
        styles.instructionStep,
        currentStep === index && styles.activeInstructionStep
      ]}>
      <View style={[
        styles.stepNumber,
        currentStep === index && styles.activeStepNumber
      ]}>
        <Text style={[
          styles.stepNumberText,
          currentStep === index && styles.activeStepNumberText
        ]}>
          {index + 1}
        </Text>
      </View>
      <Text style={[
        styles.instructionText,
        currentStep === index && styles.activeInstructionText
      ]}>
        {instruction}
      </Text>
    </TouchableOpacity>
  );

  const renderBenefit = (benefit, index) => (
    <View key={index} style={styles.benefitItem}>
      <Icon name="check-circle" size={20} color={colors.success} />
      <Text style={styles.benefitText}>{benefit}</Text>
    </View>
  );

  const renderPrecaution = (precaution, index) => (
    <View key={index} style={styles.precautionItem}>
      <Icon name="warning" size={20} color={colors.warning} />
      <Text style={styles.precautionText}>{precaution}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        
        {/* Exercise Media */}
        <View style={styles.mediaContainer}>
          {isVideoPlaying ? (
            <Video
              source={{uri: exercise.videoUrl}}
              style={styles.video}
              controls={true}
              resizeMode="contain"
              onEnd={() => setIsVideoPlaying(false)}
            />
          ) : (
            <View style={styles.thumbnailContainer}>
              <Image
                source={{uri: exercise.thumbnailUrl}}
                style={styles.exerciseImage}
                defaultSource={require('../../assets/images/exercise-placeholder.png')}
              />
              <TouchableOpacity
                onPress={handleWatchDemo}
                style={styles.playButton}>
                <LinearGradient
                  colors={[colors.primary, colors.primaryLight]}
                  style={styles.playButtonGradient}>
                  <Icon name="play-arrow" size={32} color={colors.onPrimary} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Exercise Header */}
        <View style={styles.headerSection}>
          <View style={styles.titleRow}>
            <Text style={styles.exerciseTitle}>{exercise.name}</Text>
            <Chip
              style={[styles.difficultyChip, {backgroundColor: getDifficultyColor()}]}
              textStyle={styles.difficultyChipText}>
              {exercise.difficulty.toUpperCase()}
            </Chip>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Icon name="schedule" size={20} color={colors.primary} />
              <Text style={styles.statLabel}>Duration</Text>
              <Text style={styles.statValue}>{exercise.duration} min</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="repeat" size={20} color={colors.primary} />
              <Text style={styles.statLabel}>Reps</Text>
              <Text style={styles.statValue}>{exercise.reps}</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="fitness-center" size={20} color={colors.primary} />
              <Text style={styles.statLabel}>Equipment</Text>
              <Text style={styles.statValue}>{exercise.equipment}</Text>
            </View>
          </View>

          <View style={styles.ratingRow}>
            <View style={styles.rating}>
              <Icon name="star" size={20} color={colors.warning} />
              <Text style={styles.ratingText}>{exercise.rating}</Text>
            </View>
            <Text style={styles.completionText}>
              {exercise.completionCount} people completed this exercise
            </Text>
          </View>
        </View>

        {/* Description */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Icon name="description" size={24} color={colors.primary} />
            <Text style={styles.sectionTitle}>Description</Text>
          </View>
          <Text style={styles.description}>
            {showFullDescription ? exercise.description : 
             `${exercise.description.substring(0, 100)}...`}
          </Text>
          <TouchableOpacity onPress={() => setShowFullDescription(!showFullDescription)}>
            <Text style={styles.showMoreText}>
              {showFullDescription ? 'Show Less' : 'Show More'}
            </Text>
          </TouchableOpacity>
        </Card>

        {/* Instructions */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Icon name="list" size={24} color={colors.primary} />
            <Text style={styles.sectionTitle}>Step-by-Step Instructions</Text>
          </View>
          <View style={styles.instructionsContainer}>
            {exercise.instructions.map(renderInstructionStep)}
          </View>
        </Card>

        {/* Target Muscles */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Icon name="accessibility" size={24} color={colors.primary} />
            <Text style={styles.sectionTitle}>Target Muscles</Text>
          </View>
          <View style={styles.musclesContainer}>
            {exercise.targetMuscles.map((muscle, index) => (
              <Chip
                key={index}
                style={styles.muscleChip}
                textStyle={styles.muscleChipText}>
                {muscle}
              </Chip>
            ))}
          </View>
        </Card>

        {/* Benefits */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Icon name="favorite" size={24} color={colors.success} />
            <Text style={styles.sectionTitle}>Benefits</Text>
          </View>
          <View style={styles.benefitsContainer}>
            {exercise.benefits.map(renderBenefit)}
          </View>
        </Card>

        {/* Precautions */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Icon name="warning" size={24} color={colors.warning} />
            <Text style={styles.sectionTitle}>Precautions</Text>
          </View>
          <View style={styles.precautionsContainer}>
            {exercise.precautions.map(renderPrecaution)}
          </View>
        </Card>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Fixed Bottom Button */}
      <View style={styles.bottomButtonContainer}>
        <TouchableOpacity
          onPress={handleStartExercise}
          style={styles.startButton}>
          <LinearGradient
            colors={[colors.primary, colors.primaryLight]}
            style={styles.startButtonGradient}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}>
            <Icon name="camera-alt" size={24} color={colors.onPrimary} />
            <Text style={styles.startButtonText}>Start AI Analysis</Text>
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
  scrollView: {
    flex: 1,
  },
  headerButton: {
    marginRight: spacing.md,
  },
  mediaContainer: {
    height: 250,
    backgroundColor: colors.surfaceVariant,
  },
  thumbnailContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  playButton: {
    position: 'absolute',
    borderRadius: 40,
    overflow: 'hidden',
    ...shadows.lg,
  },
  playButtonGradient: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerSection: {
    padding: spacing.lg,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  exerciseTitle: {
    flex: 1,
    fontSize: typography.fontSize.xl,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginRight: spacing.md,
  },
  difficultyChip: {
    height: 28,
  },
  difficultyChipText: {
    fontSize: typography.fontSize.xs,
    fontWeight: 'bold',
    color: colors.onPrimary,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.md,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  statValue: {
    fontSize: typography.fontSize.md,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginTop: spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: typography.fontSize.md,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginLeft: spacing.xs,
  },
  completionText: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
  },
  sectionCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginLeft: spacing.sm,
  },
  description: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
    lineHeight: typography.lineHeight.md,
    marginBottom: spacing.sm,
  },
  showMoreText: {
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    fontWeight: '600',
  },
  instructionsContainer: {
    gap: spacing.sm,
  },
  instructionStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceVariant,
  },
  activeInstructionStep: {
    backgroundColor: colors.primary + '20',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.onSurfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  activeStepNumber: {
    backgroundColor: colors.primary,
  },
  stepNumberText: {
    fontSize: typography.fontSize.sm,
    fontWeight: 'bold',
    color: colors.onPrimary,
  },
  activeStepNumberText: {
    color: colors.onPrimary,
  },
  instructionText: {
    flex: 1,
    fontSize: typography.fontSize.md,
    color: colors.onSurface,
    lineHeight: typography.lineHeight.md,
  },
  activeInstructionText: {
    fontWeight: '600',
  },
  musclesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  muscleChip: {
    backgroundColor: colors.primary + '20',
    marginBottom: spacing.xs,
  },
  muscleChipText: {
    color: colors.primary,
    fontWeight: '600',
  },
  benefitsContainer: {
    gap: spacing.md,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  benefitText: {
    flex: 1,
    fontSize: typography.fontSize.md,
    color: colors.onSurface,
    marginLeft: spacing.md,
    lineHeight: typography.lineHeight.md,
  },
  precautionsContainer: {
    gap: spacing.md,
  },
  precautionItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  precautionText: {
    flex: 1,
    fontSize: typography.fontSize.md,
    color: colors.onSurface,
    marginLeft: spacing.md,
    lineHeight: typography.lineHeight.md,
  },
  bottomSpacing: {
    height: 100,
  },
  bottomButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceVariant,
  },
  startButton: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.md,
  },
  startButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  startButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onPrimary,
    marginLeft: spacing.sm,
  },
});

export default ExerciseDetailScreen;
