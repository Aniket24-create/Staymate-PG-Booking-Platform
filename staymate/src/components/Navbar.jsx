import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiUser, FiLogOut } from "react-icons/fi";
import { MdHotel } from "react-icons/md";
import { useApp } from "../context/AppContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, setUser, openAuth } = useApp();
  const location = useLocation();

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "PG/Hostels", path: "/listings" },
    { label: "My Bookings", path: "/my-bookings" },
    { label: "About Us", path: "/about" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl btn-primary flex items-center justify-center shadow-md">
              <MdHotel className="text-white text-xl" />
            </div>
            <span className="text-xl font-bold gradient-text">StayMate</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? "bg-purple-100 text-purple-700"
                    : "text-gray-600 hover:bg-purple-50 hover:text-purple-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-50 rounded-full">
                  <div className="w-7 h-7 rounded-full bg-purple-600 flex items-center justify-center">
                    <FiUser className="text-white text-sm" />
                  </div>
                  <span className="text-sm font-medium text-purple-700">{user.name}</span>
                </div>
                <button
                  onClick={() => setUser(null)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-500 hover:text-red-500 transition-colors"
                >
                  <FiLogOut />
                  Logout
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => openAuth("login")}
                  className="px-4 py-2 text-sm font-medium text-purple-600 hover:bg-purple-50 rounded-lg transition-all"
                >
                  Login
                </button>
                <button
                  onClick={() => openAuth("signup")}
                  className="px-4 py-2 text-sm font-medium text-white btn-primary rounded-lg shadow-md"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-purple-50"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-purple-100 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive(link.path)
                      ? "bg-purple-100 text-purple-700"
                      : "text-gray-600 hover:bg-purple-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 flex gap-2">
                {user ? (
                  <button
                    onClick={() => { setUser(null); setMenuOpen(false); }}
                    className="flex-1 py-2.5 text-sm font-medium text-red-500 border border-red-200 rounded-lg"
                  >
                    Logout
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => { openAuth("login"); setMenuOpen(false); }}
                      className="flex-1 py-2.5 text-sm font-medium text-purple-600 border border-purple-200 rounded-lg"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => { openAuth("signup"); setMenuOpen(false); }}
                      className="flex-1 py-2.5 text-sm font-medium text-white btn-primary rounded-lg"
                    >
                      Sign Up
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
