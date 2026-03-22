import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../assets/logo.jpeg';
import { useAuth } from '../../contexts/AuthContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Treks', href: '/treks' },
    { name: 'Blogs', href: '/blogs' },
    { name: 'About', href: '/about' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center group">
          <img
            src={logo}
            alt="Logo"
            className="h-12 w-12 object-cover rounded-full border-2 border-trek-green transition-transform group-hover:scale-105"
          />
          <span className={`ml-3 text-xl font-bold tracking-tight ${isScrolled ? 'text-trek-dark' : 'text-white'}`}>
            India Trekkers
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`text-sm font-medium transition-colors duration-200 ${isScrolled
                  ? 'text-gray-700 hover:text-trek-green'
                  : 'text-white/90 hover:text-white'
                }`}
            >
              {item.name}
            </Link>
          ))}

          <div className="ml-4 flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${isScrolled ? 'bg-trek-green text-white hover:bg-trek-green-dark' : 'bg-white text-trek-green hover:bg-gray-100'
                      }`}
                  >
                    Admin
                  </Link>
                )}
                <Link to="/profile" className={isScrolled ? 'text-gray-700 hover:text-trek-green' : 'text-white hover:text-white/80'}>
                  <User className="h-5 w-5" />
                </Link>
                <button onClick={handleLogout} className={isScrolled ? 'text-gray-700 hover:text-red-600' : 'text-white hover:text-red-200'}>
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  className={`text-sm font-medium ${isScrolled ? 'text-gray-700 hover:text-trek-green' : 'text-white hover:text-white/90'}`}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all transform hover:scale-105 ${isScrolled
                      ? 'bg-trek-green text-white hover:bg-trek-green-dark'
                      : 'bg-white text-trek-green hover:bg-gray-100'
                    }`}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile menu button */}
        <button
          className={`md:hidden p-2 ${isScrolled ? 'text-gray-700' : 'text-white'}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t absolute w-full left-0 top-full shadow-lg overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="block text-lg font-medium text-gray-700 hover:text-trek-green"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-100">
                {user ? (
                  <div className="space-y-4">
                    {user.role === 'admin' && (
                      <Link to="/admin" className="block text-trek-green font-medium" onClick={() => setIsMenuOpen(false)}>Admin Panel</Link>
                    )}
                    <Link to="/profile" className="block text-gray-700" onClick={() => setIsMenuOpen(false)}>Profile</Link>
                    <button onClick={handleLogout} className="block text-red-600 w-full text-left">Logout</button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <Link
                      to="/login"
                      className="block w-full text-center py-2 text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="block w-full text-center py-2 bg-trek-green text-white rounded-lg hover:bg-trek-green-dark"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;