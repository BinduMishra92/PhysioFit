/**
 * PhysioFit - Encryption Utilities
 * Data encryption and security functions for sensitive health information
 */

import CryptoJS from 'react-native-crypto-js';
import {getUniqueId} from 'react-native-device-info';

// Generate a device-specific encryption key
const generateEncryptionKey = async () => {
  try {
    const deviceId = await getUniqueId();
    const baseKey = 'PhysioFit_2024_SecureKey';
    return CryptoJS.SHA256(baseKey + deviceId).toString();
  } catch (error) {
    console.error('Error generating encryption key:', error);
    // Fallback to a static key (less secure)
    return CryptoJS.SHA256('PhysioFit_2024_FallbackKey').toString();
  }
};

// Encrypt sensitive data
export const encryptData = async (data) => {
  try {
    const key = await generateEncryptionKey();
    const encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), key).toString();
    return encrypted;
  } catch (error) {
    console.error('Encryption error:', error);
    throw new Error('Failed to encrypt data');
  }
};

// Decrypt sensitive data
export const decryptData = async (encryptedData) => {
  try {
    const key = await generateEncryptionKey();
    const decrypted = CryptoJS.AES.decrypt(encryptedData, key);
    const decryptedString = decrypted.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decryptedString);
  } catch (error) {
    console.error('Decryption error:', error);
    throw new Error('Failed to decrypt data');
  }
};

// Hash sensitive information (one-way)
export const hashData = (data) => {
  return CryptoJS.SHA256(data).toString();
};

// Generate secure random token
export const generateSecureToken = (length = 32) => {
  return CryptoJS.lib.WordArray.random(length).toString();
};

// Validate data integrity
export const validateDataIntegrity = (data, hash) => {
  const computedHash = hashData(data);
  return computedHash === hash;
};
