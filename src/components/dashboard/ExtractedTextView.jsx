import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const ExtractedTextView = () => {
  const location = useLocation();
  const { theme } = useTheme();
  const [extractedText, setExtractedText] = useState('No text available');
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // First check if we have state from location
    const locationData = location.state?.extractedText;
    
    // If not, check sessionStorage (this is for new tab)
    const sessionData = sessionStorage.getItem('extractedText');
    
    console.log("Location data:", locationData);
    console.log("Session data:", sessionData);
    
    setIsLoading(true);
    
    if (locationData) {
      setExtractedText(locationData);
    } else if (sessionData) {
      setExtractedText(sessionData);
    }
    
    setIsLoading(false);
  }, [location]);

  return (
    <div className={`container py-4 ${theme === 'dark' ? 'bg-dark text-white' : 'bg-light'}`} style={{ minHeight: '100vh' }}>
      <div className={`card ${theme === 'dark' ? 'bg-dark text-white border-secondary' : 'bg-white'}`}>
        <div className="card-header d-flex justify-content-between align-items-center">
          <h4 className="mb-0">Extracted Text</h4>
          <button 
            className="btn btn-sm btn-outline-secondary"
            onClick={() => window.close()}
          >
            Close
          </button>
        </div>
        <div className="card-body">
          {isLoading ? (
            <div className="d-flex justify-content-center p-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className={`p-3 rounded ${theme === 'dark' ? 'bg-secondary bg-opacity-25' : 'bg-light'}`} style={{ whiteSpace: 'pre-wrap' }}>
              {extractedText || 'No text available'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExtractedTextView;