import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import VerifyEmail from "./pages/VerifyEmail";
import PrivateRoute from "./PrivateRoute";
import { Auth } from "./store/store";

const RedirectAuthenticatedUser = ({ children }) => {
  const { isAuthenticated, user } = Auth();

  if (isAuthenticated && user?.isVerified) {
    return <Navigate to="/dashboard" replace />;
  }
  if (isAuthenticated && !user?.isVerified) {
    return <Navigate to="/verifyemail" replace />;
  }
  return children;
};
const Routing = () => {
  // const checkAuth = Auth((state) => state.checkAuth) // is similar const {checkAuth} =Auth()
  const {checkAuth, isCheckingAuth}=Auth()
  useEffect(() => {
    checkAuth();
  }, []);
   if (isCheckingAuth) {
     return (
       <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
         Loading...
       </div>
     );
   }
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="login"
          element={
            <RedirectAuthenticatedUser>
              {" "}
              <Login />
            </RedirectAuthenticatedUser>
          }
        />
        <Route
          path="signup"
          element={
            <RedirectAuthenticatedUser>
              <SignUp />
            </RedirectAuthenticatedUser>
          }
        />
        <Route path="verifyemail" element={<VerifyEmail />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Routing;
