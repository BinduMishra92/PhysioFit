/**
 * PhysioFit - Profile Screen
 * User profile management and app settings
 */

import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Card, Avatar, Divider, List} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';

import {AuthContext} from '../../context/AuthContext';
import {colors, typography, spacing, borderRadius, shadows} from '../../theme/theme';

const ProfileScreen = ({navigation}) => {
  const {user, userProfile, signOut, updateProfile} = useContext(AuthContext);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [voiceFeedbackEnabled, setVoiceFeedbackEnabled] = useState(true);

  const handleEditProfile = () => {
    navigation.navigate('EditProfile');
  };

  const handleSettings = () => {
    navigation.navigate('Settings');
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Sign Out', style: 'destructive', onPress: signOut},
      ]
    );
  };

  const handleNotificationToggle = async (value) => {
    setNotificationsEnabled(value);
    await updateProfile({notificationsEnabled: value});
  };

  const handleVoiceFeedbackToggle = async (value) => {
    setVoiceFeedbackEnabled(value);
    await updateProfile({voiceFeedbackEnabled: value});
  };

  const profileStats = [
    {
      label: 'Total Sessions',
      value: '48',
      icon: 'fitness-center',
      color: colors.primary,
    },
    {
      label: 'Hours Exercised',
      value: '12.5',
      icon: 'schedule',
      color: colors.secondary,
    },
    {
      label: 'Current Streak',
      value: '7 days',
      icon: 'local-fire-department',
      color: colors.warning,
    },
    {
      label: 'Avg Accuracy',
      value: '87%',
      icon: 'target',
      color: colors.success,
    },
  ];

  const menuItems = [
    {
      title: 'Medical History',
      subtitle: 'Manage your health information',
      icon: 'medical-services',
      onPress: () => navigation.navigate('MedicalHistory'),
    },
    {
      title: 'Exercise Preferences',
      subtitle: 'Customize your workout experience',
      icon: 'tune',
      onPress: () => navigation.navigate('ExercisePreferences'),
    },
    {
      title: 'Progress Reports',
      subtitle: 'View and share your progress',
      icon: 'assessment',
      onPress: () => navigation.navigate('ProgressReports'),
    },
    {
      title: 'Privacy & Security',
      subtitle: 'Manage your data and privacy',
      icon: 'security',
      onPress: () => navigation.navigate('Privacy'),
    },
    {
      title: 'Help & Support',
      subtitle: 'Get help and contact support',
      icon: 'help',
      onPress: () => navigation.navigate('Support'),
    },
    {
      title: 'About PhysioFit',
      subtitle: 'App version and information',
      icon: 'info',
      onPress: () => navigation.navigate('About'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        
        {/* Profile Header */}
        <Card style={styles.profileCard}>
          <LinearGradient
            colors={[colors.primary, colors.primaryLight]}
            style={styles.profileGradient}>
            <View style={styles.profileHeader}>
              <TouchableOpacity onPress={handleEditProfile}>
                <Avatar.Text
                  size={80}
                  label={userProfile?.firstName?.charAt(0) || 'U'}
                  style={styles.avatar}
                />
                <View style={styles.editBadge}>
                  <Icon name="edit" size={16} color={colors.onPrimary} />
                </View>
              </TouchableOpacity>
              
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>
                  {userProfile?.firstName} {userProfile?.lastName}
                </Text>
                <Text style={styles.profileEmail}>{user?.email}</Text>
                <Text style={styles.profileJoined}>
                  Member since {new Date(user?.metadata?.creationTime).toLocaleDateString()}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </Card>

        {/* Profile Statistics */}
        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Your Statistics</Text>
          <View style={styles.statsGrid}>
            {profileStats.map((stat, index) => (
              <View key={index} style={styles.statItem}>
                <View style={[styles.statIcon, {backgroundColor: stat.color}]}>
                  <Icon name={stat.icon} size={24} color={colors.onPrimary} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Settings */}
        <Card style={styles.settingsCard}>
          <View style={styles.cardHeader}>
            <Icon name="settings" size={24} color={colors.primary} />
            <Text style={styles.cardTitle}>Quick Settings</Text>
          </View>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Push Notifications</Text>
              <Text style={styles.settingSubtitle}>
                Get reminders for exercises and progress updates
              </Text>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={handleNotificationToggle}
              trackColor={{false: colors.surfaceVariant, true: colors.primary}}
              thumbColor={notificationsEnabled ? colors.onPrimary : colors.onSurfaceVariant}
            />
          </View>

          <Divider style={styles.divider} />

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Voice Feedback</Text>
              <Text style={styles.settingSubtitle}>
                Enable audio guidance during exercises
              </Text>
            </View>
            <Switch
              value={voiceFeedbackEnabled}
              onValueChange={handleVoiceFeedbackToggle}
              trackColor={{false: colors.surfaceVariant, true: colors.primary}}
              thumbColor={voiceFeedbackEnabled ? colors.onPrimary : colors.onSurfaceVariant}
            />
          </View>
        </Card>

        {/* Menu Items */}
        <Card style={styles.menuCard}>
          <View style={styles.cardHeader}>
            <Icon name="menu" size={24} color={colors.primary} />
            <Text style={styles.cardTitle}>Account & Settings</Text>
          </View>
          
          {menuItems.map((item, index) => (
            <View key={index}>
              <List.Item
                title={item.title}
                description={item.subtitle}
                left={(props) => (
                  <Icon
                    {...props}
                    name={item.icon}
                    size={24}
                    color={colors.onSurfaceVariant}
                    style={styles.menuIcon}
                  />
                )}
                right={(props) => (
                  <Icon
                    {...props}
                    name="chevron-right"
                    size={24}
                    color={colors.onSurfaceVariant}
                  />
                )}
                onPress={item.onPress}
                style={styles.menuItem}
              />
              {index < menuItems.length - 1 && (
                <Divider style={styles.menuDivider} />
              )}
            </View>
          ))}
        </Card>

        {/* Health Information */}
        <Card style={styles.healthCard}>
          <View style={styles.cardHeader}>
            <Icon name="health-and-safety" size={24} color={colors.success} />
            <Text style={styles.cardTitle}>Health Overview</Text>
          </View>
          
          <View style={styles.healthInfo}>
            <View style={styles.healthItem}>
              <Text style={styles.healthLabel}>Current Condition</Text>
              <Text style={styles.healthValue}>
                {userProfile?.condition || 'Not specified'}
              </Text>
            </View>
            <View style={styles.healthItem}>
              <Text style={styles.healthLabel}>Pain Level (Today)</Text>
              <Text style={styles.healthValue}>3/10</Text>
            </View>
            <View style={styles.healthItem}>
              <Text style={styles.healthLabel}>Last Assessment</Text>
              <Text style={styles.healthValue}>2 days ago</Text>
            </View>
          </View>
        </Card>

        {/* Sign Out Button */}
        <TouchableOpacity onPress={handleSignOut} style={styles.signOutButton}>
          <Text style={styles.signOutText}>Sign Out</Text>
          <Icon name="logout" size={20} color={colors.error} />
        </TouchableOpacity>

        {/* App Version */}
        <Text style={styles.versionText}>PhysioFit v1.0.0</Text>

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
  profileCard: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.md,
  },
  profileGradient: {
    padding: spacing.lg,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: colors.secondary,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
    marginLeft: spacing.lg,
  },
  profileName: {
    fontSize: typography.fontSize.xl,
    fontWeight: 'bold',
    color: colors.onPrimary,
    marginBottom: spacing.xs,
  },
  profileEmail: {
    fontSize: typography.fontSize.md,
    color: colors.onPrimary,
    opacity: 0.9,
    marginBottom: spacing.xs,
  },
  profileJoined: {
    fontSize: typography.fontSize.sm,
    color: colors.onPrimary,
    opacity: 0.8,
  },
  statsContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginBottom: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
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
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
  },
  settingsCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  cardTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginLeft: spacing.sm,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  settingInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  settingTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onSurface,
    marginBottom: spacing.xs,
  },
  settingSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    lineHeight: typography.lineHeight.sm,
  },
  divider: {
    marginVertical: spacing.md,
  },
  menuCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  menuIcon: {
    marginLeft: 0,
    marginRight: spacing.md,
  },
  menuItem: {
    paddingHorizontal: 0,
  },
  menuDivider: {
    marginLeft: spacing.xl + spacing.md,
  },
  healthCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  healthInfo: {
    gap: spacing.md,
  },
  healthItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  healthLabel: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
  },
  healthValue: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onSurface,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.error,
    borderRadius: borderRadius.lg,
  },
  signOutText: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.error,
    marginRight: spacing.sm,
  },
  versionText: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  bottomSpacing: {
    height: spacing.xl,
  },
});

export default ProfileScreen;
