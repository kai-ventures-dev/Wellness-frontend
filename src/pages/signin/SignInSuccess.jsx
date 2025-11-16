import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import wellnessLogo from "../../assets/wellness-logo.svg";
import { checkAuth, logout } from '../../utils/auth';

export default function SignInSuccess() {
  const navigate = useNavigate();
  const { isAuthenticated, userData } = checkAuth();

  // Protect the page from unauthorized access
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/signin');
    }
  }, [isAuthenticated, navigate]);

  const handleSignOut = () => {
    logout();
    navigate('/signin');
  };

  const handleContinue = () => {
    navigate('/dashboard'); // Or wherever you want to redirect
  };

  // Don't render anything if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="text-center p-5 bg-white rounded-4 shadow-sm" style={{ maxWidth: '500px' }}>
        {/* Logo */}
        <div className="mb-4">
          <img 
            src={wellnessLogo} 
            alt="Wellness Core AI" 
            style={{ height: '94px', width: '328.77px', objectFit: 'contain' }} 
          />
        </div>

        {/* Success Icon */}
        <div className="mb-4">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="80" 
            height="80" 
            fill="#00B4E5" 
            viewBox="0 0 16 16"
          >
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
          </svg>
        </div>

        {/* Success Message */}
        <h2 className="fw-bold mb-3" style={{ fontSize: '32px', color: '#333333' }}>
          Welcome, {userData?.firstName || 'User'}!
        </h2>
        
        <p className="text-muted mb-4" style={{ fontSize: '16px' }}>
          You have successfully signed in to your Wellness Core AI account.
        </p>

        {/* Sign Out Button */}
        <button 
          onClick={handleSignOut}
          className="btn w-100 py-2 fw-bold rounded-pill mb-3" 
          style={{ 
            backgroundColor: "#00B4E5",
            color: 'white',
            border: 'none'
          }}
        >
          Sign Out
        </button>

        {/* Additional Info */}
        <div className="mt-4 text-muted" style={{ fontSize: '14px' }}>
          <p className="mb-1">Need help? Contact our support team</p>
          <a 
            href="mailto:support@wellnesscoreai.com"
            className="text-decoration-none"
            style={{ color: '#00B4E5' }}
          >
            support@wellnesscoreai.com
          </a>
        </div>
      </div>
    </div>
  );
} 