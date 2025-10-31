
import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../constants';
import { Icon } from './Icon';
import { ProductCard } from './ProductCard';

interface VisualSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type SearchStep = 'idle' | 'preview' | 'loading' | 'results' | 'error';

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = error => reject(error);
  });
};

export const VisualSearchModal: React.FC<VisualSearchModalProps> = ({ isOpen, onClose }) => {
  const { onNavigate } = useApp();
  const [step, setStep] = useState<SearchStep>('idle');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [results, setResults] = useState<Product[]>([]);

  const resetState = useCallback(() => {
    setStep('idle');
    setImageFile(null);
    setPreview('');
    setResults([]);
  }, []);

  const handleClose = () => {
    onClose();
    setTimeout(resetState, 300);
  };
  
  const handleFileChange = (files: FileList | null) => {
    const file = files?.[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
      setStep('preview');
    }
  };

  const handleSearch = async () => {
    if (!imageFile) return;
    setStep('loading');
    
    try {
      const base64Data = await fileToBase64(imageFile);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

      const productsSummary = JSON.stringify(
        PRODUCTS.map(p => ({ id: p.id, name: p.name, category: p.category, description: p.description }))
      );

      const prompt = `Analyze the user's image. Find the top 3 most visually similar products from this catalog. Respond with a JSON object containing an array of the product IDs, like this: {"productIds": [1, 4, 9]}. Only return IDs of products that are a strong visual match. Catalog: ${productsSummary}`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: {
          parts: [
            { inlineData: { mimeType: imageFile.type, data: base64Data } },
            { text: prompt }
          ]
        },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              productIds: {
                type: Type.ARRAY,
                items: { type: Type.INTEGER }
              }
            }
          }
        }
      });

      const result = JSON.parse(response.text);
      const foundProducts = result.productIds
        .map((id: number) => PRODUCTS.find(p => p.id === id))
        .filter((p: Product | undefined): p is Product => p !== undefined);
      
      setResults(foundProducts);
      setStep('results');

    } catch (error) {
      console.error("Error with Visual Search:", error);
      setStep('error');
    }
  };
  
  const handleProductClick = (product: Product) => {
    handleClose();
    onNavigate('productDetail', product);
  };

  if (!isOpen) return null;

  const renderContent = () => {
    switch (step) {
      case 'loading':
        return (
          <div className="text-center">
            <h3 className="text-lg font-semibold text-slate-800">Analyzing Image...</h3>
            <p className="text-sm text-slate-500 mt-2">Our AI is finding the best matches for you.</p>
            <div className="mt-4 animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto"></div>
          </div>
        );
      case 'results':
        return (
          <>
            <h3 className="text-lg font-semibold text-slate-800 mb-4">{results.length > 0 ? "Here's what we found:" : "No matches found."}</h3>
            {results.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto p-1">
                {results.map(product => (
                  <div key={product.id} onClick={() => handleProductClick(product)}>
                     <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : <p className="text-slate-500 text-center">We couldn't find any products matching your image. Please try another one.</p>}
            <button onClick={resetState} className="mt-4 w-full text-center text-sky-600 font-semibold hover:underline">Search Again</button>
          </>
        );
      case 'preview':
        return (
            <>
                <h3 className="text-lg font-semibold text-slate-800 text-center mb-4">Image Preview</h3>
                <img src={preview} alt="Preview" className="max-h-64 w-auto object-contain mx-auto rounded-lg shadow-md mb-4" />
                <div className="flex gap-4">
                    <button onClick={resetState} className="w-full py-2 px-4 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50">
                        Change Image
                    </button>
                    <button onClick={handleSearch} className="w-full py-2 px-4 rounded-lg bg-sky-500 text-white font-semibold hover:bg-sky-600">
                        Search
                    </button>
                </div>
            </>
        );
      case 'error':
        return (
            <div className="text-center">
                <h3 className="text-lg font-semibold text-red-600">Something Went Wrong</h3>
                <p className="text-sm text-slate-500 mt-2">We couldn't process your image. Please try again.</p>
                <button onClick={resetState} className="mt-4 w-full py-2 px-4 rounded-lg bg-sky-500 text-white font-semibold hover:bg-sky-600">
                    Try Again
                </button>
            </div>
        );
      case 'idle':
      default:
        return (
          <>
            <h3 className="text-lg font-semibold text-slate-800 text-center mb-2">Search with an Image</h3>
            <p className="text-sm text-slate-500 text-center mb-4">Upload a photo to find similar products.</p>
            <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-48 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Icon name="camera" className="w-10 h-10 mb-3 text-slate-400" />
                <p className="mb-2 text-sm text-slate-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-slate-400">PNG, JPG, or WEBP</p>
              </div>
              <input id="file-upload" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={(e) => handleFileChange(e.target.files)} />
            </label>
          </>
        );
    }
  };


  return (
    <div 
      className={`fixed inset-0 z-[60] flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      role="dialog" aria-modal="true"
    >
      <div 
        className="fixed inset-0 bg-black/50"
        onClick={handleClose}
        aria-hidden="true"
      ></div>
      <div className={`relative bg-white rounded-xl shadow-2xl w-full max-w-2xl p-6 transition-all duration-300 ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 -translate-y-10'}`}>
        <button onClick={handleClose} className="absolute top-3 right-3 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100">
            <Icon name="close" className="w-5 h-5" />
        </button>
        {renderContent()}
      </div>
    </div>
  );
};
