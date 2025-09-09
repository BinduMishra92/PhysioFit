/**
 * PhysioFit - Error Handler
 * Global error handling and logging utilities
 */

import crashlytics from '@react-native-firebase/crashlytics';

// Error types
export const ErrorTypes = {
  NETWORK: 'NETWORK_ERROR',
  AUTH: 'AUTH_ERROR',
  CAMERA: 'CAMERA_ERROR',
  AI: 'AI_ERROR',
  STORAGE: 'STORAGE_ERROR',
  VALIDATION: 'VALIDATION_ERROR',
  UNKNOWN: 'UNKNOWN_ERROR',
};

// Error severity levels
export const ErrorSeverity = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
};

class ErrorHandler {
  constructor() {
    this.setupGlobalErrorHandler();
  }

  setupGlobalErrorHandler() {
    // Handle unhandled promise rejections
    const originalHandler = global.Promise.reject;
    global.Promise.reject = (reason) => {
      this.logError(reason, ErrorTypes.UNKNOWN, ErrorSeverity.HIGH);
      return originalHandler(reason);
    };

    // Handle JavaScript errors
    const originalConsoleError = console.error;
    console.error = (...args) => {
      this.logError(args[0], ErrorTypes.UNKNOWN, ErrorSeverity.MEDIUM);
      originalConsoleError(...args);
    };
  }

  logError(error, type = ErrorTypes.UNKNOWN, severity = ErrorSeverity.MEDIUM, context = {}) {
    const errorInfo = {
      message: error?.message || error,
      stack: error?.stack,
      type,
      severity,
      timestamp: new Date().toISOString(),
      context,
    };

    // Log to console in development
    if (__DEV__) {
      console.error('PhysioFit Error:', errorInfo);
    }

    // Log to Firebase Crashlytics in production
    if (!__DEV__) {
      try {
        crashlytics().recordError(new Error(errorInfo.message));
        crashlytics().setAttributes({
          errorType: type,
          severity,
          ...context,
        });
      } catch (crashlyticsError) {
        console.error('Failed to log to Crashlytics:', crashlyticsError);
      }
    }

    // Store error locally for offline analysis
    this.storeErrorLocally(errorInfo);
  }

  storeErrorLocally(errorInfo) {
    // In a real app, this would store errors in AsyncStorage or SQLite
    // for offline analysis and later upload when network is available
    console.log('Storing error locally:', errorInfo);
  }

  handleCameraError(error) {
    this.logError(error, ErrorTypes.CAMERA, ErrorSeverity.HIGH, {
      feature: 'pose_detection',
    });
    
    return {
      title: 'Camera Error',
      message: 'Unable to access camera. Please check permissions and try again.',
      action: 'retry',
    };
  }

  handleAIError(error) {
    this.logError(error, ErrorTypes.AI, ErrorSeverity.HIGH, {
      feature: 'pose_analysis',
    });
    
    return {
      title: 'AI Analysis Error',
      message: 'Unable to analyze movement. Please try again.',
      action: 'retry',
    };
  }

  handleNetworkError(error) {
    this.logError(error, ErrorTypes.NETWORK, ErrorSeverity.MEDIUM, {
      feature: 'data_sync',
    });
    
    return {
      title: 'Connection Error',
      message: 'Please check your internet connection and try again.',
      action: 'retry',
    };
  }

  handleAuthError(error) {
    this.logError(error, ErrorTypes.AUTH, ErrorSeverity.HIGH, {
      feature: 'authentication',
    });
    
    return {
      title: 'Authentication Error',
      message: 'Please sign in again to continue.',
      action: 'signin',
    };
  }

  handleValidationError(error, field) {
    this.logError(error, ErrorTypes.VALIDATION, ErrorSeverity.LOW, {
      field,
    });
    
    return {
      title: 'Invalid Input',
      message: error.message || 'Please check your input and try again.',
      action: 'correct',
    };
  }
}

// Create singleton instance
const errorHandler = new ErrorHandler();

export const setupErrorHandling = () => {
  return errorHandler;
};

export const logError = (error, type, severity, context) => {
  errorHandler.logError(error, type, severity, context);
};

export const handleError = (error, type) => {
  switch (type) {
    case ErrorTypes.CAMERA:
      return errorHandler.handleCameraError(error);
    case ErrorTypes.AI:
      return errorHandler.handleAIError(error);
    case ErrorTypes.NETWORK:
      return errorHandler.handleNetworkError(error);
    case ErrorTypes.AUTH:
      return errorHandler.handleAuthError(error);
    case ErrorTypes.VALIDATION:
      return errorHandler.handleValidationError(error);
    default:
      errorHandler.logError(error, type);
      return {
        title: 'Error',
        message: 'Something went wrong. Please try again.',
        action: 'retry',
      };
  }
};

export default errorHandler;
