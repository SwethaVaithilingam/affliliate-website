import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <p className="font-display text-8xl font-bold text-rubs-warm mb-4">404</p>
      <h1 className="font-display text-3xl text-rubs-brown mb-3">Page not found</h1>
      <p className="font-body text-rubs-muted text-base mb-8 max-w-sm">
        Looks like this page wandered off. Let's get you back to something good.
      </p>
      <Link
        to="/"
        className="bg-rubs-brown text-rubs-cream font-body font-medium px-6 py-3 rounded-xl hover:bg-rubs-rust transition"
      >
        ← Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
