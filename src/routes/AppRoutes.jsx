import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import Home from "../pages/Home/Home";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import UserProfile from "../pages/Home/UserProfile";
import MyProfile from "../pages/User Profile/MyProfile";

import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../components/layout/MainLayout";
import { checkAuthState } from "../features/auth/authSlice";
import Requests from "../pages/User Profile/Requests";
import Notifications from "../pages/User Profile/Notifications";
import UserFeed from "../pages/Home/UserFeed";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import ResetPassword from "../pages/Auth/ResetPassword";

function AppRoutesContent() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(checkAuthState());
  }, [dispatch]);

  return (
<Routes>
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route path="/reset-password/:token" element={<ResetPassword />} />
  <Route element={<MainLayout />}>

    {/* Public */}
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    {/* Protected */}
    <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>}/>
    <Route path="/profile" element={<ProtectedRoute><MyProfile /></ProtectedRoute>}/>
    <Route path="/user/:id" element={<ProtectedRoute><UserProfile /></ProtectedRoute>}/>
    <Route path="/Notification/all" element={<ProtectedRoute><Notifications /></ProtectedRoute>}/>
    <Route path="/explore" element={<ProtectedRoute><UserFeed /></ProtectedRoute>}/>
    <Route path="*" element={<Navigate to="/dashboard" />} />

  </Route>
</Routes>
  );
}

export default function AppRoutes() {
  return <AppRoutesContent />;
}