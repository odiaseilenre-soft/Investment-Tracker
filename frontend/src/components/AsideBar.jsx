
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/useAuth.js';

const AsideBar = () => {
  const { logoutUser } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', end: true },
    { name: 'Investments', path: '/dashboard/investments' },
    { name: 'Transactions', path: '/dashboard/transaction' },
    { name: 'Portfolio', path: '/dashboard/portfolio' },
    { name: 'Price Update', path: '/dashboard/price-update' },
    { name: 'Settings', path: '/dashboard/setting' },
  ];

  return (
    <aside className="fixed top-0 left-0 w-64 h-screen bg-orange-500 flex flex-col px-5 py-6 z-50">

      {/* Welcome section */}
      <div className="mb-10 px-2 shrink-0">
        <h2 className="text-2xl font-bold text-blue-950">
          Investment Tracker
        </h2>

        <p className="text-sm text-blue-950/80 mt-3 font-medium">
          Welcome back,
        </p>

        <p className="text-lg text-blue-950 font-semibold">
          Odiase Ilenre
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-3 shrink-0">

        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center px-6 py-3 rounded-xl text-base font-semibold
              transition-all duration-200
              ${
                isActive
                  ? 'bg-orange-800 text-white shadow-md'
                  : 'text-blue-950 hover:bg-amber-50'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}

      </nav>

      {/* Logout section */}
      <div className="mt-auto shrink-0 pt-5 border-t border-orange-700/30">

        <button
          type="button"
          onClick={logoutUser}
          className="w-full px-5 py-3 rounded-xl bg-blue-950 text-white font-semibold hover:bg-blue-900 transition-all"
        >
          Logout
        </button>

        <p className="text-xs text-blue-950/70 text-center font-medium mt-4">
          Investment Tracker © 2026
        </p>

      </div>

    </aside>
  );
};

export default AsideBar;
