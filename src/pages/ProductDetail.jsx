import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById } from '../data/products';
import { categories } from '../data/categories';

const StarRating = ({ rating }) => (
  <span className="text-rubs-gold text-lg tracking-tight">
    {'★'.repeat(Math.floor(rating))}
    {'☆'.repeat(5 - Math.floor(rating))}
  </span>
);

const ProductDetail = () => {
  const { id } = useParams();
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="text-center mt-20 text-rubs-muted font-body">
        <p className="text-lg">Product not found.</p>
        <Link to="/" className="text-rubs-rust hover:underline mt-4 inline-block">
          ← Back to Home
        </Link>
      </div>
    );
  }

  const category = categories.find((c) => c.slug === product.category);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm font-body text-rubs-muted mb-8">
        <Link to="/" className="hover:text-rubs-rust transition">Home</Link>
        <span className="mx-2">/</span>
        {category && (
          <>
            <Link to={`/category/${category.slug}`} className="hover:text-rubs-rust transition">
              {category.label}
            </Link>
            <span className="mx-2">/</span>
          </>
        )}
        <span className="text-rubs-brown">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Image */}
        <div className="rounded-2xl overflow-hidden shadow-md">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-80 object-cover"
          />
        </div>

        {/* Details */}
        <div>
          {product.badge && (
            <span className="inline-block bg-rubs-rust text-white text-xs font-body font-medium px-3 py-1 rounded-full mb-3">
              {product.badge}
            </span>
          )}
          <h1 className="font-display text-3xl text-rubs-brown font-bold mb-3 leading-tight">
            {product.name}
          </h1>

          <div className="flex items-center gap-2 mb-4">
            <StarRating rating={product.rating} />
            <span className="text-rubs-muted font-body text-sm">
              {product.rating} ({product.reviews} reviews)
            </span>
          </div>

          <p className="font-body text-rubs-muted text-base leading-relaxed mb-6">
            {product.description}
          </p>

          <p className="font-display text-rubs-rust text-4xl font-bold mb-6">
            {product.price}
          </p>

          <a
            href={product.affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-rubs-brown text-rubs-cream font-body font-medium px-8 py-3 rounded-xl hover:bg-rubs-rust transition text-base"
          >
            Buy on Amazon →
          </a>

          <p className="text-xs text-rubs-muted font-body mt-4">
            * Affiliate link — Rubs earns a small commission at no extra cost to you.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
