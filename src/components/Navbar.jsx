import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { categories } from '../data/categories';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-rubs-brown text-rubs-cream sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-display text-3xl font-bold tracking-wide text-rubs-gold hover:text-rubs-cream transition"
        >
          Rubs
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-6 items-center">
          {categories.map((cat) => (
            <li key={cat.slug}>
              <NavLink
                to={`/category/${cat.slug}`}
                className={({ isActive }) =>
                  `text-sm font-body font-medium transition ${
                    isActive ? 'text-rubs-gold' : 'text-rubs-warm hover:text-rubs-gold'
                  }`
                }
              >
                {cat.name}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-sm font-body font-medium transition ${
                  isActive ? 'text-rubs-gold' : 'text-rubs-warm hover:text-rubs-gold'
                }`
              }
            >
              About
            </NavLink>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-rubs-warm hover:text-rubs-gold transition"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-rubs-brown border-t border-rubs-muted px-4 pb-4">
          <ul className="flex flex-col gap-3 mt-3">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <NavLink
                  to={`/category/${cat.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="block text-sm font-body text-rubs-warm hover:text-rubs-gold transition"
                >
                  {cat.icon} {cat.name}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to="/about"
                onClick={() => setMenuOpen(false)}
                className="block text-sm font-body text-rubs-warm hover:text-rubs-gold transition"
              >
                About
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

// E:\affiliate_web_rubs\rubs\src\components\Navbar.jsx