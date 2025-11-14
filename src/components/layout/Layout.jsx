import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { useTheme } from "../../context/ThemeContext";
import { useLocation } from "react-router-dom";

const Layout = ({ children }) => {
  const { theme } = useTheme();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isTablet, setIsTablet] = useState(window.innerWidth >= 768 && window.innerWidth < 1024);
  const [showSidebar, setShowSidebar] = useState(!isMobile && !isTablet);
  const location = useLocation();

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      const tablet = window.innerWidth >= 768 && window.innerWidth < 1024;
      setIsMobile(mobile);
      setIsTablet(tablet);
      
      const isDocumentFile = location.pathname.includes('/document');
      
      if (isDocumentFile) {
        setShowSidebar(!mobile && !tablet);
      } else {
        setShowSidebar(!mobile);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [location.pathname]);

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <div className="fixed top-0 left-0 right-0 z-50">
        <TopBar onMenuClick={toggleSidebar} />
      </div>

      <div className="flex flex-1 pt-20">
        {/* Desktop/Tablet Sidebar - Only show on desktop for DocumentFile page */}
        {(!isMobile && !isTablet && location.pathname.includes('/document')) && (
          <div className="w-[260px] h-[calc(100vh-80px)] overflow-y-auto border-r border-gray-200 flex-shrink-0 bg-white">
            <Sidebar />
          </div>
        )}

        {/* Desktop/Tablet Sidebar - Show on both for other pages */}
        {(!isMobile && !location.pathname.includes('/document')) && (
          <div className="w-[260px] h-[calc(100vh-80px)] overflow-y-auto border-r border-gray-200 flex-shrink-0 bg-white">
            <Sidebar />
          </div>
        )}

        {/* Mobile/Tablet Sidebar - Slides in from left */}
        {((isMobile || (isTablet && location.pathname.includes('/document'))) && showSidebar) && (
          <>
            {/* Overlay */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 z-40" 
              onClick={toggleSidebar}
            />
            {/* Sidebar */}
            <div 
              className={`fixed left-0 top-20 h-[calc(100vh-80px)] bg-white z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto
                ${showSidebar ? 'translate-x-0' : '-translate-x-full'}
                ${isMobile ? 'w-[200px]' : 'w-[260px]'}`}
            >
              <Sidebar isMobile={isMobile} />
            </div>
          </>
        )}

        {/* Main Content - Make it scrollable */}
        <div className="flex-1 overflow-y-auto h-[calc(100vh-80px)]">
          <div className="min-h-full">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
