import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LoadingSpinner, CloseIcon } from "../components/ChatIcons";
import FileUploadHandler from "../components/FileUploadHandler";
import {
  SuggestionCards,
  WelcomeSection,
  ChatHeader,
  MessagesList,
  ChatInput,
  AppHeader,
  NotificationComponents,
  QuestionBoxes,
  CreditLimitModal,
  LoginRequiredModal
} from "../components/ChatComponents";
import wellnessLogo from "../assets/wellness-logo.svg";
import trackMyHealthIcon from "../assets/icons/track_my_health.svg";
import historyIcon from "../assets/icons/history.svg";
import downloadIcon from "../assets/icons/download.svg";
import deleteIcon from "../assets/icons/delete.svg";
import refreshIcon from "../assets/icons/refresh.svg";
import dotsIcon from "../assets/icons/dots.svg";
import sendIcon from "../assets/icons/send.svg";
import firstIcon from "../assets/icons/1st.svg";
import secondIcon from "../assets/icons/2nd.svg";
import thirdIcon from "../assets/icons/3rd.svg";
import fourthIcon from "../assets/icons/4th.svg";
import { useGuestUser } from "../context/GuestUserContext";
import {
  sendGuestChatMessage,
  getGuestChatHistory,
  clearGuestChatHistory,
  sendChatMessage,
  getChatHistory,
  clearChatHistory,
  getGuestDocuments,
  getDocuments
} from "../utils/chatService";
import { API_BASE_URL, API_ENDPOINTS } from "../utils/apiConfig";
import SimpleAlert from "../components/SimpleAlert";
import { useSidebar } from "../context/SidebarContext";
import Sidebar from "../components/layout/Sidebar";
import { useTheme } from "../context/ThemeContext";

const WellnessChatPage = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [error, setError] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [fileCreditCost, setFileCreditCost] = useState(5);
  const [confirmUpload, setConfirmUpload] = useState(false);
  const menuRef = useRef(null);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [fileError, setFileError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState("user-123");
  const [authToken, setAuthToken] = useState(null);

  // State to track if user has documents
  const [hasDocuments, setHasDocuments] = useState(false);

  const [showQuestionBoxes, setShowQuestionBoxes] = useState(false);
  const [showCreditLimitModal, setShowCreditLimitModal] = useState(false);
  const [showLoginRequiredModal, setShowLoginRequiredModal] = useState(false);
  
  // Sample questions
  const questions = [
    {
      title: "Health Analysis",
      text: "Can you analyze my lab results and explain what they mean?",
    },
    {
      title: "Health Recommendations",
      text: "What lifestyle changes would you recommend based on my medical history?",
    },
    {
      title: "Doctor Questions",
      text: "What questions should I ask my doctor during my next appointment?",
    },
  ];

  // Helper functions (keep these at the component level)
  const isAskingForFileUpload = (message) => {
    const lowerMessage = message.toLowerCase();
    
    // If user already has documents, don't show upload prompt
    if (hasDocuments) {
      return false;
    }
    
    // Don't show upload box if asking about already uploaded files
    if ((lowerMessage.includes('based on my uploaded file') || 
         lowerMessage.includes('based on my file') ||
         lowerMessage.includes('from my uploaded file') ||
         lowerMessage.includes('my lab results') ||
         lowerMessage.includes('from my file')) &&
        (lowerMessage.includes('what question') || 
         lowerMessage.includes('what should i ask'))) {
      return false;
    }
    
    // Don't show upload box for doctor-related questions
    if (lowerMessage.includes('what questions should i ask') || 
        lowerMessage.includes('questions to ask') || 
        lowerMessage.includes('ask my doctor') ||
        lowerMessage.includes('ask the doctor') ||
        lowerMessage.includes('questions for doctor') ||
        lowerMessage.includes('questions for my doctor')) {
      return false;
    }
    
    // Only show upload box when specifically asking about uploads
    const uploadTerms = ['upload', 'attach', 'send file', 'send a file'];
    if (uploadTerms.some(term => lowerMessage.includes(term))) {
      return true;
    }
    
    // For all other cases, return false
    return false;
  };

  const isAskingForGraph = (message) => {
    const graphRelatedTerms = [
      'graph', 'chart', 'visualize', 'visualization', 'plot', 'display my results', 
      'show my results', 'plot my results', 'diagram', 'draw'
    ];
    
    const lowerMessage = message.toLowerCase();
    return graphRelatedTerms.some(term => lowerMessage.includes(term));
  };

  // Handle card click to send message directly
  const handleCardClick = async (cardTitle) => {
    // Don't proceed if already sending
    if (isSending) return;

    // Only check credits for non-logged in users
    if (!isLoggedIn && credits <= 0) {
      setShowCreditLimitModal(true);
      return;
    }

    // Add user message immediately for better UX
    const userMessageId = Date.now();
    setMessages((prev) => [
      ...prev,
      {
        id: userMessageId,
        text: cardTitle,
        isUser: true,
      },
    ]);

    // Reset question boxes state when user clicks a card
    setShowQuestionBoxes(false);

    // Add a temporary loading message
    const tempLoadingId = Date.now() + 1;
    setMessages((prev) => [
      ...prev,
      {
        id: tempLoadingId,
        isUser: false,
        isLoading: true,
      },
    ]);

    setIsSending(true);

    try {
      let response;
      if (isLoggedIn) {
        // For logged-in users, use authenticated API without any credit checks
        response = await sendChatMessage(
          userId,
          cardTitle,
          hasDocuments,
          authToken
        );
      } else {
        // For guest users, use guest API with credit checks
        console.log('Card click - Sending guest message with hasDocuments:', hasDocuments);
        response = await sendGuestChatMessage(cardTitle, hasDocuments);
        
        // Only update credits for guest users
        if (response.creditsRemaining !== undefined) {
          console.log('Card click - Response creditsRemaining:', response.creditsRemaining);
          console.log('Card click - Current credits before update:', credits);
          console.log('Updating credits from', credits, 'to', response.creditsRemaining);
          updateCredits(response.creditsRemaining);
          
          // Force refresh credits to ensure display is accurate
          setTimeout(() => {
            refreshCredits();
          }, 100);
        } else {
          console.log('Card click - No creditsRemaining in response');
          console.log('Card click - Response:', response);
        }
        
        // Only check for signup needs for guest users
        if (response.status === "error" && response.needsSignup) {
          setShowCreditLimitModal(true);
          return;
        }
      }

      // Remove the temporary loading message
      setMessages((prev) => prev.filter((msg) => msg.id !== tempLoadingId));

      // Get the response text based on user type
      const botResponseText = isLoggedIn
        ? response.data?.response
        : response.data?.response || response.response;

      // Update the UI with the bot response
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          text: botResponseText,
          isUser: false,
          showQuestionBoxes: cardTitle.toLowerCase().match(/^(hi|hello|hey)$/) || 
                             (response.data && response.data.showQuestionBoxes)
        },
      ]);

    } catch (err) {
      console.error("Error sending message:", err);
      // Remove the temporary loading message and any other loading messages
      setMessages((prev) => prev.filter((msg) => !msg.isLoading));
    } finally {
      setIsSending(false);
    }
  };

  // Handle question selection
  const handleQuestionClick = async (questionText) => {
    await handleCardClick(questionText);
  };

  // Get guest user context
  const {
    credits,
    isLoading: creditsLoading,
    needsSignup,
    updateCredits,
    refreshCredits,
    guestFingerprint,
    chatHistory,
    loadGuestChatHistory,
  } = useGuestUser();

  // Initialize file upload handler
  const {
    handleFileClick,
    handleFileChange,
    handleRemoveFile,
    getFileIcon,
    handleFileUpload,
  } = FileUploadHandler({
    isLoggedIn,
    selectedFiles,
    setSelectedFiles,
    fileInputRef,
    setFileError,
    setConfirmUpload,
    credits,
    fileCreditCost,
    setError,
    isUploading,
    setIsUploading,
    setMessages,
    updateCredits,
    setHasDocuments,
    inputValue,
    setShowAlert,
    setInputValue,
    setShowQuestionBoxes,
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Close sidebar when clicking outside
  const handleClickOutside = (e) => {
    if (isSidebarOpen && !e.target.closest('.sidebar') && !e.target.closest('.menu-button')) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSidebarOpen]);

  useEffect(() => {
    // Check if user is logged in
    const authToken = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
    const userData = sessionStorage.getItem('userData') || localStorage.getItem('userData');
    
    if (authToken && userData) {
      setIsLoggedIn(true);
      try {
        const user = JSON.parse(userData);
        setUserId(user.uid);
        setAuthToken(authToken);
      } catch (e) {
        console.error("Error parsing user data", e);
      }
    }
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Refresh credits and load chat history when page loads
  useEffect(() => {
    const initializeChat = async () => {
      const authToken = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
      const userData = sessionStorage.getItem('userData') || localStorage.getItem('userData');
      const pendingGuestMigration = sessionStorage.getItem('pendingGuestMigration');
      
      console.log('Initializing chat with:', {
        authToken: !!authToken,
        userData: !!userData,
        pendingGuestMigration: !!pendingGuestMigration,
        pendingGuestMigrationData: pendingGuestMigration
      });
      
      // Check if we have valid auth data
      if (authToken && userData) {
        try {
          const user = JSON.parse(userData);
          setIsLoggedIn(true);
          setUserId(user.uid);
          setAuthToken(authToken);
          
          console.log('User is logged in, userId:', user.uid);
          
          // Only show loading state if we're migrating from guest
          if (pendingGuestMigration) {
            console.log('Starting guest migration with data:', pendingGuestMigration);
            setIsLoadingHistory(true);  // Show loading only for guest migration
            try {
              const guestData = JSON.parse(pendingGuestMigration);
              console.log('Parsed guest data:', guestData);
              
              // Store the guest fingerprint temporarily for migration
              const guestFingerprint = guestData.fingerprint;
              console.log('Using guest fingerprint for migration:', guestFingerprint);
              
              // Temporarily set the fingerprint in localStorage for API calls
              localStorage.setItem('guestFingerprint', guestFingerprint);
              
              // First get the guest chat history
              const guestResponse = await getGuestChatHistory();
              console.log('Guest chat history response:', guestResponse);
              
              if (guestResponse?.status === "success" && guestResponse.data?.history?.length > 0) {
                // Store the guest history temporarily
                const guestHistory = guestResponse.data.history;
                console.log('Guest history to migrate:', guestHistory);
                
                // Get authenticated user's chat history
                const authResponse = await getChatHistory(user.uid, authToken);
                console.log('Authenticated user chat history response:', authResponse);
                
                if (authResponse?.status === "success") {
                  // Format guest messages to match authenticated format
                  const formattedAuthMessages = [];
                  
                  for (const msg of guestHistory) {
                    formattedAuthMessages.push({
                      id: Date.now() + Math.random(),
                      text: msg.userMessage,
                      isUser: true,
                      timestamp: msg.timestamp,
                      fileData: msg.fileData ? [{
                        name: msg.fileData.name,
                        type: msg.fileData.type,
                        content: msg.fileData.content
                      }] : null,
                    });
                    
                    if (msg.assistantResponse) {
                      formattedAuthMessages.push({
                        id: Date.now() + Math.random() + 1,
                        text: msg.assistantResponse,
                        isUser: false,
                        timestamp: msg.timestamp,
                        chartData: msg.chartData || null,
                      });
                    }
                  }
                  
                  console.log('Formatted guest messages:', formattedAuthMessages);
                  
                  // Format authenticated user's messages
                  const formattedUserMessages = authResponse.data.history
                    .map((msg) => ({
                      id: crypto.randomUUID ? crypto.randomUUID() : Date.now() + Math.random().toString(),
                      text: msg.userMessage,
                      isUser: true,
                      timestamp: msg.timestamp,
                      fileUpload: msg.fileUpload,
                      files: msg.fileUpload ? [{
                        name: msg.fileUpload.filename,
                        type: msg.fileUpload.contentType || 
                              (msg.fileUpload.filename.toLowerCase().endsWith(".pdf") ? "application/pdf" : "image/jpeg"),
                      }] : null,
                    }))
                    .flatMap((userMsg, index) => {
                      const historyItem = authResponse.data.history[index];
                      if (historyItem.assistantResponse) {
                        return [
                          userMsg,
                          {
                            id: `assistant-${userMsg.id}`,
                            text: historyItem.assistantResponse,
                            isUser: false,
                            timestamp: historyItem.timestamp,
                            chartData: historyItem.chartData || null,
                          },
                        ];
                      }
                      return [userMsg];
                    });
                  
                  console.log('Formatted authenticated user messages:', formattedUserMessages);
                  
                  // Combine guest and authenticated messages
                  // Put guest messages first (they were created earlier), then authenticated messages
                  const combinedMessages = [...formattedAuthMessages, ...formattedUserMessages];
                  console.log('Combined messages for migration:', combinedMessages);
                  console.log('Setting messages to combined array with length:', combinedMessages.length);
                  setMessages(combinedMessages);
                  console.log('Messages set successfully');
                  
                  // After successful migration, clear guest data
                  localStorage.removeItem('guestFingerprint');
                  localStorage.removeItem('guest_credits');
                  localStorage.removeItem('hasDocuments');
                  sessionStorage.removeItem('pendingGuestMigration');
                  
                  console.log('Guest migration completed successfully');
                  
                  // Reload the page to ensure all components are properly initialized
                  // with the new logged-in state
                  window.location.reload();
                }
              } else {
                console.log('No guest history to migrate, loading authenticated user history');
                // No guest history, just load authenticated user's history
                await loadChatHistory();
                
                // Clear guest data even if no history to migrate
                localStorage.removeItem('guestFingerprint');
                localStorage.removeItem('guest_credits');
                localStorage.removeItem('hasDocuments');
                sessionStorage.removeItem('pendingGuestMigration');
                
                console.log('No guest history to migrate');
                
                // Reload the page to ensure all components are properly initialized
                // with the new logged-in state
                window.location.reload();
              }
            } catch (err) {
              console.error("Error migrating guest history:", err);
              await loadChatHistory();
              
              // Clear guest data even if migration fails
              localStorage.removeItem('guestFingerprint');
              localStorage.removeItem('guest_credits');
              localStorage.removeItem('hasDocuments');
              sessionStorage.removeItem('pendingGuestMigration');
              
              
              // Reload the page to ensure all components are properly initialized
              // with the new logged-in state
              window.location.reload();
            } finally {
              setIsLoadingHistory(false);  // Hide loading after migration
            }
          } else {
            // console.log('No pending guest migration, loading authenticated user history');
            // No guest history to migrate, just load authenticated user's history
            await loadChatHistory();
          }
          
          return;
        } catch (e) {
          console.error("Error parsing user data", e);
        }
      }

      // Handle guest user initialization
      if (!authToken && !userData) {
        console.log('Initializing guest user');
        try {
          // First refresh credits to ensure we have a guestFingerprint
          await refreshCredits();
          
          // Store the fingerprint in localStorage immediately after getting it
          if (guestFingerprint) {
            localStorage.setItem("guestFingerprint", guestFingerprint);
            // console.log('Stored guest fingerprint:', guestFingerprint);
            
            // Get the file upload credit cost from the status API
            const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.guest.status}`, {
              headers: { "X-Fingerprint": guestFingerprint },
            });
            
            const data = await response.json();
            console.log('Guest status response:', data);
            
            if (data.status === "success") {
              if (data.fileUploadCreditCost) {
                setFileCreditCost(data.fileUploadCreditCost);
              }
              if (data.hasDocuments !== undefined) {
                console.log('Guest status API returned hasDocuments:', data.hasDocuments);
                setHasDocuments(data.hasDocuments);
                localStorage.setItem('hasDocuments', data.hasDocuments.toString());
                console.log('Set hasDocuments to:', data.hasDocuments);
              } else {
                console.log('Guest status API did not return hasDocuments field');
              }
              
              // Load chat history immediately after getting the status
              await loadChatHistory();
            }
          }
        } catch (err) {
          console.error("Error initializing guest:", err);
          setError("Failed to initialize guest session");
        }
      } else {
        console.log('User is authenticated, skipping guest initialization');
      }
    };

    initializeChat();
  }, []);

  // Update the useEffect that handles chat history
  useEffect(() => {
    if (!isLoggedIn && chatHistory && Array.isArray(chatHistory)) {
      console.log("Processing chat history:", chatHistory);
      
      const formattedMessages = chatHistory.flatMap(msg => {
        const messages = [];
        
        // Add user message
        if (msg.userMessage) {
          messages.push({
            id: `user-${msg.timestamp || Date.now()}`,
            text: msg.userMessage,
            isUser: true,
            timestamp: msg.timestamp,
            fileUpload: msg.fileUpload || null,
          });
        }
        
        // Add assistant response if exists
        if (msg.assistantResponse) {
          messages.push({
            id: `assistant-${msg.timestamp || Date.now()}`,
            text: msg.assistantResponse,
            isUser: false,
            timestamp: msg.timestamp,
            chartData: msg.chartData || null,
          });
        }
        
        return messages;
      });
      
      console.log("Setting formatted messages:", formattedMessages);
      setMessages(formattedMessages);
    }
  }, [isLoggedIn, chatHistory]);

  // Add this useEffect to load messages from localStorage on component mount
  useEffect(() => {
    const loadSavedMessages = () => {
      try {
        // Don't load saved messages if we're in the middle of migration
        const pendingGuestMigration = sessionStorage.getItem('pendingGuestMigration');
        if (pendingGuestMigration) {
          console.log('Skipping localStorage message loading during migration');
          return;
        }
        
        const storageKey = getStorageKey();
        if (!storageKey) {
          console.log("No valid storage key available");
          return;
        }

        const savedMessages = localStorage.getItem(storageKey);
        if (savedMessages) {
          const parsedMessages = JSON.parse(savedMessages);
          // console.log('Loading saved messages from localStorage:', parsedMessages);
          
          // Filter out any loading messages to prevent spinners from persisting after refresh
          const messagesWithoutLoading = parsedMessages.filter(msg => !msg.isLoading);
          
          // Check for messages with chart data
          const messagesWithCharts = messagesWithoutLoading.filter(msg => msg.chartData);
          // console.log('Messages with charts found:', messagesWithCharts);
          
          if (messagesWithCharts.length > 0) {
            console.log('Chart data structure:', messagesWithCharts[0].chartData);
          }
          
          setMessages(messagesWithoutLoading);
        }
      } catch (error) {
        console.error('Error loading messages from localStorage:', error);
      }
    };

    loadSavedMessages();
  }, [isLoggedIn, userId, guestFingerprint]); // Add dependencies to reload when user changes

  // Add this helper function at the top level
  const getStorageKey = () => {
    const userData = sessionStorage.getItem('userData') || localStorage.getItem('userData');
    const parsedUserData = userData ? JSON.parse(userData) : null;

    if (isLoggedIn && parsedUserData?.uid) {
      return `chat_messages_${parsedUserData.uid}`;
    } else if (guestFingerprint) {
      return `chat_messages_guest_${guestFingerprint}`;
    }
    return null;
  };

  // Modify loadChatHistory function
  const loadChatHistory = async () => {
    try {
      // First check localStorage for existing messages
      const storageKey = getStorageKey();
      if (!storageKey) {
        console.log("No valid storage key available");
        return;
      }

      const savedMessages = localStorage.getItem(storageKey);
      if (savedMessages) {
        try {
          const parsedMessages = JSON.parse(savedMessages);
          // console.log('Found saved messages in localStorage:', parsedMessages);
          
          // Filter out any loading messages to prevent spinners from persisting after refresh
          const messagesWithoutLoading = parsedMessages.filter(msg => !msg.isLoading);
          
          // If we have messages with charts, use them immediately
          const messagesWithCharts = messagesWithoutLoading.filter(msg => msg.chartData);
          if (messagesWithCharts.length > 0) {
            // console.log('Using messages with charts from localStorage');
            setMessages(messagesWithoutLoading);
            setIsLoadingHistory(false);
            return;
          }
        } catch (error) {
          console.error('Error parsing saved messages:', error);
        }
      }

      const authToken = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
      const userData = sessionStorage.getItem('userData') || localStorage.getItem('userData');
      
      if (!authToken && !guestFingerprint) {
        console.log("Skipping history load - no valid credentials");
        return;
      }

      setIsLoadingHistory(true);
      setError(null);

      let response;

      if (authToken && userData) {
        const user = JSON.parse(userData);
        response = await getChatHistory(user.uid, authToken);
        
        if (response.status === 'error' && response.code === 'TOKEN_EXPIRED') {
          handleTokenExpiration();
          return;
        }
      } else if (guestFingerprint) {
        localStorage.setItem("guestFingerprint", guestFingerprint);
        response = await getGuestChatHistory();
      }

      if (response && response.status === "success" && response.data && response.data.history) {
        // Get current messages before loading history
        const currentMessages = messages || [];
        
        // Check if we're in migration mode
        const pendingGuestMigration = sessionStorage.getItem('pendingGuestMigration');
        const isMigrating = !!pendingGuestMigration;
        
        // Only load history if we don't have any messages OR if we're migrating
        if (currentMessages.length === 0 || isMigrating) {
          console.log('Loading from history. Current messages:', currentMessages.length, 'Is migrating:', isMigrating);
          const formattedMessages = response.data.history
            .map((msg) => ({
              id: crypto.randomUUID ? crypto.randomUUID() : Date.now() + Math.random().toString(),
              text: msg.userMessage,
              isUser: true,
              timestamp: msg.timestamp,
              fileUpload: msg.fileUpload,
              files: msg.fileUpload ? [{
                name: msg.fileUpload.filename,
                type: msg.fileUpload.contentType || 
                      (msg.fileUpload.filename.toLowerCase().endsWith(".pdf") ? "application/pdf" : "image/jpeg"),
              }] : null,
            }))
            .flatMap((userMsg, index) => {
              const historyItem = response.data.history[index];
              if (historyItem.assistantResponse) {
                return [
                  userMsg,
                  {
                    id: `assistant-${userMsg.id}`,
                    text: historyItem.assistantResponse,
                    isUser: false,
                    timestamp: historyItem.timestamp,
                    chartData: historyItem.chartData ? {
                      labels: [...historyItem.chartData.labels],
                      values: [...historyItem.chartData.values],
                      references: [...historyItem.chartData.references],
                      inRange: [...historyItem.chartData.inRange]
                    } : null,
                  },
                ];
              }
              return [userMsg];
            });

          // Save to localStorage with user-specific key
          try {
            localStorage.setItem(storageKey, JSON.stringify(formattedMessages));
          } catch (error) {
            console.error('Error saving messages to localStorage:', error);
          }

          setMessages(formattedMessages);
        } else {
          console.log('Preserving current messages:', currentMessages);
        }

        // Update credits if needed (for guest users)
        if (!isLoggedIn && response.data.creditsRemaining !== undefined) {
          updateCredits(response.data.creditsRemaining);
        }

        // Update document status
        if (response.data.hasDocuments !== undefined) {
          setHasDocuments(response.data.hasDocuments);
        }
      }
    } catch (err) {
      console.error("Error loading chat history:", err);
      if (!isLoadingHistory) {
        setError("Failed to load chat history. Please try again.");
      }
    } finally {
      setIsLoadingHistory(false);
    }
  };

  // Clear chat history from backend
  const handleClearHistory = async () => {
    try {
      setIsLoadingHistory(true);
      if (isLoggedIn) {
        const response = await clearChatHistory(userId, authToken);
        if (response.status === 'success') {
          setMessages([]);
          localStorage.removeItem('chat_messages'); // Clear messages from localStorage
        }
      } else {
        setMessages([]);
        localStorage.removeItem('chat_messages'); // Clear messages from localStorage
      }
      
      // Reset question boxes state when history is cleared
      setShowQuestionBoxes(false);
    } catch (error) {
      console.error('Error clearing history:', error);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  // Modify sendMessage function to use user-specific storage
  const sendMessage = async () => {
    if ((inputValue.trim() === "" && selectedFiles.length === 0) || isSending) return;

    const storageKey = getStorageKey();
    if (!storageKey) {
      console.error("No valid storage key available");
      return;
    }

    const authToken = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
    const userData = sessionStorage.getItem('userData') || localStorage.getItem('userData');

    // For authenticated users, always allow sending messages
    if (authToken && userData) {
      // Continue with sending message
    }
    // For guest users, check credits
    else {
      if (selectedFiles.length > 0 && credits < fileCreditCost) {
        setShowCreditLimitModal(true);
        return;
      } else if (credits <= 0) {
        setShowCreditLimitModal(true);
        return;
      }
    }

    // Check if we have fingerprint for guest operations
    if (!isLoggedIn && !guestFingerprint) {
      try {
        await refreshCredits();
      } catch (err) {
        console.error("Failed to initialize guest:", err);
        setError(
          "There was a problem with your guest session. Please refresh the page."
        );
        return;
      }
    }

    const messageText = inputValue.trim();
    
    // If there are files to upload, handle file upload first
    if (selectedFiles.length > 0) {
      await handleFileUpload();
      return;
    }
    
    // Check message types
    const isUploadQuestion = isAskingForFileUpload(messageText);
    const isGraphQuestion = isAskingForGraph(messageText);

    // Add user message immediately for better UX
    const userMessageId = Date.now();
    setMessages((prev) => [
      ...prev,
      {
        id: userMessageId,
        text: messageText,
        isUser: true,
      },
    ]);

    // Reset question boxes state when user sends a new message
    setShowQuestionBoxes(false);

    // Add a temporary loading message
    const tempLoadingId = Date.now() + 1;
    setMessages((prev) => [
      ...prev,
      {
        id: tempLoadingId,
        isUser: false,
        isLoading: true,
      },
    ]);

    setInputValue(""); // Clear input
    setIsSending(true);
    setError(null);
    
    try {
      // For guest users, make sure we save fingerprint to localStorage
      if (!isLoggedIn && guestFingerprint) {
        localStorage.setItem("guestFingerprint", guestFingerprint);
      }

      // Use the appropriate API based on login status
      let response;

      if (isLoggedIn) {
        // Call authenticated user chat API
        response = await sendChatMessage(
          userId,
          messageText,
          hasDocuments,
          authToken
        );
        
        // Handle token expiration
        if (response.status === 'error' && response.code === 'TOKEN_EXPIRED') {
          handleTokenExpiration();
          return;
        }
      } else {
        // Use the guest chat API
        // console.log('Sending guest message with hasDocuments:', hasDocuments);
        response = await sendGuestChatMessage(messageText, hasDocuments);
        
        // Update credits for guest users immediately when we get the response
        if (!isLoggedIn && response.creditsRemaining !== undefined) {
          // console.log('Response creditsRemaining:', response.creditsRemaining);
          // console.log('Current credits before update:', credits);
          // console.log('Updating credits from', credits, 'to', response.creditsRemaining);
          updateCredits(response.creditsRemaining);
          // Also update localStorage
          localStorage.setItem('guest_credits', response.creditsRemaining.toString());
          console.log('Credits updated in localStorage:', response.creditsRemaining.toString());
          
          // Force refresh credits to ensure display is accurate
          setTimeout(() => {
            refreshCredits();
          }, 100);
        } else {
          console.log('No creditsRemaining in response or user is logged in');
          console.log('Response:', response);
        }
      }

      // Remove the temporary loading message
      setMessages((prev) => prev.filter((msg) => msg.id !== tempLoadingId));

      if (response.status === 'success') {
        // Get the complete response text
        const botResponseText = response.data.response;
        
        console.log('Response data:', response.data);
        console.log('Chart data from response:', response.data.chartData);
        
        // Create the bot message with a deep copy of chart data
        const botMessage = {
          id: Date.now() + 2,
          text: botResponseText,
          isUser: false,
          chartData: response.data.chartData ? JSON.parse(JSON.stringify(response.data.chartData)) : null,
          showQuestionBoxes: messageText.toLowerCase().match(/^(hi|hello|hey)$/) || 
                             (response.data && response.data.showQuestionBoxes)
        };

        console.log('Created bot message:', botMessage);

        // Add file data if present
        if (response.data.fileData) {
          botMessage.fileData = response.data.fileData;
        }

        // Add analysis data if present
        if (response.data.analysis) {
          botMessage.analysis = response.data.analysis;
        }

        // Update the UI with the complete response and handle localStorage
        setMessages((prev) => {
          const newMessages = [...prev.filter(msg => msg.id !== tempLoadingId), botMessage];
          console.log('Updated messages:', newMessages);
          
          // Only save to localStorage if the message contains chart data
          if (botMessage.chartData) {
            try {
              // Filter messages to only include those with chart data
              const messagesWithCharts = newMessages.filter(msg => msg.chartData);
              localStorage.setItem(storageKey, JSON.stringify(messagesWithCharts));
            } catch (error) {
              console.error('Error saving messages to localStorage:', error);
            }
          }
          return newMessages;
        });
        
        // Show question boxes for welcome messages
        if (messageText.toLowerCase().match(/^(hi|hello|hey)$/)) {
          setTimeout(() => {
            setShowQuestionBoxes(true);
          }, 100);
        }

        // Remove the duplicate credit update here since it's already done above
        // if (!isLoggedIn && response.creditsRemaining !== undefined) {
        //   updateCredits(response.creditsRemaining);
        // }
      } else {
        setError(response.message || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error("Error sending message:", err);

      // Remove the temporary loading message and any other loading messages
      setMessages((prev) => prev.filter((msg) => !msg.isLoading));
      setError("Failed to send message. Please try again.");
    } finally {
      // Always ensure loading states are reset
      setIsSending(false);
      setIsLoading(false);  // Add this line to ensure loading state is cleared
    }
  };

  // Handle navigation to signup page
  const handleSignUp = () => {
    // Pass guest fingerprint as query parameter to the signup page
    if (guestFingerprint) {
      navigate(`/signin/signup?fingerprint=${encodeURIComponent(guestFingerprint)}`);
    } else {
      navigate("/signin/signup");
    }
  };

  // Handle navigation to signin page
  const handleSignIn = () => {
    // Don't clear guest state here - it will be cleared after successful migration
    navigate("/signin");
  };

  // Sample suggestion cards data
  const suggestionCards = [
    {
      icon: firstIcon,
      title: "Smartly Analyze My Lab Results",
    },
    {
      icon: secondIcon,
      title: "Help me understand my cholesterol levels",
    },
    {
      icon: thirdIcon,
      title: "What questions should I ask my doctor?",
    },
    {
      icon: fourthIcon,
      title: "Track my health journey progress",
    },
  ];

  // Menu items
  const menuItems = [
    {
      icon: refreshIcon,
      label: "Refresh",
      action: () => {
        if (isLoggedIn) {
          loadChatHistory();
        } else {
          refreshCredits();
        }
        console.log("Refreshing");
      },
    },
    {
      icon: historyIcon,
      label: "History",
      action: () => {
        loadChatHistory();
        console.log("History clicked");
      },
    },
    {
      icon: downloadIcon,
      label: "Download",
      action: () => console.log("Download clicked"),
    },
    {
      icon: deleteIcon,
      label: "Delete",
      action: () => {
        console.log("Delete clicked");
        handleClearHistory();
      },
    },
  ];

  const { theme } = useTheme();

  // Add useEffect to check for documents on load
  useEffect(() => {
    const checkForDocuments = async () => {
      try {
        console.log('Checking for documents, isLoggedIn:', isLoggedIn);
        
        // Don't check for documents if we're in the middle of migration
        const pendingGuestMigration = sessionStorage.getItem('pendingGuestMigration');
        if (pendingGuestMigration) {
          console.log('Skipping document check during migration');
          return;
        }
        
        const response = isLoggedIn 
          ? await getDocuments(userId, authToken)
          : await getGuestDocuments();
        
        console.log('Document check response:', response);
        
        if (response.status === 'success' && response.data?.documents?.length > 0) {
          console.log('Found documents, setting hasDocuments to true');
          setHasDocuments(true);
          // Also store in localStorage/sessionStorage
          localStorage.setItem('hasDocuments', 'true');
        } else {
          console.log('No documents found or response was not successful');
        }
      } catch (error) {
        console.error('Error checking for documents:', error);
      }
    };

    checkForDocuments();
  }, [isLoggedIn, userId, authToken]);

  // Add useEffect to restore hasDocuments from storage
  useEffect(() => {
    const storedHasDocuments = localStorage.getItem('hasDocuments');
    console.log('Checking localStorage for hasDocuments:', storedHasDocuments);
    if (storedHasDocuments === 'true') {
      console.log('Restoring hasDocuments from localStorage to true');
      setHasDocuments(true);
    }
  }, []);

  // Add this function at the top of the component
  const handleTokenExpiration = () => {
    // Clear auth data
    sessionStorage.removeItem('authToken');
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('userData');
    localStorage.removeItem('userData');
    
    // Clear messages from state
    setMessages([]);
    
    // Clear chat history from localStorage
    const storageKey = getStorageKey();
    if (storageKey) {
      localStorage.removeItem(storageKey);
    }
    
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
    
    // Show alert
    alert('Logged in session expired! Please login again.');
    
    // Navigate to login page
    navigate('/signin');
  };

  // Add this near the top of the component, after other useEffect hooks
  useEffect(() => {
    // Log messages whenever they change
    console.log('Messages state updated:', messages);
    
    // Check for chart data in messages
    const messagesWithCharts = messages.filter(msg => msg.chartData);
    if (messagesWithCharts.length > 0) {
      console.log('Messages with charts:', messagesWithCharts);
    }
  }, [messages]);

  // Add this useEffect near the top of the component, after other useEffect hooks
  useEffect(() => {
    // Save messages to localStorage whenever they change
    if (messages.length > 0) {
      try {
        // Don't save messages if we're in the middle of migration
        const pendingGuestMigration = sessionStorage.getItem('pendingGuestMigration');
        if (pendingGuestMigration) {
          console.log('Skipping message save during migration');
          return;
        }
        
        const storageKey = getStorageKey();
        if (!storageKey) {
          console.log("No valid storage key available for saving messages");
          return;
        }
        localStorage.setItem(storageKey, JSON.stringify(messages));
      } catch (error) {
        console.error('Error saving messages to localStorage:', error);
      }
    }
  }, [messages, isLoggedIn, userId, guestFingerprint]); // Add dependencies to ensure proper key updates

  // Add a new useEffect to monitor messages state changes
  useEffect(() => {
    console.log('Messages state changed. Current messages:', messages);
    const messagesWithCharts = messages.filter(msg => msg.chartData);
    if (messagesWithCharts.length > 0) {
      console.log('Current messages with charts:', messagesWithCharts);
    }
  }, [messages]);

  // Add a new useEffect to monitor credits state changes
  useEffect(() => {
    console.log('Credits state changed. Current credits:', credits);
  }, [credits]);

  // Add a new useEffect to monitor hasDocuments state changes
  useEffect(() => {
    console.log('hasDocuments state changed. Current hasDocuments:', hasDocuments);
  }, [hasDocuments]);

  // Cleanup function
  const cleanup = () => {
    if (guestFingerprint) {
      localStorage.removeItem(`chat_messages_guest_${guestFingerprint}`);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#F5F7F9] items-center">
      {/* Header */}
      <AppHeader
        isLoggedIn={isLoggedIn}
        creditsLoading={creditsLoading}
        credits={credits}
        handleSignUp={handleSignUp}
        handleSignIn={handleSignIn}
        wellnessLogo={wellnessLogo}
        onMenuClick={toggleSidebar}
      />

      {/* Main Content Container */}
      <div className="flex-1 flex justify-center items-start p-4 md:p-8 w-[100%] mt-2 relative">
        {/* Sliding Sidebar */}
        {isSidebarOpen && (
          <>
            <div 
              className="sidebar fixed left-0 top-20 h-[calc(100vh-80px)] w-[260px] bg-white transform transition-transform duration-300 ease-in-out z-40 shadow-lg"
              style={{
                transform: isSidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
              }}
            >
              <Sidebar />
            </div>
            {/* Overlay for closing sidebar */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-30"
              onClick={() => setIsSidebarOpen(false)}
            />
          </>
        )}

        {/* Chat Content - Original Design */}
        <div className={`bg-white rounded-[14px] shadow-sm mt-2 lg:mt-[40px] overflow-auto w-[98%] transition-all duration-300 ${
          isSidebarOpen ? 'md:ml-[260px]' : ''
        }`}>
          {/* Chat Interface */}
          <div className="px-4 py-2 flex flex-col h-[80vh]">
            {/* Chat Header with History Tracker and Dots Menu */}
            <ChatHeader
              trackMyHealthIcon={trackMyHealthIcon}
              menuRef={menuRef}
              menuItems={menuItems}
              showMenu={showMenu}
              setShowMenu={setShowMenu}
              isLoading={isLoading}
              isLoadingHistory={isLoadingHistory}
              isSending={isSending}
              isUploading={isUploading}
              refreshIcon={refreshIcon}
              historyIcon={historyIcon}
              downloadIcon={downloadIcon}
              deleteIcon={deleteIcon}
              dotsIcon={dotsIcon}
              loadChatHistory={loadChatHistory}
              refreshCredits={refreshCredits}
              isLoggedIn={isLoggedIn}
              handleClearHistory={handleClearHistory}
              hasMessages={messages.length > 0}
            />

            {/* Loading indicator for history fetch */}
            {isLoadingHistory && (
              <div className="flex justify-center my-4">
                <LoadingSpinner />
                <span className="ml-2 text-gray-500">
                  Loading chat history...
                </span>
              </div>
            )}

            {!isLoadingHistory && messages.length === 0 ? (
              <>
                <div className="flex flex-col gap-3">
                  {/* Welcome Section - Only shown when no messages */}
                  <WelcomeSection />

                  {/* Suggestion Cards - Only shown when no messages */}
                  <SuggestionCards
                    cards={suggestionCards}
                    handleCardClick={handleCardClick}
                  />

                  {/* Sample Analysis Button - Only shown when no messages */}
                  <div className="text-center mb-3">
                    {/* <button
                      className="bg-[#00B9ED] text-white px-6 py-2 font-medium hover:bg-blue-500 transition-colors"
                      style={{ borderRadius: "70px" }}
                    >
                      See a sample analysis
                    </button> */}
                  </div>
                </div>
              </>
            ) : (
              /* Messages Display - Shown when there are messages */
              <MessagesList
                messages={messages}
                messagesEndRef={messagesEndRef}
                showQuestionBoxes={showQuestionBoxes}
                questions={questions}
                handleQuestionClick={handleQuestionClick}
              />
            )}

            {/* Notification components */}
            <NotificationComponents
              error={error}
              fileError={fileError}
              isLoading={isLoading}
              confirmUpload={confirmUpload}
              isLoggedIn={isLoggedIn}
              selectedFiles={selectedFiles}
              fileCreditCost={fileCreditCost}
              credits={credits}
              isUploading={isUploading}
              handleFileUpload={handleFileUpload}
              setSelectedFiles={setSelectedFiles}
              setConfirmUpload={setConfirmUpload}
              needsSignup={needsSignup}
              handleSignUp={handleSignUp}
            />

            {/* Chat Input */}
            <ChatInput
              theme={theme}
              inputValue={inputValue}
              setInputValue={setInputValue}
              selectedFiles={selectedFiles}
              fileInputRef={fileInputRef}
              handleFileClick={handleFileClick}
              getFileIcon={getFileIcon}
              handleRemoveFile={handleRemoveFile}
              handleFileChange={handleFileChange}
              sendMessage={sendMessage}
              handleFileUpload={handleFileUpload}
              isSending={isSending}
              isLoading={isLoading}
              isLoadingHistory={isLoadingHistory}
              isUploading={isUploading}
              needsSignup={needsSignup}
              isLoggedIn={isLoggedIn}
              confirmUpload={confirmUpload}
              sendIcon={sendIcon}
              setConfirmUpload={setConfirmUpload}
              triggerCreditModal={() => setShowCreditLimitModal(true)}
            />

            {/* File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              style={{ display: 'none' }}
              onChange={handleFileChange}
              multiple={isLoggedIn}
            />
          </div>
        </div>
      </div>

      {/* Simple Alert for signup */}
      {showAlert && (
        <SimpleAlert
          message="You've used all your credits. Sign up or log in to continue."
          onSignup={() => navigate("/signup")}
          onLogin={() => navigate("/signin")}
          onClose={() => setShowAlert(false)}
        />
      )}

      {showCreditLimitModal && (
        <CreditLimitModal
          onClose={() => {
            // Pass guest fingerprint when navigating to signup
            if (guestFingerprint) {
              navigate(`/signin/signup?fingerprint=${encodeURIComponent(guestFingerprint)}`);
            } else {
              navigate("/signin/signup");
            }
            setShowCreditLimitModal(false);
          }}
          onProceed={() => {
            setShowCreditLimitModal(false);
            setShowLoginRequiredModal(true);
          }}
        />
      )}

      {showLoginRequiredModal && (
        <LoginRequiredModal
          onLogin={handleSignIn}
          onCreateAccount={handleSignUp}
          guestFingerprint={guestFingerprint}
        />
      )}

      {confirmUpload && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white w-[96%] md:w-3/5 p-12 rounded-lg shadow-xl">
            <div 
              className="border-dashed border-2 border-gray-300 p-6 rounded-lg text-center cursor-pointer"
              onClick={() => fileInputRef.current.click()}
            >
              <p className="text-gray-700 font-medium mb-2">
                Drag and Drop files here or click to browse
              </p>
              <p className="text-sm text-gray-500">
                Limit 1 MB per file. PDF, PNG, JPG, JPEG
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
            </div>

            {selectedFiles.length > 0 && (
              <div className="bg-blue-50 p-3 mt-4 rounded-lg flex justify-between items-center">
                <span className="text-blue-800 text-sm font-medium">
                  📄 Selected file: {selectedFiles[0].name}
                </span>
                <button
                  className="text-blue-600 hover:text-red-600 font-bold ml-4"
                  onClick={() => setSelectedFiles([])}
                >
                  ✕
                </button>
              </div>
            )}

            <div className="flex justify-center gap-4 mt-6">
              <button
                className="bg-[#00B9ED] hover:bg-[#00a0d3] text-white px-6 py-2 rounded-full"
                onClick={handleUploadConfirmation}
                disabled={selectedFiles.length === 0}
                style={{ borderRadius: "100px" }}
              >
                Upload Document
              </button>
              <button
                className="border border-gray-300 px-6 py-2 rounded-full text-gray-600"
                onClick={() => {
                  setConfirmUpload(false);
                  setSelectedFiles([]);
                }}
                style={{ borderRadius: "100px" }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WellnessChatPage;