import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="font-display text-4xl text-rubs-brown font-bold mb-6">About Rubs</h1>
      <p className="font-body text-rubs-muted text-lg leading-relaxed mb-6">
        Rubs is a curated affiliate marketplace built to help you discover the best products across
        six everyday categories — without the noise.
      </p>
      <p className="font-body text-rubs-muted text-base leading-relaxed mb-6">
        Every product on Rubs is hand-picked for quality, value, and relevance. We partner with
        Amazon and other retailers. When you purchase through our links, we earn a small affiliate
        commission — at absolutely no extra cost to you.
      </p>
      <p className="font-body text-rubs-muted text-base leading-relaxed mb-10">
        That commission helps us keep the site running and the curation honest. We only recommend
        what we'd use ourselves.
      </p>

      <Link
        to="/"
        className="inline-block bg-rubs-brown text-rubs-cream font-body font-medium px-6 py-3 rounded-xl hover:bg-rubs-rust transition"
      >
        ← Browse Products
      </Link>
    </div>
  );
};

export default About;
