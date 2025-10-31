
import React, { useState, useMemo } from 'react';
import { Product, ProductCategory } from '../types';
import { PRODUCTS } from '../constants';
import { ProductCard } from './ProductCard';
import { ProductFilters } from './ProductFilters';

interface ProductListProps {}

export interface Filters {
  category: ProductCategory | 'all';
  brand: string | 'all';
  priceRange: [number, number];
  searchQuery: string;
}

export const ProductList: React.FC<ProductListProps> = () => {
  const [filters, setFilters] = useState<Filters>({
    category: 'all',
    brand: 'all',
    priceRange: [0, 400000],
    searchQuery: '',
  });

  const uniqueBrands = useMemo(() => ['all', ...new Set(PRODUCTS.map(p => p.brand))], []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      const { category, brand, priceRange, searchQuery } = filters;

      if (category !== 'all' && product.category !== category) return false;
      if (brand !== 'all' && product.brand !== brand) return false;
      if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      
      return true;
    });
  }, [filters]);

  return (
    <div className="bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Our Products</h1>
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-1/4">
            <ProductFilters 
                filters={filters} 
                setFilters={setFilters} 
                brands={uniqueBrands}
                maxPrice={400000}
            />
          </aside>
          <main className="lg:w-3/4">
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16">
                    <p className="text-xl text-slate-600">No products match your criteria.</p>
                </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
