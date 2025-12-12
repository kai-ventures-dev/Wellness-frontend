// apiConfig.js - Configuration for API endpoints

// API base URL from environment variable, with fallback to default
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8080';

// For guest routes, use this prefix
const GUEST_API_PREFIX = '/api/guest';

// Configuration object for different API endpoints
const API_ENDPOINTS = {
  // Guest user endpoints
  guest: {
    initialize: `${GUEST_API_PREFIX}/initialize`,
    status: `${GUEST_API_PREFIX}/status`,
    useCredit: `${GUEST_API_PREFIX}/use-credit`,
    chat: `${GUEST_API_PREFIX}/chat`,
    chatHistory: `${GUEST_API_PREFIX}/chat-history`,
    chatClear: `${GUEST_API_PREFIX}/chat-clear`,
    uploadFile: `${GUEST_API_PREFIX}/upload-file`,
    documents: `${GUEST_API_PREFIX}/documents`
  },
  
  // Chat endpoints for authenticated users
  chat: {
    send: '/api/chat/chat', 
    history: '/api/chat/chat-history', 
    clearHistory: '/api/chat/chat-clear', 
  },
  
  // Add other API endpoints as needed
  auth: {
    login: '/login',
    signup: '/signup/initiate',
    forgotPassword: '/reset-password',
    verifySignup: '/signup/verify',
    resendVerification: '/signup/resend-verification',
    profile: '/api/auth/profile',
    profileUpdate: '/api/auth/profile/update',
    passwordUpdate: '/api/auth/password/update',
    photoUpdate: '/api/auth/profile/update-photo',
    socialLogin: '/api/auth/social-login',
  },
  upload: '/api/upload',  // Changed from '/api/upload' to '/api/documents'
  documents: '/api/documents', // Add this if it's missing

};

/**
 * Helper function to add fingerprint to requests
 * @param {Object} config - Request configuration
 * @param {string} fingerprint - The browser fingerprint
 * @returns {Object} Updated config with fingerprint
 */
const addFingerprintToRequest = (config, fingerprint) => {
  if (!fingerprint) return config;
  
  // Add as a header
  if (!config.headers) {
    config.headers = {};
  }
  config.headers['X-Fingerprint'] = fingerprint;
  
  // Also add to URL params for GET requests
  if (config.method === 'get' || !config.method) {
    if (!config.params) {
      config.params = {};
    }
    config.params.fingerprint = fingerprint;
  }
  
  // Add to body for POST/PUT requests if it's JSON
  if ((config.method === 'post' || config.method === 'put') && 
      config.data && 
      typeof config.data === 'object' &&
      !(config.data instanceof FormData)) {
    config.data.fingerprint = fingerprint;
  }
  
  return config;
};

export {
  API_BASE_URL,
  API_ENDPOINTS,
  addFingerprintToRequest
};