import { Link, useLocation } from "react-router-dom";
import {
  BookOpen,
  LayoutDashboard,
  LogIn,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Brand */}
      <Link to="/" className="navbar-brand">
        <span className="brand-icon">
          <Sparkles size={21} />
        </span>

        <span>LumoraAI</span>
      </Link>

      {/* Navigation */}
      <div className="navbar-links">
        <Link
          to="/"
          className={`nav-link ${isActive("/") ? "active" : ""}`}
        >
          <BookOpen size={19} />
          <span>Home</span>
        </Link>

        <Link
          to="/dashboard"
          className={`nav-link ${
            isActive("/dashboard") ? "active" : ""
          }`}
        >
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </Link>

        <Link
          to="/login"
          className={`nav-link login-link ${
            isActive("/login") ? "active" : ""
          }`}
        >
          <LogIn size={19} />
          <span>Login</span>
        </Link>
      </div>
    </motion.nav>
  );
}

export default Navbar;