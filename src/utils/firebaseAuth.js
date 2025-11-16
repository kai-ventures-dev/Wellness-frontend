import { 
  signInWithPopup, 
  signInWithRedirect, 
  getRedirectResult,
  signOut as firebaseSignOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth, googleProvider, facebookProvider } from './firebase';
import { API_BASE_URL, API_ENDPOINTS } from './apiConfig';

export const signInWithGoogle = async () => {
  try {
    // First try popup authentication
    console.log('Attempting Google sign-in with popup...');
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Create user data object
    const userData = {
      uid: user.uid,
      email: user.email,
      firstName: user.displayName?.split(' ')[0] || '',
      lastName: user.displayName?.split(' ').slice(1).join(' ') || '',
      displayName: user.displayName,
      photoURL: user.photoURL,
      emailVerified: user.emailVerified,
      provider: 'google'
    };

    // Get the ID token
    const idToken = await user.getIdToken();
    
    // Send user data to your backend
    const backendResult = await sendUserToBackend(userData, idToken);
    
    return { 
      success: true, 
      user: { 
        ...userData, 
        idToken: backendResult.idToken || idToken,
        accessToken: user.accessToken 
      } 
    };
  } catch (error) {
    console.error('Google popup sign-in error:', error);
    
    // Check if this is a COOP error but authentication actually succeeded
    if (error.message && error.message.includes('Cross-Origin-Opener-Policy')) {
      // Check if we actually have a user (authentication succeeded despite the error)
      const currentUser = auth.currentUser;
      if (currentUser) {
        console.log('COOP error detected but authentication succeeded, proceeding...');
        
        // Create user data object
        const userData = {
          uid: currentUser.uid,
          email: currentUser.email,
          firstName: currentUser.displayName?.split(' ')[0] || '',
          lastName: currentUser.displayName?.split(' ').slice(1).join(' ') || '',
          displayName: currentUser.displayName,
          photoURL: currentUser.photoURL,
          emailVerified: currentUser.emailVerified,
          provider: 'google'
        };

        // Get the ID token
        const idToken = await currentUser.getIdToken();
        
        // Send user data to your backend
        const backendResult = await sendUserToBackend(userData, idToken);
        
        return { 
          success: true, 
          user: { 
            ...userData, 
            idToken: backendResult.idToken || idToken,
            accessToken: currentUser.accessToken 
          } 
        };
      }
    }
    
    // Handle specific organization restriction error
    if (error.code === 'auth/popup-closed-by-user') {
      throw new Error('Sign-in was cancelled. Please try again.');
    } else if (error.message && error.message.includes('organization')) {
      throw new Error('Access restricted. Please contact your administrator or use a different Google account.');
    } else if (error.code === 'auth/popup-blocked') {
      throw new Error('Pop-up was blocked. Please allow pop-ups for this site and try again.');
    } else if (error.code === 'auth/account-exists-with-different-credential') {
      throw new Error('An account already exists with this email using a different sign-in method.');
    } else if (error.code === 'auth/invalid-credential') {
      throw new Error('Invalid credentials. Please try again.');
    } else if (error.message && error.message.includes('Cross-Origin-Opener-Policy')) {
      // Handle COOP error by falling back to redirect
      console.log('COOP error detected, falling back to redirect authentication...');
      try {
        await signInWithRedirect(auth, googleProvider);
        return { 
          success: true, 
          redirect: true,
          message: 'Redirecting to Google for authentication...'
        };
      } catch (redirectError) {
        console.error('Google redirect sign-in error:', redirectError);
        throw new Error('Authentication failed. Please try again.');
      }
    } else {
      throw error;
    }
  }
};

// Handle Facebook Sign In
export const signInWithFacebook = async () => {
  try {
    // First try popup authentication
    console.log('Attempting Facebook sign-in with popup...');
    const result = await signInWithPopup(auth, facebookProvider);
    const user = result.user;
    
    // Create user data object
    const userData = {
      uid: user.uid,
      email: user.email,
      firstName: user.displayName?.split(' ')[0] || '',
      lastName: user.displayName?.split(' ').slice(1).join(' ') || '',
      displayName: user.displayName,
      photoURL: user.photoURL,
      emailVerified: user.emailVerified,
      provider: 'facebook'
    };

    // Get the ID token
    const idToken = await user.getIdToken();
    
    // Send user data to your backend
    const backendResult = await sendUserToBackend(userData, idToken);
    
    return { 
      success: true, 
      user: { 
        ...userData, 
        idToken: backendResult.idToken || idToken,
        accessToken: user.accessToken 
      } 
    };
  } catch (error) {
    console.error('Facebook popup sign-in error:', error);
    
    // Check if this is a COOP error but authentication actually succeeded
    if (error.message && error.message.includes('Cross-Origin-Opener-Policy')) {
      // Check if we actually have a user (authentication succeeded despite the error)
      const currentUser = auth.currentUser;
      if (currentUser) {
        console.log('COOP error detected but authentication succeeded, proceeding...');
        
        // Create user data object
        const userData = {
          uid: currentUser.uid,
          email: currentUser.email,
          firstName: currentUser.displayName?.split(' ')[0] || '',
          lastName: currentUser.displayName?.split(' ').slice(1).join(' ') || '',
          displayName: currentUser.displayName,
          photoURL: currentUser.photoURL,
          emailVerified: currentUser.emailVerified,
          provider: 'facebook'
        };

        // Get the ID token
        const idToken = await currentUser.getIdToken();
        
        // Send user data to your backend
        const backendResult = await sendUserToBackend(userData, idToken);
        
        return { 
          success: true, 
          user: { 
            ...userData, 
            idToken: backendResult.idToken || idToken,
            accessToken: currentUser.accessToken 
          } 
        };
      }
    }
    
    if (error.code === 'auth/popup-closed-by-user') {
      throw new Error('Sign-in was cancelled. Please try again.');
    } else if (error.code === 'auth/popup-blocked') {
      throw new Error('Pop-up was blocked. Please allow pop-ups for this site and try again.');
    } else if (error.code === 'auth/account-exists-with-different-credential') {
      throw new Error('An account already exists with this email using a different sign-in method.');
    } else if (error.code === 'auth/invalid-credential') {
      throw new Error('Invalid credentials. Please try again.');
    } else if (error.code === 'auth/operation-not-allowed') {
      throw new Error('Facebook sign-in is not enabled. Please contact support.');
    } else if (error.message && error.message.includes('Cross-Origin-Opener-Policy')) {
      // Handle COOP error by falling back to redirect
      console.log('COOP error detected, falling back to redirect authentication...');
      try {
        await signInWithRedirect(auth, facebookProvider);
        return { 
          success: true, 
          redirect: true,
          message: 'Redirecting to Facebook for authentication...'
        };
      } catch (redirectError) {
        console.error('Facebook redirect sign-in error:', redirectError);
        throw new Error('Authentication failed. Please try again.');
      }
    } else {
      throw error;
    }
  }
};

// Send user data to your backend
const sendUserToBackend = async (userData, accessToken) => {
  try {
    console.log('Social login user data:', userData);
    console.log('Access token:', accessToken);
    
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.auth.socialLogin}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        user: {
          uid: userData.uid,
          email: userData.email,
          provider: userData.provider
        },
        accessToken: accessToken
      })
    });

    const result = await response.json();
    console.log('Backend response:', result);
    
    if (response.ok && result.status === 'success') {
      console.log('Backend authentication successful');
      return {
        status: 'success',
        user: result.user || userData,
        idToken: result.idToken || accessToken
      };
    } else {
      console.error('Backend response error:', result);
      throw new Error(result.message || result.details || 'Backend authentication failed');
    }
  } catch (error) {
    console.error('Error sending user data to backend:', error);
    // If backend fails, still return the user data with the original token
    console.log('Falling back to local authentication with token:', accessToken);
    return {
      status: 'success',
      user: userData,
      idToken: accessToken
    };
  }
};

// Sign out
export const signOut = async () => {
  try {
    await firebaseSignOut(auth);
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('userData');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    localStorage.removeItem('rememberedUser');
    
    // Restore original guest fingerprint if it exists
    const originalGuestFingerprint = sessionStorage.getItem('originalGuestFingerprint');
    if (originalGuestFingerprint) {
      localStorage.setItem('guestFingerprint', originalGuestFingerprint);
      sessionStorage.removeItem('originalGuestFingerprint');
    }
    
    // IMPORTANT: Do NOT clear guest-related data
    // Preserve guest fingerprint, credits, and chat history
    // This allows users to return to their guest session after logout
    // The following items should NOT be removed:
    // - guestFingerprint
    // - guest_credits  
    // - guest_id
    // - chat_messages (for guest users)
    // - hasDocuments
    // - Any other guest-related localStorage items
  } catch (error) {
    console.error('Sign out error:', error);
    throw error;
  }
};

// Get current user
export const getCurrentUser = () => {
  return auth.currentUser;
};

// Listen to auth state changes
export const onAuthStateChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

export const handleRedirectResult = async () => {
  try {
    const result = await getRedirectResult(auth);
    if (result) {
      const user = result.user;
      const userData = {
        uid: user.uid,
        email: user.email,
        firstName: user.displayName?.split(' ')[0] || '',
        lastName: user.displayName?.split(' ').slice(1).join(' ') || '',
        displayName: user.displayName,
        photoURL: user.photoURL,
        emailVerified: user.emailVerified,
        provider: result.providerId
      };

      // Get the ID token
      const idToken = await user.getIdToken();
      
      const backendResult = await sendUserToBackend(userData, idToken);
      return { 
        success: true, 
        user: { 
          ...userData, 
          idToken: backendResult.idToken || idToken,
          accessToken: user.accessToken 
        }, 
        accessToken: backendResult.idToken || idToken 
      };
    }
    return null;
  } catch (error) {
    console.error('Redirect result error:', error);
    throw error;
  }
}; 