
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth.js';

import {
  FaSignOutAlt,
  FaTachometerAlt,
  FaSyncAlt,
  FaChartLine,
  FaCog,
  FaBriefcase,
  FaExchangeAlt,
} from 'react-icons/fa';

const AsideBar = () => {
  const { logoutUser, user } = useAuth();
  const navigate = useNavigate();

  // Navigation items with icons
  const navItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: FaTachometerAlt,
      end: true,
    },
    {
      name: 'Investments',
      path: '/dashboard/investments',
      icon: FaChartLine,
    },
    {
      name: 'Transactions',
      path: '/dashboard/transaction',
      icon: FaExchangeAlt,
    },
    {
      name: 'Portfolio',
      path: '/dashboard/portfolio',
      icon: FaBriefcase,
    },
    {
      name: 'Price Update',
      path: '/dashboard/price-update',
      icon: FaSyncAlt,
    },
    {
      name: 'Settings',
      path: '/dashboard/setting',
      icon: FaCog,
    },
  ];

  // Logout handler
  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <aside className="fixed top-0 left-0 w-24 md:w-64 h-screen bg-orange-500 flex flex-col px-3 md:px-5 py-6 z-50">

      {/* Welcome section */}
      <div className="mb-10 px-2 shrink-0">

        <h2 className="hidden md:block text-2xl font-bold text-blue-950">
          Investment Tracker
        </h2>

        <p className="hidden md:block text-sm text-blue-950/80 mt-3 font-medium">
          Welcome back,
        </p>

        <p className="hidden md:block text-lg text-blue-950 font-semibold">
          {user?.firstName || 'User'}
        </p>

      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-3 shrink-0">

        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              title={item.name}
              className={({ isActive }) =>
                `flex items-center justify-center md:justify-start gap-3 px-3 md:px-5 py-3 rounded-xl text-base font-semibold
                transition-all duration-200
                ${
                  isActive
                    ? 'bg-orange-800 text-white shadow-md'
                    : 'text-blue-950 hover:bg-amber-50'
                }`
              }
            >
              <Icon size={20} />

              <span className="hidden md:inline">
                {item.name}
              </span>

            </NavLink>
          );
        })}

      </nav>

      {/* Logout section */}
      <div className="mt-auto shrink-0 pt-5 border-t border-orange-700/30">

        <button
          type="button"
          onClick={handleLogout}
          title="Logout"
          aria-label="Logout"
          className="w-full flex items-center justify-center md:justify-start gap-3 px-3 md:px-5 py-3 rounded-xl bg-blue-950 text-white font-semibold hover:bg-blue-900 transition-all"
        >
          <FaSignOutAlt size={20} />

          <span className="hidden md:inline">
            Logout
          </span>
        </button>

        <p className="hidden md:block text-xs text-blue-950/70 text-center font-medium mt-4">
          Investment Tracker © 2026
        </p>

      </div>

    </aside>
  );
};

export default AsideBar;
