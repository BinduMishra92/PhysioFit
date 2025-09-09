/**
 * PhysioFit - Registration Screen
 * User registration and account creation interface
 */

import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {TextInput, Button, Checkbox, RadioButton} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LottieView from 'lottie-react-native';

import {AuthContext} from '../../context/AuthContext';
import {colors, typography, spacing, borderRadius} from '../../theme/theme';
import {validateEmail, validatePassword} from '../../utils/validation';

const RegisterScreen = ({navigation}) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    dateOfBirth: '',
    gender: '',
    condition: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const {signUp} = useContext(AuthContext);

  const updateFormData = (field, value) => {
    setFormData(prev => ({...prev, [field]: value}));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({...prev, [field]: ''}));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, and number';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }

    if (!formData.gender) {
      newErrors.gender = 'Please select your gender';
    }

    if (!agreeToTerms) {
      newErrors.terms = 'Please agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const userData = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        phoneNumber: formData.phoneNumber.trim(),
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        condition: formData.condition,
        profileComplete: false,
      };

      const result = await signUp(formData.email, formData.password, userData);
      
      if (result.success) {
        Alert.alert(
          'Registration Successful!',
          'Welcome to PhysioFit! Please complete your profile to get personalized exercise recommendations.',
          [{text: 'Continue', onPress: () => {}}]
        );
      } else {
        Alert.alert('Registration Failed', result.error);
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          
          {/* Header */}
          <View style={styles.header}>
            <LottieView
              source={require('../../assets/animations/register.json')}
              autoPlay
              loop
              style={styles.headerAnimation}
            />
            <Text style={styles.title}>Join PhysioFit</Text>
            <Text style={styles.subtitle}>
              Start your personalized physiotherapy journey
            </Text>
          </View>

          {/* Registration Form */}
          <View style={styles.form}>
            {/* Name Fields */}
            <View style={styles.nameRow}>
              <TextInput
                label="First Name"
                value={formData.firstName}
                onChangeText={(value) => updateFormData('firstName', value)}
                mode="outlined"
                autoCapitalize="words"
                error={!!errors.firstName}
                style={[styles.input, styles.nameInput]}
                theme={{
                  colors: {
                    primary: colors.primary,
                    outline: errors.firstName ? colors.error : colors.onSurfaceVariant,
                  },
                }}
              />
              <TextInput
                label="Last Name"
                value={formData.lastName}
                onChangeText={(value) => updateFormData('lastName', value)}
                mode="outlined"
                autoCapitalize="words"
                error={!!errors.lastName}
                style={[styles.input, styles.nameInput]}
                theme={{
                  colors: {
                    primary: colors.primary,
                    outline: errors.lastName ? colors.error : colors.onSurfaceVariant,
                  },
                }}
              />
            </View>
            {(errors.firstName || errors.lastName) && (
              <Text style={styles.errorText}>
                {errors.firstName || errors.lastName}
              </Text>
            )}

            {/* Email Input */}
            <TextInput
              label="Email Address"
              value={formData.email}
              onChangeText={(value) => updateFormData('email', value)}
              mode="outlined"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={!!errors.email}
              style={styles.input}
              theme={{
                colors: {
                  primary: colors.primary,
                  outline: errors.email ? colors.error : colors.onSurfaceVariant,
                },
              }}
              left={<TextInput.Icon icon="email" />}
            />
            {errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}

            {/* Phone Number */}
            <TextInput
              label="Phone Number"
              value={formData.phoneNumber}
              onChangeText={(value) => updateFormData('phoneNumber', value)}
              mode="outlined"
              keyboardType="phone-pad"
              error={!!errors.phoneNumber}
              style={styles.input}
              theme={{
                colors: {
                  primary: colors.primary,
                  outline: errors.phoneNumber ? colors.error : colors.onSurfaceVariant,
                },
              }}
              left={<TextInput.Icon icon="phone" />}
            />
            {errors.phoneNumber && (
              <Text style={styles.errorText}>{errors.phoneNumber}</Text>
            )}

            {/* Gender Selection */}
            <View style={styles.genderContainer}>
              <Text style={styles.genderLabel}>Gender</Text>
              <RadioButton.Group
                onValueChange={(value) => updateFormData('gender', value)}
                value={formData.gender}>
                <View style={styles.genderOptions}>
                  <View style={styles.genderOption}>
                    <RadioButton value="male" color={colors.primary} />
                    <Text style={styles.genderText}>Male</Text>
                  </View>
                  <View style={styles.genderOption}>
                    <RadioButton value="female" color={colors.primary} />
                    <Text style={styles.genderText}>Female</Text>
                  </View>
                  <View style={styles.genderOption}>
                    <RadioButton value="other" color={colors.primary} />
                    <Text style={styles.genderText}>Other</Text>
                  </View>
                </View>
              </RadioButton.Group>
              {errors.gender && (
                <Text style={styles.errorText}>{errors.gender}</Text>
              )}
            </View>

            {/* Password Fields */}
            <TextInput
              label="Password"
              value={formData.password}
              onChangeText={(value) => updateFormData('password', value)}
              mode="outlined"
              secureTextEntry={!showPassword}
              autoComplete="password-new"
              error={!!errors.password}
              style={styles.input}
              theme={{
                colors: {
                  primary: colors.primary,
                  outline: errors.password ? colors.error : colors.onSurfaceVariant,
                },
              }}
              left={<TextInput.Icon icon="lock" />}
              right={
                <TextInput.Icon
                  icon={showPassword ? 'eye-off' : 'eye'}
                  onPress={() => setShowPassword(!showPassword)}
                />
              }
            />
            {errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}

            <TextInput
              label="Confirm Password"
              value={formData.confirmPassword}
              onChangeText={(value) => updateFormData('confirmPassword', value)}
              mode="outlined"
              secureTextEntry={!showConfirmPassword}
              error={!!errors.confirmPassword}
              style={styles.input}
              theme={{
                colors: {
                  primary: colors.primary,
                  outline: errors.confirmPassword ? colors.error : colors.onSurfaceVariant,
                },
              }}
              left={<TextInput.Icon icon="lock-check" />}
              right={
                <TextInput.Icon
                  icon={showConfirmPassword ? 'eye-off' : 'eye'}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                />
              }
            />
            {errors.confirmPassword && (
              <Text style={styles.errorText}>{errors.confirmPassword}</Text>
            )}

            {/* Terms and Conditions */}
            <View style={styles.termsContainer}>
              <Checkbox
                status={agreeToTerms ? 'checked' : 'unchecked'}
                onPress={() => setAgreeToTerms(!agreeToTerms)}
                color={colors.primary}
              />
              <View style={styles.termsTextContainer}>
                <Text style={styles.termsText}>
                  I agree to the{' '}
                  <Text style={styles.termsLink}>Terms of Service</Text>
                  {' '}and{' '}
                  <Text style={styles.termsLink}>Privacy Policy</Text>
                </Text>
              </View>
            </View>
            {errors.terms && (
              <Text style={styles.errorText}>{errors.terms}</Text>
            )}

            {/* Register Button */}
            <TouchableOpacity
              onPress={handleRegister}
              disabled={loading}
              style={styles.registerButton}>
              <LinearGradient
                colors={[colors.primary, colors.primaryLight]}
                style={styles.registerButtonGradient}
                start={{x: 0, y: 0}}
                end={{x: 1, y: 0}}>
                {loading ? (
                  <LottieView
                    source={require('../../assets/animations/loading-white.json')}
                    autoPlay
                    loop
                    style={styles.loadingAnimation}
                  />
                ) : (
                  <>
                    <Text style={styles.registerButtonText}>Create Account</Text>
                    <Icon
                      name="person-add"
                      size={20}
                      color={colors.onPrimary}
                      style={styles.registerButtonIcon}
                    />
                  </>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Login Link */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={handleLogin}>
              <Text style={styles.loginText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
  },
  header: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  headerAnimation: {
    width: 100,
    height: 100,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.fontSize.xxl,
    fontWeight: 'bold',
    color: colors.onSurface,
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: typography.lineHeight.md,
  },
  form: {
    flex: 1,
    paddingVertical: spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nameInput: {
    flex: 1,
    marginHorizontal: spacing.xs,
  },
  input: {
    marginBottom: spacing.sm,
    backgroundColor: colors.surface,
  },
  errorText: {
    fontSize: typography.fontSize.sm,
    color: colors.error,
    marginBottom: spacing.md,
    marginLeft: spacing.sm,
  },
  genderContainer: {
    marginBottom: spacing.md,
  },
  genderLabel: {
    fontSize: typography.fontSize.md,
    color: colors.onSurface,
    marginBottom: spacing.sm,
    fontWeight: '600',
  },
  genderOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  genderText: {
    fontSize: typography.fontSize.md,
    color: colors.onSurface,
    marginLeft: spacing.xs,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: spacing.md,
  },
  termsTextContainer: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  termsText: {
    fontSize: typography.fontSize.sm,
    color: colors.onSurface,
    lineHeight: typography.lineHeight.sm,
  },
  termsLink: {
    color: colors.primary,
    fontWeight: '600',
  },
  registerButton: {
    marginVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  registerButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  registerButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: 'bold',
    color: colors.onPrimary,
  },
  registerButtonIcon: {
    marginLeft: spacing.sm,
  },
  loadingAnimation: {
    width: 24,
    height: 24,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  footerText: {
    fontSize: typography.fontSize.md,
    color: colors.onSurfaceVariant,
  },
  loginText: {
    fontSize: typography.fontSize.md,
    color: colors.primary,
    fontWeight: 'bold',
  },
});

export default RegisterScreen;
