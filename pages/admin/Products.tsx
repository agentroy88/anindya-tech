
import React, { useEffect, useState } from 'react';
import { AdminBackend } from '../../services/adminBackend';
import { Product } from '../../types';

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({});

  useEffect(() => {
    setProducts(AdminBackend.getProducts());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const productToSave = {
        ...currentProduct,
        id: currentProduct.id || 'p-' + Date.now(),
        image: currentProduct.image || 'https://via.placeholder.com/400'
    } as Product;

    const updated = AdminBackend.saveProduct(productToSave);
    setProducts(updated);
    setIsEditing(false);
    setCurrentProduct({});
  };

  const handleDelete = (id: string) => {
      if(window.confirm("Delete this product?")) {
          setProducts(AdminBackend.deleteProduct(id));
      }
  };

  const openEdit = (product?: Product) => {
      setCurrentProduct(product || { category: 'E-Book' });
      setIsEditing(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white">Product Catalog</h2>
        <button 
            onClick={() => openEdit()}
            className="bg-brand-600 hover:bg-brand-500 text-white px-6 py-2 rounded-xl font-bold transition shadow-lg shadow-brand-900/20"
        >
            + Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
            <div key={product.id} className="bg-[#0B1121] border border-slate-800 rounded-2xl overflow-hidden group">
                <div className="h-48 overflow-hidden relative">
                    <img src={product.image} alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                    <div className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded text-xs text-white backdrop-blur-md">
                        {product.category}
                    </div>
                </div>
                <div className="p-6">
                    <h3 className="text-white font-bold mb-2 truncate">{product.title}</h3>
                    <p className="text-slate-400 text-xs mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center">
                        <span className="text-accent-400 font-bold text-lg">₹{product.price}</span>
                        <div className="space-x-2">
                            <button onClick={() => openEdit(product)} className="text-slate-400 hover:text-white text-sm">Edit</button>
                            <button onClick={() => handleDelete(product.id)} className="text-red-400 hover:text-red-300 text-sm">Delete</button>
                        </div>
                    </div>
                </div>
            </div>
        ))}
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-[#0F1629] p-8 rounded-2xl w-full max-w-md border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-6">{currentProduct.id ? 'Edit Product' : 'New Product'}</h3>
                
                <form onSubmit={handleSave} className="space-y-4">
                    <div>
                        <label className="block text-slate-400 text-xs uppercase font-bold mb-1">Title</label>
                        <input required type="text" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white" 
                            value={currentProduct.title || ''} onChange={e => setCurrentProduct({...currentProduct, title: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-slate-400 text-xs uppercase font-bold mb-1">Price (₹)</label>
                        <input required type="number" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white" 
                            value={currentProduct.price || ''} onChange={e => setCurrentProduct({...currentProduct, price: Number(e.target.value)})} />
                    </div>
                    <div>
                        <label className="block text-slate-400 text-xs uppercase font-bold mb-1">Category</label>
                        <select className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white"
                             value={currentProduct.category} onChange={e => setCurrentProduct({...currentProduct, category: e.target.value as any})}>
                                <option value="E-Book">E-Book</option>
                                <option value="Prompt Bundle">Prompt Bundle</option>
                                <option value="Template">Template</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-slate-400 text-xs uppercase font-bold mb-1">Image URL</label>
                        <input required type="url" className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white" 
                            value={currentProduct.image || ''} onChange={e => setCurrentProduct({...currentProduct, image: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-slate-400 text-xs uppercase font-bold mb-1">Description</label>
                        <textarea required rows={3} className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white" 
                            value={currentProduct.description || ''} onChange={e => setCurrentProduct({...currentProduct, description: e.target.value})} />
                    </div>
                    
                    <div className="flex justify-end space-x-3 mt-6">
                        <button type="button" onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-white px-4">Cancel</button>
                        <button type="submit" className="bg-brand-600 hover:bg-brand-500 text-white font-bold px-6 py-2 rounded-lg">Save Product</button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default Products;
