import { Navigate } from "react-router-dom";
import { checkAuth } from "../utils/auth";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, userData, token } = checkAuth();
  
  console.log('ProtectedRoute - Auth check:', {
    isAuthenticated,
    hasUserData: !!userData,
    hasToken: !!token
  });

  if (!isAuthenticated) {
    console.log('ProtectedRoute - Not authenticated, redirecting to signin');
    return <Navigate to="/signin" replace />;
  }

  console.log('ProtectedRoute - Authenticated, rendering children');
  return children;
}
