import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, MessageSquare, FileText, Settings,
  HelpCircle, Bell, Handshake, Video, Calendar, CreditCard, LogOut, Menu,
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const navItems = (role) => [
  { to: `/dashboard/${role}`, label: 'Dashboard', icon: LayoutDashboard },
  { to: role === 'entrepreneur' ? '/investors' : '/entrepreneurs', label: role === 'entrepreneur' ? 'Find Investors' : 'Find Startups', icon: Users },
  { to: '/messages', label: 'Messages', icon: MessageSquare },
  { to: '/meetings', label: 'Meetings', icon: Calendar },
  { to: '/video', label: 'Video Call', icon: Video },
  { to: '/documents', label: 'Documents', icon: FileText },
  { to: '/payments', label: 'Payments', icon: CreditCard },
  { to: '/deals', label: 'Deals', icon: Handshake },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/help', label: 'Help', icon: HelpCircle },
];

export default function DashboardLayout() {
  const { user, logout, demoMode } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="md:hidden p-2" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu className="h-5 w-5" />
            </button>
            <Link to={`/dashboard/${user.role}`} className="flex items-center gap-2 font-bold text-primary-600">
              <img src="/logo.svg" alt="Logo" className="h-8 w-8" />
              Business Nexus
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/profile" className="text-sm font-medium text-gray-700 hover:text-primary-600">
              {user.name}
            </Link>
            <button onClick={handleLogout} className="text-gray-500 hover:text-gray-700">
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex">
        <aside className={`${sidebarOpen ? 'block' : 'hidden'} md:block w-64 shrink-0 border-r border-gray-200 bg-white min-h-[calc(100vh-4rem)] p-4`}>
          <nav className="space-y-1">
            {navItems(user.role).map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive ? 'bg-primary-50 text-primary-700' : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {demoMode && (
            <div className="mb-4 rounded-md bg-accent-50 border border-accent-100 px-4 py-2 text-sm text-accent-800">
              Demo mode — backend not connected. Deploy the API for full features.
            </div>
          )}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
