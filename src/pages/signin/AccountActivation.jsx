import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import wellnessLogo from '../../assets/wellness-logo.svg';
import AuthSlider from '../../components/AuthSlider';
import { API_BASE_URL, API_ENDPOINTS } from '../../utils/apiConfig';

const AccountActivation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const email = location.state?.email || sessionStorage.getItem('pendingVerificationEmail');
  const password = location.state?.password;

  useEffect(() => {
    // If we have both email and password, attempt verification automatically
    if (email && password) {
      verifyAccount();
    }
  }, [email, password]);

  const verifyAccount = async () => {
    if (!email || !password) {
      setError('Email or password is missing. Please try logging in again.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await axios.post(
        `${API_BASE_URL}${API_ENDPOINTS.auth.verifySignup}`,
        { 
          email: email,
          password: password
        }
      );

      if (response.data.status === 'success' || response.data.message === 'Email verified successfully') {
        // Store the authentication token and user data
        const { token, user } = response.data;
        sessionStorage.setItem('authToken', token);
        sessionStorage.setItem('userData', JSON.stringify(user));
        
        // Clear the pending verification email
        sessionStorage.removeItem('pendingVerificationEmail');
        
        // Navigate to chat page or dashboard
        navigate('/chat', { replace: true });
      }
    } catch (err) {
      console.error('Verification error:', err);
      if (err.response) {
        const errorData = err.response.data;
        switch (err.response.status) {
          case 400:
            setError(errorData.error || 'Invalid verification request.');
            break;
          case 401:
            setError('Invalid credentials. Please try logging in again.');
            break;
          case 404:
            setError('Account not found. Please sign up first.');
            break;
          case 500:
            setError('Server error. Please try again later.');
            break;
          default:
            setError(errorData.error || 'An error occurred during verification.');
        }
      } else if (err.request) {
        setError('Unable to connect to the server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendVerification = async () => {
    if (!email || !password) {
      setError('Email or password is missing. Please try logging in again.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await axios.post(
        `${API_BASE_URL}${API_ENDPOINTS.auth.resendVerification}`,
        { 
          email: email,
          password: password
        }
      );

      if (response.data.status === 'success') {
        alert('Verification email has been resent. Please check your inbox.');
      }
    } catch (err) {
      console.error('Resend error:', err);
      if (err.response) {
        const errorData = err.response.data;
        setError(errorData.details || 'Failed to resend verification email. Please try again.');
      } else if (err.request) {
        setError('Unable to connect to the server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container-fluid p-0">
      <div className="row g-0" style={{ minHeight: '100vh' }}>
        {/* Left Side - Activation Message */}
        <div className={isMobile ? "col-12" : "col-12 col-md-6"} 
             style={{ 
               display: "flex", 
               alignItems: "center", 
               justifyContent: "center",
               padding: "20px" 
             }}>
          <div className="login-container w-100" style={{ width: '100%', minWidth: '280px', maxWidth: '400px' }}>
            <div className="text-center mb-4">
              <a href='/'>
              <img src={wellnessLogo} alt="Wellness Core AI" style={{ height: '94px', width: '100%', maxWidth: '300px', objectFit: 'contain' }} />
             </a>
            </div>

            <div className="text-center">
              <div className="mb-4">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="32" cy="32" r="32" fill="#00B4E5" fillOpacity="0.1" />
                  <path d="M32 16V32L40 40" stroke="#00B4E5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="fw-bold mb-3">Activate Your Account</h3>
              <p className="text-muted mb-4">
                We've sent an activation link to<br />
                <strong>{email}</strong>
              </p>
              <p className="text-muted mb-4">
                Please check your email and click the activation link to complete your registration.
              </p>

              {error && (
                <div className="alert alert-danger text-center mb-4" role="alert">
                  {error}
                </div>
              )}

              <button
                onClick={() => navigate('/signin')}
                className="btn btn-info w-100 py-2 text-white fw-bold rounded-pill mb-4"
                style={{ fontSize: '15px', backgroundColor: '#00B4E5' }}
              >
                Go to Login
              </button>

              <p className="text-muted mt-3">
                Didn't receive the email? <br />
                <button
                  onClick={handleResendVerification}
                  className="btn btn-link text-info p-0 text-decoration-none d-flex align-items-center justify-content-center mx-auto"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                      Sending...
                    </>
                  ) : 'Resend activation link'}
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Right side - Background with slider - Only visible on desktop */}
        {!isMobile && <AuthSlider />}
      </div>
    </div>
  );
};

export default AccountActivation;