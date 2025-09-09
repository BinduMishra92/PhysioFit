/**
 * PhysioFit - Firebase Configuration and Services
 * Initializes Firebase and provides core services
 */

import firebase from '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';

// Firebase configuration (replace with your actual config)
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "physiofit-app.firebaseapp.com",
  projectId: "physiofit-app",
  storageBucket: "physiofit-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:android:abcdef123456",
};

// Initialize Firebase
export const initializeFirebase = async () => {
  try {
    if (!firebase.apps.length) {
      await firebase.initializeApp(firebaseConfig);
    }
    
    // Enable Firestore offline persistence
    await firestore().settings({
      persistence: true,
      cacheSizeBytes: firestore.CACHE_SIZE_UNLIMITED,
    });

    console.log('Firebase initialized successfully');
    return true;
  } catch (error) {
    console.error('Firebase initialization error:', error);
    return false;
  }
};

// Firestore collections
export const collections = {
  USERS: 'users',
  EXERCISES: 'exercises',
  EXERCISE_SESSIONS: 'exerciseSessions',
  PROGRESS: 'progress',
  EXERCISE_PLANS: 'exercisePlans',
  FEEDBACK: 'feedback',
  ANALYTICS: 'analytics',
};

// Firestore service functions
export const firestoreService = {
  // Create document
  create: async (collection, data, docId = null) => {
    try {
      const docRef = docId 
        ? firestore().collection(collection).doc(docId)
        : firestore().collection(collection).doc();
      
      await docRef.set({
        ...data,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });
      
      return {success: true, id: docRef.id};
    } catch (error) {
      console.error('Firestore create error:', error);
      return {success: false, error: error.message};
    }
  },

  // Read document
  read: async (collection, docId) => {
    try {
      const doc = await firestore().collection(collection).doc(docId).get();
      
      if (doc.exists) {
        return {success: true, data: {id: doc.id, ...doc.data()}};
      } else {
        return {success: false, error: 'Document not found'};
      }
    } catch (error) {
      console.error('Firestore read error:', error);
      return {success: false, error: error.message};
    }
  },

  // Update document
  update: async (collection, docId, data) => {
    try {
      await firestore().collection(collection).doc(docId).update({
        ...data,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });
      
      return {success: true};
    } catch (error) {
      console.error('Firestore update error:', error);
      return {success: false, error: error.message};
    }
  },

  // Delete document
  delete: async (collection, docId) => {
    try {
      await firestore().collection(collection).doc(docId).delete();
      return {success: true};
    } catch (error) {
      console.error('Firestore delete error:', error);
      return {success: false, error: error.message};
    }
  },

  // Query documents
  query: async (collection, queries = [], orderBy = null, limit = null) => {
    try {
      let query = firestore().collection(collection);
      
      // Apply where clauses
      queries.forEach(({field, operator, value}) => {
        query = query.where(field, operator, value);
      });
      
      // Apply ordering
      if (orderBy) {
        query = query.orderBy(orderBy.field, orderBy.direction || 'asc');
      }
      
      // Apply limit
      if (limit) {
        query = query.limit(limit);
      }
      
      const snapshot = await query.get();
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      
      return {success: true, data: docs};
    } catch (error) {
      console.error('Firestore query error:', error);
      return {success: false, error: error.message};
    }
  },

  // Listen to real-time updates
  listen: (collection, docId, callback) => {
    return firestore()
      .collection(collection)
      .doc(docId)
      .onSnapshot(
        (doc) => {
          if (doc.exists) {
            callback({success: true, data: {id: doc.id, ...doc.data()}});
          } else {
            callback({success: false, error: 'Document not found'});
          }
        },
        (error) => {
          console.error('Firestore listen error:', error);
          callback({success: false, error: error.message});
        }
      );
  },
};

// Storage service functions
export const storageService = {
  // Upload file
  upload: async (path, fileUri, metadata = {}) => {
    try {
      const reference = storage().ref(path);
      const task = reference.putFile(fileUri, metadata);
      
      await task;
      const downloadURL = await reference.getDownloadURL();
      
      return {success: true, downloadURL};
    } catch (error) {
      console.error('Storage upload error:', error);
      return {success: false, error: error.message};
    }
  },

  // Download file
  download: async (path) => {
    try {
      const reference = storage().ref(path);
      const downloadURL = await reference.getDownloadURL();
      
      return {success: true, downloadURL};
    } catch (error) {
      console.error('Storage download error:', error);
      return {success: false, error: error.message};
    }
  },

  // Delete file
  delete: async (path) => {
    try {
      const reference = storage().ref(path);
      await reference.delete();
      
      return {success: true};
    } catch (error) {
      console.error('Storage delete error:', error);
      return {success: false, error: error.message};
    }
  },
};

export default {
  initializeFirebase,
  collections,
  firestoreService,
  storageService,
};
