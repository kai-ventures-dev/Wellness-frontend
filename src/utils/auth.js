export const checkAuth = () => {
  // First check sessionStorage
  let token = sessionStorage.getItem('authToken');
  let userData = sessionStorage.getItem('userData');

  // If not in sessionStorage, check localStorage
  if (!token || !userData) {
    token = localStorage.getItem('authToken');
    userData = localStorage.getItem('userData');
  }

  if (token && userData) {
    try {
      userData = JSON.parse(userData);
      return {
        isAuthenticated: true,
        userData,
        token
      };
    } catch (error) {
      logout();
    }
  }

  return {
    isAuthenticated: false,
    userData: null,
    token: null
  };
};

export const logout = () => {
  // Always clear sessionStorage
  sessionStorage.removeItem('authToken');
  sessionStorage.removeItem('userData');
  
  // Check if remember me was enabled
  const rememberedUser = localStorage.getItem('rememberedUser');
  if (!rememberedUser) {
    // Only clear localStorage if remember me was not checked
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
  }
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
}; 