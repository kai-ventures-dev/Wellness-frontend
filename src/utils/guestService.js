/**
 * Guest User Service
 * Handles API interactions for non-logged-in users, including credit management
 */

import { getFingerprint } from './fingerprint';
import { API_BASE_URL, API_ENDPOINTS } from './apiConfig';

/**
 * Initialize a guest session or retrieve existing one
 * @returns {Promise<Object>} The guest session data
 */
export const initializeGuest = async () => {
  try {
    const fingerprint = await getFingerprint();
    
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.guest.initialize}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Fingerprint': fingerprint
      },
      body: JSON.stringify({ fingerprint })
    });
    
    if (!response.ok) {
      throw new Error(`Failed to initialize guest: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Store the data in localStorage for quick access
    if (data.status === 'success') {
      localStorage.setItem('guest_credits', data.creditsRemaining.toString());
      localStorage.setItem('guest_id', data.guestId);
    }
    
    return data;
  } catch (error) {
    console.error('Error initializing guest session:', error);
    throw error;
  }
};

/**
 * Get current guest user status including credits
 * @returns {Promise<Object>} Current guest status
 */
export const getGuestStatus = async () => {
  try {
    const fingerprint = await getFingerprint();
    
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.guest.status}?fingerprint=${fingerprint}`, {
      headers: {
        'X-Fingerprint': fingerprint
      }
    });
    
    if (!response.ok) {
      throw new Error(`Failed to get guest status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Update stored credit count
    if (data.status === 'success') {
      localStorage.setItem('guest_credits', data.creditsRemaining.toString());
    }
    
    return data;
  } catch (error) {
    console.error('Error getting guest status:', error);
    throw error;
  }
};

/**
 * Send a message and use one credit
 * @param {string} message - The message content
 * @returns {Promise<Object>} Response with remaining credits and bot reply
 */
export const useCredit = async (message) => {
  try {
    const fingerprint = await getFingerprint();
    
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.guest.useCredit}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Fingerprint': fingerprint
      },
      body: JSON.stringify({
        fingerprint,
        message
      })
    });
    
    // Parse the response even if it's an error status
    const data = await response.json();
    
    if (!response.ok) {
      // Return the parsed error data
      return {
        status: 'error',
        needsSignup: response.status === 403,
        message: data.message || `Failed to use credit: ${response.status}`
      };
    }
    
    // Update stored credit count
    if (data.status === 'success') {
      localStorage.setItem('guest_credits', data.creditsRemaining.toString());
    }
    
    return data;
  } catch (error) {
    console.error('Error using credit:', error);
    throw error;
  }
};

/**
 * Get the current credit count from localStorage (for quick UI updates)
 * @returns {number} Current credit count or 0 if not available
 */
export const getLocalCreditCount = () => {
  const credits = localStorage.getItem('guest_credits');
  return credits ? parseInt(credits, 10) : 0;
};