
import React from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../constants';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { Icon } from './Icon';

export const Home: React.FC = () => {
  const { onNavigate } = useApp();
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-sky-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Power Your Future with Solar</h1>
          <p className="text-lg md:text-xl text-sky-100 max-w-2xl mx-auto mb-8">
            High-quality solar panels, batteries, and inverters. Everything you need for a sustainable energy solution.
          </p>
          <button 
            onClick={() => onNavigate('products')}
            className="bg-white text-sky-600 font-bold py-3 px-8 rounded-lg text-lg hover:bg-sky-100 transition-transform hover:scale-105"
          >
            Shop Now
          </button>
        </div>
      </section>
      
      {/* AI Project Planner CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-800 rounded-lg shadow-xl overflow-hidden lg:grid lg:grid-cols-2 lg:gap-4">
                <div className="pt-10 pb-12 px-6 sm:pt-16 sm:px-16 lg:py-16 lg:pr-0 xl:py-20 xl:px-20">
                    <div className="lg:self-center">
                        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                            <span className="block">Not sure where to start?</span>
                            <span className="block text-sky-300">Plan Your Project with AI.</span>
                        </h2>
                        <p className="mt-4 text-lg leading-6 text-slate-200">Answer a few simple questions and our AI-powered planner will design a custom solar system tailored to your needs, recommending the perfect products from our catalog.</p>
                        <button
                            onClick={() => onNavigate('projectPlanner')}
                            className="mt-8 bg-white border border-transparent rounded-md shadow px-6 py-3 inline-flex items-center text-base font-medium text-sky-600 hover:bg-sky-50 transition-transform hover:scale-105"
                        >
                            Get Started
                        </button>
                    </div>
                </div>
                <div className="aspect-w-5 aspect-h-3 md:aspect-w-2 md:aspect-h-1 -mt-6">
                    <img className="transform translate-x-6 translate-y-6 rounded-md object-cover object-left-top sm:translate-x-16 lg:translate-y-20" src="https://images.unsplash.com/photo-1516951994041-755d959a72a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" alt="Solar panels on a roof" />
                </div>
            </div>
        </div>
      </section>


      {/* Featured Products Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-8">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">Why Choose Solarize?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="p-4">
                    <Icon name="sun" className="w-12 h-12 text-amber-500 mx-auto mb-4 transition-transform hover:rotate-45" />
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Top Quality Products</h3>
                    <p className="text-slate-600">We source only the highest-efficiency and most durable solar equipment from leading brands.</p>
                </div>
                <div className="p-4">
                    <Icon name="sparkles" className="w-12 h-12 text-sky-500 mx-auto mb-4 transition-transform hover:scale-125" />
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Expert Support</h3>
                    <p className="text-slate-600">Our team of solar experts is here to help you design the perfect system for your needs.</p>
                </div>
                 <div className="p-4">
                    <Icon name="check" className="w-12 h-12 text-green-500 mx-auto mb-4 transition-transform hover:scale-125" />
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">Sustainable Future</h3>
                    <p className="text-slate-600">Join us in the movement towards clean, renewable energy and a healthier planet.</p>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};
