
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ShieldCheck, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Platform", href: "#platform" },
    { name: "Solutions", href: "#solutions" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <motion.header
      className="landing-navbar"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="navbar-container">
        {/* Brand */}
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">
            <ShieldCheck size={23} />
          </span>
          <span className="brand-name">
            verity<span>.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-links">
          {navLinks.map((link) =>
            link.path ? (
              <Link key={link.name} to={link.path}>
                {link.name}
              </Link>
            ) : (
              <a key={link.name} href={link.href}>
                {link.name}
              </a>
            )
          )}
        </nav>

        {/* Navbar Actions */}
        <div className="navbar-actions">
          <Link to="/login" className="navbar-login">
            Log in
          </Link>

          <Link to="/register" className="navbar-cta">
            Get Started <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="navbar-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-navbar"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link) =>
              link.path ? (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </a>
              )
            )}

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
            >
              Log in
            </Link>

            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
            >
              Get Started <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
