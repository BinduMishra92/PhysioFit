/**
 * PhysioFit - Validation Utilities
 * Common validation functions for forms and user input
 */

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  // Password must be at least 8 characters with uppercase, lowercase, and number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

export const validatePhoneNumber = (phoneNumber) => {
  // Indian phone number validation
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phoneNumber.replace(/\D/g, ''));
};

export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

export const validateAge = (age) => {
  const numAge = parseInt(age);
  return numAge >= 13 && numAge <= 120;
};

export const validatePainLevel = (level) => {
  const numLevel = parseInt(level);
  return numLevel >= 0 && numLevel <= 10;
};

export const validateExerciseDuration = (duration) => {
  const numDuration = parseInt(duration);
  return numDuration >= 1 && numDuration <= 120; // 1 to 120 minutes
};

export const validateReps = (reps) => {
  const numReps = parseInt(reps);
  return numReps >= 1 && numReps <= 100;
};
