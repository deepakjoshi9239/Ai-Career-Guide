import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthProvider';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/learning-path', label: 'Learning Path' },
  { to: '/courses', label: 'Courses' },
  // { to: '/achievements', label: 'Achievements' }, // removed
  { to: '/community', label: 'Community' },
];


const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  return (
    <header className="w-full sticky top-0 z-40 bg-transparent">
      {/* Animated gradient border */}
      <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-blue-400 to-pink-400 animate-gradient-x" />
      <div className="backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-2xl max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between h-20 rounded-b-3xl relative overflow-hidden">
        {/* Animated Logo */}
        <Link to="/" className="flex items-center mr-8 whitespace-nowrap group">
          <span className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent animate-logo-glow drop-shadow-lg transition-transform duration-300 group-hover:scale-110">
            <svg className="inline-block w-8 h-8 mr-2 animate-spin-slow" fill="none" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" stroke="url(#paint0_linear)" strokeWidth="4" /><defs><linearGradient id="paint0_linear" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse"><stop stopColor="#a78bfa"/><stop offset="1" stopColor="#f472b6"/></linearGradient></defs></svg>
            AI Career Guide
          </span>
        </Link>
        {/* Navigation */}
        <nav className="flex-1">
          <ul className="flex gap-8 items-center justify-center text-lg font-medium">
            {navLinks.map(link => (
              <li key={link.to} className="relative group">
                <Link
                  to={link.to}
                  className={`transition-colors duration-200 px-1 ${location.pathname === link.to ? 'text-purple-400 font-bold' : 'text-white/80 hover:text-purple-300'}`}
                >
                  {link.label}
                  <span className={`block h-0.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 ${location.pathname === link.to ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-80'}`}></span>
                </Link>
              </li>
            ))}
            {user && (
              <li className="relative group">
                <Link
                  to="/dashboard"
                  className={`transition-colors duration-200 px-1 ${location.pathname === '/dashboard' ? 'text-purple-400 font-bold' : 'text-white/80 hover:text-purple-300'}`}
                >
                  Dashboard
                  <span className={`block h-0.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 ${location.pathname === '/dashboard' ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-80'}`}></span>
                </Link>
              </li>
            )}
          </ul>
        </nav>
        {/* Auth Buttons */}
        <div className="flex gap-2 ml-8">
          {user ? (
            <button
              onClick={() => { logout(); navigate('/'); }}
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold shadow hover:from-purple-600 hover:to-pink-600 transition-all duration-200 animate-fade-in"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-5 py-2 rounded-lg border border-white/20 bg-white/10 text-white/90 font-semibold hover:bg-white/20 transition-all duration-200 animate-fade-in"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow hover:from-pink-500 hover:to-purple-500 transition-all duration-200 animate-fade-in"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 6s ease-in-out infinite;
        }
        @keyframes logo-glow {
          0%, 100% { filter: drop-shadow(0 0 8px #a78bfa); }
          50% { filter: drop-shadow(0 0 24px #f472b6); }
        }
        .animate-logo-glow {
          animation: logo-glow 2.5s infinite alternate;
        }
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </header>
  );
};

export default Header;
