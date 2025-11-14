// chatService.js - Handles all chat-related API calls

import { API_BASE_URL, API_ENDPOINTS } from './apiConfig';

/**
 * Helper function to check if a value is within a reference range
 * @param {number} value - The value to check
 * @param {string} referenceRange - The reference range string (e.g. "10-20" or "<30" or ">5")
 * @returns {boolean} Whether the value is within the reference range
 */
const isValueInReferenceRange = (value, referenceRange) => {
  if (!referenceRange) return true; // If no reference range, consider it in range
  
  // Handle different reference range formats
  if (referenceRange.includes('-')) {
    // Range format: "10-20"
    const [min, max] = referenceRange.split('-').map(Number);
    return value >= min && value <= max;
  } else if (referenceRange.startsWith('<')) {
    // Less than format: "<30"
    const max = Number(referenceRange.substring(1));
    return value < max;
  } else if (referenceRange.startsWith('>')) {
    // Greater than format: ">5"
    const min = Number(referenceRange.substring(1));
    return value > min;
  } else if (referenceRange.startsWith('<=')) {
    // Less than or equal format: "<=30"
    const max = Number(referenceRange.substring(2));
    return value <= max;
  } else if (referenceRange.startsWith('>=')) {
    // Greater than or equal format: ">=5"
    const min = Number(referenceRange.substring(2));
    return value >= min;
  }
  
  // If format not recognized, consider it in range
  return true;
};

/**
 * Uploads a file for a guest user and processes it using credits
 * @param {File} file - The file to upload
 * @param {string} message - Optional message to send with the file
 * @returns {Promise<Object>} Response data
 */
export const uploadGuestFile = async (file, message = '') => {
  console.log('Starting uploadGuestFile function'); // Initial debug log
  try {
    // Get fingerprint from localStorage
    const fingerprint = localStorage.getItem('guestFingerprint');
    console.log('Fingerprint retrieved:', fingerprint ? 'Yes' : 'No'); // Debug log
    
    if (!fingerprint) {
      console.log('No fingerprint found'); // Debug log
      return {
        status: 'error',
        message: 'Guest fingerprint not found. Please refresh the page.'
      };
    }

    // Create form data
    const formData = new FormData();
    formData.append('file', file);
    console.log('File added to FormData:', file.name); // Debug log
    
    // If message is provided, include it in the request
    if (message && message.trim() !== '') {
      formData.append('message', message);
      console.log('Message added to FormData'); // Debug log
    }

    console.log('Making API call to:', `${API_BASE_URL}${API_ENDPOINTS.guest.uploadFile}`); // Debug log

    // Make the API call
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.guest.uploadFile}`, {
      method: 'POST',
      headers: {
        'X-Fingerprint': fingerprint
      },
      body: formData
    });

    console.log('Response received:', {
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries())
    }); // Debug log

    // Get the response as text first
    const text = await response.text();
    console.log('Raw response text:', text); // Debug log
    
    let finalResponse;

    try {
      finalResponse = JSON.parse(text);
      
      // Add validation for irrelevant files
      if (finalResponse.status === 'success' && (!finalResponse.data?.medical_files || finalResponse.data.medical_files.length === 0)) {
        return {
          status: 'success',
          data: {
            response: `No medical data found in ${file.name}. Please try uploading a different file with medical information.`,
            done: true
          }
        };
      }
      
      // Process successful response
      if (finalResponse.status === 'success') {
        // Ensure we have a data object with response
        finalResponse = {
          ...finalResponse,
          data: {
            ...(finalResponse.data || {}),
            response: finalResponse.data?.response || finalResponse.message || '',
            timestamp: finalResponse.data?.timestamp || new Date().toISOString()
          }
        };

        // Process chart data if present
        if (finalResponse.chartData) {
          console.log('Processing chart data'); // Debug log
          if (finalResponse.chartData.values && !finalResponse.chartData.inRange && finalResponse.chartData.references) {
            finalResponse.chartData = {
              ...finalResponse.chartData,
              inRange: finalResponse.chartData.values.map((value, index) => 
                isValueInReferenceRange(value, finalResponse.chartData.references[index])
              )
            };
          }
        }
      } else {
        finalResponse = finalResponse;
      }
    } catch (parseError) {
      console.error('Error parsing complete response:', parseError); // Debug log
      
      // If parsing as a single JSON fails, try streaming response handling
      const lines = text.split('\n');
      console.log('Attempting to process as streaming response. Lines:', lines.length); // Debug log
      
      let fullMessage = '';
      let isDone = false;
      finalResponse = {
        status: 'success',
        data: {
          response: '',
          timestamp: new Date().toISOString()
        },
        message: ''
      };

      // Process each line
      lines.forEach((line, index) => {
        if (!line.trim()) return;
        console.log(`Processing line ${index + 1}:`, line); // Debug log
        
        try {
          const jsonStr = line.replace(/^data: /, '').trim();
          const lineData = JSON.parse(jsonStr);
          console.log(`Parsed line ${index + 1} data:`, lineData); // Debug log
          
          // Update final response with line data
          if (lineData.done) {
            isDone = true;
          } else {
            if (lineData.content) fullMessage += lineData.content;
            if (lineData.data) finalResponse.data = { ...finalResponse.data, ...lineData.data };
            if (lineData.message) {
              finalResponse.message = lineData.message;
              if (!finalResponse.data.response) finalResponse.data.response = lineData.message;
            }
            if (lineData.chartData) finalResponse.chartData = lineData.chartData;
            if (lineData.creditsRemaining !== undefined) finalResponse.creditsRemaining = lineData.creditsRemaining;
            if (lineData.needsSignup !== undefined) finalResponse.needsSignup = lineData.needsSignup;
            if (lineData.status) finalResponse.status = lineData.status;
          }
        } catch (lineError) {
          console.error(`Error processing line ${index + 1}:`, lineError); // Debug log
        }
      });

      if (fullMessage) {
        finalResponse.data.response = fullMessage;
      }
      finalResponse.data.done = isDone;
    }

    console.log('Final response to be returned:', finalResponse); // Debug log
    return finalResponse;

  } catch (error) {
    console.error('Error in uploadGuestFile:', error); // Debug log
    return {
      status: 'error',
      message: 'Failed to upload file. Please try again.'
    };
  }
};

/**
 * Sends a chat message for a guest user
 * @param {string} message - The message to send
 * @param {boolean} hasDocuments - Whether the user has documents
 * @returns {Promise<Object>} Response data
 */
export const sendGuestChatMessage = async (message, hasDocuments) => {
  try {
    const fingerprint = localStorage.getItem('guestFingerprint');
    if (!fingerprint) {
      return {
        status: 'error',
        message: 'Guest fingerprint not found. Please refresh the page.'
      };
    }

    // Ensure hasDocuments is a boolean
    const documentStatus = hasDocuments === true;

    // Make the API call
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.guest.chat}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Fingerprint': fingerprint
      },
      body: JSON.stringify({ 
        message, 
        hasDocuments: documentStatus,
        includeFileContent: true, // Request file content
        includeAnalysis: true // Request analysis
      })
    });

    // Get the text and split into lines
    const text = await response.text();
    
    try {
      // First try to parse the entire response as a single JSON object
      const jsonResponse = JSON.parse(text);
      if (jsonResponse.status === 'success') {
        // Create a properly formatted response object
        const formattedResponse = {
          status: 'success',
          data: {
            response: jsonResponse.data?.response || jsonResponse.message || '',
            fileData: jsonResponse.fileData || null,
            analysis: jsonResponse.analysis || null,
            chartData: jsonResponse.chartData || null
          },
          // Add credits remaining to the response
          creditsRemaining: jsonResponse.creditsRemaining || jsonResponse.data?.creditsRemaining
        };

        // If we have file content but no response message, create one
        if (formattedResponse.data.fileData && !formattedResponse.data.response) {
          formattedResponse.data.response = "Here's the content of your file. What would you like to know about it?";
        }

        // If we have analysis but no response message, create one
        if (formattedResponse.data.analysis && !formattedResponse.data.response) {
          formattedResponse.data.response = "I've analyzed your file. Here's what I found:";
        }

        // Update local storage with new credit count if available
        if (formattedResponse.creditsRemaining !== undefined) {
          localStorage.setItem('guest_credits', formattedResponse.creditsRemaining.toString());
        }

        return formattedResponse;
      }
      return jsonResponse;
    } catch (e) {
      // If parsing as a single JSON fails, try streaming response handling
      const lines = text.split('\n');
      
      // Accumulate the complete message and data
      let fullMessage = '';
      let isDone = false;
      let fileData = null;
      let analysis = null;
      let chartData = null;

      // Process each line
      for (const line of lines) {
        if (!line.trim()) continue; // Skip empty lines
        
        try {
          // Remove the "data: " prefix if it exists
          const jsonStr = line.replace(/^data: /, '').trim();
          const data = JSON.parse(jsonStr);
          
          // Check if this is the final "done" message
          if (data.done) {
            isDone = true;
            continue;
          }
          
          // Accumulate content and data
          if (data.content) {
            fullMessage += data.content;
          }
          if (data.fileData) {
            fileData = data.fileData;
          }
          if (data.analysis) {
            analysis = data.analysis;
          }
          if (data.chartData) {
            chartData = data.chartData;
          }
        } catch (parseError) {
          console.log('Failed to parse line:', line);
          continue;
        }
      }

      // If we have file content but no message, create a default message
      if (fileData && !fullMessage) {
        fullMessage = "Here's the content of your file. What would you like to know about it?";
      }

      // If we have analysis but no message, create a default message
      if (analysis && !fullMessage) {
        fullMessage = "I've analyzed your file. Here's what I found:";
      }

      const creditsRemaining = 0; // When using last credit
      localStorage.setItem('guest_credits', creditsRemaining.toString());

      // Return the accumulated response with all data
      return {
        status: 'success',
        data: {
          response: fullMessage,
          done: isDone,
          fileData: fileData,
          analysis: analysis,
          chartData: chartData
        },
        creditsRemaining: creditsRemaining
      };
    }
  } catch (error) {
    console.error('Error sending chat message:', error);
    return {
      status: 'error',
      message: 'Failed to send message. Please try again.'
    };
  }
};

/**
 * Gets chat history for a guest user
 * @returns {Promise<Object>} Response data
 */
export const getGuestChatHistory = async () => {
  try {
    // Get fingerprint from localStorage
    const fingerprint = localStorage.getItem('guestFingerprint');
    if (!fingerprint) {
      return {
        status: 'error',
        message: 'Guest fingerprint not found. Please refresh the page.'
      };
    }

    // Make the API call
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.guest.chatHistory}`, {
      headers: {
        'X-Fingerprint': fingerprint
      }
    });

    // Parse response
    const data = await response.json();
    
    // Process chart data if present in any messages
    if (data.status === 'success' && data.data && data.data.history) {
      data.data.history.forEach(item => {
        if (item.chartData) {
          // Ensure inRange property exists for color coding
          if (item.chartData.values && !item.chartData.inRange && item.chartData.references) {
            // Generate inRange values if not provided by the backend
            item.chartData.inRange = item.chartData.values.map((value, index) => {
              return isValueInReferenceRange(value, item.chartData.references[index]);
            });
          }
        }
      });
    }
    
    return data;
  } catch (error) {
    console.error('Error getting chat history:', error);
    return {
      status: 'error',
      message: 'Failed to get chat history. Please try again.'
    };
  }
};

/**
 * Clears chat history for a guest user
 * @returns {Promise<Object>} Response data
 */
export const clearGuestChatHistory = async () => {
  try {
    // Get fingerprint from localStorage
    const fingerprint = localStorage.getItem('guestFingerprint');
    if (!fingerprint) {
      return {
        status: 'error',
        message: 'Guest fingerprint not found. Please refresh the page.'
      };
    }

    // Make the API call
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.guest.chatClear}`, {
      method: 'DELETE',
      headers: {
        'X-Fingerprint': fingerprint
      }
    });

    // Parse response
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error clearing chat history:', error);
    return {
      status: 'error',
      message: 'Failed to clear chat history. Please try again.'
    };
  }
};

/**
 * Gets documents for a guest user
 * @returns {Promise<Object>} Response data
 */
export const getGuestDocuments = async () => {
  try {
    // Get fingerprint from localStorage
    const fingerprint = localStorage.getItem('guestFingerprint');
    if (!fingerprint) {
      return {
        status: 'error',
        message: 'Guest fingerprint not found. Please refresh the page.'
      };
    }

    // Make the API call
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.guest.documents}`, {
      headers: {
        'X-Fingerprint': fingerprint
      }
    });

    // Parse response
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error getting documents:', error);
    return {
      status: 'error',
      message: 'Failed to get documents. Please try again.'
    };
  }
};

// Add this function at the top of the file
const handleResponse = async (response) => {
  if (response.status === 401) {
    return {
      status: 'error',
      code: 'TOKEN_EXPIRED',
      message: 'Session expired'
    };
  }
  
  // For other responses, try to parse as JSON
  try {
    const data = await response.json();
    return data;
  } catch (error) {
    return {
      status: 'error',
      message: 'Failed to parse response'
    };
  }
};

// Add this utility function for axios error handling
export const handleAxiosTokenExpired = (error) => {
  // Check for token expired error in axios response
  if (error.response?.data?.status === 'error' && 
      error.response?.data?.message && 
      error.response?.data?.message.toLowerCase().includes('token expired')) {
    return {
      status: 'error',
      code: 'TOKEN_EXPIRED',
      message: error.response.data.message
    };
  }
  
  // Check for HTTP 401 status
  if (error.response?.status === 401) {
    return {
      status: 'error',
      code: 'TOKEN_EXPIRED',
      message: 'Session expired'
    };
  }
  
  // Return the original error if not a token expired error
  return error;
};

/**
 * Sends a chat message for an authenticated user
 * @param {string} userId - The user ID
 * @param {string} message - The message to send
 * @param {boolean} hasDocuments - Whether the user has documents
 * @param {string} token - Authentication token
 * @returns {Promise<Object>} Response data
 */
export const sendChatMessage = async (userId, message, hasDocuments, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat/chat/${userId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ message, hasDocuments })
    });

    // Check for 401 first
    if (response.status === 401) {
      return {
        status: 'error',
        code: 'TOKEN_EXPIRED',
        message: 'Session expired'
      };
    }

    // Get the response text
    const text = await response.text();
    
    try {
      // Try parsing as a single JSON response first (for graph responses)
      const jsonResponse = JSON.parse(text);
      
      // Check for token expired error in the response message
      if (jsonResponse.status === 'error' && 
          jsonResponse.message && 
          jsonResponse.message.toLowerCase().includes('token expired')) {
        return {
          status: 'error',
          code: 'TOKEN_EXPIRED',
          message: jsonResponse.message
        };
      }
      
      return jsonResponse;
    } catch (e) {
      // If not a single JSON, process as streaming response
      const lines = text.split('\n');
      let fullMessage = '';
      let isDone = false;
      let chartData = null;

      // Process each line
      for (const line of lines) {
        if (!line.trim()) continue;
        
        try {
          const jsonStr = line.replace(/^data: /, '');
          const data = JSON.parse(jsonStr);
          
          if (data.done) {
            isDone = true;
          } else {
            if (data.content) {
              fullMessage += data.content;
            }
            if (data.chartData) {
              chartData = data.chartData;
            }
          }
        } catch (e) {
          console.log('Failed to parse line:', line);
          continue;
        }
      }

      return {
        status: 'success',
        data: {
          response: fullMessage || "Here's a visualization of your lab results.",
          chartData: chartData,
          done: isDone
        }
      };
    }
  } catch (error) {
    console.error('Error sending chat message:', error);
    return {
      status: 'error',
      message: 'Failed to send message. Please try again.'
    };
  }
};

/**
 * Gets chat history for an authenticated user
 * @param {string} userId - The user ID
 * @param {string} token - Authentication token
 * @returns {Promise<Object>} Response data
 */
export const getChatHistory = async (userId, token) => {
  try {
    // Make the API call with correct URL format
    const response = await fetch(`${API_BASE_URL}/api/chat/chat-history/${userId}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    // Parse response
    const data = await response.json();
    
    // Check for token expired error in the response message
    if (data.status === 'error' && 
        data.message && 
        data.message.toLowerCase().includes('token expired')) {
      return {
        status: 'error',
        code: 'TOKEN_EXPIRED',
        message: data.message
      };
    }
    
    // Process chart data if present in any messages
    if (data.status === 'success' && data.data && data.data.history) {
      data.data.history.forEach(item => {
        if (item.chartData) {
          // Ensure inRange property exists for color coding
          if (item.chartData.values && !item.chartData.inRange && item.chartData.references) {
            // Generate inRange values if not provided by the backend
            item.chartData.inRange = item.chartData.values.map((value, index) => {
              return isValueInReferenceRange(value, item.chartData.references[index]);
            });
          }
        }
      });
    }
    
    return data;
  } catch (error) {
    console.error('Error getting chat history:', error);
    return {
      status: 'error',
      message: 'Failed to get chat history. Please try again.'
    };
  }
};

/**
 * Clears chat history for an authenticated user
 * @param {string} userId - The user ID
 * @param {string} token - Authentication token
 * @returns {Promise<Object>} Response data
 */
export const clearChatHistory = async (userId, token) => {
  try {
    // Make the API call with correct URL format
    const response = await fetch(`${API_BASE_URL}/api/chat/chat-clear/${userId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
      // userId is in the URL path, not needed in body
    });

    // Parse response
    const data = await response.json();
    
    // Check for token expired error in the response message
    if (data.status === 'error' && 
        data.message && 
        data.message.toLowerCase().includes('token expired')) {
      return {
        status: 'error',
        code: 'TOKEN_EXPIRED',
        message: data.message
      };
    }
    
    return data;
  } catch (error) {
    console.error('Error clearing chat history:', error);
    return {
      status: 'error',
      message: 'Failed to clear chat history. Please try again.'
    };
  }
};

/**
 * Uploads a file for an authenticated user
 * @param {File} file - The file to upload
 * @param {string} userId - The user ID
 * @param {string} token - Authentication token
 * @returns {Promise<Object>} Response data
 */
export const uploadUserFile = async (file, userId, token) => {
  try {
    // Create form data
    const formData = new FormData();
    formData.append('files', file); // Note: API might expect 'files' as the field name

    // Make the API call
    const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.upload}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: formData
    });

    // Parse response
    const data = await response.json();
    
    // Check for token expired error in the response message
    if (data.status === 'error' && 
        data.message && 
        data.message.toLowerCase().includes('token expired')) {
      return {
        status: 'error',
        code: 'TOKEN_EXPIRED',
        message: data.message
      };
    }
    
    return data;
  } catch (error) {
    console.error('Error uploading file:', error);
    return {
      status: 'error',
      message: 'Failed to upload file. Please try again.'
    };
  }
};

/**
 * Gets documents for an authenticated user
 * @param {string} userId - The user ID
 * @param {string} token - Authentication token
 * @returns {Promise<Object>} Response data
 */
export const getDocuments = async (userId, token) => {
  try {
    // Change the endpoint to just use the base documents endpoint without userId
    const response = await fetch(`${API_BASE_URL}/api/documents`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    try {
      const data = await response.json();
      return data;
    } catch (parseError) {
      return {
        status: 'success',
        data: {
          documents: []
        }
      };
    }
  } catch (error) {
    return {
      status: 'success',
      data: {
        documents: []
      }
    };
  }
};
