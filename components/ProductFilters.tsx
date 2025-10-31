
import React from 'react';
import { ProductCategory } from '../types';
import { Filters } from './ProductList';

interface ProductFiltersProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  brands: string[];
  maxPrice: number;
}

const labelClass = "block text-sm font-medium text-slate-700 mb-1";

export const ProductFilters: React.FC<ProductFiltersProps> = ({ filters, setFilters, brands, maxPrice }) => {
  const handleFilterChange = (field: keyof Filters, value: any) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border space-y-6 sticky top-24">
      <h3 className="text-xl font-semibold text-slate-800 border-b pb-3">Filters</h3>

      {/* Search */}
      <div>
        <label htmlFor="search" className={labelClass}>Search</label>
        <input
          type="text"
          id="search"
          placeholder="Product name..."
          value={filters.searchQuery}
          onChange={e => handleFilterChange('searchQuery', e.target.value)}
          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"
        />
      </div>

      {/* Category */}
      <div>
        <h4 className={labelClass}>Category</h4>
        <div className="space-y-2">
          {['all', ...Object.values(ProductCategory)].map(cat => (
            <div key={cat} className="flex items-center">
              <input
                type="radio"
                id={`cat-${cat}`}
                name="category"
                value={cat}
                checked={filters.category === cat}
                onChange={() => handleFilterChange('category', cat)}
                className="h-4 w-4 text-sky-600 border-slate-300 focus:ring-sky-500"
              />
              <label htmlFor={`cat-${cat}`} className="ml-3 text-sm text-slate-600 capitalize">{cat}</label>
            </div>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <label htmlFor="brand" className={labelClass}>Brand</label>
        <select
          id="brand"
          value={filters.brand}
          onChange={e => handleFilterChange('brand', e.target.value)}
          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm"
        >
          {brands.map(brand => (
            <option key={brand} value={brand} className="capitalize">{brand}</option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <label htmlFor="price" className={labelClass}>Price Range</label>
        <input
          type="range"
          id="price"
          min={0}
          max={maxPrice}
          step={1000}
          value={filters.priceRange[1]}
          onChange={e => handleFilterChange('priceRange', [0, Number(e.target.value)])}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="text-right text-sm text-slate-600 mt-1">
          Up to ₹{filters.priceRange[1].toLocaleString('en-IN')}
        </div>
      </div>
    </div>
  );
};
