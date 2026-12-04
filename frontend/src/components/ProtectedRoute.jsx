import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getProfile } from "../services/api";

export default function ProtectedRoute({ children }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function verifyUser() {
      const token = localStorage.getItem("vetcareToken");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        // Verify token with backend
        await getProfile();

        setAuthenticated(true);
      } catch (error) {
        // Remove invalid or expired token
        localStorage.removeItem("vetcareToken");
        localStorage.removeItem("vetcareUser");

        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    }

    verifyUser();
  }, []);

  if (loading) {
    return <div className="loading-screen">Verifying login...</div>;
  }

  return authenticated
    ? children
    : <Navigate to="/login" replace />;
}