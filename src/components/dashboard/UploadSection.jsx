import React, { useState , useEffect} from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useGuestUser } from '../../context/GuestUserContext';
import axios from 'axios';
import DocumentsTable from './DocumentsTable';
import { Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../utils/apiConfig';
import { handleAxiosTokenExpired } from '../../utils/chatService';


const UploadSection = ({ documents = [], onDocumentsUpdate, onDeleteDocument }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const { theme } = useTheme();
  const navigate = useNavigate();
  
  // Guest user context for credit management
  const { credits, updateCredits, guestFingerprint } = useGuestUser();
  
  // Check if user is logged in
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authToken, setAuthToken] = useState(null);
  
  // File upload credit cost (same as chat page)
  const fileCreditCost = 5;
  
  // State for guest user documents
  const [guestDocuments, setGuestDocuments] = useState([]);
  const [loadingDocuments, setLoadingDocuments] = useState(false);

  // Custom color to replace info
  const customColor = "#00B9ED";
  
  // Heading style
  const headingStyle = {
    fontFamily: "Roboto",
    fontWeight: 500,
    fontSize: "20px",
    lineHeight: "30px",
    letterSpacing: "0%",
    verticalAlign: "middle"
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles(prevFiles => [...prevFiles, ...droppedFiles]);
  };

  const handleFileInput = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(prevFiles => [...prevFiles, ...selectedFiles]);
  };

  // Check login status on component mount
  useEffect(() => {
    const authToken = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
    const userData = sessionStorage.getItem('userData') || localStorage.getItem('userData');
    
    if (authToken && userData) {
      setIsLoggedIn(true);
      setAuthToken(authToken);
    }
  }, []);

  // Fetch guest documents
  const fetchGuestDocuments = async () => {
    if (isLoggedIn) return; // Only fetch for guest users
    
    const fingerprint = localStorage.getItem('guestFingerprint');
    if (!fingerprint) return;
    
    setLoadingDocuments(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/api/guest/documents`, {
        headers: {
          'X-Fingerprint': fingerprint,
        },
      });
      
             if (response.data.status === 'success' && response.data.data?.documents) {
         setGuestDocuments(response.data.data.documents);
       }
    } catch (error) {
      console.error('Error fetching guest documents:', error);
      
      // // Check for token expired error (though this is for guest users, it's good to have)
      // const tokenExpiredError = handleAxiosTokenExpired(error);
      // if (tokenExpiredError.code === 'TOKEN_EXPIRED') {
      //   alert('Session expired! Please refresh the page.');
      //   return;
      // }
    } finally {
      setLoadingDocuments(false);
    }
  };

  // Load guest documents when component mounts or when not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      fetchGuestDocuments();
    }
  }, [isLoggedIn]);

  const handleUpload = async () => {
    // Check credits for guest users before upload
    if (!isLoggedIn && credits < fileCreditCost * files.length) {
      setMessage(`You need ${fileCreditCost * files.length} credits to upload ${files.length} file(s). You have ${credits} credits remaining. Please sign up or log in to continue.`);
      return;
    }

    const formData = new FormData();
    
    if (isLoggedIn) {
      // For logged-in users, use 'files' (plural)
      files.forEach(file => {
        formData.append('files', file);
      });
    } else {
      // For guest users, use 'file' (singular) - same as chat page
      files.forEach(file => {
        formData.append('file', file);
      });
    }

    if (customPrompt) {
      formData.append('custom_prompt', customPrompt);
    }

    // Add additional parameters for guest users (same as chat page)
    if (!isLoggedIn) {
      formData.append('includeContent', 'true');
      formData.append('includeAnalysis', 'true');
      formData.append('includeOcr', 'true');
      formData.append('fullContent', 'true');
    }

    setLoading(true);
    setMessage('');
    setSuccessMessage('');

    const token = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');

    try {
      let response;
      
      if (isLoggedIn) {
        // For logged-in users, use the regular upload API
        response = await axios.post(`${API_BASE_URL}/api/upload`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`,
          },
        });
      } else {
        // For guest users, use the guest upload API
        const fingerprint = localStorage.getItem('guestFingerprint');
        if (!fingerprint) {
          setMessage('Guest session not found. Please refresh the page and try again.');
          return;
        }

         // Use the guest upload endpoint
         response = await axios.post(`${API_BASE_URL}/api/guest/upload-file`, formData, {
           headers: {
             'Content-Type': 'multipart/form-data',
             'X-Fingerprint': fingerprint,
           },
         });
      }
      
      console.log('Upload response:', response.data);
      
      // Check the response message and handle different scenarios
      const responseMessage = response.data.message;
      
      // Handle different response scenarios
      if (responseMessage && responseMessage.includes('too large')) {
        // File size exceeded
        setMessage('The file is too large. Please try uploading a smaller file for max size of 5MB with valid medical data.');
      } else if (responseMessage && responseMessage.includes('No medical data found')) {
        // No medical data found
        setMessage('No medical data found in the uploaded files. Please try uploading medical documents like lab reports, prescriptions, or health records.');
      }
      else if (responseMessage && responseMessage.includes('Analysis was not successful')) {
        // No medical data found
        setMessage('Analysis was not successful. Please try uploading a different file with valid medical data.');
      }
      else {
        // Success case - construct the document objects from the response
        const newDocuments = files.map((file, index) => ({
          id: Date.now() + index, // Generate a unique ID for each file
          name: file.name,
          type: file.type || 'pdf',
          date: new Date().toLocaleDateString(),
          status: 'Processed',
          size: file.size,
          storageUrl: response.data.file_details?.[index]?.storageUrl || '',
          extractedText: response.data.file_details?.[index]?.extractedText || ''
        }));

        // Update state with the processed files
        const updatedDocuments = [...documents, ...newDocuments];

        // Set success message
        setSuccessMessage('File uploaded successfully!');

        // Update credits for guest users
        if (!isLoggedIn && response.data.creditsRemaining !== undefined) {
          updateCredits(response.data.creditsRemaining);
          localStorage.setItem('guest_credits', response.data.creditsRemaining.toString());
        }

        // Refresh documents based on user type
        if (isLoggedIn) {
          // Call the update function to refresh documents for logged-in users
          if (onDocumentsUpdate) {
            onDocumentsUpdate();
          }
        } else {
          // Refresh guest documents
          await fetchGuestDocuments();
        }
      }

      // Clear the selected files
      setFiles([]);

      // // Clear messages after 8 seconds
      // setTimeout(() => {
      //   setSuccessMessage('');
      //   setMessage('');
      // }, 8000);

    } catch (error) {
      console.error('Error uploading files:', error);
      
      // Check for token expired error
      const tokenExpiredError = handleAxiosTokenExpired(error);
      if (tokenExpiredError.code === 'TOKEN_EXPIRED') {
        alert('Logged in session expired! Please login again.');
        navigate('/signin');
        return;
      }
      
      const errorMessage = error.response?.data?.message || error.response?.data?.error || 'An error occurred while uploading files.';
      setMessage(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFile = (fileToRemove) => {
    // Remove from selected files if it's there
    setFiles(prevFiles => prevFiles.filter(file => file.name !== fileToRemove.name));
    // Remove from uploaded documents if it's there
    const updatedDocuments = documents.filter(doc => doc.name !== fileToRemove.name);

    // Update state with the updated documents
    const updatedDocumentsArray = [...updatedDocuments];

    // Call the update function to refresh documents
    if (onDocumentsUpdate) {
      onDocumentsUpdate();
    }
  };

  return (
    <div className="upload-section mb-4 w-full">
      <div className="flex flex-col lg:flex-row justify-between items-center mb-6 gap-3">
        <h4 className={`mb-0 ${theme === 'dark' ? 'text-white' : ''}`} style={headingStyle}>
          Upload Medical Files
        </h4>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto items-center">
          {/* Show credits for guest users */}
          {!isLoggedIn && (
            <div className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
              {credits} credits remaining
            </div>
          )}
          <button 
            className="btn rounded-pill w-full sm:w-auto" 
            style={{
              padding: "8px 16px", 
              borderColor: customColor, 
              color: customColor
            }}
            onClick={handleUpload}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Process Files'}
          </button>
        </div>
      </div>
      
      {loading ? (
        <div className="flex justify-center items-center w-full" style={{ minHeight: '360px' }}>
          <Spinner animation="border" variant="primary" />
          <span className="ms-2">Processing your documents...</span>
        </div>
      ) : (
        <div 
          className={`border-2 border-dashed rounded-lg p-4 w-full ${
            isDragging ? 'border-[#00B9ED] bg-blue-50' : 'border-gray-300'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          style={{ minHeight: '360px' }}
        >
          <div className="text-center h-full flex flex-col justify-center items-center">
            <button 
              className="btn text-white rounded-pill mb-3"
              onClick={() => document.getElementById('fileInput').click()}
              style={{ backgroundColor: customColor }}
            >
              <i className="bi bi-upload me-2"></i>
              Upload PDF, PNG, JPG or JPEG
            </button>
            <input 
              type="file" 
              id="fileInput" 
              className="hidden" 
              multiple 
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={handleFileInput}
            />
            <p className={theme === 'dark' ? 'text-light mb-0' : 'text-muted mb-0'}>
              Drag and Drop files here
            </p>
            {/* <p className={theme === 'dark' ? 'text-light emphasis small' : 'text-muted small'}> */}
            <p className={`${theme === 'dark' ? 'text-light' : 'text-muted'} small`}>
              Upload files (PDF, PNG, JPG, JPEG)
            </p>
          </div>

          {files.length > 0 && (
            <div className="mt-4 w-full">
              <h5>Selected Files:</h5>
              {/* Show credit warning for guest users */}
              {!isLoggedIn && credits < fileCreditCost * files.length && (
                <div className="alert alert-warning mb-3" role="alert">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  You need {fileCreditCost * files.length} credits to upload {files.length} file(s). You have {credits} credits remaining.
                </div>
              )}
              <div className="space-y-2">
                {files.map((file, index) => (
                  <div 
                    key={index} 
                    className="flex justify-between items-center bg-gray-50 p-2 rounded"
                  >
                    <div className="flex items-center overflow-hidden">
                      <span className="mr-2 flex-shrink-0">📄</span>
                      <span className="truncate">{file.name}</span>
                      <span className="ml-2 text-gray-500 text-sm flex-shrink-0">
                        ({(file.size / (1024 * 1024)).toFixed(2)} MB)
                      </span>
                    </div>
                    <button 
                      className="btn btn-danger btn-sm ms-2 flex-shrink-0"
                      onClick={() => handleRemoveFile(file)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <div className="w-full mt-4">
        {message && (
          <div className="alert alert-warning d-flex justify-content-between align-items-center" role="alert">
            <div>
              <i className="bi bi-exclamation-triangle me-2"></i>
              {message}
            </div>
            <button 
              type="button" 
              className="btn-close" 
              onClick={() => setMessage('')}
              aria-label="Close"
            ></button>
          </div>
        )}
        {successMessage && (
          <div className="alert alert-success d-flex justify-content-between align-items-center" role="alert">
            <div>
              <i className="bi bi-check-circle me-2"></i>
              {successMessage}
            </div>
            <button 
              type="button" 
              className="btn-close" 
              onClick={() => setSuccessMessage('')}
              aria-label="Close"
            ></button>
          </div>
        )}
      </div>

      <div className="w-full mt-6">
        {loadingDocuments ? (
          <div className="flex justify-center items-center py-8">
            <Spinner animation="border" variant="primary" />
            <span className="ms-2">Loading your documents...</span>
          </div>
        ) : (
                     <DocumentsTable 
             documents={isLoggedIn ? documents : guestDocuments}
             onRemoveDocument={isLoggedIn ? onDeleteDocument : (doc) => {
               // Handle guest document deletion
               setGuestDocuments(prev => prev.filter(d => d.id !== doc.id));
             }}
             isLoggedIn={isLoggedIn}
           />
        )}
      </div>
    </div>
  );
};

export default UploadSection;