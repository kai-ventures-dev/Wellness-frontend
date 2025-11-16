import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaEye, FaEyeSlash, FaCheck, FaTimes } from "react-icons/fa";
import axios from 'axios';
import wellnessLogo from '../../assets/wellness-logo.svg';
import bgPattern from '../../assets/bg-pattern.svg';
import 'bootstrap/dist/css/bootstrap.min.css';
import AuthSlider from '../../components/AuthSlider';
import { API_BASE_URL } from '../../utils/apiConfig';
import { useTheme } from '../../context/ThemeContext';
import SocialLoginButtons from '../../components/SocialLoginButtons';
import { signInWithGoogle, signInWithFacebook, handleRedirectResult } from '../../utils/firebaseAuth';

const SignUp = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    acceptTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSignupComplete, setIsSignupComplete] = useState(false);
  const [passwordCriteria, setPasswordCriteria] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    symbol: false
  });
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [guestFingerprint, setGuestFingerprint] = useState(null);

  // Extract fingerprint from URL query parameters
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const fingerprint = queryParams.get('fingerprint');
    if (fingerprint) {
      setGuestFingerprint(fingerprint);
      console.log("Guest fingerprint captured from URL:", fingerprint);
    }
  }, [location]);

  const sliderContent = [
    {
      title: "Empowering Health, Simplifying Care",
      description: "DocuMind AI transforms document interaction with smart AI agents, RAG-powered retrieval, and advanced OCR, enabling seamless search, reasoning, and automation for enhanced productivity.",
    },
    {
      title: "Smarter Search, Better Outcomes",
      description: "AI-powered search helps clinicians find the right data at the right time—no more digging through endless documents.",
    },
    {
      title: "Seamless Integration, Maximum Efficiency",
      description: "Integrate with your existing systems and workflows to boost productivity without disrupting care delivery.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderContent.length);
    }, 3000);
    
    // Handle window resize to detect mobile view
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const password = formData.password;
    setPasswordCriteria({
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      symbol: /[^A-Za-z0-9]/.test(password)
    });
  }, [formData.password]);

  useEffect(() => {
    // Handle Firebase redirect result (for mobile devices or when popup is blocked)
    const handleFirebaseRedirect = async () => {
      try {
        const result = await handleRedirectResult();
        if (result) {
          // Store auth token and user data properly
          const { user, accessToken } = result;
          const token = accessToken || user.idToken || user.accessToken;
          
          // Store the guest fingerprint temporarily if it exists
          const guestFingerprint = localStorage.getItem('guestFingerprint');
          const guestCredits = localStorage.getItem('guest_credits');
          const hasDocuments = localStorage.getItem('hasDocuments');
          
          const userData = {
            ...user,
            photoURL: user.photoURL || user.profilePicture || `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="50" fill="#e0e0e0"/>
              <text x="50" y="50" font-family="Arial" font-size="40" fill="#757575" text-anchor="middle" dy=".3em">
                ${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}
              </text>
            </svg>`)}`
          };

          // Clear any existing auth data
          sessionStorage.clear();
          localStorage.removeItem('authToken');
          localStorage.removeItem('userData');
          
          // Store new auth data in sessionStorage (always)
          sessionStorage.setItem('authToken', token);
          sessionStorage.setItem('userData', JSON.stringify(userData));
          
          // For social login, also store in localStorage
          localStorage.setItem('authToken', token);
          localStorage.setItem('userData', JSON.stringify(userData));

          // Store guest data in session storage for migration
          if (guestFingerprint) {
            sessionStorage.setItem('pendingGuestMigration', JSON.stringify({
              fingerprint: guestFingerprint,
              credits: guestCredits,
              hasDocuments: hasDocuments === 'true'
            }));
            
            // Store the guest fingerprint in sessionStorage for potential restoration after logout
            sessionStorage.setItem('originalGuestFingerprint', guestFingerprint);
            
            // Clear guest fingerprint from localStorage since user is now logged in
            localStorage.removeItem('guestFingerprint');
          }
          
          navigate('/chat', { replace: true });
        }
      } catch (error) {
        console.error('Firebase redirect error:', error);
        setError('Social login failed. Please try again.');
      }
    };

    handleFirebaseRedirect();
  }, [navigate]);

  const isPasswordStrong = Object.values(passwordCriteria).every(criteria => criteria === true);

  // Handle Google Sign In
  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const result = await signInWithGoogle();
      if (result.success) {
        if (result.redirect) {
          // Handle redirect case - user will be redirected and return via handleRedirectResult
          console.log('Redirecting to Google for authentication...');
          setError('Redirecting to Google for authentication...');
          // Don't set loading to false as the page will redirect
          return;
        }
        
        // Store auth token and user data properly
        const { user } = result;
        const token = user.idToken || user.accessToken;
        
        // Store the guest fingerprint temporarily if it exists
        const guestFingerprint = localStorage.getItem('guestFingerprint');
        const guestCredits = localStorage.getItem('guest_credits');
        const hasDocuments = localStorage.getItem('hasDocuments');
        
        const userData = {
          ...user,
          photoURL: user.photoURL || user.profilePicture || `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="50" fill="#e0e0e0"/>
            <text x="50" y="50" font-family="Arial" font-size="40" fill="#757575" text-anchor="middle" dy=".3em">
              ${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}
            </text>
          </svg>`)}`
        };

        // Clear any existing auth data
        sessionStorage.clear();
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        
        // Store new auth data in sessionStorage (always)
        sessionStorage.setItem('authToken', token);
        sessionStorage.setItem('userData', JSON.stringify(userData));
        
        // For social login, also store in localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(userData));

        // Store guest data in session storage for migration
        if (guestFingerprint) {
          sessionStorage.setItem('pendingGuestMigration', JSON.stringify({
            fingerprint: guestFingerprint,
            credits: guestCredits,
            hasDocuments: hasDocuments === 'true'
          }));
          
          // Store the guest fingerprint in sessionStorage for potential restoration after logout
          sessionStorage.setItem('originalGuestFingerprint', guestFingerprint);
          
          // Clear guest fingerprint from localStorage since user is now logged in
          localStorage.removeItem('guestFingerprint');
        }
        
        navigate('/chat', { replace: true });
      }
    } catch (error) {
      console.error('Google sign-in error:', error);
      if (error.code === 'auth/popup-closed-by-user') {
        setError('Sign-in was cancelled. Please try again.');
      } else if (error.code === 'auth/popup-blocked') {
        setError('Pop-up was blocked. Please allow pop-ups for this site and try again.');
      } else {
        setError(error.message || 'Google sign-in failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Facebook Sign In
  const handleFacebookSignIn = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const result = await signInWithFacebook();
      if (result.success) {
        if (result.redirect) {
          // Handle redirect case - user will be redirected and return via handleRedirectResult
          console.log('Redirecting to Facebook for authentication...');
          setError('Redirecting to Facebook for authentication...');
          // Don't set loading to false as the page will redirect
          return;
        }
        
        // Store auth token and user data properly
        const { user } = result;
        const token = user.idToken || user.accessToken;
        
        // Store the guest fingerprint temporarily if it exists
        const guestFingerprint = localStorage.getItem('guestFingerprint');
        const guestCredits = localStorage.getItem('guest_credits');
        const hasDocuments = localStorage.getItem('hasDocuments');
        
        const userData = {
          ...user,
          photoURL: user.photoURL || user.profilePicture || `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="50" fill="#e0e0e0"/>
            <text x="50" y="50" font-family="Arial" font-size="40" fill="#757575" text-anchor="middle" dy=".3em">
              ${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}
            </text>
          </svg>`)}`
        };

        // Clear any existing auth data
        sessionStorage.clear();
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        
        // Store new auth data in sessionStorage (always)
        sessionStorage.setItem('authToken', token);
        sessionStorage.setItem('userData', JSON.stringify(userData));
        
        // For social login, also store in localStorage
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(userData));

        // Store guest data in session storage for migration
        if (guestFingerprint) {
          sessionStorage.setItem('pendingGuestMigration', JSON.stringify({
            fingerprint: guestFingerprint,
            credits: guestCredits,
            hasDocuments: hasDocuments === 'true'
          }));
          
          // Store the guest fingerprint in sessionStorage for potential restoration after logout
          sessionStorage.setItem('originalGuestFingerprint', guestFingerprint);
          
          // Clear guest fingerprint from localStorage since user is now logged in
          localStorage.removeItem('guestFingerprint');
        }
        
        navigate('/chat', { replace: true });
      }
    } catch (error) {
      console.error('Facebook sign-in error:', error);
      if (error.code === 'auth/popup-closed-by-user') {
        setError('Sign-in was cancelled. Please try again.');
      } else if (error.code === 'auth/popup-blocked') {
        setError('Pop-up was blocked. Please allow pop-ups for this site and try again.');
      } else {
        setError(error.message || 'Facebook sign-in failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (!isPasswordStrong) {
      setError('Please ensure your password must be 8 characters long and have atleast one special character, one uppercase letter, one lowercase letter and one number.');
      setIsLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    if (!formData.acceptTerms) {
      setError('You must accept the Privacy Policy and Terms of Service to continue');
      setIsLoading(false);
      return;
    }

    try {
      // Create request payload
      const payload = {
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName
      };
      
      // Add fingerprint if available
      if (guestFingerprint) {
        payload.guestFingerprint = guestFingerprint;
      }

      const response = await axios.post(
        `${API_BASE_URL}/api/auth/signup/initiate`,
        payload
      );

      if (response.data.status === 'success') {
        setIsSignupComplete(true);
        sessionStorage.setItem('pendingVerificationEmail', formData.email);
      }
    } catch (err) {
      if (err.response) {
        const errorData = err.response.data;
        switch (err.response.status) {
          case 400:
            setError(errorData.details || 'Please fill in all required fields.');
            break;
          case 409:
            setError('An account with this email already exists.');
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
      setIsLoading(false);
    }
  };

  const renderActivationMessage = () => (
    <div className="text-center">
      <div className="mb-4 flex justify-center">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="32" fill="#00B4E5" fillOpacity="0.1" />
          <path d="M44 24L28 40L20 32" stroke="#00B4E5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h3 className="fw-bold mb-3">Activate Your Account</h3>
      <p className="text-muted mb-4">
        We've sent an activation link to<br />
        <strong>{formData.email}</strong>
      </p>
      <p className="text-muted mb-4">
        Please check your email and click the activation link to complete your registration.
        {guestFingerprint && (
          <span>
            <br />
            After activation, your previous chat history and documents will be automatically transferred to your new account.
          </span>
        )}
      </p>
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
          onClick={async () => {
            try {
              setIsLoading(true);
              const response = await axios.post(
                `${API_BASE_URL}/api/auth/signup/resend-verification`,
                {
                  email: formData.email,
                  password: formData.password
                }
              );
              if (response.data.status === 'success') {
                setError('');
                alert('Verification email has been resent. Please check your inbox.');
              }
            } catch (err) {
              setError('Failed to resend verification email. Please try again.');
            } finally {
              setIsLoading(false);
            }
          }}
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
  );

  const renderSignupForm = () => (
    <form onSubmit={handleSubmit}>
      {/* Name fields in one row */}
      <div className="row mb-4">
        <div className="col-md-6 pe-md-2">
          <div className="text-start fw-bold">
            <label htmlFor="firstName" className="form-label">First Name</label>
            <input 
              type="text" 
              className="form-control rounded-pill py-2 px-3 w-100" 
              id="firstName" 
              name="firstName"
              placeholder="Enter first name"
              value={formData.firstName}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>
        <div className="col-md-6 ps-md-2">
          <div className="text-start fw-bold">
            <label htmlFor="lastName" className="form-label">Last Name</label>
            <input 
              type="text" 
              className="form-control rounded-pill py-2 px-3 w-100"
              id="lastName" 
              name="lastName"
              placeholder="Enter last name"
              value={formData.lastName}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>
      </div>

      {/* Email field */}
      <div className="mb-4 text-start fw-bold">
        <label htmlFor="email" className="form-label">Email Address</label>
        <input 
          type="email" 
          className="form-control rounded-pill py-2 px-3 w-100"
          id="email" 
          name="email"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={handleInputChange}
          required
        />
      </div>
      
      {/* Password field */}
      <div className="mb-2 text-start fw-bold">
        <label htmlFor="password" className="form-label">Password</label>
        <div className="input-group">
          <input 
            type={showPassword ? "text" : "password"} 
            className="form-control rounded-pill py-2 px-3 w-100"
            id="password" 
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleInputChange}
            required
            style={{ borderRight: 'none' }}
          />
          <button 
            className="btn position-absolute end-0 top-50 translate-middle-y bg-transparent border-0 pe-3 text-secondary" 
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{ zIndex: 5 }}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>

      {/* Password Strength Indicators section is commented out in original code */}

      {/* Confirm Password field */}
      <div className="mb-4 text-start fw-bold">
        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
        <div className="input-group">
          <input 
            type={showConfirmPassword ? "text" : "password"} 
            className="form-control rounded-pill py-2 px-3 w-100"
            id="confirmPassword" 
            name="confirmPassword"
            placeholder="Enter your password again"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            required
            style={{ borderRight: 'none' }}
          />
          <button 
            className="btn position-absolute end-0 top-50 translate-middle-y bg-transparent border-0 pe-3 text-secondary" 
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            style={{ zIndex: 5 }}
          >
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>
      
      {/* Terms and Privacy Policy Checkbox */}
      <div className="mb-4 text-start">
        <div className="form-check">
          <input 
            className="form-check-input" 
            type="checkbox" 
            id="acceptTerms" 
            name="acceptTerms"
            checked={formData.acceptTerms}
            onChange={handleInputChange}
            required
          />
          <label className="form-check-label" htmlFor="acceptTerms">
            I agree to the <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-info text-decoration-none">Privacy Policy</a> and <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" className="text-info text-decoration-none">Terms of Service</a>
          </label>
        </div>
      </div>
      
      {/* Submit button */}
      <button 
        type="submit" 
        className="btn btn-info w-100 py-2 text-white fw-bold rounded-pill mb-3 d-flex justify-content-center align-items-center" 
        style={{ backgroundColor: "#00B4E5", fontSize: '15px' }} 
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
            Creating Account...
          </>
        ) : 'Create Account'}
      </button>
      
      <div className="text-center mb-4">
        <span className="text-muted">-or-</span>
      </div>

      <SocialLoginButtons 
        onGoogleSignIn={handleGoogleSignIn}
        onFacebookSignIn={handleFacebookSignIn}
        isLoading={isLoading}
      />
      
      <div className="text-center mt-2">
        <span>Already have an account? </span>
        <Link to="/signin" className="text-info text-decoration-none fw-bold">Login</Link>
      </div>
      {/* <div className='text-center'>
        <span>Forgot Password? </span>
        <Link to="/forgot-password" className="text-info text-decoration-none fw-bold">Recover Password</Link>
      </div> */}
      {guestFingerprint && (
        <div className="mt-4 p-3 bg-light rounded-3 text-center text-muted small">
          <p className="mb-0">
            <strong>Note:</strong> Your previous chat history and documents will be transferred to this account after verification.
          </p>
        </div>
      )}
    </form>
  );

  return (
    <div className="container-fluid p-0">
      <div className="row g-0" style={{ height: '100vh' }}>
        {/* Left side - Sign Up Form */}
        <div className={isMobile ? "col-12" : "col-md-6"} 
             style={{ 
               display: "flex", 
               alignItems: "center", 
               justifyContent: "center",
               padding: "20px" 
             }}>
          <div className="login-container w-100" style={{ maxWidth: '400px', padding: '0 1rem' }}>
            <div className="text-start mb-5 d-flex justify-content-center">
              <a href='/'>
              <img src={wellnessLogo} alt="Wellness Core AI" style={{ height: '94px', width: '328.77px', objectFit: 'contain' }} />
              </a>
            </div>

            {!isSignupComplete && (
              <>
                <h2 className="fw-bold mb-4 fs-4 text-center">Welcome to Wellness Core AI!</h2>
                <p className={`${theme === 'dark' ? 'text-white' : 'text-muted'} mb-4 text-center`}>
                  Please enter details to create your account
                </p>
              </>
            )}

            {error && (
              <div
                className="alert alert-danger text-center mb-4"
                role="alert"
                style={{
                  borderRadius: '8px',
                  fontSize: '14px',
                  padding: '12px'
                }}
              >
                {error}
              </div>
            )}

            {isSignupComplete ? renderActivationMessage() : renderSignupForm()}
          </div>
        </div>

        {/* Right side - Dynamic Auto-Slider - Only visible on desktop */}
        {!isMobile && <AuthSlider />}

      </div>
    </div>
  );
};

export default SignUp;