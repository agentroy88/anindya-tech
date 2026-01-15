
import React, { useEffect, useState } from 'react';
import { AdminBackend } from '../services/adminBackend';
import { Product } from '../types';
import { Link } from 'react-router-dom';

const Store: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Load products from Admin System
    setProducts(AdminBackend.getProducts());
  }, []);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    // Fallback image (abstract tech background)
    e.currentTarget.src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-bold text-white mb-6">Digital Asset Store</h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Premium, production-ready assets to accelerate your development workflow.
          <br/>
          <span className="text-xs text-brand-400 mt-4 inline-block font-bold tracking-[0.2em] uppercase bg-brand-900/30 px-3 py-1 rounded-full border border-brand-500/20">Verified Quality</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((product) => {
          return (
            <div key={product.id} className="group bg-[#0F1629] rounded-3xl border border-white/5 overflow-hidden flex flex-col hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-500/10 transition-all duration-300">
              <div className="h-56 bg-slate-800 relative overflow-hidden">
                 <img 
                   src={product.image} 
                   alt={product.title} 
                   onError={handleImageError}
                   className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition duration-500" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0F1629] to-transparent opacity-90"></div>
                 <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-bold text-white shadow-lg">
                   {product.category}
                 </div>
              </div>
              
              <div className="p-8 flex-grow flex flex-col relative">
                <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-brand-400 transition">{product.title}</h3>
                <p className="text-slate-400 text-sm mb-8 flex-grow leading-relaxed">{product.description}</p>
                
                <div className="flex justify-between items-center mt-auto pt-6 border-t border-white/5">
                  <span className="text-3xl font-extrabold text-white">₹{product.price}</span>
                  
                  <Link 
                    to={`/checkout?productId=${product.id}&title=${encodeURIComponent(product.title)}&price=${product.price}`}
                    className="bg-white text-brand-900 hover:bg-slate-200 px-6 py-2.5 rounded-xl text-sm font-bold border border-white/10 transition shadow-lg shadow-white/5"
                  >
                    Buy Now
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Store;
