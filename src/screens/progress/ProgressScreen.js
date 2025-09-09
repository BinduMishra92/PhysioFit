/**
 * PhysioFit - Progress Screen
 * Track and visualize user's physiotherapy progress and analytics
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
import {Card, SegmentedButtons, FAB} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import {LineChart, BarChart, PieChart} from 'react-native-chart-kit';

import {AuthContext} from '../../context/AuthContext';
import {colors, typography, spacing, borderRadius, shadows} from '../../theme/theme';

const {width} = Dimensions.get('window');

const ProgressScreen = ({navigation}) => {
  const {userProfile} = useContext(AuthContext);
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [progressData, setProgressData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const periodOptions = [
    {value: 'week', label: 'Week'},
    {value: 'month', label: 'Month'},
    {value: 'year', label: 'Year'},
  ];

  useEffect(() => {
    loadProgressData();
  }, [selectedPeriod]);

  const loadProgressData = async () => {
    try {
      setLoading(true);
      // Simulate API call - in real app, this would fetch from Firebase
      const mockData = {
        week: {
          totalSessions: 12,
          totalMinutes: 180,
          averageAccuracy: 87,
          streakDays: 7,
          painReduction: 35,
          exerciseCompletion: 85,
          sessionsData: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
              data: [2, 1, 3, 2, 2, 1, 1],
              color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`,
              strokeWidth: 3,
            }],
          },
          accuracyData: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
              data: [85, 88, 92, 84, 89, 91, 87],
              color: (opacity = 1) => `rgba(255, 107, 53, ${opacity})`,
              strokeWidth: 3,
            }],
          },
          exerciseDistribution: [
            {name: 'Neck', population: 30, color: colors.primary, legendFontColor: colors.onSurface},
            {name: 'Shoulder', population: 25, color: colors.secondary, legendFontColor: colors.onSurface},
            {name: 'Back', population: 35, color: colors.accent, legendFontColor: colors.onSurface},
            {name: 'Posture', population: 10, color: colors.success, legendFontColor: colors.onSurface},
          ],
          recentSessions: [
            {
              id: 1,
              date: '2024-01-15',
              exercise: 'Neck Lateral Stretch',
              duration: 15,
              accuracy: 92,
              painBefore: 6,
              painAfter: 3,
            },
            {
              id: 2,
              date: '2024-01-15',
              exercise: 'Shoulder Rolls',
              duration: 10,
              accuracy: 88,
              painBefore: 5,
              painAfter: 2,
            },
            {
              id: 3,
              date: '2024-01-14',
              exercise: 'Back Extension',
              duration: 12,
              accuracy: 85,
              painBefore: 7,
              painAfter: 4,
            },
          ],
        },
        month: {
          totalSessions: 48,
          totalMinutes: 720,
          averageAccuracy: 89,
          streakDays: 15,
          painReduction: 45,
          exerciseCompletion: 88,
        },
        year: {
          totalSessions: 180,
          totalMinutes: 2700,
          averageAccuracy: 91,
          streakDays: 30,
          painReduction: 60,
          exerciseCompletion: 92,
        },
      };

      setProgressData(mockData[selectedPeriod]);
    } catch (error) {
      console.error('Error loading progress data:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadProgressData();
    setRefreshing(false);
  };

  const handleGenerateReport = () => {
    navigation.navigate('ProgressReport', {
      period: selectedPeriod,
      data: progressData,
    });
  };

  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(33, 33, 33, ${opacity})`,
    style: {
      borderRadius: borderRadius.md,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: colors.primary,
    },
  };

  const renderStatCard = (title, value, subtitle, icon, color = colors.primary) => (
    <Card style={styles.statCard}>
      <LinearGradient
        colors={[color, color + '80']}
        style={styles.statCardGradient}>
        <View style={styles.statCardContent}>
          <View style={styles.statCardHeader}>
            <Icon name={icon} size={24} color={colors.onPrimary} />
            <Text style={styles.statCardTitle}>{title}</Text>
          </View>
          <Text style={styles.statCardValue}>{value}</Text>
          <Text style={styles.statCardSubtitle}>{subtitle}</Text>
        </View>
      </LinearGradient>
    </Card>
  );

  const renderRecentSession = (session) => (
    <Card key={session.id} style={styles.sessionCard}>
      <View style={styles.sessionCardContent}>
        <View style={styles.sessionHeader}>
          <Text style={styles.sessionExercise}>{session.exercise}</Text>
          <Text style={styles.sessionDate}>
            {new Date(session.date).toLocaleDateString()}
          </Text>
        </View>
        
        <View style={styles.sessionStats}>
          <View style={styles.sessionStat}>
            <Icon name="schedule" size={16} color={colors.onSurfaceVariant} />
            <Text style={styles.sessionStatText}>{session.duration} min</Text>
          </View>
          <View style={styles.sessionStat}>
            <Icon name="target" size={16} color={colors.success} />
            <Text style={styles.sessionStatText}>{session.accuracy}%</Text>
          </View>
          <View style={styles.sessionStat}>
            <Icon name="trending-down" size={16} color={colors.error} />
            <Text style={styles.sessionStatText}>
              {session.painBefore}→{session.painAfter}
            </Text>
          </View>
        </View>
      </View>
    </Card>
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
        <Text style={styles.loadingText}>Loading your progress...</Text>
      </View>
    );
  }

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
          <Text style={styles.headerTitle}>Your Progress</Text>
          <Text style={styles.headerSubtitle}>
            Track your physiotherapy journey
          </Text>
        </View>

        {/* Period Selector */}
        <View style={styles.periodSelector}>
          <SegmentedButtons
            value={selectedPeriod}
            onValueChange={setSelectedPeriod}
            buttons={periodOptions}
            style={styles.segmentedButtons}
          />
        </View>

        {/* Key Statistics */}
        <View style={styles.statsGrid}>
          {renderStatCard(
            'Sessions',
            progressData?.totalSessions || 0,
            'Total completed',
            'fitness-center',
            colors.primary
          )}
          {renderStatCard(
            'Minutes',
            progressData?.totalMinutes || 0,
            'Exercise time',
            'schedule',
            colors.secondary
          )}
          {renderStatCard(
            'Accuracy',
            `${progressData?.averageAccuracy || 0}%`,
            'Average score',
            'target',
            colors.success
          )}
          {renderStatCard(
            'Streak',
            `${progressData?.streakDays || 0} days`,
            'Current streak',
            'local-fire-department',
            colors.warning
          )}
        </View>

        {/* Progress Overview */}
        <Card style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Weekly Sessions</Text>
            <TouchableOpacity>
              <Icon name="more-vert" size={24} color={colors.onSurfaceVariant} />
            </TouchableOpacity>
          </View>
          {progressData?.sessionsData && (
            <LineChart
              data={progressData.sessionsData}
              width={width - spacing.lg * 2 - spacing.lg * 2}
              height={200}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          )}
        </Card>

        {/* Accuracy Trend */}
        <Card style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Accuracy Trend</Text>
            <TouchableOpacity>
              <Icon name="info" size={24} color={colors.onSurfaceVariant} />
            </TouchableOpacity>
          </View>
          {progressData?.accuracyData && (
            <LineChart
              data={progressData.accuracyData}
              width={width - spacing.lg * 2 - spacing.lg * 2}
              height={200}
              chartConfig={{
                ...chartConfig,
                color: (opacity = 1) => `rgba(255, 107, 53, ${opacity})`,
              }}
              bezier
              style={styles.chart}
            />
          )}
        </Card>

        {/* Exercise Distribution */}
        <Card style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Exercise Distribution</Text>
          </View>
          {progressData?.exerciseDistribution && (
            <PieChart
              data={progressData.exerciseDistribution}
              width={width - spacing.lg * 2 - spacing.lg * 2}
              height={200}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              style={styles.chart}
            />
          )}
        </Card>

        {/* Pain Reduction Progress */}
        <Card style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Icon name="healing" size={24} color={colors.success} />
            <Text style={styles.progressTitle}>Pain Reduction</Text>
          </View>
          <View style={styles.progressContent}>
            <Text style={styles.progressValue}>
              {progressData?.painReduction || 0}%
            </Text>
            <Text style={styles.progressDescription}>
              Average pain reduction since starting
            </Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill,
                  {width: `${progressData?.painReduction || 0}%`}
                ]} 
              />
            </View>
          </View>
        </Card>

        {/* Recent Sessions */}
        <View style={styles.recentSessions}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Sessions</Text>
            <TouchableOpacity onPress={() => navigation.navigate('SessionHistory')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          {progressData?.recentSessions?.map(renderRecentSession)}
        </View>

        {/* Achievements */}
        <Card style={styles.achievementsCard}>
          <View style={styles.achievementsHeader}>
            <Icon name="emoji-events" size={24} color={colors.warning} />
            <Text style={styles.achievementsTitle}>Recent Achievements</Text>
          </View>
          <View style={styles.achievementsList}>
            <View style={styles.achievement}>
              <Icon name="local-fire-department" size={20} color={colors.warning} />
              <Text style={styles.achievementText}>7-day streak!</Text>
            </View>
            <View style={styles.achievement}>
              <Icon name="star" size={20} color={colors.success} />
              <Text style={styles.achievementText}>90%+ accuracy milestone</Text>
            </View>
            <View style={styles.achievement}>
              <Icon name="schedule" size={20} color={colors.primary} />
              <Text style={styles.achievementText}>3 hours total exercise time</Text>
            </View>
          </View>
        </Card>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Floating Action Button */}
      <FAB
        icon="file-download"
        label="Generate Report"
        onPress={handleGenerateReport}
        style={styles.fab}
        color={colors.onPrimary}
      />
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
  periodSelector: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  segmentedButtons: {
    backgroundColor: colors.surface,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  statCard: {
    width: (width - spacing.lg * 2 - spacing.md) / 2,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.sm,
  },
  statCardGradient: {
    padding: spacing.md,
  },
  statCardContent: {
    alignItems: 'center',
  },
  statCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statCardTitle: {
    fontSize: typography.fontSize.sm,
    color: colors.onPrimary,
    marginLeft: spacing.xs,
    fontWeight: '600',
  },
  statCardValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: 'bold',
    color: colors.onPrimary,
    marginBottom: spacing.xs,
  },
  statCardSubtitle: {
    fontSize: typography.fontSize.xs,
    color: colors.onPrimary,
    opacity: 0.9,
    textAlign: 'center',
  },
  chartCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  chartTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
  },
  chart: {
    marginVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  progressCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  progressTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginLeft: spacing.sm,
  },
  progressContent: {
    alignItems: 'center',
  },
  progressValue: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: 'bold',
    color: colors.success,
    marginBottom: spacing.xs,
  },
  progressDescription: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  progressBar: {
    width: '100%',
    height: 8,
    backgroundColor: colors.surfaceVariant,
    borderRadius: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.success,
    borderRadius: 4,
  },
  recentSessions: {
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
  sessionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
    ...shadows.sm,
  },
  sessionCardContent: {
    padding: spacing.md,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sessionExercise: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onSurface,
    flex: 1,
  },
  sessionDate: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
  },
  sessionStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  sessionStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sessionStatText: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    marginLeft: spacing.xs,
  },
  achievementsCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  achievementsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  achievementsTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginLeft: spacing.sm,
  },
  achievementsList: {
    gap: spacing.md,
  },
  achievement: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementText: {
    fontSize: typography.fontSize.md,
    color: colors.onSurface,
    marginLeft: spacing.md,
  },
  fab: {
    position: 'absolute',
    bottom: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.primary,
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
  bottomSpacing: {
    height: 100,
  },
});

export default ProgressScreen;
