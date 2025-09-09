/**
 * PhysioFit - Settings Screen
 * App configuration and user preferences
 */

import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Card, List, Divider, RadioButton} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';

import {AuthContext} from '../../context/AuthContext';
import {changeLanguage, getSupportedLanguages, getCurrentLanguage} from '../../localization/i18n';
import {colors, typography, spacing, borderRadius, shadows} from '../../theme/theme';

const SettingsScreen = ({navigation}) => {
  const {updateProfile} = useContext(AuthContext);
  const [settings, setSettings] = useState({
    notifications: true,
    voiceFeedback: true,
    hapticFeedback: true,
    autoSync: true,
    dataCollection: true,
    language: getCurrentLanguage(),
    theme: 'system',
    exerciseReminders: true,
    progressReports: 'weekly',
  });

  const languages = getSupportedLanguages();
  const themes = [
    {value: 'light', label: 'Light'},
    {value: 'dark', label: 'Dark'},
    {value: 'system', label: 'System Default'},
  ];

  const reportFrequencies = [
    {value: 'daily', label: 'Daily'},
    {value: 'weekly', label: 'Weekly'},
    {value: 'monthly', label: 'Monthly'},
    {value: 'never', label: 'Never'},
  ];

  const handleSettingChange = async (key, value) => {
    const newSettings = {...settings, [key]: value};
    setSettings(newSettings);
    
    // Update profile with new settings
    await updateProfile({settings: newSettings});
    
    // Handle special cases
    if (key === 'language') {
      await changeLanguage(value);
    }
  };

  const handleDataExport = () => {
    Alert.alert(
      'Export Data',
      'Your exercise data will be prepared for download. This may take a few minutes.',
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Export', onPress: () => console.log('Exporting data...')},
      ]
    );
  };

  const handleDataDeletion = () => {
    Alert.alert(
      'Delete All Data',
      'This will permanently delete all your exercise data, progress, and account information. This action cannot be undone.',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => console.log('Deleting data...'),
        },
      ]
    );
  };

  const renderToggleSetting = (title, subtitle, key, icon) => (
    <View style={styles.settingItem}>
      <View style={styles.settingInfo}>
        <View style={styles.settingHeader}>
          <Icon name={icon} size={24} color={colors.onSurfaceVariant} />
          <Text style={styles.settingTitle}>{title}</Text>
        </View>
        <Text style={styles.settingSubtitle}>{subtitle}</Text>
      </View>
      <Switch
        value={settings[key]}
        onValueChange={(value) => handleSettingChange(key, value)}
        trackColor={{false: colors.surfaceVariant, true: colors.primary}}
        thumbColor={settings[key] ? colors.onPrimary : colors.onSurfaceVariant}
      />
    </View>
  );

  const renderRadioSetting = (title, options, currentValue, key, icon) => (
    <Card style={styles.radioCard}>
      <View style={styles.radioHeader}>
        <Icon name={icon} size={24} color={colors.primary} />
        <Text style={styles.radioTitle}>{title}</Text>
      </View>
      <RadioButton.Group
        onValueChange={(value) => handleSettingChange(key, value)}
        value={currentValue}>
        {options.map((option, index) => (
          <View key={option.value}>
            <TouchableOpacity
              style={styles.radioOption}
              onPress={() => handleSettingChange(key, option.value)}>
              <RadioButton value={option.value} color={colors.primary} />
              <Text style={styles.radioLabel}>{option.label}</Text>
            </TouchableOpacity>
            {index < options.length - 1 && <Divider style={styles.radioDivider} />}
          </View>
        ))}
      </RadioButton.Group>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        
        {/* Notifications */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Icon name="notifications" size={24} color={colors.primary} />
            <Text style={styles.sectionTitle}>Notifications</Text>
          </View>
          
          {renderToggleSetting(
            'Push Notifications',
            'Receive exercise reminders and progress updates',
            'notifications',
            'notifications-active'
          )}
          
          <Divider style={styles.divider} />
          
          {renderToggleSetting(
            'Exercise Reminders',
            'Get reminded about your daily exercise routine',
            'exerciseReminders',
            'alarm'
          )}
        </Card>

        {/* Audio & Haptics */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Icon name="volume-up" size={24} color={colors.primary} />
            <Text style={styles.sectionTitle}>Audio & Haptics</Text>
          </View>
          
          {renderToggleSetting(
            'Voice Feedback',
            'Enable audio guidance during exercises',
            'voiceFeedback',
            'record-voice-over'
          )}
          
          <Divider style={styles.divider} />
          
          {renderToggleSetting(
            'Haptic Feedback',
            'Feel vibrations for feedback and notifications',
            'hapticFeedback',
            'vibration'
          )}
        </Card>

        {/* Language */}
        {renderRadioSetting(
          'Language',
          languages.map(lang => ({value: lang.code, label: lang.nativeName})),
          settings.language,
          'language',
          'language'
        )}

        {/* Theme */}
        {renderRadioSetting(
          'Theme',
          themes,
          settings.theme,
          'theme',
          'palette'
        )}

        {/* Data & Privacy */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Icon name="security" size={24} color={colors.primary} />
            <Text style={styles.sectionTitle}>Data & Privacy</Text>
          </View>
          
          {renderToggleSetting(
            'Auto Sync',
            'Automatically sync your data across devices',
            'autoSync',
            'sync'
          )}
          
          <Divider style={styles.divider} />
          
          {renderToggleSetting(
            'Data Collection',
            'Help improve the app by sharing anonymous usage data',
            'dataCollection',
            'analytics'
          )}
        </Card>

        {/* Progress Reports */}
        {renderRadioSetting(
          'Progress Reports',
          reportFrequencies,
          settings.progressReports,
          'progressReports',
          'assessment'
        )}

        {/* Data Management */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Icon name="storage" size={24} color={colors.primary} />
            <Text style={styles.sectionTitle}>Data Management</Text>
          </View>
          
          <TouchableOpacity
            style={styles.actionItem}
            onPress={handleDataExport}>
            <View style={styles.actionInfo}>
              <Icon name="download" size={24} color={colors.onSurfaceVariant} />
              <View style={styles.actionText}>
                <Text style={styles.actionTitle}>Export Data</Text>
                <Text style={styles.actionSubtitle}>
                  Download your exercise data and progress
                </Text>
              </View>
            </View>
            <Icon name="chevron-right" size={24} color={colors.onSurfaceVariant} />
          </TouchableOpacity>
          
          <Divider style={styles.divider} />
          
          <TouchableOpacity
            style={styles.actionItem}
            onPress={handleDataDeletion}>
            <View style={styles.actionInfo}>
              <Icon name="delete-forever" size={24} color={colors.error} />
              <View style={styles.actionText}>
                <Text style={[styles.actionTitle, {color: colors.error}]}>
                  Delete All Data
                </Text>
                <Text style={styles.actionSubtitle}>
                  Permanently remove all your data
                </Text>
              </View>
            </View>
            <Icon name="chevron-right" size={24} color={colors.error} />
          </TouchableOpacity>
        </Card>

        {/* App Information */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Icon name="info" size={24} color={colors.primary} />
            <Text style={styles.sectionTitle}>App Information</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Version</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          
          <Divider style={styles.divider} />
          
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Build</Text>
            <Text style={styles.infoValue}>2024.01.15</Text>
          </View>
          
          <Divider style={styles.divider} />
          
          <TouchableOpacity
            style={styles.actionItem}
            onPress={() => navigation.navigate('About')}>
            <View style={styles.actionInfo}>
              <Icon name="info-outline" size={24} color={colors.onSurfaceVariant} />
              <Text style={styles.actionTitle}>About PhysioFit</Text>
            </View>
            <Icon name="chevron-right" size={24} color={colors.onSurfaceVariant} />
          </TouchableOpacity>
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
  sectionCard: {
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
  settingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  settingTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onSurface,
    marginLeft: spacing.sm,
  },
  settingSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    lineHeight: typography.lineHeight.sm,
  },
  divider: {
    marginVertical: spacing.md,
  },
  radioCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.sm,
  },
  radioHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  radioTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginLeft: spacing.sm,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  radioLabel: {
    fontSize: typography.fontSize.md,
    color: colors.onSurface,
    marginLeft: spacing.sm,
  },
  radioDivider: {
    marginLeft: spacing.xl,
  },
  actionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  actionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  actionText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  actionTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onSurface,
  },
  actionSubtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurfaceVariant,
    marginTop: spacing.xs,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  infoLabel: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
  },
  infoValue: {
    fontSize: typography.fontSize.md,
    fontWeight: '600',
    color: colors.onSurface,
  },
  bottomSpacing: {
    height: spacing.xl,
  },
});

export default SettingsScreen;
