/**
 * PhysioFit - Exercise Library Screen
 * Browse and select exercises from the comprehensive library
 */

import React, {useState, useEffect, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
  RefreshControl,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Card, Chip, SearchBar} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';

import {AuthContext} from '../../context/AuthContext';
import {colors, typography, spacing, borderRadius, shadows} from '../../theme/theme';

const ExerciseLibraryScreen = ({navigation}) => {
  const {userProfile} = useContext(AuthContext);
  const [exercises, setExercises] = useState([]);
  const [filteredExercises, setFilteredExercises] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const categories = [
    {id: 'all', name: 'All', icon: 'apps'},
    {id: 'neck', name: 'Neck', icon: 'accessibility'},
    {id: 'shoulder', name: 'Shoulder', icon: 'fitness-center'},
    {id: 'back', name: 'Back', icon: 'straighten'},
    {id: 'core', name: 'Core', icon: 'center-focus-strong'},
    {id: 'posture', name: 'Posture', icon: 'person-pin'},
  ];

  const difficulties = [
    {id: 'all', name: 'All Levels'},
    {id: 'beginner', name: 'Beginner'},
    {id: 'intermediate', name: 'Intermediate'},
    {id: 'advanced', name: 'Advanced'},
  ];

  useEffect(() => {
    loadExercises();
  }, []);

  useEffect(() => {
    filterExercises();
  }, [exercises, searchQuery, selectedCategory, selectedDifficulty]);

  const loadExercises = async () => {
    try {
      setLoading(true);
      // Simulate API call - in real app, this would fetch from Firebase
      const mockExercises = [
        {
          id: 'neck_stretch',
          name: 'Neck Lateral Stretch',
          category: 'neck',
          difficulty: 'beginner',
          duration: 10,
          reps: 5,
          description: 'Gentle lateral neck stretches to relieve tension and improve flexibility.',
          benefits: ['Reduces neck tension', 'Improves flexibility', 'Relieves headaches'],
          instructions: [
            'Sit or stand with your spine straight',
            'Slowly tilt your head to the right',
            'Hold for 15-30 seconds',
            'Return to center and repeat on the left side'
          ],
          videoUrl: 'https://example.com/neck-stretch.mp4',
          thumbnailUrl: 'https://example.com/neck-stretch-thumb.jpg',
          equipment: 'None',
          targetMuscles: ['Upper trapezius', 'Levator scapulae', 'Scalenes'],
          precautions: ['Avoid sudden movements', 'Stop if you feel pain'],
          rating: 4.5,
          completionCount: 1250,
        },
        {
          id: 'shoulder_rolls',
          name: 'Shoulder Rolls',
          category: 'shoulder',
          difficulty: 'beginner',
          duration: 8,
          reps: 10,
          description: 'Circular shoulder movements to improve mobility and reduce stiffness.',
          benefits: ['Improves shoulder mobility', 'Reduces stiffness', 'Enhances circulation'],
          instructions: [
            'Stand with feet shoulder-width apart',
            'Roll shoulders forward in large circles',
            'Complete 10 forward rolls',
            'Reverse direction for 10 backward rolls'
          ],
          videoUrl: 'https://example.com/shoulder-rolls.mp4',
          thumbnailUrl: 'https://example.com/shoulder-rolls-thumb.jpg',
          equipment: 'None',
          targetMuscles: ['Deltoids', 'Trapezius', 'Rhomboids'],
          precautions: ['Keep movements controlled', 'Avoid forcing the range'],
          rating: 4.3,
          completionCount: 980,
        },
        {
          id: 'back_extension',
          name: 'Gentle Back Extension',
          category: 'back',
          difficulty: 'intermediate',
          duration: 12,
          reps: 8,
          description: 'Controlled back extensions to strengthen posterior chain and improve posture.',
          benefits: ['Strengthens back muscles', 'Improves posture', 'Reduces back pain'],
          instructions: [
            'Lie face down on a mat',
            'Place hands behind your head',
            'Slowly lift your chest off the ground',
            'Hold for 2-3 seconds and lower slowly'
          ],
          videoUrl: 'https://example.com/back-extension.mp4',
          thumbnailUrl: 'https://example.com/back-extension-thumb.jpg',
          equipment: 'Exercise mat',
          targetMuscles: ['Erector spinae', 'Multifidus', 'Gluteus maximus'],
          precautions: ['Avoid excessive arching', 'Stop if lower back pain occurs'],
          rating: 4.7,
          completionCount: 756,
        },
        {
          id: 'arm_raises',
          name: 'Lateral Arm Raises',
          category: 'shoulder',
          difficulty: 'beginner',
          duration: 15,
          reps: 15,
          description: 'Arm elevation exercises to strengthen shoulders and improve range of motion.',
          benefits: ['Strengthens shoulders', 'Improves range of motion', 'Enhances stability'],
          instructions: [
            'Stand with arms at your sides',
            'Slowly raise both arms to shoulder height',
            'Hold for 1-2 seconds',
            'Lower arms slowly to starting position'
          ],
          videoUrl: 'https://example.com/arm-raises.mp4',
          thumbnailUrl: 'https://example.com/arm-raises-thumb.jpg',
          equipment: 'Light weights (optional)',
          targetMuscles: ['Deltoids', 'Supraspinatus', 'Trapezius'],
          precautions: ['Use light weights only', 'Avoid raising above shoulder level'],
          rating: 4.4,
          completionCount: 1100,
        },
        {
          id: 'posture_correction',
          name: 'Wall Posture Exercise',
          category: 'posture',
          difficulty: 'beginner',
          duration: 5,
          reps: 1,
          description: 'Wall-assisted exercise to improve postural awareness and alignment.',
          benefits: ['Improves posture', 'Increases awareness', 'Strengthens core'],
          instructions: [
            'Stand with your back against a wall',
            'Keep head, shoulders, and buttocks touching the wall',
            'Hold position for 30 seconds to 2 minutes',
            'Focus on maintaining neutral spine'
          ],
          videoUrl: 'https://example.com/posture-wall.mp4',
          thumbnailUrl: 'https://example.com/posture-wall-thumb.jpg',
          equipment: 'Wall',
          targetMuscles: ['Deep neck flexors', 'Core muscles', 'Posterior deltoids'],
          precautions: ['Don\'t force the position', 'Breathe normally'],
          rating: 4.6,
          completionCount: 890,
        },
      ];

      setExercises(mockExercises);
    } catch (error) {
      console.error('Error loading exercises:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterExercises = () => {
    let filtered = exercises;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(exercise =>
        exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exercise.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exercise.targetMuscles.some(muscle => 
          muscle.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(exercise => exercise.category === selectedCategory);
    }

    // Filter by difficulty
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(exercise => exercise.difficulty === selectedDifficulty);
    }

    setFilteredExercises(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadExercises();
    setRefreshing(false);
  };

  const handleExercisePress = (exercise) => {
    navigation.navigate('ExerciseDetail', {exercise});
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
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

  const renderCategoryChip = (category) => (
    <TouchableOpacity
      key={category.id}
      onPress={() => setSelectedCategory(category.id)}
      style={styles.categoryChipContainer}>
      <Chip
        selected={selectedCategory === category.id}
        onPress={() => setSelectedCategory(category.id)}
        style={[
          styles.categoryChip,
          selectedCategory === category.id && styles.selectedCategoryChip
        ]}
        textStyle={[
          styles.categoryChipText,
          selectedCategory === category.id && styles.selectedCategoryChipText
        ]}
        icon={category.icon}>
        {category.name}
      </Chip>
    </TouchableOpacity>
  );

  const renderExerciseCard = ({item: exercise}) => (
    <TouchableOpacity
      onPress={() => handleExercisePress(exercise)}
      style={styles.exerciseCardContainer}>
      <Card style={styles.exerciseCard}>
        <View style={styles.exerciseCardContent}>
          {/* Exercise Thumbnail */}
          <View style={styles.thumbnailContainer}>
            <Image
              source={{uri: exercise.thumbnailUrl}}
              style={styles.thumbnail}
              defaultSource={require('../../assets/images/exercise-placeholder.png')}
            />
            <View style={styles.difficultyBadge}>
              <Text style={styles.difficultyText}>
                {exercise.difficulty.toUpperCase()}
              </Text>
            </View>
          </View>

          {/* Exercise Info */}
          <View style={styles.exerciseInfo}>
            <Text style={styles.exerciseName}>{exercise.name}</Text>
            <Text style={styles.exerciseDescription} numberOfLines={2}>
              {exercise.description}
            </Text>

            <View style={styles.exerciseStats}>
              <View style={styles.statItem}>
                <Icon name="schedule" size={16} color={colors.onSurfaceVariant} />
                <Text style={styles.statText}>{exercise.duration} min</Text>
              </View>
              <View style={styles.statItem}>
                <Icon name="repeat" size={16} color={colors.onSurfaceVariant} />
                <Text style={styles.statText}>{exercise.reps} reps</Text>
              </View>
              <View style={styles.statItem}>
                <Icon name="star" size={16} color={colors.warning} />
                <Text style={styles.statText}>{exercise.rating}</Text>
              </View>
            </View>

            <View style={styles.exerciseFooter}>
              <View style={styles.targetMuscles}>
                {exercise.targetMuscles.slice(0, 2).map((muscle, index) => (
                  <Chip
                    key={index}
                    style={styles.muscleChip}
                    textStyle={styles.muscleChipText}>
                    {muscle}
                  </Chip>
                ))}
                {exercise.targetMuscles.length > 2 && (
                  <Text style={styles.moreText}>
                    +{exercise.targetMuscles.length - 2} more
                  </Text>
                )}
              </View>
              <TouchableOpacity style={styles.startButton}>
                <LinearGradient
                  colors={[colors.primary, colors.primaryLight]}
                  style={styles.startButtonGradient}>
                  <Icon name="play-arrow" size={20} color={colors.onPrimary} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LottieView
          source={require('../../assets/animations/loading.json')}
          autoPlay
          loop
          style={styles.loadingAnimation}
        />
        <Text style={styles.loadingText}>Loading exercises...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Exercise Library</Text>
        <Text style={styles.headerSubtitle}>
          {filteredExercises.length} exercises available
        </Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <SearchBar
          placeholder="Search exercises, muscles, or conditions..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          inputStyle={styles.searchInput}
          iconColor={colors.onSurfaceVariant}
        />
      </View>

      {/* Category Filters */}
      <View style={styles.filtersContainer}>
        <Text style={styles.filterLabel}>Categories</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}>
          {categories.map(renderCategoryChip)}
        </ScrollView>
      </View>

      {/* Difficulty Filter */}
      <View style={styles.difficultyContainer}>
        <Text style={styles.filterLabel}>Difficulty</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.difficultyScroll}>
          {difficulties.map((difficulty) => (
            <TouchableOpacity
              key={difficulty.id}
              onPress={() => setSelectedDifficulty(difficulty.id)}
              style={[
                styles.difficultyButton,
                selectedDifficulty === difficulty.id && styles.selectedDifficultyButton
              ]}>
              <Text style={[
                styles.difficultyButtonText,
                selectedDifficulty === difficulty.id && styles.selectedDifficultyButtonText
              ]}>
                {difficulty.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Exercise List */}
      <FlatList
        data={filteredExercises}
        renderItem={renderExerciseCard}
        keyExtractor={(item) => item.id}
        style={styles.exerciseList}
        contentContainerStyle={styles.exerciseListContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <LottieView
              source={require('../../assets/animations/empty-search.json')}
              autoPlay
              loop
              style={styles.emptyAnimation}
            />
            <Text style={styles.emptyTitle}>No exercises found</Text>
            <Text style={styles.emptyText}>
              Try adjusting your search or filter criteria
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: 'bold',
    color: colors.onSurface,
  },
  headerSubtitle: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  searchContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  searchBar: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    ...shadows.sm,
  },
  searchInput: {
    fontSize: typography.fontSize.md,
  },
  filtersContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  filterLabel: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onSurface,
    marginBottom: spacing.sm,
  },
  categoryScroll: {
    flexDirection: 'row',
  },
  categoryChipContainer: {
    marginRight: spacing.sm,
  },
  categoryChip: {
    backgroundColor: colors.surface,
  },
  selectedCategoryChip: {
    backgroundColor: colors.primary,
  },
  categoryChipText: {
    color: colors.onSurface,
  },
  selectedCategoryChipText: {
    color: colors.onPrimary,
  },
  difficultyContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  difficultyScroll: {
    flexDirection: 'row',
  },
  difficultyButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.onSurfaceVariant,
  },
  selectedDifficultyButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  difficultyButtonText: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurface,
    fontWeight: '600',
  },
  selectedDifficultyButtonText: {
    color: colors.onPrimary,
  },
  exerciseList: {
    flex: 1,
  },
  exerciseListContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  exerciseCardContainer: {
    marginBottom: spacing.md,
  },
  exerciseCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    ...shadows.md,
  },
  exerciseCardContent: {
    flexDirection: 'row',
    padding: spacing.md,
  },
  thumbnailContainer: {
    position: 'relative',
    marginRight: spacing.md,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceVariant,
  },
  difficultyBadge: {
    position: 'absolute',
    top: -spacing.xs,
    right: -spacing.xs,
    backgroundColor: colors.secondary,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.onSecondary,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: typography.fontSize.md,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  exerciseDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    lineHeight: typography.lineHeight.sm,
    marginBottom: spacing.sm,
  },
  exerciseStats: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  statText: {
    fontSize: typography.fontSize.xs,
    color: colors.onSurfaceVariant,
    marginLeft: spacing.xs,
  },
  exerciseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  targetMuscles: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  muscleChip: {
    backgroundColor: colors.surfaceVariant,
    marginRight: spacing.xs,
    height: 24,
  },
  muscleChipText: {
    fontSize: 10,
    color: colors.onSurfaceVariant,
  },
  moreText: {
    fontSize: typography.fontSize.xs,
    color: colors.onSurfaceVariant,
    fontStyle: 'italic',
  },
  startButton: {
    borderRadius: borderRadius.round,
    overflow: 'hidden',
  },
  startButtonGradient: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  loadingAnimation: {
    width: 120,
    height: 120,
  },
  loadingText: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
    marginTop: spacing.md,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyAnimation: {
    width: 150,
    height: 150,
  },
  emptyTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginTop: spacing.md,
  },
  emptyText: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});

export default ExerciseLibraryScreen;
