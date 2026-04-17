import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getAllProducts } from '../data/products';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [input, setInput] = useState(query);

  const results = getAllProducts().filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <nav className="text-sm font-body text-rubs-muted mb-6">
        <Link to="/" className="hover:text-rubs-rust transition">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-rubs-brown">Search</span>
      </nav>

      <h1 className="font-display text-3xl text-rubs-brown mb-2">
        {query ? `Results for "${query}"` : 'Search Products'}
      </h1>
      <p className="text-rubs-muted font-body text-sm mb-8">
        {results.length} product{results.length !== 1 ? 's' : ''} found
      </p>

      {results.length === 0 && query && (
        <div className="text-center py-16 text-rubs-muted font-body">
          <p className="text-lg mb-4">No products matched your search.</p>
          <Link to="/" className="text-rubs-rust hover:underline">← Browse all categories</Link>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {results.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
