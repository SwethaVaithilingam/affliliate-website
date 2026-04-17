import React from 'react';
import { Link } from 'react-router-dom';

const StarRating = ({ rating }) => {
  return (
    <span className="text-rubs-gold text-xs tracking-tight">
      {'★'.repeat(Math.floor(rating))}
      {'☆'.repeat(5 - Math.floor(rating))}
    </span>
  );
};

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col border border-rubs-warm/50">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-2 left-2 bg-rubs-rust text-white text-xs font-body font-medium px-2 py-0.5 rounded-full">
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-display text-rubs-brown text-base font-semibold leading-snug mb-1">
          {product.name}
        </h3>
        <p className="text-rubs-muted text-xs font-body leading-relaxed flex-grow mb-3">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={product.rating} />
          <span className="text-rubs-muted text-xs">({product.reviews})</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto">
          <span className="font-display text-rubs-rust text-lg font-bold">{product.price}</span>
          <div className="flex gap-2">
            <Link
              to={`/product/${product.id}`}
              className="text-xs font-body border border-rubs-brown text-rubs-brown px-3 py-1.5 rounded-lg hover:bg-rubs-warm transition"
            >
              Details
            </Link>
            <a
              href={product.affiliateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-body bg-rubs-brown text-rubs-cream px-3 py-1.5 rounded-lg hover:bg-rubs-rust transition"
            >
              Buy Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
