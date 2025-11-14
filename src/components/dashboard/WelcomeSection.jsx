import React from 'react';
import { useTheme } from '../../context/ThemeContext';

const WelcomeSection = ({ userName }) => {
  const { theme } = useTheme();
  
  const headingStyle = {
    fontSize: "20px",
    lineHeight: "30px",
    fontWeight: 500
  };

  const textStyle = {
    fontSize: "14px",
    lineHeight: "28px",
    fontWeight: 400,
    color: theme === 'dark' ? "#a9a9a9" : "#989898"
  };

  return (
    <div className={`welcome-section mb-3 mt-3 px-4 py-2 pt-3 ${theme === 'dark' ? 'bg-dark text-white' : 'bg-white'}`} style={{backgroundColor: theme === 'dark' ? '#202123' : undefined}}>
      <h3 className="mb-2" style={headingStyle}>Welcome {userName} to Wellness Core AI!</h3>
      <p style={textStyle}>
        Wellness Core AI empowers you to track, analyze, and enhance your health with advanced AI technology.
      </p>
    </div>
  );
};

export default WelcomeSection;