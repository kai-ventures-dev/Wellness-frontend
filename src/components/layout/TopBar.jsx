import React, { useState, useRef, useEffect } from "react";
import avatar from "../../assets/avatar.svg";
import { useTheme } from "../../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import wellnessLogo from "../../assets/wellness-logo.svg";
import { checkAuth } from "../../utils/auth";

const TopBar = ({ onMenuClick }) => {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const dropdownRef = useRef(null);
  const [userName, setUserName] = useState('');
  const [userPhoto, setUserPhoto] = useState('');
  const { isAuthenticated } = checkAuth();

  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const formattedTime = currentDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const handleLogout = () => {
    sessionStorage.removeItem("authToken");
    sessionStorage.removeItem("userData");
    localStorage.removeItem("authToken");
    localStorage.removeItem("userData");
    
    // Restore original guest fingerprint if it exists
    const originalGuestFingerprint = sessionStorage.getItem('originalGuestFingerprint');
    if (originalGuestFingerprint) {
      localStorage.setItem('guestFingerprint', originalGuestFingerprint);
      sessionStorage.removeItem('originalGuestFingerprint');
    }
    
    // IMPORTANT: Do NOT clear guest-related data
    // Preserve guest fingerprint, credits, and chat history
    // This allows users to return to their guest session after logout
    // The following items should NOT be removed:
    // - guestFingerprint
    // - guest_credits  
    // - guest_id
    // - chat_messages (for guest users)
    // - hasDocuments
    // - Any other guest-related localStorage items
    
    navigate("/signin/login");
  };

  const handleLogin = () => {
    navigate("/signin");
  };

  const toggleDropdown = () => {
    setDropdownVisible(!dropdownVisible);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const userData = JSON.parse(sessionStorage.getItem('userData') || localStorage.getItem('userData') || '{}');
    if (userData && userData.firstName) {
      setUserName(userData.firstName);
    }
    if (userData && userData.photoURL) {
      setUserPhoto(userData.photoURL);
    }
  }, []);

  return (
    <header className="flex justify-between items-center h-20 w-full bg-white border-b border-gray-200">
      <div className="flex items-center ml-4 md:ml-10">
        <button 
          className="text-[#C2D7DD] mr-2 md:mr-[14px] hover:text-[#00B9ED] transition-colors duration-200"
          onClick={onMenuClick}
        >
          <svg
            width="24"
            height="20"
            viewBox="0 0 30 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-5 md:w-[30px] md:h-6"
          >
            <path
              d="M3.75 6H26.25"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3.75 12H26.25"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3.75 18H26.25"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <a href="/">
          <img
            src={wellnessLogo}
            alt="Wellness Core AI"
            className="h-8 md:h-[42px] lg:h-[57px] w-auto md:w-[150px] lg:w-[199px] px-3"
          />
        </a>
      </div>

      <div className="flex items-center mr-4 md:mr-10 gap-4">
        <div className={`hidden md:block ${theme === 'dark' ? 'text-white' : 'text-gray-600'}`}>
          {formattedDate} {formattedTime}
        </div>
        {/* This is the code for the bell icon in the topbar */}
        {/* <div className="relative">
          <button className={`p-2 ${theme === 'dark' ? 'text-white' : 'text-gray-500' } hover:bg-gray-100 rounded-full transition-colors duration-200`}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" 
              />
            </svg>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              1
            </span>
          </button>
        </div> */}

        {isAuthenticated ? (
          <div className="relative" ref={dropdownRef}>
            <div 
              className="flex items-center cursor-pointer hover:opacity-80 transition-opacity duration-200"
              onClick={toggleDropdown}
            >
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#00B9ED] mr-3">
                <img 
                  src={userPhoto || avatar}
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = avatar;
                  }}
                />
              </div>
              <div className={`hidden md:block ${theme === 'dark' ? 'text-white' : 'text-gray-600'}`}>
                <div className="text-sm">Welcome</div>
                <div className="font-medium flex items-center">
                  {userName || ''}
                  <svg 
                    className="w-4 h-4 ml-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M19 9l-7 7-7-7" 
                    />
                  </svg>
                </div>
              </div>
            </div>

            {dropdownVisible && (
              <div 
                className={`absolute right-0 mt-2 w-48 ${
                  theme === "dark" ? "bg-dark text-white" : "bg-white"
                } rounded-lg shadow-lg border border-gray-100 z-50`}
              >
                <button
                  className={`w-full text-left px-4 py-2 ${
                    theme === "dark" ? "text-white hover:bg-gray-800" : "text-red-600 hover:bg-gray-50"
                  } transition-colors duration-200`}
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={handleLogin}
            style={{borderRadius: '100px'}}
            className="bg-[#00B9ED] text-white px-4 py-2 rounded-full font-medium hover:bg-[#00a0d3] transition-colors duration-200"
          >
            Login
          </button>
        )}
      </div>
    </header>
  );
};

export default TopBar;
