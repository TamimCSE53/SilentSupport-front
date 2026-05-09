import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
// Import all pages
import Home from './pages/user/Home';
import Login from './pages/user/Login';
import Register from './pages/user/Register';
import StudentRegister from './pages/user/StudentRegister';
import ProfessionalRegister from './pages/user/ProfessionalRegister';
import ForgotPassword from './pages/user/ForgotPassword';
import VerificationCode from './pages/user/VerificationCode';
import Features from './pages/user/Features';
import CommunityFeed from './pages/user/CommunityFeed';
import CreatePost from './pages/user/CreatePost';
import MoodTracker from './pages/user/MoodTracker';
import MyPosts from './pages/user/MyPosts';
import ProfessionalHelp from './pages/user/ProfessionalHelp';
import Resources from './pages/user/Resources';
import Settings from './pages/user/Settings';
import Profile from './pages/user/Profile';
import Dashboard from './pages/user/Dashboard';
import Notifications from './pages/user/Notifications';
import SavedPosts from './pages/user/SavedPosts';
import ChatSupport from './pages/user/ChatSupport';
import About from './pages/user/About';
import TermsPrivacy from './pages/user/TermsPrivacy';
import Welcome from './pages/user/Welcome';
// Admin pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManagePosts from './pages/admin/ManagePosts';
import ManageUsers from './pages/admin/ManageUsers';
import ManageStudents from './pages/admin/ManageStudents';
import ManageProfessionals from './pages/admin/ManageProfessionals';
import UserProfileView from './pages/admin/UserProfileView';
import BanSuspend from './pages/admin/BanSuspend';
import CrisisKeywords from './pages/admin/CrisisKeywords';
import ModerationQueue from './pages/admin/ModerationQueue';
import SystemAnalytics from './pages/admin/SystemAnalytics';
import AdminSettings from './pages/admin/AdminSettings';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register/student" element={<StudentRegister />} />
          <Route path="/register/professional" element={<ProfessionalRegister />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-code" element={<VerificationCode />} />
          <Route path="/features" element={<Features />} />
          <Route path="/feed" element={<CommunityFeed />} />
          <Route path="/create-post" element={<CreatePost />} />
          <Route path="/mood" element={<MoodTracker />} />
          <Route path="/my-posts" element={<MyPosts />} />
          <Route path="/professionals" element={<ProfessionalHelp />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/saved" element={<SavedPosts />} />
          <Route path="/chat" element={<ChatSupport />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<TermsPrivacy />} />
          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/posts" element={<ManagePosts />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/students" element={<ManageStudents />} />
          <Route path="/admin/professionals" element={<ManageProfessionals />} />
          <Route path="/admin/user/:id" element={<UserProfileView />} />
          <Route path="/admin/ban" element={<BanSuspend />} />
          <Route path="/admin/crisis-keywords" element={<CrisisKeywords />} />
          <Route path="/admin/moderation" element={<ModerationQueue />} />
          <Route path="/admin/analytics" element={<SystemAnalytics />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;