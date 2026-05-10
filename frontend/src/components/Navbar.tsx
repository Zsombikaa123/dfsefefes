import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-ps-bg/90 backdrop-blur sticky top-0 z-50 border-b border-ps-surface">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-ps-accent text-2xl font-bold">Prime</span>
          <span className="text-white text-2xl font-bold">/Slash</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/" className="hover:text-ps-accent">Home</Link>
          <Link to="/browse/movies" className="hover:text-ps-accent">Movies</Link>
          <Link to="/browse/tv" className="hover:text-ps-accent">TV Shows</Link>
          <Link to="/browse/trending" className="hover:text-ps-accent">Trending</Link>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-ps-muted hidden sm:inline">
                Hi, {user.name}
                {user.subscription !== 'none' && (
                  <span className="ml-2 px-2 py-0.5 bg-ps-accent text-ps-bg rounded text-xs uppercase">
                    {user.subscription}
                  </span>
                )}
              </span>
              {user.subscription === 'none' && (
                <Link
                  to="/subscribe"
                  className="px-3 py-1.5 bg-ps-accent text-ps-bg rounded font-medium text-sm hover:bg-ps-accentHover"
                >
                  Subscribe
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="text-sm text-ps-muted hover:text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm hover:text-ps-accent">
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-3 py-1.5 bg-ps-accent text-ps-bg rounded font-medium text-sm hover:bg-ps-accentHover"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
