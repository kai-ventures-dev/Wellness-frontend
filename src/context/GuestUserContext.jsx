import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { API_BASE_URL, API_ENDPOINTS } from "../utils/apiConfig";

// Create the guest user context
const GuestUserContext = createContext();

// Helper to get a unique fingerprint or generate one
const getOrGenerateFingerprint = () => {
  // First try to get from localStorage
  let fingerprint = localStorage.getItem("guestFingerprint");

  // If not found in localStorage, check if we have an original fingerprint in sessionStorage
  if (!fingerprint) {
    const originalFingerprint = sessionStorage.getItem('originalGuestFingerprint');
    if (originalFingerprint) {
      // Restore the original fingerprint
      localStorage.setItem("guestFingerprint", originalFingerprint);
      sessionStorage.removeItem('originalGuestFingerprint');
      fingerprint = originalFingerprint;
      console.log('Restored original guest fingerprint:', fingerprint);
    }
  }

  // If still not found, generate a new one
  if (!fingerprint) {
    // This is a very simple fingerprint - in a real app, you'd use a library like FingerprintJS
    fingerprint =
      "guest-" +
      Math.random().toString(36).substring(2, 15) +
      "-" +
      Math.random().toString(36).substring(2, 15) +
      "-" +
      Date.now().toString(36);

    // Store for future use
    localStorage.setItem("guestFingerprint", fingerprint);
    console.log('Generated new guest fingerprint:', fingerprint);
  }

  return fingerprint;
};

// Provider component
export const GuestUserProvider = ({ children }) => {
  const [credits, setCredits] = useState(8); // Default starting credits
  const [isLoading, setIsLoading] = useState(true);
  const [needsSignup, setNeedsSignup] = useState(false);
  const [error, setError] = useState(null);
  const [guestFingerprint, setGuestFingerprint] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);

  // Initialize or refresh guest status
  const refreshCredits = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Get or generate fingerprint
      const fingerprint = getOrGenerateFingerprint();
      // Store it immediately
      localStorage.setItem("guestFingerprint", fingerprint);
      setGuestFingerprint(fingerprint);

      // First check status
      const statusResponse = await axios.get(
        `${API_BASE_URL}${API_ENDPOINTS.guest.status}`,
        {
          headers: {
            "X-Fingerprint": fingerprint,
          },
          params: {
            fingerprint: fingerprint,
          },
        }
      );

      console.log("Status response:", statusResponse.data);

      // If guest needs initialization
      if (statusResponse.data.needsInitialization) {
        // Initialize guest
        const initResponse = await axios.post(
          `${API_BASE_URL}${API_ENDPOINTS.guest.initialize}`,
          { fingerprint },
          {
            headers: { "X-Fingerprint": fingerprint },
          }
        );

        console.log("Init response:", initResponse.data);

        if (initResponse.data.status === "success") {
          setCredits(initResponse.data.creditsRemaining);
          setNeedsSignup(initResponse.data.creditsRemaining <= 0);
        }
      } else {
        // Just update the state with the status info
        setCredits(statusResponse.data.creditsRemaining);
        setNeedsSignup(statusResponse.data.needsSignup);
      }

      if (statusResponse.data.status === "success") {
        setCredits(statusResponse.data.creditsRemaining);
        setNeedsSignup(statusResponse.data.needsSignup);
        
        // Update this part
        const historyResponse = await axios.get(
          `${API_BASE_URL}${API_ENDPOINTS.guest.chatHistory}`,
          {
            headers: {
              "X-Fingerprint": fingerprint,
            },
          }
        );
        
        if (historyResponse.data.status === "success" && historyResponse.data.data?.history) {
          setChatHistory(historyResponse.data.data.history);
          console.log("Initial chat history loaded:", historyResponse.data.data.history);
        }
      }
    } catch (err) {
      console.error("Error refreshing guest status:", err);
      setError("Failed to initialize guest session");
    } finally {
      setIsLoading(false);
    }
  };

  // Update credits in context
  const updateCredits = (newCreditCount) => {
    const finalCount = Math.max(0, newCreditCount); // Ensure we never go below 0
    setCredits(finalCount);
    setNeedsSignup(finalCount <= 0);
    localStorage.setItem('guest_credits', finalCount.toString());
  };

  // Initialize on first load
  // useEffect(() => {
  //   refreshCredits();
  // }, []);
// Initialize on first load - ONLY for guest users
useEffect(() => {
  // Check if user is logged in before calling refreshCredits
  const authToken = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
  const userData = sessionStorage.getItem('userData') || localStorage.getItem('userData');
  
  // Only refresh credits if user is NOT logged in
  if (!authToken || !userData) {
    refreshCredits();
  }
}, []);

  // Add this useEffect to GuestUserContext
  useEffect(() => {
    const handleStorageChange = () => {
      const storedCredits = localStorage.getItem('guest_credits');
      if (storedCredits !== null) {
        const newCredits = parseInt(storedCredits, 10);
        setCredits(newCredits);
        setNeedsSignup(newCredits <= 0);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Update the loadGuestChatHistory function
  const loadGuestChatHistory = async () => {
    if (!guestFingerprint) return;
    
    try {
      const response = await axios.get(
        `${API_BASE_URL}${API_ENDPOINTS.guest.chatHistory}`,
        {
          headers: {
            "X-Fingerprint": guestFingerprint,
          },
        }
      );
      
      if (response.data.status === "success" && response.data.data?.history) {
        // Make sure we're setting the correct part of the response
        setChatHistory(response.data.data.history);
        console.log("Chat history loaded:", response.data.data.history);
      }
    } catch (err) {
      console.error("Error loading chat history:", err);
    }
  };

  // Value to provide through context
  const value = {
    credits,
    isLoading,
    needsSignup,
    error,
    guestFingerprint,
    chatHistory,
    updateCredits,
    refreshCredits,
    loadGuestChatHistory,
  };

  return (
    <GuestUserContext.Provider value={value}>
      {children}
    </GuestUserContext.Provider>
  );
};

// Custom hook to use the guest user context
export const useGuestUser = () => {
  const context = useContext(GuestUserContext);
  if (context === undefined) {
    throw new Error("useGuestUser must be used within a GuestUserProvider");
  }
  return context;
};
