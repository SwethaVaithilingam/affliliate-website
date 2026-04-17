import React from 'react';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import { categories } from '../data/categories';
import { getProductsByCategory } from '../data/products';

const Home = () => {
  return (
    <div>
      <Hero />
      <div className="max-w-7xl mx-auto px-4 py-10">
        {categories.map((cat) => (
          <CategorySection
            key={cat.slug}
            category={cat}
            products={getProductsByCategory(cat.slug)}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
