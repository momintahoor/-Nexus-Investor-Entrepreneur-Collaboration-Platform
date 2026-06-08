import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/layout/DashboardLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import EntrepreneurDashboard from './pages/EntrepreneurDashboard';
import InvestorDashboard from './pages/InvestorDashboard';
import BrowseUsers from './pages/BrowseUsers';
import Messages from './pages/Messages';
import Meetings from './pages/Meetings';
import VideoCall from './pages/VideoCall';
import Documents from './pages/Documents';
import Payments from './pages/Payments';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Help from './pages/Help';
import Deals from './pages/Deals';
import Notifications from './pages/Notifications';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<Navigate to="/dashboard/entrepreneur" replace />} />
              <Route path="/dashboard/entrepreneur" element={<EntrepreneurDashboard />} />
              <Route path="/dashboard/investor" element={<InvestorDashboard />} />
              <Route path="/investors" element={<BrowseUsers role="investor" />} />
              <Route path="/entrepreneurs" element={<BrowseUsers role="entrepreneur" />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/messages/:userId" element={<Messages />} />
              <Route path="/chat/:userId" element={<Messages />} />
              <Route path="/meetings" element={<Meetings />} />
              <Route path="/video" element={<VideoCall />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile/entrepreneur/:id" element={<Profile />} />
              <Route path="/profile/investor/:id" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/help" element={<Help />} />
              <Route path="/deals" element={<Deals />} />
              <Route path="/notifications" element={<Notifications />} />
            </Route>
          </Route>

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
