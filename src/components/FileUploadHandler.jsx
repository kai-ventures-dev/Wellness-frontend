import React from "react";
import { PDFIcon, ImageIcon, CloseIcon } from "./ChatIcons";
import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '../utils/apiConfig';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const FileUploadHandler = ({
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
}) => {
  const handleFileClick = () => {
    if (fileInputRef && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    const validTypes = [
      "application/pdf",
      "image/png",
      "image/jpeg",
      "image/jpg",
    ];
    const files = Array.from(e.target.files);

    if (files.length === 0) return;

    // Check file types
    const invalidFiles = files.filter(
      (file) => !validTypes.includes(file.type)
    );
    if (invalidFiles.length > 0) {
      setFileError("Please select only PDF, PNG, or JPG files.");
      return;
    }

    // Reset error if any
    setFileError("");

    // Set the selected files
    if (isLoggedIn) {
      // For logged in users, add to existing files
      setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
    } else {
      // For non-logged in users, just set the single file without showing confirmation
      setSelectedFiles([files[0]]);
    }

    // Reset the file input value
    e.target.value = "";
  };


  const handleRemoveFile = (fileIndex) => {
    setSelectedFiles((prevFiles) =>
      prevFiles.filter((_, index) => index !== fileIndex)
    );
    setFileError("");
    setConfirmUpload(false);
  };

  // Get the file icon based on file type
  const getFileIcon = (file) => {
    if (file.type === "application/pdf") {
      return <PDFIcon />;
    } else if (file.type.startsWith("image/")) {
      return <ImageIcon />;
    }
  };

  // Handle file upload for both authenticated and guest users
  const handleFileUpload = async () => {
    if (selectedFiles.length === 0 || isUploading) return;

    // For guest users, check credits before proceeding
    if (!isLoggedIn && credits < fileCreditCost * selectedFiles.length) {
      setError(`You need ${fileCreditCost * selectedFiles.length} credits to upload ${selectedFiles.length} files. You have ${credits} credits.`);
      return;
    }

    setIsUploading(true);
    setError(null);
    const baseMessageId = Date.now();

    try {
      // Process each file
      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        const fileMessageId = baseMessageId + i;
        const fileLoadingId = fileMessageId + 1;

        // Add upload bubble with progress for this file
        setMessages((prev) => [
          ...prev,
          {
            id: fileMessageId,
            text: inputValue ? inputValue : "",
            isUser: true,
            fileUpload: {
              filename: file.name,
              contentType: file.type,
              progress: 0,
              uploading: true,
            },
            files: [
              {
                name: file.name,
                type: file.type,
              },
            ],
          },
        ]);

        // Add temporary loading message for this file
        setMessages((prev) => [
          ...prev,
          {
            id: fileLoadingId,
            text: `Processing ${file.name}...`,
            isUser: false,
            isLoading: true
          }
        ]);

        // Simulate progress for this file
        let progress = 0;
        const interval = setInterval(() => {
          progress += 10;
          setMessages((prev) =>
            prev.map((m) =>
              m.id === fileMessageId
                ? {
                    ...m,
                    fileUpload: {
                      ...m.fileUpload,
                      progress: Math.min(progress, 100),
                      uploading: true,
                    },
                  }
                : m
            )
          );
          if (progress >= 100) clearInterval(interval);
        }, 200);

        let response;
        if (isLoggedIn) {
          const token = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
          if (!token) {
            throw new Error('Authentication token not found');
          }

          const formData = new FormData();
          formData.append('files', file);

          const uploadResponse = await fetch(`${API_BASE_URL}/api/upload`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`
            },
            body: formData
          });

          response = await uploadResponse.json();
        } else {
          // Handle guest user upload
          if (credits < fileCreditCost) {
            setShowAlert(true);
            clearInterval(interval);
            return;
          }

          const fingerprint = localStorage.getItem('guestFingerprint');
          if (!fingerprint) {
            throw new Error('Guest fingerprint not found');
          }

          const formData = new FormData();
          formData.append('file', file);
          if (inputValue?.trim()) {
            formData.append('message', inputValue);
          }
          formData.append('includeContent', 'true');
          formData.append('includeAnalysis', 'true');
          formData.append('includeOcr', 'true');
          formData.append('fullContent', 'true');

          const uploadResponse = await fetch(`${API_BASE_URL}${API_ENDPOINTS.guest.uploadFile}`, {
            method: 'POST',
            headers: {
              'X-Fingerprint': fingerprint
            },
            body: formData
          });

          const responseText = await uploadResponse.text();
          try {
            response = JSON.parse(responseText);
          } catch (parseError) {
            console.error('Failed to parse response:', parseError);
            throw new Error('Invalid response format from server');
          }
        }

        // Remove loading message for this file
        setMessages((prev) => prev.filter((msg) => msg.id !== fileLoadingId));

        // Check for actual error responses
        if (response.status === 'error' || (response.status >= 400 && response.status < 600)) {
          throw new Error(response.message || 'Upload failed');
        }

        // Process successful response
        if (response.medical_files && response.medical_files.length > 0) {
          // Process medical data to create chart data
          let chartData = null;
          if (response.analysis && typeof response.analysis === 'object') {
            // Extract numeric values from analysis
            const numericData = [];
            
            // First, collect all abnormal values
            const abnormalValues = new Set();
            if (response.analysis.abnormal_values) {
              response.analysis.abnormal_values.forEach(abnormal => {
                if (abnormal.value !== undefined) {
                  abnormalValues.add(abnormal.value.toString());
                }
                if (abnormal.loinc !== undefined) {
                  abnormalValues.add(abnormal.loinc.toString());
                }
              });
            }

            const processObject = (obj, prefix = '') => {
              Object.entries(obj).forEach(([key, value]) => {
                const fullKey = prefix ? `${prefix} ${key}` : key;
                
                if (typeof value === 'object' && value !== null) {
                  // Check if this object has a value property
                  if (value.value !== undefined) {
                    const numericValue = typeof value.value === 'number' ? 
                      value.value : parseFloat(value.value);
                    
                    if (!isNaN(numericValue)) {
                      // Check if this value is in the abnormal values set
                      const isAbnormal = abnormalValues.has(numericValue.toString()) ||
                                       abnormalValues.has(value.loinc?.toString());
                      
                      numericData.push({
                        label: fullKey.replace(/_/g, ' ')
                                    .replace(/([A-Z])/g, ' $1')
                                    .replace(/analysis abnormal values \d+ (loinc|value)/, '')
                                    .replace(/analysis test results \d+ (loinc|value|range)/, '')
                                    .trim(),
                        value: numericValue,
                        reference: value.reference_range || '',
                        inRange: !isAbnormal
                      });
                    }
                  } else {
                    processObject(value, fullKey);
                  }
                }
              });
            };

            processObject(response.analysis);

            // Filter out duplicate values and empty labels
            const uniqueData = numericData.filter(item => item.label !== '');
            const seen = new Set();
            const filteredData = uniqueData.filter(item => {
              const key = `${item.value}-${item.label}`;
              if (seen.has(key)) return false;
              seen.add(key);
              return true;
            });

            if (filteredData.length > 0) {
              chartData = {
                labels: filteredData.map(item => item.label),
                values: filteredData.map(item => item.value),
                references: filteredData.map(item => item.reference),
                inRange: filteredData.map(item => item.inRange)
              };
              console.log('Created chart data:', chartData);
            }
          }

          // Add bot response if available
          if (response.bot_response) {
            const messageWithChart = {
              id: fileMessageId + 2,
              text: response.bot_response,
              isUser: false,
              chartData: chartData,
              showQuestionBoxes: true
            };
            setMessages((prev) => [...prev, messageWithChart]);
            setShowQuestionBoxes(true);
          }

          // Update documents status and persist it
          console.log('FileUploadHandler: Setting hasDocuments to true');
          setHasDocuments(true);
          localStorage.setItem('hasDocuments', 'true');
          console.log('FileUploadHandler: hasDocuments updated in state and localStorage');
        } else {
          // Handle case where no medical data was found
          let botText = response.message || response.response || `No medical information found. Please try uploading a different file with medical information.`;
          setMessages((prev) => [
            ...prev,
            {
              id: fileMessageId + 2,
              text: botText,
              isUser: false,
              showQuestionBoxes: false
            },
          ]);
          setShowQuestionBoxes(false);
        }

        // Clear interval after getting the response
        clearInterval(interval);

        // Update upload bubble to show completion
        setMessages((prev) =>
          prev.map((m) =>
            m.id === fileMessageId
              ? {
                  ...m,
                  fileUpload: {
                    ...m.fileUpload,
                    progress: 100,
                    uploading: false,
                  },
                }
              : m
          )
        );

        // Update credits for guest users
        if (!isLoggedIn && response.creditsRemaining !== undefined) {
          updateCredits(response.creditsRemaining);
          localStorage.setItem('guest_credits', response.creditsRemaining.toString());
        }
      }

      // Clear input and selected files after processing all files
      setInputValue("");
      setSelectedFiles([]);
      setConfirmUpload(false);

    } catch (error) {
      console.error('Error uploading files:', error);
      setError(error.message || 'Failed to upload files. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return {
    handleFileClick,
    handleFileChange,
    handleRemoveFile,
    getFileIcon,
    handleFileUpload,
  };
};

export default FileUploadHandler;