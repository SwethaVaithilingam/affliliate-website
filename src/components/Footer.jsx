import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories';

const Footer = () => {
  return (
    <footer className="bg-rubs-brown text-rubs-warm mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h2 className="font-display text-3xl text-rubs-gold mb-3">Rubs</h2>
          <p className="text-sm text-rubs-muted leading-relaxed">
            Curated affiliate finds across beauty, fashion, books, groceries, décor, and electronics.
          </p>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-display text-lg text-rubs-cream mb-3">Categories</h3>
          <ul className="space-y-2">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  to={`/category/${cat.slug}`}
                  className="text-sm text-rubs-muted hover:text-rubs-gold transition"
                >
                  {cat.icon} {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Info */}
        <div>
          <h3 className="font-display text-lg text-rubs-cream mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/about" className="text-sm text-rubs-muted hover:text-rubs-gold transition">
                About Rubs
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-rubs-muted/30 px-4 py-4 text-center">
        <p className="text-xs text-rubs-muted">
          © {new Date().getFullYear()} Rubs. All rights reserved. &nbsp;|&nbsp;
          This site contains affiliate links. We may earn a commission at no extra cost to you.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
