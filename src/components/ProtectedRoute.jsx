import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const [user, loading] = useAuthState(auth);

  // Show loading state *while* Firebase checks if user is logged in
  if (loading) {
    return <h1>Loading...</h1>;
  }

  // If no user, redirect to login page
  if (!user) {
    return <Navigate to="/" />;
  }

  // If user exists, allow access to the protected route
  return children;
}
