import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPen, faCamera, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'; 
import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '../../utils/apiConfig';
import { handleAxiosTokenExpired } from '../../utils/chatService';
import avatar from "../../assets/avatar.svg";

// Add this after your imports
axios.interceptors.request.use(request => {
    // console.log('Request:', request);
    return request;
});

axios.interceptors.response.use(
    response => {
        // console.log('Response:', response);
        return response;
    },
    error => {
        // console.error('Response Error:', error);
        return Promise.reject(error);
    }
);

const Profile = ({theme}) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
  });

  // Add new states for photo handling
  const [photoURL, setPhotoURL] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isProfileUpdating, setIsProfileUpdating] = useState(false);
  const [isPasswordResetting, setIsPasswordResetting] = useState(false);

  useEffect(() => {
    const token = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
    const userData = JSON.parse(sessionStorage.getItem('userData') || localStorage.getItem('userData'));
    
    console.log('Initial userData:', userData); // Debug log
    
    if (!token || !userData) {
      navigate('/signin');
      return;
    }

    if (userData) {
      setFormData(prev => ({
        ...prev,
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        email: userData.email || ''
      }));

      // Set photo URL if available in userData
      if (userData.photoURL) {
        console.log('Setting initial photoURL:', userData.photoURL); // Debug log
        setPhotoURL(userData.photoURL);
      }

      // Remove this line - fetchUserData function doesn't exist anymore
      // fetchUserData(token);
    } else {
      setError('User data not found. Please log in again.');
    }
  }, [navigate]);

  // You can also remove the fetchUserData function entirely since it's not needed
  // const fetchUserData = async (token) => { ... }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsProfileUpdating(true);

    try {
      const token = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
      
      if (!token) {
        setError('Authentication token not found. Please log in again.');
        navigate('/signin');
        return;
      }

      // Validate required fields
      if (!formData.firstName.trim()) {
        setError('First name is required.');
        setIsProfileUpdating(false);
        return;
      }

      const profilePayload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim() 
      };

      const response = await axios.put(
        `${API_BASE_URL}/api/auth/profile/update`,
        profilePayload,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      );

      if (response.data.status === 'success') {
        setSuccess('Profile information updated successfully');
        
        // Update stored user data while preserving other fields
        const currentUserData = JSON.parse(sessionStorage.getItem('userData') || localStorage.getItem('userData'));
        const updatedUserData = {
          ...currentUserData,
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim()
        };
        
        sessionStorage.setItem('userData', JSON.stringify(updatedUserData));
        if (localStorage.getItem('userData')) {
          localStorage.setItem('userData', JSON.stringify(updatedUserData));
        }
      }
    } catch (err) {
      // Check for token expired error first
      const tokenExpiredError = handleAxiosTokenExpired(err);
      if (tokenExpiredError.code === 'TOKEN_EXPIRED') {
        alert('Logged in session expired! Please login again.');
        navigate('/signin');
        return;
      }
      
      if (err.response) {
        const errorData = err.response.data;
        switch (err.response.status) {
          case 400:
            setError('First name is required.');
            break;
          case 403:
            setError('Access denied. Please log in again.');
            navigate('/signin');
            break;
          case 404:
            setError('User not found. Please log in again.');
            navigate('/signin');
            break;
          case 500:
            setError('Server error. Please try again later.');
            break;
          default:
            setError(errorData.details || 'An error occurred. Please try again.');
        }
      } else if (err.request) {
        setError('Unable to connect to the server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsProfileUpdating(false);
    }
  };

  const handlePasswordReset = async () => {
    setError('');
    setSuccess('');
    setIsPasswordResetting(true);

    try {
        const token = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
        
        // Make API call to reset password with email in request body
        const response = await axios.post(
            `${API_BASE_URL}/api/auth/reset-password`,
            { email: formData.email }, 
            {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
        );

        if (response.data.status === 'success') {
            setSuccess('Password reset link has been sent to your email. Please check your inbox and spam folder.');
        }
    } catch (err) {
        // Check for token expired error first
        const tokenExpiredError = handleAxiosTokenExpired(err);
        if (tokenExpiredError.code === 'TOKEN_EXPIRED') {
            alert('Logged in session expired! Please login again.');
            navigate('/signin');
            return;
        }
        
        if (err.response?.status === 429) {
            setError('Too many reset attempts. Please try again later.');
        } else if (err.response?.status === 404) {
            setError('Email address not found. Please contact support.');
        } else if (err.response) {
            setError(err.response.data.message || 'Failed to send reset password email');
        } else {
            setError('Network error. Please check your connection and try again.');
        }
    } finally {
        setIsPasswordResetting(false);
    }
};

  // Update the handlePhotoUpload function with fixed error handling
  const handlePhotoUpload = async (event) => {
    try {
        const file = event.target.files[0];
        if (!file) return;

        setError('');
        setSuccess('');
        setIsProfileUpdating(true);
        setUploadProgress(0);

        // Log the file being uploaded
        console.log('Uploading file:', {
            name: file.name,
            type: file.type,
            size: file.size
        });

        // Basic validations
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        if (!validTypes.includes(file.type)) {
            setError('Invalid file type. Only JPG, JPEG, and PNG files are allowed.');
            return;
        }

        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            setError('File is too large. Maximum size is 5MB.');
            return;
        }

        const token = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
        if (!token) {
            setError('Authentication token not found. Please log in again.');
            navigate('/signin');
            return;
        }

        const formData = new FormData();
        formData.append('photo', file);

        const response = await axios.post(
            `${API_BASE_URL}${API_ENDPOINTS.auth.photoUpdate}`,
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${token}`
                },
                onUploadProgress: (progressEvent) => {
                    const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    setUploadProgress(progress);
                }
            }
        );

        // console.log('Upload response:', response.data);

        if (response.data.status === 'success' && response.data.photoURL) {
            console.log('Setting new photoURL:', response.data.photoURL);
            
            // Update state
            setPhotoURL(response.data.photoURL);
            setSuccess(response.data.message);
            
            // Update stored user data
            const currentUserData = JSON.parse(sessionStorage.getItem('userData') || localStorage.getItem('userData'));
            const updatedUserData = {
                ...currentUserData,
                photoURL: response.data.photoURL
            };
            
            // Update storage
            sessionStorage.setItem('userData', JSON.stringify(updatedUserData));
            if (localStorage.getItem('userData')) {
                localStorage.setItem('userData', JSON.stringify(updatedUserData));
            }

            // Verify the update
            console.log('Updated userData:', updatedUserData);
        } else {
            throw new Error('No photo URL in response');
        }
    } catch (error) {
        // Check for token expired error first
        const tokenExpiredError = handleAxiosTokenExpired(error);
        if (tokenExpiredError.code === 'TOKEN_EXPIRED') {
            alert('Logged in session expired! Please login again.');
            navigate('/signin');
            return;
        }
        
        // Fixed error logging
        console.error('Upload error details:', {
            error: error,
            response: error.response?.data,
            status: error.response?.status
        });
        
        // Handle specific error cases
        if (error.response?.status === 401) {
            setError('Session expired. Please log in again.');
            navigate('/signin');
        } else if (error.response?.status === 413) {
            setError('File is too large. Please choose a smaller file.');
        } else if (error.response?.status === 415) {
            setError('Invalid file type. Please select a valid image file.');
        } else if (error.response?.status === 500) {
            setError('Server error. Please try again later.');
        } else {
            setError(error.response?.data?.message || 'Failed to upload photo');
        }
    } finally {
        setIsProfileUpdating(false);
    }
};

  return (
    <>
      <h4 className="text-xl font-semibold m-4">Account Settings</h4>
      <div className="max-w-7xl mt-4 mx-auto bg-white shadow-2xl rounded-xl overflow-hidden space-y-4">
        <div className="relative me-2 px-2 flex justify-center mt-4">
          <label htmlFor="file-upload" className="cursor-pointer relative">
            <img 
              src={photoURL || avatar} 
              alt="User Avatar" 
              className="rounded-circle object-cover"
              width="100" 
              height="100"
              style={{ 
                height: '100px',  // Force height
                borderRadius: '50%' // Make it circular
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = avatar; // Use imported avatar instead of path
              }}
            />
            {/* Show current photoURL for debugging */}
            {process.env.NODE_ENV === 'development' && (
              <div style={{ display: 'none' }}>
                Current photoURL: {photoURL || 'none'}
              </div>
            )}
            <div className="absolute bottom-1 right-1 bg-[#00B9ED] p-1 rounded-full h-8 w-8 flex items-center justify-center border-2 border-white">
              <FontAwesomeIcon 
                icon={faCamera} 
                className="text-white"
              />
            </div>
            {uploadProgress > 0 && uploadProgress < 100 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-circle">
                <div className="text-white text-sm">{uploadProgress}%</div>
              </div>
            )}
          </label>
          <input
            id="file-upload"
            type="file"
            className="hidden"
            name="photo"
            accept="image/jpeg,image/jpg,image/png"
            onChange={handlePhotoUpload}
            ref={fileInputRef}
          />
        </div>

        {error && (
          <div className="mx-4 alert alert-danger text-center" role="alert">
            {error}
          </div>
        )}

        {success && (
          <div className="mx-4 alert alert-success text-center" role="alert">
            {success}
          </div>
        )}

        <div className='mx-4'>
          {/* Name fields in one row */}
          <div className="row mb-4">
            <div className="col-md-6 pe-md-2">
              <div className='text-lg-black font-semibold my-3'>First Name</div>
              <div className="relative">
                <input 
                  type="text" 
                  name="firstName" 
                  value={formData.firstName} 
                  onChange={handleInputChange} 
                  placeholder="Enter first name"
                  className="w-full py-2 pr-10 pl-4 rounded-full border border-gray-800 focus:outline-none"
                />
                <FontAwesomeIcon icon={faPen} className="absolute right-7 top-1/2 transform -translate-y-1/2 text-gray-500"/>
              </div>
            </div>
            <div className="col-md-6 ps-md-2">
              <div className='text-lg-black font-semibold my-3'>Last Name</div>
              <div className="relative">
                <input 
                  type="text" 
                  name="lastName" 
                  value={formData.lastName} 
                  onChange={handleInputChange} 
                  placeholder="Enter last name"
                  className="w-full py-2 pr-10 pl-4 rounded-full border border-gray-800 focus:outline-none"
                />
                <FontAwesomeIcon icon={faPen} className="absolute right-7 top-1/2 transform -translate-y-1/2 text-gray-500"/>
              </div>
            </div>
          </div>

          <div className='text-lg-black font-semibold my-3'>Email Address</div>
          <div className="relative">
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              readOnly
              className="w-full py-2 pr-10 pl-4 rounded-full border border-gray-300 bg-gray-50 focus:outline-none cursor-not-allowed"
            />
          </div>

          <div className='text-lg-black font-semibold my-3'>Password Reset</div>
          <div className="relative mb-3">

            <button
              className={`w-full bg-[#ffffff] ${theme === 'dark' ? 'text-white' : 'text-gray-800'} hover:text-white font-medium text-[10px] xs:text-xs sm:text-sm md:text-base h-8 xs:h-10 md:h-12 px-1 xs:px-2 md:px-4 border border-[#00B9ED] hover:border-gray-300 hover:bg-[#00B9ED] transition-colors duration-400`}
              style={{borderRadius:'40px'}}
              onClick={handlePasswordReset}
              disabled={isPasswordResetting}
            >
              {isPasswordResetting ? 'Sending Reset Link...' : 'Reset Password'}
            </button>
          </div>

          <div className="flex justify-between items-center my-4 gap-2">
            <button 
              className="bg-white text-[#00B9ED] border border-[#00B9ED] font-['Roboto',sans-serif] font-medium text-[10px] xs:text-xs sm:text-sm md:text-base h-8 xs:h-10 md:h-12 w-1/2 px-1 xs:px-2 md:px-4"
              style={{ borderRadius: "40px" }} 
              onClick={() => {
                setFormData(prev => ({
                  ...prev,
                  firstName: '',
                  lastName: ''
                }));
                setError('');
                setSuccess('');
              }}
            >
              Cancel
            </button>
            <button
              className="bg-[#00B9ED] text-white border border-[#00B9ED] font-['Roboto',sans-serif] font-medium text-[10px] xs:text-xs sm:text-sm md:text-base h-8 xs:h-10 md:h-12 w-1/2 px-1 xs:px-2 md:px-4"
              style={{ borderRadius: "40px" }}
              onClick={handleProfileUpdate}
              disabled={isProfileUpdating}
            >
              {isProfileUpdating ? 'Updating...' : 'Update Changes'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;