/**
 * PhysioFit - Session Summary Screen
 * Post-session results and achievements
 */

import React, {useState, useEffect, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Share,
  Dimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Card, Button, Chip} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LottieView from 'lottie-react-native';
import {LineChart, PieChart} from 'react-native-chart-kit';
import {useTranslation} from 'react-i18next';

import {AuthContext} from '../../context/AuthContext';
import {colors, typography, spacing, borderRadius, shadows} from '../../theme/theme';

const {width} = Dimensions.get('window');

const SessionSummaryScreen = ({route, navigation}) => {
  const {t} = useTranslation();
  const {user} = useContext(AuthContext);
  const {sessionSummary} = route.params;

  const [achievements, setAchievements] = useState([]);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    calculateAchievements();
  }, []);

  const calculateAchievements = () => {
    const newAchievements = [];
    
    // Check for various achievements
    if (sessionSummary.completedExercises === sessionSummary.totalExercises) {
      newAchievements.push({
        id: 'perfect_completion',
        title: 'Perfect Completion',
        description: 'Completed all exercises in the session',
        icon: 'star',
        color: colors.success,
      });
    }

    if (sessionSummary.totalScore >= 90) {
      newAchievements.push({
        id: 'excellent_form',
        title: 'Excellent Form',
        description: 'Maintained great form throughout',
        icon: 'trending-up',
        color: colors.primary,
      });
    }

    if (sessionSummary.duration >= 1800) { // 30 minutes
      newAchievements.push({
        id: 'endurance_champion',
        title: 'Endurance Champion',
        description: 'Exercised for 30+ minutes',
        icon: 'timer',
        color: colors.warning,
      });
    }

    // Check streak
    const userSessions = user.sessions || [];
    const recentSessions = userSessions.slice(-7); // Last 7 sessions
    if (recentSessions.length >= 3) {
      newAchievements.push({
        id: 'consistency_streak',
        title: 'Consistency Streak',
        description: '3+ sessions this week',
        icon: 'local-fire-department',
        color: colors.error,
      });
    }

    setAchievements(newAchievements);
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    }
    return `${minutes}m ${secs}s`;
  };

  const getScoreColor = (score) => {
    if (score >= 90) return colors.success;
    if (score >= 70) return colors.warning;
    return colors.error;
  };

  const getScoreLabel = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Fair';
    return 'Needs Improvement';
  };

  const shareResults = async () => {
    try {
      const message = `🏃‍♂️ Just completed a PhysioFit session!\n\n` +
        `✅ Exercises: ${sessionSummary.completedExercises}/${sessionSummary.totalExercises}\n` +
        `⏱️ Duration: ${formatDuration(sessionSummary.duration)}\n` +
        `📊 Score: ${Math.round(sessionSummary.totalScore)}%\n` +
        `🏆 Achievements: ${achievements.length}\n\n` +
        `#PhysioFit #HealthyLiving #Physiotherapy`;

      await Share.share({
        message,
        title: 'PhysioFit Session Results',
      });
    } catch (error) {
      console.error('Error sharing results:', error);
    }
  };

  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(${colors.primaryRgb}, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(${colors.onSurfaceRgb}, ${opacity})`,
    style: {
      borderRadius: borderRadius.md,
    },
  };

  const exerciseScores = sessionSummary.exercises.map((exercise, index) => ({
    name: `Ex ${index + 1}`,
    score: exercise.averageScore || 0,
  }));

  const pieData = [
    {
      name: 'Completed',
      population: sessionSummary.completedExercises,
      color: colors.success,
      legendFontColor: colors.onSurface,
      legendFontSize: 12,
    },
    {
      name: 'Remaining',
      population: sessionSummary.totalExercises - sessionSummary.completedExercises,
      color: colors.surfaceVariant,
      legendFontColor: colors.onSurface,
      legendFontSize: 12,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.navigate('Home')}>
            <Icon name="close" size={24} color={colors.onSurface} />
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <LottieView
              source={require('../../assets/animations/celebration.json')}
              autoPlay
              loop={false}
              style={styles.celebrationAnimation}
            />
            <Text style={styles.headerTitle}>Session Complete!</Text>
            <Text style={styles.headerSubtitle}>
              Great job on your workout
            </Text>
          </View>
        </View>

        {/* Main Stats */}
        <Card style={styles.statsCard}>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <View style={[styles.statIcon, {backgroundColor: colors.primary + '20'}]}>
                <Icon name="fitness-center" size={24} color={colors.primary} />
              </View>
              <Text style={styles.statValue}>
                {sessionSummary.completedExercises}/{sessionSummary.totalExercises}
              </Text>
              <Text style={styles.statLabel}>Exercises</Text>
            </View>
            
            <View style={styles.statItem}>
              <View style={[styles.statIcon, {backgroundColor: colors.success + '20'}]}>
                <Icon name="timer" size={24} color={colors.success} />
              </View>
              <Text style={styles.statValue}>
                {formatDuration(sessionSummary.duration)}
              </Text>
              <Text style={styles.statLabel}>Duration</Text>
            </View>
            
            <View style={styles.statItem}>
              <View style={[styles.statIcon, {backgroundColor: getScoreColor(sessionSummary.totalScore) + '20'}]}>
                <Icon name="trending-up" size={24} color={getScoreColor(sessionSummary.totalScore)} />
              </View>
              <Text style={[styles.statValue, {color: getScoreColor(sessionSummary.totalScore)}]}>
                {Math.round(sessionSummary.totalScore)}%
              </Text>
              <Text style={styles.statLabel}>
                {getScoreLabel(sessionSummary.totalScore)}
              </Text>
            </View>
          </View>
        </Card>

        {/* Achievements */}
        {achievements.length > 0 && (
          <Card style={styles.achievementsCard}>
            <View style={styles.sectionHeader}>
              <Icon name="emoji-events" size={24} color={colors.warning} />
              <Text style={styles.sectionTitle}>Achievements Unlocked</Text>
            </View>
            
            <View style={styles.achievementsList}>
              {achievements.map((achievement) => (
                <View key={achievement.id} style={styles.achievementItem}>
                  <View style={[styles.achievementIcon, {backgroundColor: achievement.color + '20'}]}>
                    <Icon name={achievement.icon} size={20} color={achievement.color} />
                  </View>
                  <View style={styles.achievementText}>
                    <Text style={styles.achievementTitle}>{achievement.title}</Text>
                    <Text style={styles.achievementDescription}>{achievement.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          </Card>
        )}

        {/* Progress Charts */}
        <Card style={styles.chartsCard}>
          <View style={styles.sectionHeader}>
            <Icon name="analytics" size={24} color={colors.primary} />
            <Text style={styles.sectionTitle}>Session Analytics</Text>
          </View>
          
          {/* Completion Chart */}
          <View style={styles.chartContainer}>
            <Text style={styles.chartTitle}>Exercise Completion</Text>
            <PieChart
              data={pieData}
              width={width - 80}
              height={180}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </View>

          {/* Performance Chart */}
          {exerciseScores.length > 1 && (
            <View style={styles.chartContainer}>
              <Text style={styles.chartTitle}>Exercise Performance</Text>
              <LineChart
                data={{
                  labels: exerciseScores.map(ex => ex.name),
                  datasets: [{
                    data: exerciseScores.map(ex => ex.score),
                  }],
                }}
                width={width - 80}
                height={200}
                chartConfig={chartConfig}
                bezier
                style={styles.chart}
              />
            </View>
          )}
        </Card>

        {/* Session Details */}
        <Card style={styles.detailsCard}>
          <TouchableOpacity
            style={styles.detailsHeader}
            onPress={() => setShowDetails(!showDetails)}>
            <View style={styles.sectionHeader}>
              <Icon name="list" size={24} color={colors.primary} />
              <Text style={styles.sectionTitle}>Session Details</Text>
            </View>
            <Icon 
              name={showDetails ? 'expand-less' : 'expand-more'} 
              size={24} 
              color={colors.onSurfaceVariant} 
            />
          </TouchableOpacity>
          
          {showDetails && (
            <View style={styles.detailsList}>
              {sessionSummary.exercises.map((exercise, index) => (
                <View key={index} style={styles.detailItem}>
                  <View style={styles.detailHeader}>
                    <Text style={styles.detailTitle}>Exercise {index + 1}</Text>
                    <Chip
                      mode="outlined"
                      textStyle={styles.chipText}
                      style={[styles.chip, {borderColor: getScoreColor(exercise.averageScore)}]}>
                      {Math.round(exercise.averageScore)}%
                    </Chip>
                  </View>
                  <Text style={styles.detailSubtitle}>
                    Duration: {formatDuration(exercise.duration)} • Steps: {exercise.steps}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </Card>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <Button
            mode="outlined"
            onPress={shareResults}
            style={styles.actionButton}
            icon="share">
            Share Results
          </Button>
          
          <Button
            mode="contained"
            onPress={() => navigation.navigate('Home')}
            style={styles.actionButton}
            icon="home">
            Back to Home
          </Button>
        </View>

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
    alignItems: 'center',
    paddingVertical: spacing.xl,
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerContent: {
    alignItems: 'center',
  },
  celebrationAnimation: {
    width: 120,
    height: 120,
  },
  headerTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginTop: spacing.md,
  },
  headerSubtitle: {
    fontSize: typography.fontSize.lg,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  statsCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.md,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: 'bold',
    color: colors.onSurface,
  },
  statLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  achievementsCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginLeft: spacing.sm,
  },
  achievementsList: {
    gap: spacing.md,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  achievementText: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onSurface,
  },
  achievementDescription: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  chartsCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  chartContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  chartTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onSurface,
    marginBottom: spacing.md,
  },
  chart: {
    borderRadius: borderRadius.md,
  },
  detailsCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailsList: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  detailItem: {
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceVariant,
  },
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  detailTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onSurface,
  },
  detailSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
  },
  chip: {
    height: 24,
  },
  chipText: {
    fontSize: typography.fontSize.xs,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  actionButton: {
    flex: 1,
  },
  bottomSpacing: {
    height: spacing.xl,
  },
});

export default SessionSummaryScreen;
