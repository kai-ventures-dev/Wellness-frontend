import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import wellnessLogo from '../../assets/wellness-logo.svg';
import bgPattern from '../../assets/bg-pattern.svg';
import 'bootstrap/dist/css/bootstrap.min.css';
import AuthSlider from '../../components/AuthSlider';
import { API_BASE_URL } from '../../utils/apiConfig';


const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await axios.post(
        `${API_BASE_URL}/api/auth/reset-password`,
        { email }
      );

      if (response.data.status === 'success') {
        setIsEmailSent(true);
      }
    } catch (err) {
      if (err.response) {
        const errorData = err.response.data;
        switch (err.response.status) {
          case 400:
            setError(errorData.details || 'Please enter a valid email address.');
            break;
          case 404:
            setError(errorData.details || 'No account exists with this email.');
            break;
          case 500:
            setError(errorData.details || 'Server error. Please try again later.');
            break;
          default:
            setError('An error occurred. Please try again.');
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

  const renderEmailSentState = () => (
    <div className="text-center">
      <div className="mb-4">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="32" cy="32" r="32" fill="#00B4E5" fillOpacity="0.1" />
          <path d="M44 24L28 40L20 32" stroke="#00B4E5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h3 className="fw-bold mb-3">Check Your Email</h3>
      <p className="text-muted mb-4">
        We have sent a password reset link to<br />
        <strong>{email}</strong>
      </p>
      <button
        onClick={() => navigate('/signin')}
        className="btn btn-info w-100 py-2 text-white fw-bold rounded-pill mb-3"
        style={{ backgroundColor: "#00B4E5", fontSize: '15px' }}
      >
        Back to Login
      </button>
      <p className="text-muted mt-3">
        Didn't receive the email? <br />
        <button
          onClick={handleSubmit}
          className="btn btn-link text-info p-0 text-decoration-none d-flex align-items-center justify-content-center mx-auto"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
              Sending...
            </>
          ) : 'Click to resend'}
        </button>
      </p>
    </div>
  );

  const renderResetForm = () => (
    <form onSubmit={handleSubmit}>
      <div className="mb-3 text-start fw-bold">
        <label htmlFor="email" className="form-label">Email Address</label>
        <input
          type="email"
          className="form-control rounded-pill px-3 py-2"
          id="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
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
            Submitting...
          </>
        ) : 'Submit'}
      </button>

      <div className="text-center my-3">
        <span className="text-muted">-or-</span>
      </div>

      <div className="text-center mt-4">
        <span>Didn't have an account? </span>
        <Link to="/signin/signup" className="text-info text-decoration-none fw-bold">Create Account</Link>
      </div>
    </form>
  );

  return (
    <div className="container-fluid p-0">
      <div className="row g-0" style={{ height: '100vh' }}>
        {/* Left side - Forgot Password Form */}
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

            {!isEmailSent && (
              <>
                <h2 className="fw-bold mb-3 text-center fs-4">Forgot Password</h2>
                <p className="text-muted mb-4 text-center">
                  We will send a confirmation message to your email in order to recover your password.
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

            {isEmailSent ? renderEmailSentState() : renderResetForm()}
          </div>
        </div>

        {/* Right side - Background with slider - Only visible on desktop */}
        {!isMobile && <AuthSlider />}

      </div>
    </div>
  );
};

export default ForgotPassword;