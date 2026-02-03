import { Bell, Search, Moon, Sun, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../hooks/useAuth';
import { useAuthContext } from '../contexts/AuthContext';
import LogoutModal from './LogoutModal';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { logout } = useAuth();
  const { user } = useAuthContext();
  const navigate = useNavigate();
  
  // State for logout modal
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Handle logout confirmation
  const handleLogout = async () => {
    try {
      await logout();
      setShowLogoutModal(false);
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  // Open logout modal
  const openLogoutModal = () => {
    setShowLogoutModal(true);
  };

  // Get role badge color
  const getRoleBadge = () => {
    if (!user) return null;
    
    const badges = {
      admin: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300',
      hr_manager: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300',
      department_manager: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300',
      employee: 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
    };

    const roleLabels = {
      admin: 'Admin',
      hr_manager: 'HR Manager',
      department_manager: 'Manager',
      employee: 'Employee'
    };

    return (
      <span className={`px-2 py-0.5 rounded text-xs font-semibold ${badges[user.role]}`}>
        {roleLabels[user.role]}
      </span>
    );
  };

  return (
    <>
      <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm transition-colors duration-300">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Search Bar */}
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                placeholder="Search employees, departments, or skills..."
                className="w-full pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 transition-colors"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="relative p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-all duration-200 group"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5 transition-transform group-hover:scale-110" />
              ) : (
                <Sun className="h-5 w-5 transition-transform group-hover:scale-110 group-hover:rotate-90" />
              )}
            </button>

            {/* Notifications */}
            <button className="relative p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-danger rounded-full"></span>
            </button>

            {/* User Profile */}
            <div className="flex items-center space-x-3 pl-4 border-l border-slate-200 dark:border-slate-700">
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {user?.displayName || user?.email?.split('@')[0] || 'User'}
                  </p>
                  {getRoleBadge()}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {user?.email}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary-light to-primary flex items-center justify-center text-white font-semibold">
                {user?.displayName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
              </div>
              
              {/* Logout Button */}
              <button
                onClick={openLogoutModal}
                className="p-2 text-slate-600 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Logout Confirmation Modal */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
        userName={user?.displayName || user?.email || 'User'}
      />
    </>
  );
};

export default Header;