import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authAPI } from '../services/api';

const Header = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    checkAuth();
  }, [location]);

  const checkAuth = async () => {
    try {
      const response = await authAPI.checkAuth();
      if (response.success) {
        setUser(response.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      setUser(null);
    }
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      setUser(null);
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header className="bg-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/assets/images/logo.png" 
              alt="Pet Adoption Platform" 
              className="h-12 w-12"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'block';
              }}
            />
            <span className="text-2xl font-bold text-blue-600 hidden">🐾</span>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Paw's and Whisker's</h1>
              {/* <p className="text-sm text-gray-600">Find your perfect companion</p> */}
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">Home</Link>
            <Link to="/adopt" className="text-gray-700 hover:text-blue-600 font-medium">Adopt a Pet</Link>
            <Link to="/lost-and-found" className="text-gray-700 hover:text-blue-600 font-medium">Lost & Found</Link>
            <Link to="/report-lost" className="text-gray-700 hover:text-blue-600 font-medium">Report Lost</Link>
            <Link to="/report-found" className="text-gray-700 hover:text-blue-600 font-medium">Report Found</Link>
          </nav>

          {/* User Auth Section */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Welcome, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-200"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-3">
                <Link
                  to="/login"
                  className="text-blue-600 border border-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex md:hidden space-x-4 mt-4 overflow-x-auto">
          <Link to="/" className="text-sm text-gray-700 hover:text-blue-600 whitespace-nowrap">Home</Link>
          <Link to="/adopt" className="text-sm text-gray-700 hover:text-blue-600 whitespace-nowrap">Adopt</Link>
          <Link to="/lost-and-found" className="text-sm text-gray-700 hover:text-blue-600 whitespace-nowrap">Lost & Found</Link>
          <Link to="/report-lost" className="text-sm text-gray-700 hover:text-blue-600 whitespace-nowrap">Report Lost</Link>
          <Link to="/report-found" className="text-sm text-gray-700 hover:text-blue-600 whitespace-nowrap">Report Found</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;