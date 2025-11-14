import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./pages/signin/login";
import SignInSuccess from "./pages/signin/SignInSuccess";
import ProtectedRoute from "./components/ProtectedRoute";
import ForgotPassword from './pages/signin/ForgotPassword';
import SignUp from './pages/signin/SignUp';
import AccountActivation from './pages/signin/AccountActivation';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Dashboard from './pages/Dashboard';
import ChatPage from './pages/ChatPage';
import ExtractedTextView from './components/dashboard/ExtractedTextView';
import { ThemeProvider } from './context/ThemeContext';
import { GuestUserProvider } from './context/GuestUserContext';
import FAQS from "./pages/signin/FAQS";
import "./index.css";
import AccountSetting from "./pages/signin/AccountSetting";
import MyHealthJourney from "./pages/signin/MyHealthJourney";
import { SidebarProvider } from './context/SidebarContext';
import DocumentFile from "./pages/signin/DocumentFile";
import ActivityTracking from "./pages/ActivityTracking";
import ActivityHealthCorrelation from "./pages/ActivityHealthCorrelation";
import HealthImpactVisualization from "./pages/HealthImpactVisualization";
import ActivityCoaching from "./pages/ActivityCoaching";
import PredictiveHealthCoaching from "./pages/PredictiveHealthCoaching";
import ActivityIntegration from "./pages/ActivityIntegration";
import MultiSourceActivityDashboard from "./pages/MultiSourceActivityDashboard";
import PersonalizedNutrition from "./pages/PersonalizedNutrition";
import AdvancedRiskModeling from "./pages/AdvancedRiskModeling";
import ClinicalDecisionSupport from "./pages/ClinicalDecisionSupport";
import AdvancedAnalytics from "./pages/AdvancedAnalytics";
import NaturalLanguageHealthInsights from "./pages/NaturalLanguageHealthInsights";


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Check if the user is authenticated
  useEffect(() => {
    const authToken = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
    const userData = sessionStorage.getItem('userData') || localStorage.getItem('userData');
    
    setIsAuthenticated(!!authToken && !!userData);
  }, []);

  return (
    <ThemeProvider>
      <GuestUserProvider>
        <SidebarProvider>
          <Router>
            <Routes>
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signin/signup" element={<SignUp />} />
              <Route path="/signin/activate" element={<AccountActivation />} />
              <Route path="/faqs" element={<FAQS />} />
              <Route path="/accountsettings" element={<AccountSetting />} />
              <Route path="/myhealthjourney" element={<MyHealthJourney />} />
              <Route path="/document" element={<DocumentFile />} />
              <Route path="/activity-tracking" element={<ActivityTracking />} />
              <Route path="/activity-health-correlation" element={<ActivityHealthCorrelation />} />
              <Route path="/health-impact" element={<HealthImpactVisualization />} />
              <Route path="/activity-coaching" element={<ActivityCoaching />} />
              <Route path="/predictive-coaching" element={<PredictiveHealthCoaching />} />
              <Route path="/activity-integration" element={<ActivityIntegration />} />
              <Route path="/activity-dashboard" element={<MultiSourceActivityDashboard />} />
              <Route path="/nutrition" element={<PersonalizedNutrition />} />
              <Route path="/risk-modeling" element={<AdvancedRiskModeling />} />
              <Route path="/clinical-support" element={<ClinicalDecisionSupport />} />
              <Route path="/analytics" element={<AdvancedAnalytics />} />
              <Route path="/health-insights" element={<NaturalLanguageHealthInsights />} />



              <Route 
                path="/signin/dashboard" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route path="/chat" element={<ChatPage />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/extracted-text" element={<ExtractedTextView />} />
              {/* Change default route to chat page */}
              <Route path="/" element={<Navigate to="/chat" replace />} />
              <Route path="*" element={<Navigate to="/chat" replace />} />
            </Routes>
          </Router>
        </SidebarProvider>
      </GuestUserProvider>
    </ThemeProvider>
  );
}

export default App;