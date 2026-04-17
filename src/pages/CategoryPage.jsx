import React from 'react';
import { useParams, Link } from 'react-router-dom';
import CategorySection from '../components/CategorySection';
import { categories } from '../data/categories';
import { getProductsByCategory } from '../data/products';

const CategoryPage = () => {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);
  const products = getProductsByCategory(slug);

  if (!category) {
    return (
      <div className="text-center mt-20 text-rubs-muted font-body">
        <p className="text-lg">Category not found.</p>
        <Link to="/" className="text-rubs-rust hover:underline mt-4 inline-block">
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm font-body text-rubs-muted mb-6">
        <Link to="/" className="hover:text-rubs-rust transition">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-rubs-brown">{category.label}</span>
      </nav>

      <CategorySection category={category} products={products} />

      {products.length === 0 && (
        <p className="text-center text-rubs-muted font-body mt-10">
          No products yet in this category. Check back soon!
        </p>
      )}
    </div>
  );
};

export default CategoryPage;
