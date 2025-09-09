/**
 * PhysioFit - Internationalization Configuration
 * Multi-language support for Indian languages
 */

import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import {getLocales} from 'react-native-localize';

// Language resources
import en from './locales/en.json';
import hi from './locales/hi.json';
import ta from './locales/ta.json';
import te from './locales/te.json';
import mr from './locales/mr.json';

const resources = {
  en: {translation: en},
  hi: {translation: hi},
  ta: {translation: ta},
  te: {translation: te},
  mr: {translation: mr},
};

// Get device language
const getDeviceLanguage = () => {
  const locales = getLocales();
  if (locales && locales.length > 0) {
    const deviceLanguage = locales[0].languageCode;
    // Check if we support the device language
    if (Object.keys(resources).includes(deviceLanguage)) {
      return deviceLanguage;
    }
  }
  return 'en'; // Default to English
};

export const initializeI18n = async () => {
  try {
    await i18n
      .use(initReactI18next)
      .init({
        resources,
        lng: getDeviceLanguage(),
        fallbackLng: 'en',
        debug: __DEV__,
        
        interpolation: {
          escapeValue: false,
        },
        
        react: {
          useSuspense: false,
        },
      });
    
    console.log('i18n initialized successfully');
    return true;
  } catch (error) {
    console.error('i18n initialization error:', error);
    return false;
  }
};

export const changeLanguage = (languageCode) => {
  return i18n.changeLanguage(languageCode);
};

export const getCurrentLanguage = () => {
  return i18n.language;
};

export const getSupportedLanguages = () => {
  return [
    {code: 'en', name: 'English', nativeName: 'English'},
    {code: 'hi', name: 'Hindi', nativeName: 'हिंदी'},
    {code: 'ta', name: 'Tamil', nativeName: 'தமிழ்'},
    {code: 'te', name: 'Telugu', nativeName: 'తెలుగు'},
    {code: 'mr', name: 'Marathi', nativeName: 'मराठी'},
  ];
};

export default i18n;
