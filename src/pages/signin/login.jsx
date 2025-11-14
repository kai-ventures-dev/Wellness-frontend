import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from 'axios';
import wellnessLogo from '../../assets/wellness-logo.svg';
import bgPattern from '../../assets/bg-pattern.svg';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ERROR_MESSAGES } from '../../constants/errorMessages';
import AuthSlider from '../../components/AuthSlider';
import { API_BASE_URL } from '../../utils/apiConfig';
import { useTheme } from '../../context/ThemeContext';
import SocialLoginButtons from '../../components/SocialLoginButtons';
import { signInWithGoogle, signInWithFacebook, handleRedirectResult } from '../../utils/firebaseAuth';
import { auth } from '../../utils/firebase';

const Login = () => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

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
    const storedUser = localStorage.getItem('rememberedUser');
    if (storedUser) {
      const { email, password, rememberMe } = JSON.parse(storedUser);
      setFormData(prev => ({ ...prev, email, password }));
      setRememberMe(rememberMe);
    }

    // Handle Firebase redirect result (for mobile devices or when popup is blocked)
    const handleFirebaseRedirect = async () => {
      try {
        const result = await handleRedirectResult();
        if (result) {
          handleTokenStorage(result.accessToken, result.user);
          navigate('/chat', { replace: true });
        }
      } catch (error) {
        console.error('Firebase redirect error:', error);
        setError('Social login failed. Please try again.');
      }
    };

    handleFirebaseRedirect();
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleTokenStorage = async (token, user) => {
    console.log('Login - Received user data:', user);
    console.log('Login - Token to store:', token ? 'Token exists' : 'No token');
    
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

    console.log('Login - Storing userData:', userData);
    
    // Clear any existing auth data
    sessionStorage.clear();
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    
    // Store new auth data in sessionStorage (always)
    sessionStorage.setItem('authToken', token);
    sessionStorage.setItem('userData', JSON.stringify(userData));
    console.log('Login - Stored in sessionStorage');
    
    // For social login or if remember me is checked, also store in localStorage
    const isSocialLogin = user.provider === 'google' || user.provider === 'facebook';
    console.log('Login - Is social login:', isSocialLogin);
    console.log('Login - Remember me:', rememberMe);
    
    if (rememberMe || isSocialLogin) {
      localStorage.setItem('authToken', token);
      localStorage.setItem('userData', JSON.stringify(userData));
      console.log('Login - Stored in localStorage');
      
      if (rememberMe && formData.email) {
        localStorage.setItem('rememberedUser', JSON.stringify({ 
          email: formData.email, 
          password: formData.password,
          rememberMe: true 
        }));
      }
    } else {
      // If remember me is not checked and not social login, ensure localStorage is cleared
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      localStorage.removeItem('rememberedUser');
      console.log('Login - Cleared localStorage');
    }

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
      console.log('Login - Guest migration data stored');
    }
    
    console.log('Login - Token storage complete');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/auth/login`,
        { email: formData.email, password: formData.password }
      );

      if (response.data.status === 'success') {
        // Store auth token and user data
        handleTokenStorage(response.data.user.idToken, response.data.user);
        
        // Navigate to chat page
        navigate('/chat', { replace: true });
      }
    } catch (err) {
      if (err.response) {
        const errorData = err.response.data;
        if (errorData.message === 'Email not verified') {
          sessionStorage.setItem('pendingVerificationEmail', formData.email);
          navigate('/signin/activate', {
            state: { email: formData.email, password: formData.password }
          });
          return;
        }
        if (errorData.details?.includes('INVALID_LOGIN_CREDENTIALS') || errorData.message === 'Login failed') {
          setError('Invalid email or password. Please try again.');
        } else {
          switch (err.response.status) {
            case 400: setError('Please enter valid credentials.'); break;
            case 401: setError('Invalid email or password. Please try again.'); break;
            case 403: setError('Access denied. Please verify your email first.'); break;
            case 404: setError('Account not found. Please check your email or sign up.'); break;
            case 500: setError('Server error. Please try again later.'); break;
            default: setError('An error occurred. Please try again.');
          }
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

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  // Handle Google Sign In
  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      console.log('Starting Google sign-in...');
      const result = await signInWithGoogle();
      console.log('Google sign-in result:', result);
      
      if (result.success) {
        if (result.redirect) {
          // Handle redirect case - user will be redirected and return via handleRedirectResult
          console.log('Redirecting to Google for authentication...');
          setError('Redirecting to Google for authentication...');
          // Don't set loading to false as the page will redirect
          return;
        }
        
        console.log('Google sign-in successful, storing tokens...');
        const token = result.user.idToken || result.user.accessToken;
        console.log('Using token:', token ? 'Token exists' : 'No token');
        handleTokenStorage(token, result.user);
        console.log('Tokens stored, navigating to chat...');
        navigate('/chat', { replace: true });
      } else {
        console.error('Google sign-in failed:', result);
        setError('Google sign-in failed. Please try again.');
      }
    } catch (error) {
      console.error('Google sign-in error:', error);
      if (error.code === 'auth/popup-closed-by-user') {
        setError('Sign-in was cancelled. Please try again.');
      } else if (error.code === 'auth/popup-blocked') {
        setError('Pop-up was blocked. Please allow pop-ups for this site and try again.');
      } else if (error.message && error.message.includes('Cross-Origin-Opener-Policy')) {
        // This error usually means authentication succeeded but popup couldn't be closed properly
        // Check if we have a current user
        const currentUser = auth.currentUser;
        if (currentUser) {
          console.log('COOP error but user is authenticated, proceeding...');
          // Don't show error, let the success flow continue
          return;
        } else {
          setError('Authentication redirecting... Please wait.');
        }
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
      console.log('Starting Facebook sign-in...');
      const result = await signInWithFacebook();
      console.log('Facebook sign-in result:', result);
      
      if (result.success) {
        if (result.redirect) {
          // Handle redirect case - user will be redirected and return via handleRedirectResult
          console.log('Redirecting to Facebook for authentication...');
          setError('Redirecting to Facebook for authentication...');
          // Don't set loading to false as the page will redirect
          return;
        }
        
        console.log('Facebook sign-in successful, storing tokens...');
        const token = result.user.idToken || result.user.accessToken;
        console.log('Using token:', token ? 'Token exists' : 'No token');
        handleTokenStorage(token, result.user);
        console.log('Tokens stored, navigating to chat...');
        navigate('/chat', { replace: true });
      } else {
        console.error('Facebook sign-in failed:', result);
        setError('Facebook sign-in failed. Please try again.');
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

  return (
    <div className="container-fluid p-0">
      <div className="row g-0" style={{ height: '100vh' }}>
        {/* Left side - Login Form */}
        <div className={isMobile ? "col-12" : "col-md-6"} 
             style={{ 
               display: "flex", 
               alignItems: "center", 
               justifyContent: "center",
               padding: "20px" 
             }}>
          <div className="login-container w-100" style={{ maxWidth: '400px' }}>
            <div className="text-center mb-4">
              <a href='/'>
              <img src={wellnessLogo} alt="Wellness Core AI" style={{ height: '94px', width: '100%', maxWidth: '300px', objectFit: 'contain' }} />
             </a>
            </div>

            <h2 className="fw-bold mb-3 text-center fs-4">Welcome to Wellness Core AI!</h2>
            <p className={`${theme === 'dark' ? 'text-white' : 'text-muted'} mb-4 text-center`}>
              Please enter details to log in your account
            </p>

            {error && (
              <div className="alert alert-danger text-center mb-4" role="alert" style={{ borderRadius: '8px', fontSize: '14px', padding: '12px' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-bold">Email Address</label>
                <input
                  type="email"
                  className="form-control rounded-pill px-3 py-2 w-100"
                  style={{ maxWidth: '100%' }}
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label fw-bold">Password</label>
                <div className="position-relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control rounded-pill px-3 py-2 w-100"
                    style={{ paddingRight: "40px", maxWidth: '100%' }}
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="btn bg-transparent border-0 position-absolute top-50 end-0 translate-middle-y pe-3 text-secondary"
                    style={{ zIndex: 5 }}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <label className="form-check-label ms-2" htmlFor="rememberMe">Remember password</label>
                </div>
                <Link to="/forgot-password" className="text-info text-decoration-none fw-medium">Forgot Password?</Link>
              </div>

              <button
                type="submit"
                className="btn btn-info w-100 py-2 text-white fw-bold rounded-pill mb-4 d-flex justify-content-center align-items-center"
                style={{ backgroundColor: "#00B4E5", fontSize: '15px' }}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                    Signing in...
                  </>
                ) : 'Login'}
              </button>

              <div className="text-center mb-4">
                <span className="text-muted">-or-</span>
              </div>

              <SocialLoginButtons 
                onGoogleSignIn={handleGoogleSignIn}
                onFacebookSignIn={handleFacebookSignIn}
                isLoading={isLoading}
              />

              <div className="text-center mt-4">
                <span>Didn't have an account? </span>
                <Link to="/signin/signup" className="text-info text-decoration-none fw-bold">Create Account</Link>
              </div>
            </form>
          </div>
        </div>

        {/* Right side - Background with slider - Only visible on desktop */}
        {!isMobile && <AuthSlider />}

      </div>
    </div>
  );
};

export default Login;