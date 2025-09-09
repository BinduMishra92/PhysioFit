/**
 * PhysioFit - Authentication Context
 * Manages user authentication state and provides auth methods
 */

import React, {createContext, useState, useEffect} from 'react';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import {encryptData, decryptData} from '../utils/encryption';

export const AuthContext = createContext({});

export const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userProfile, setUserProfile] = useState(null);

  // Monitor authentication state changes
  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async (authUser) => {
      if (authUser) {
        setUser(authUser);
        await loadUserProfile(authUser.uid);
      } else {
        setUser(null);
        setUserProfile(null);
      }
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  // Load user profile from Firestore
  const loadUserProfile = async (userId) => {
    try {
      const userDoc = await firestore()
        .collection('users')
        .doc(userId)
        .get();

      if (userDoc.exists) {
        const profileData = userDoc.data();
        // Decrypt sensitive data if needed
        setUserProfile(profileData);
      }
    } catch (error) {
      console.error('Error loading user profile:', error);
    }
  };

  // Sign up with email and password
  const signUp = async (email, password, userData) => {
    try {
      setIsLoading(true);
      
      // Create user account
      const {user: authUser} = await auth().createUserWithEmailAndPassword(
        email,
        password
      );

      // Create user profile in Firestore
      const userProfile = {
        uid: authUser.uid,
        email: authUser.email,
        ...userData,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      };

      await firestore()
        .collection('users')
        .doc(authUser.uid)
        .set(userProfile);

      return {success: true, user: authUser};
    } catch (error) {
      console.error('Sign up error:', error);
      return {success: false, error: error.message};
    } finally {
      setIsLoading(false);
    }
  };

  // Sign in with email and password
  const signIn = async (email, password) => {
    try {
      setIsLoading(true);
      
      const {user: authUser} = await auth().signInWithEmailAndPassword(
        email,
        password
      );

      return {success: true, user: authUser};
    } catch (error) {
      console.error('Sign in error:', error);
      return {success: false, error: error.message};
    } finally {
      setIsLoading(false);
    }
  };

  // Sign out
  const signOut = async () => {
    try {
      await auth().signOut();
      setUser(null);
      setUserProfile(null);
      return {success: true};
    } catch (error) {
      console.error('Sign out error:', error);
      return {success: false, error: error.message};
    }
  };

  // Update user profile
  const updateProfile = async (updates) => {
    try {
      if (!user) return {success: false, error: 'No user logged in'};

      const updatedProfile = {
        ...updates,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      };

      await firestore()
        .collection('users')
        .doc(user.uid)
        .update(updatedProfile);

      setUserProfile(prev => ({...prev, ...updates}));
      return {success: true};
    } catch (error) {
      console.error('Profile update error:', error);
      return {success: false, error: error.message};
    }
  };

  // Reset password
  const resetPassword = async (email) => {
    try {
      await auth().sendPasswordResetEmail(email);
      return {success: true};
    } catch (error) {
      console.error('Password reset error:', error);
      return {success: false, error: error.message};
    }
  };

  // Delete account
  const deleteAccount = async () => {
    try {
      if (!user) return {success: false, error: 'No user logged in'};

      // Delete user data from Firestore
      await firestore()
        .collection('users')
        .doc(user.uid)
        .delete();

      // Delete authentication account
      await user.delete();

      setUser(null);
      setUserProfile(null);
      return {success: true};
    } catch (error) {
      console.error('Account deletion error:', error);
      return {success: false, error: error.message};
    }
  };

  const value = {
    user,
    userProfile,
    isLoading,
    signUp,
    signIn,
    signOut,
    updateProfile,
    resetPassword,
    deleteAccount,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
