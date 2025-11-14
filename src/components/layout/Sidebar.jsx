import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { checkAuth } from "../../utils/auth";

const Sidebar = ({ isMobile }) => {
  // Custom color to replace info
  const customColor = "#00B9ED";
  // Get theme state and toggle function from context
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const { isAuthenticated } = checkAuth();

  const handleLogout = () => {
    // Clear both sessionStorage and localStorage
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
    
    // Navigate to login page
    navigate("/signin/login");
  };

  return (
    <div
      className={`h-full flex flex-col justify-between ${
        theme === "dark" ? "bg-dark text-white" : "bg-white"
      }`}
    >
      {/* Main navigation section */}
      <div className="p-3">
        <NavLink
          to="/chat"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className={`bi bi-stars me-2 ${isMobile ? 'text-sm' : 'text-base'}`}></i>
          My AI Assistant
        </NavLink>

        <NavLink
          to="/document"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-4 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-file-earmark-fill me-2"></i>
          Documents
        </NavLink>

        {/* Activity Tracking Section */}
        <div className={`mt-4 px-3 ${theme === "dark" ? "text-light" : "text-muted"}`}>
          <small><strong>Activity Tracking</strong></small>
        </div>
        <NavLink
          to="/activity-tracking"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-activity me-2"></i>
          Track Activities
        </NavLink>
        <NavLink
          to="/activity-health-correlation"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-graph-up me-2"></i>
          Health Correlation
        </NavLink>
        <NavLink
          to="/health-impact"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-bar-chart me-2"></i>
          Impact Visualization
        </NavLink>
        <NavLink
          to="/activity-coaching"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-person-check me-2"></i>
          Activity Coaching
        </NavLink>
        <NavLink
          to="/predictive-coaching"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-calculator me-2"></i>
          Predictive Coaching
        </NavLink>
        <NavLink
          to="/activity-integration"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-link-45deg me-2"></i>
          Device Integration
        </NavLink>
        <NavLink
          to="/activity-dashboard"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-grid me-2"></i>
          Activity Dashboard
        </NavLink>

        {/* Health & Nutrition Section */}
        <div className={`mt-4 px-3 ${theme === "dark" ? "text-light" : "text-muted"}`}>
          <small><strong>Health & Nutrition</strong></small>
        </div>
        <NavLink
          to="/nutrition"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-egg-fried me-2"></i>
          Nutrition
        </NavLink>
        <NavLink
          to="/risk-modeling"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-shield-exclamation me-2"></i>
          Risk Modeling
        </NavLink>
        <NavLink
          to="/clinical-support"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-clipboard-pulse me-2"></i>
          Clinical Support
        </NavLink>

        {/* Analytics Section */}
        <div className={`mt-4 px-3 ${theme === "dark" ? "text-light" : "text-muted"}`}>
          <small><strong>Analytics</strong></small>
        </div>
        <NavLink
          to="/analytics"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-graph-up-arrow me-2"></i>
          Advanced Analytics
        </NavLink>
        <NavLink
          to="/health-insights"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-2 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-journal-text me-2"></i>
          Health Insights
        </NavLink>

        {/* Account Settings - Only show when authenticated */}
        {isAuthenticated && (
          <NavLink
            to="/accountsettings"
            className={({ isActive }) =>
              `text-decoration-none py-2 px-3 mt-4 block ${
                isActive
                  ? "text-white rounded-pill mx-2"
                  : theme === "dark"
                  ? "text-light"
                  : "text-dark"
              } ${isMobile ? 'text-sm' : 'text-base'}`
            }
            style={({ isActive }) =>
              isActive ? { backgroundColor: customColor } : {}
            }
          >
            <i className="bi bi-person-fill-gear me-2"></i>
            Account Settings
          </NavLink>
        )}

        <NavLink
          to="/faqs"
          className={({ isActive }) =>
            `text-decoration-none py-2 px-3 mt-4 block ${
              isActive
                ? "text-white rounded-pill mx-2"
                : theme === "dark"
                ? "text-light"
                : "text-dark"
            } ${isMobile ? 'text-sm' : 'text-base'}`
          }
          style={({ isActive }) =>
            isActive ? { backgroundColor: customColor } : {}
          }
        >
          <i className="bi bi-question-circle me-2"></i>
          FAQs
        </NavLink>

        {/* Logout Button - Only show when authenticated */}
        {isAuthenticated && (
          <button
            onClick={handleLogout}
            className={`text-decoration-none py-2 px-3 mt-4 block w-full text-left ${
              theme === "dark" ? "text-light" : "text-dark"
            } hover:bg-gray-100 rounded-pill mx-2 transition-colors duration-200 ${isMobile ? 'text-sm' : 'text-base'}`}
            style={{
              border: 'none',
              background: 'none',
              cursor: 'pointer'
            }}
          >
            <i className="bi bi-box-arrow-right me-2"></i>
            Logout
          </button>
        )}
      </div>

      {/* Original theme toggle design - At bottom */}
      <div className={`p-4 ${isMobile ? 'scale-90' : ''}`}>
        <div className="d-flex justify-content-center">
          <div
            className="rounded-pill"
            style={{
              display: "flex",
              overflow: "hidden",
              border: "1px solid #e0e0e0",
              boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              width: "180px",
              height: "40px",
            }}
          >
            <button
              className="border-0 d-flex align-items-center justify-content-center flex-grow-1"
              style={{
                backgroundColor: theme === "light" ? customColor : "#f8f8f8",
                color: theme === "light" ? "white" : "#777",
                fontWeight: "500",
                transition: "all 0.3s ease",
              }}
              onClick={() => setTheme("light")}
            >
              <i className="bi bi-sun me-2"></i> Light
            </button>
            <button
              className="border-0 d-flex align-items-center justify-content-center flex-grow-1"
              style={{
                backgroundColor: theme === "dark" ? customColor : "#f8f8f8",
                color: theme === "dark" ? "white" : "#777",
                fontWeight: "400",
                transition: "all 0.3s ease",
              }}
              onClick={() => setTheme("dark")}
            >
              <i className="bi bi-moon me-2"></i> Dark
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
