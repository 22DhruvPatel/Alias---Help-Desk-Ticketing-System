import "./App.css";
import React from "react";
import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import LandingPage from "./pages/LandingPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ProfilePage from "./pages/ProfilePage";
import RoleDashboard from "./pages/RoleDashboard";
import NewTicketPage from "./pages/NewTicketPage";
import TicketDetailsPage from "./pages/TicketDetailsPage";
import AgentDashboard from "./pages/AgentDashboard";

function App() {
    return (
            
        <Routes>

            <Route path="/" element={<LandingPage />} />

            <Route path="/login" element={<LoginPage />} />

            <Route path="/register" element={<RegisterPage />} />
              
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            <Route path="/reset-password" element={<ResetPasswordPage />} />

            <Route path="/profile" element={<ProfilePage />} />

            <Route path="/tickets" element={<RoleDashboard />} />
            <Route path="/agent" element={<AgentDashboard />} />
            <Route path="/tickets/new" element={<NewTicketPage />} />
            <Route path="/tickets/:id" element={<TicketDetailsPage />} />

        </Routes>

        
    );
}

export default App;
