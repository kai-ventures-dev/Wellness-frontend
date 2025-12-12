import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, FacebookAuthProvider } from 'firebase/auth';


const firebaseConfig = {
    "apiKey": import.meta.env.VITE_FIREBASE_API_KEY,
    "authDomain": import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    "databaseURL": import.meta.env.VITE_FIREBASE_DATABASE_URL,
    "projectId": import.meta.env.VITE_FIREBASE_PROJECT_ID,
    "storageBucket": import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    "messagingSenderId": import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    "appId": import.meta.env.VITE_FIREBASE_APP_ID,
    "measurementId": import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Validate required Firebase configuration
const requiredFields = ['VITE_FIREBASE_API_KEY', 'VITE_FIREBASE_AUTH_DOMAIN', 'VITE_FIREBASE_PROJECT_ID', 'VITE_FIREBASE_APP_ID'];
const missingFields = requiredFields.filter(field => !import.meta.env[field] || import.meta.env[field].trim() === '');

if (missingFields.length > 0) {
  const errorMessage = `Missing required Firebase environment variables: ${missingFields.join(', ')}\n\n` +
    `Please create a .env file in the root directory with your Firebase configuration.\n` +
    `Required variables:\n` +
    `- VITE_FIREBASE_API_KEY\n` +
    `- VITE_FIREBASE_AUTH_DOMAIN\n` +
    `- VITE_FIREBASE_PROJECT_ID\n` +
    `- VITE_FIREBASE_APP_ID\n` +
    `- VITE_FIREBASE_STORAGE_BUCKET (optional)\n` +
    `- VITE_FIREBASE_MESSAGING_SENDER_ID (optional)\n` +
    `- VITE_FIREBASE_MEASUREMENT_ID (optional)\n` +
    `- VITE_FIREBASE_DATABASE_URL (optional)\n\n` +
    `You can find these values in your Firebase Console under Project Settings > General.`;
  
  console.error(errorMessage);
  
  // Don't initialize Firebase if required config is missing
  if (import.meta.env.DEV) {
    throw new Error(errorMessage);
  }
}

// Validate that apiKey is not empty or undefined
if (!firebaseConfig.apiKey || firebaseConfig.apiKey.trim() === '') {
  const errorMessage = 'Firebase API key is missing or empty. Please check your .env file.';
  console.error(errorMessage);
  if (import.meta.env.DEV) {
    throw new Error(errorMessage);
  }
}

// Initialize Firebase
let app;
let auth;

try {
  app = initializeApp(firebaseConfig);
  // Initialize Firebase Authentication and get a reference to the service
  auth = getAuth(app);
} catch (error) {
  console.error('Firebase initialization error:', error);
  if (import.meta.env.DEV) {
    throw new Error(`Failed to initialize Firebase: ${error.message}. Please check your Firebase configuration in the .env file.`);
  }
  // In production, we might want to handle this more gracefully
  throw error;
}

// Initialize Google Auth Provider
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Initialize Facebook Auth Provider
const facebookProvider = new FacebookAuthProvider();
facebookProvider.addScope('email');
facebookProvider.addScope('public_profile');

// Set custom parameters for better mobile compatibility
facebookProvider.setCustomParameters({
  display: 'popup',
  auth_type: 'reauthenticate'
});

export { auth, googleProvider, facebookProvider };
export default app; 