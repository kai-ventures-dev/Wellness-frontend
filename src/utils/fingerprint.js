/**
 * Fingerprint utility for generating and managing unique browser fingerprints
 * Uses a combination of device details to create a semi-persistent identifier
 */

// This function creates a simple fingerprint from browser properties
// In production, consider using a robust library like FingerprintJS
const generateFingerprint = async () => {
    try {
      // Collect browser information
      const userAgent = navigator.userAgent;
      const language = navigator.language;
      const colorDepth = window.screen.colorDepth;
      const pixelRatio = window.devicePixelRatio;
      const screenWidth = window.screen.width;
      const screenHeight = window.screen.height;
      const timezoneOffset = new Date().getTimezoneOffset();
      
      // Optional: Add more entropy with navigator properties if available
      const platform = navigator.platform || '';
      const hardwareConcurrency = navigator.hardwareConcurrency || '';
      const plugins = Array.from(navigator.plugins || []).map(p => p.name).join(',');
      
      // Combine all values into a string
      const dataString = [
        userAgent, language, colorDepth, pixelRatio,
        screenWidth, screenHeight, timezoneOffset,
        platform, hardwareConcurrency, plugins
      ].join('###');
      
      // Hash the string (simple implementation)
      // In production, consider using a more robust hashing algorithm
      const hashValue = await simpleHash(dataString);
      
      return hashValue;
    } catch (error) {
      console.error("Error generating fingerprint:", error);
      
      // Fallback to a random ID if fingerprinting fails
      // Still better than nothing, though less persistent
      return 'fallback-' + Math.random().toString(36).substring(2, 15);
    }
  };
  
  // A simple hash function (for demonstration purposes)
  // In production, use a more robust algorithm
  const simpleHash = async (str) => {
    // Use the Web Crypto API if available for better security
    if (window.crypto && window.crypto.subtle) {
      try {
        const encoder = new TextEncoder();
        const data = encoder.encode(str);
        const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return hashHex;
      } catch (e) {
        // Fallback if Web Crypto fails
        console.warn("Web Crypto hashing failed, using fallback", e);
      }
    }
    
    // Simple fallback hash function
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return 'fp-' + Math.abs(hash).toString(16);
  };
  
  // Get the current fingerprint or generate a new one
  const getFingerprint = async () => {
    // Check if we already have a fingerprint in localStorage
    let fingerprint = localStorage.getItem('guest_fingerprint');
    
    // If not found, generate and save a new one
    if (!fingerprint) {
      fingerprint = await generateFingerprint();
      localStorage.setItem('guest_fingerprint', fingerprint);
    }
    
    return fingerprint;
  };
  
  export { getFingerprint };