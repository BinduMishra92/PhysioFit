/**
 * PhysioFit - Home Screen
 * Main dashboard with personalized content and quick actions
 */

import React, {useState, useEffect, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  RefreshControl,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LottieView from 'lottie-react-native';
import {Card, ProgressBar, Avatar} from 'react-native-paper';

import {AuthContext} from '../context/AuthContext';
import {colors, typography, spacing, borderRadius, shadows} from '../theme/theme';

const {width} = Dimensions.get('window');

const HomeScreen = ({navigation}) => {
  const {user, userProfile} = useContext(AuthContext);
  const [refreshing, setRefreshing] = useState(false);
  const [todayProgress, setTodayProgress] = useState({
    exercisesCompleted: 3,
    totalExercises: 5,
    streakDays: 7,
    painLevel: 3,
  });

  const quickActions = [
    {
      id: 1,
      title: 'Start Exercise',
      subtitle: 'Begin your daily routine',
      icon: 'play-circle-filled',
      color: colors.primary,
      gradient: [colors.primary, colors.primaryLight],
      onPress: () => navigation.navigate('Exercises'),
    },
    {
      id: 2,
      title: 'AI Analysis',
      subtitle: 'Real-time feedback',
      icon: 'camera-alt',
      color: colors.secondary,
      gradient: [colors.secondary, colors.secondaryLight],
      onPress: () => navigation.navigate('Exercises', {screen: 'Camera'}),
    },
    {
      id: 3,
      title: 'Progress',
      subtitle: 'Track your journey',
      icon: 'trending-up',
      color: colors.accent,
      gradient: [colors.accent, colors.accentLight],
      onPress: () => navigation.navigate('Progress'),
    },
    {
      id: 4,
      title: 'Profile',
      subtitle: 'Manage settings',
      icon: 'person',
      color: colors.primary,
      gradient: [colors.primaryDark, colors.primary],
      onPress: () => navigation.navigate('Profile'),
    },
  ];

  const recentExercises = [
    {
      id: 1,
      name: 'Neck Stretches',
      duration: '10 min',
      accuracy: 92,
      completed: true,
      date: 'Today',
    },
    {
      id: 2,
      name: 'Shoulder Rolls',
      duration: '8 min',
      accuracy: 88,
      completed: true,
      date: 'Today',
    },
    {
      id: 3,
      name: 'Back Extensions',
      duration: '12 min',
      accuracy: 85,
      completed: true,
      date: 'Yesterday',
    },
  ];

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    // Load user's progress, exercises, and other dashboard data
    // This would typically fetch from Firebase
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const renderQuickAction = (action) => (
    <TouchableOpacity
      key={action.id}
      onPress={action.onPress}
      style={styles.quickActionContainer}>
      <LinearGradient
        colors={action.gradient}
        style={styles.quickAction}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}>
        <Icon name={action.icon} size={32} color={colors.onPrimary} />
        <Text style={styles.quickActionTitle}>{action.title}</Text>
        <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderRecentExercise = (exercise) => (
    <Card key={exercise.id} style={styles.exerciseCard}>
      <View style={styles.exerciseCardContent}>
        <View style={styles.exerciseInfo}>
          <View style={styles.exerciseHeader}>
            <Text style={styles.exerciseName}>{exercise.name}</Text>
            <View style={styles.exerciseStatus}>
              {exercise.completed ? (
                <Icon name="check-circle" size={20} color={colors.success} />
              ) : (
                <Icon name="radio-button-unchecked" size={20} color={colors.neutral} />
              )}
            </View>
          </View>
          <Text style={styles.exerciseDetails}>
            {exercise.duration} • {exercise.date}
          </Text>
          {exercise.completed && (
            <View style={styles.accuracyContainer}>
              <Text style={styles.accuracyLabel}>Accuracy: </Text>
              <Text style={[
                styles.accuracyValue,
                {color: exercise.accuracy >= 90 ? colors.success : 
                        exercise.accuracy >= 70 ? colors.warning : colors.error}
              ]}>
                {exercise.accuracy}%
              </Text>
            </View>
          )}
        </View>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View style={styles.greetingContainer}>
              <Text style={styles.greeting}>
                {getGreeting()}, {userProfile?.firstName || 'User'}!
              </Text>
              <Text style={styles.headerSubtitle}>
                Ready for your physiotherapy session?
              </Text>
            </View>
            <TouchableOpacity 
              onPress={() => navigation.navigate('Profile')}
              style={styles.avatarContainer}>
              <Avatar.Text 
                size={48} 
                label={userProfile?.firstName?.charAt(0) || 'U'}
                style={{backgroundColor: colors.primary}}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Progress Summary */}
        <Card style={styles.progressCard}>
          <LinearGradient
            colors={[colors.primary, colors.primaryLight]}
            style={styles.progressCardGradient}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}>
            <View style={styles.progressContent}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressTitle}>Today's Progress</Text>
                <LottieView
                  source={require('../assets/animations/progress-icon.json')}
                  autoPlay
                  loop
                  style={styles.progressAnimation}
                />
              </View>
              
              <View style={styles.progressStats}>
                <View style={styles.progressStat}>
                  <Text style={styles.progressStatValue}>
                    {todayProgress.exercisesCompleted}/{todayProgress.totalExercises}
                  </Text>
                  <Text style={styles.progressStatLabel}>Exercises</Text>
                </View>
                <View style={styles.progressStat}>
                  <Text style={styles.progressStatValue}>
                    {todayProgress.streakDays}
                  </Text>
                  <Text style={styles.progressStatLabel}>Day Streak</Text>
                </View>
                <View style={styles.progressStat}>
                  <Text style={styles.progressStatValue}>
                    {todayProgress.painLevel}/10
                  </Text>
                  <Text style={styles.progressStatLabel}>Pain Level</Text>
                </View>
              </View>

              <View style={styles.progressBarContainer}>
                <ProgressBar
                  progress={todayProgress.exercisesCompleted / todayProgress.totalExercises}
                  color={colors.onPrimary}
                  style={styles.progressBar}
                />
                <Text style={styles.progressPercentage}>
                  {Math.round((todayProgress.exercisesCompleted / todayProgress.totalExercises) * 100)}% Complete
                </Text>
              </View>
            </View>
          </LinearGradient>
        </Card>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map(renderQuickAction)}
          </View>
        </View>

        {/* Recent Exercises */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Exercises</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Progress')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.recentExercises}>
            {recentExercises.map(renderRecentExercise)}
          </View>
        </View>

        {/* Health Tips */}
        <Card style={styles.tipsCard}>
          <View style={styles.tipsContent}>
            <View style={styles.tipsHeader}>
              <Icon name="lightbulb" size={24} color={colors.secondary} />
              <Text style={styles.tipsTitle}>Daily Tip</Text>
            </View>
            <Text style={styles.tipsText}>
              Maintain proper posture while working. Keep your screen at eye level and take breaks every 30 minutes to stretch.
            </Text>
          </View>
        </Card>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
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
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    fontSize: typography.fontSize.xl,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
  },
  avatarContainer: {
    marginLeft: spacing.md,
  },
  progressCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.md,
  },
  progressCardGradient: {
    padding: spacing.lg,
  },
  progressContent: {
    alignItems: 'center',
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  progressTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onPrimary,
    marginRight: spacing.sm,
  },
  progressAnimation: {
    width: 32,
    height: 32,
  },
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: spacing.lg,
  },
  progressStat: {
    alignItems: 'center',
  },
  progressStatValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: 'bold',
    color: colors.onPrimary,
  },
  progressStatLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.onPrimary,
    opacity: 0.9,
    marginTop: spacing.xs,
  },
  progressBarContainer: {
    width: '100%',
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  progressPercentage: {
    fontSize: typography.fontSize.sm,
    color: colors.onPrimary,
    marginTop: spacing.sm,
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
  },
  seeAllText: {
    fontSize: typography.fontSize.md,
    color: colors.primary,
    fontWeight: '600',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionContainer: {
    width: (width - spacing.lg * 2 - spacing.md) / 2,
    marginBottom: spacing.md,
  },
  quickAction: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    ...shadows.sm,
  },
  quickActionTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: 'bold',
    color: colors.onPrimary,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  quickActionSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.onPrimary,
    opacity: 0.9,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  recentExercises: {
    gap: spacing.md,
  },
  exerciseCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    ...shadows.sm,
  },
  exerciseCardContent: {
    padding: spacing.md,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  exerciseName: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onSurface,
    flex: 1,
  },
  exerciseStatus: {
    marginLeft: spacing.sm,
  },
  exerciseDetails: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    marginBottom: spacing.xs,
  },
  accuracyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accuracyLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
  },
  accuracyValue: {
    fontSize: typography.fontSize.sm,
    fontWeight: '600',
  },
  tipsCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    ...shadows.sm,
  },
  tipsContent: {
    padding: spacing.lg,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  tipsTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginLeft: spacing.sm,
  },
  tipsText: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
    lineHeight: typography.lineHeight.md,
  },
  bottomSpacing: {
    height: spacing.xl,
  },
});

export default HomeScreen;
