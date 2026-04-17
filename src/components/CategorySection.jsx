import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';

const CategorySection = ({ category, products }) => {
  if (!products || products.length === 0) return null;

  return (
    <section className="my-12">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <span className="text-2xl mr-2">{category.icon}</span>
          <h2 className="font-display text-2xl text-rubs-brown inline">
            {category.label}
          </h2>
          <p className="text-rubs-muted font-body text-sm mt-1">{category.tagline}</p>
        </div>
        <Link
          to={`/category/${category.slug}`}
          className="text-sm font-body text-rubs-rust hover:text-rubs-brown border-b border-rubs-rust hover:border-rubs-brown transition pb-0.5"
        >
          View all →
        </Link>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
