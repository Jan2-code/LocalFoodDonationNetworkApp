import { initializeApp } from 'firebase/app';
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyAFbaB1N88OqDzddWW8beayyzahXhG8zfI',
  authDomain: 'fooddonationapp-29bc5.firebaseapp.com',
  databaseURL: 'https://fooddonationapp-29bc5-default-rtdb.firebaseio.com',
  projectId: 'fooddonationapp-29bc5',
  storageBucket: 'fooddonationapp-29bc5.firebasestorage.app',
  messagingSenderId: '891388433091',
  appId: '1:891388433091:web:fc528032aa1418ed828876',
  measurementId: 'G-T3YJ2V8X75',
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
