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

if (import.meta.env.DEV) {
  console.log('Firebase Config Check:');
  
  const requiredFields = ['VITE_FIREBASE_API_KEY', 'VITE_FIREBASE_AUTH_DOMAIN', 'VITE_FIREBASE_PROJECT_ID', 'VITE_FIREBASE_APP_ID'];
  const missingFields = requiredFields.filter(field => !import.meta.env[field]);
  
  if (missingFields.length > 0) {
    console.error('Missing required environment variables:', missingFields);
    console.error('Please create a .env file with your Firebase configuration');
  }
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Initialize Facebook Auth Provider
export const facebookProvider = new FacebookAuthProvider();
facebookProvider.addScope('email');
facebookProvider.addScope('public_profile');

// Set custom parameters for better mobile compatibility
facebookProvider.setCustomParameters({
  display: 'popup',
  auth_type: 'reauthenticate'
});

export default app; 