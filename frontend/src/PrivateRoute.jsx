import React from "react";
import { Auth } from "./store/store";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, user, isCheckingAuth } = Auth();

  if (isCheckingAuth) {
    return <div>Loading ... </div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  if (!user?.isVerified) {
    return <Navigate to="/verifyemail" replace />;
  }
  return children;
};

export default PrivateRoute;
