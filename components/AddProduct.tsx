
import React, { useState } from 'react';
import { ProductCategory } from '../types';
import { useApp } from '../context/AppContext';
import { Icon } from './Icon';

interface AddProductProps {}

const inputClass = "mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm";
const labelClass = "block text-sm font-medium text-slate-700";

export const AddProduct: React.FC<AddProductProps> = () => {
  const { onNavigate, showToast } = useApp();
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState<ProductCategory>(ProductCategory.SOLAR_PANELS);
  const [brand, setBrand] = useState('');
  const [powerOutput, setPowerOutput] = useState('');
  const [voltage, setVoltage] = useState<'12V' | '24V' | '48V'>('24V');
  const [specs, setSpecs] = useState<{ key: string; value: string }[]>([
    { key: 'Efficiency', value: '' },
    { key: 'Warranty', value: '' }
  ]);

  const handleSpecChange = (index: number, field: 'key' | 'value', value: string) => {
    const newSpecs = [...specs];
    newSpecs[index][field] = value;
    setSpecs(newSpecs);
  };

  const addSpecField = () => {
    setSpecs([...specs, { key: '', value: '' }]);
  };

  const removeSpecField = (index: number) => {
    setSpecs(specs.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct = {
      productName, description, price, imageUrl, category, brand, powerOutput, voltage,
      specs: specs.reduce((obj, item) => ({ ...obj, [item.key]: item.value }), {})
    };
    console.log('New Product Submitted:', newProduct);
    // Here you would typically send this data to a server
    showToast('Product added successfully!', 'success');
    onNavigate('sellerDashboard');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-slate-800">Add New Product</h1>
            <button onClick={() => onNavigate('sellerDashboard')} className="text-sm font-medium text-slate-600 hover:text-slate-900">
                &larr; Back to Dashboard
            </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* General Information */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-700 border-b pb-4 mb-6">General Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label htmlFor="productName" className={labelClass}>Product Name</label>
                <input type="text" id="productName" value={productName} onChange={(e) => setProductName(e.target.value)} className={inputClass} required />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="description" className={labelClass}>Description</label>
                <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className={inputClass} required />
              </div>
              <div>
                <label htmlFor="price" className={labelClass}>Price (INR)</label>
                <input type="number" id="price" value={price} onChange={(e) => setPrice(e.target.value)} className={inputClass} required min="0" />
              </div>
              <div>
                <label htmlFor="category" className={labelClass}>Category</label>
                <select id="category" value={category} onChange={(e) => setCategory(e.target.value as ProductCategory)} className={inputClass}>
                  {Object.values(ProductCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Technical Details */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-700 border-b pb-4 mb-6">Technical Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="brand" className={labelClass}>Brand</label>
                <input type="text" id="brand" value={brand} onChange={(e) => setBrand(e.target.value)} className={inputClass} required />
              </div>
              <div>
                <label htmlFor="powerOutput" className={labelClass}>Power Output (Watts)</label>
                <input type="number" id="powerOutput" value={powerOutput} onChange={(e) => setPowerOutput(e.target.value)} className={inputClass} required min="0" />
              </div>
              <div>
                <label htmlFor="voltage" className={labelClass}>Voltage</label>
                <select id="voltage" value={voltage} onChange={(e) => setVoltage(e.target.value as '12V' | '24V' | '48V')} className={inputClass}>
                  <option value="12V">12V</option>
                  <option value="24V">24V</option>
                  <option value="48V">48V</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Image */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-700 border-b pb-4 mb-6">Product Image</h2>
            <div>
              <label htmlFor="imageUrl" className={labelClass}>Image URL</label>
              <input type="url" id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className={inputClass} placeholder="https://example.com/image.png" required />
            </div>
          </div>

          {/* Specifications */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-700 border-b pb-4 mb-6">Specifications</h2>
            <div className="space-y-4">
              {specs.map((spec, index) => (
                <div key={index} className="flex items-center gap-4">
                  <input
                    type="text"
                    placeholder="Attribute (e.g., Weight)"
                    value={spec.key}
                    onChange={(e) => handleSpecChange(index, 'key', e.target.value)}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    placeholder="Value (e.g., 22 kg)"
                    value={spec.value}
                    onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                    className={inputClass}
                  />
                  <button type="button" onClick={() => removeSpecField(index)} className="p-2 text-red-500 hover:text-red-700">
                    <Icon name="trash" className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
            <button type="button" onClick={addSpecField} className="mt-4 flex items-center gap-2 text-sm font-medium text-sky-600 hover:text-sky-800">
              <Icon name="plus-circle" className="w-5 h-5" />
              Add Specification
            </button>
          </div>
          
          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={() => onNavigate('sellerDashboard')} className="px-6 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" className="px-6 py-2 rounded-lg bg-sky-500 text-white font-semibold hover:bg-sky-600">
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
