import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { Plus, Edit, Trash2, X, Package, DollarSign, Layers, Loader2, Upload, ImageIcon } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    stock: '',
    description: '',
    image: null 
  });

  // FETCH ALL FROM DATABASE
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [prodRes, catRes] = await Promise.all([
        axios.get('http://localhost:5555/api/products'),
        axios.get('http://localhost:5555/api/categories')
      ]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
    } catch (error) {
      toast.error("Database connection failed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        category: product.category?._id || product.category,
        price: product.price,
        stock: product.stock,
        description: product.description || '',
        image: null 
      });
      setImagePreview(product.image ? `http://localhost:5555${product.image}` : null);
    } else {
      setEditingProduct(null);
      setImagePreview(null);
      setFormData({ name: '', category: categories[0]?._id || '', price: '', stock: '', description: '', image: null });
    }
    setIsModalOpen(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      setImagePreview(URL.createObjectURL(file)); 
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this product permanently?")) {
      try {
        await axios.delete(`http://localhost:5555/api/products/${id}`);
        setProducts(products.filter(p => p._id !== id));
        toast.success("Product deleted successfully");
      } catch (error) {
        toast.error("Delete failed");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('name', formData.name);
    data.append('category', formData.category);
    data.append('price', formData.price);
    data.append('stock', formData.stock);
    data.append('description', formData.description);

    if (formData.image) {
      data.append('image', formData.image);
    }

    try {
      if (editingProduct) {
        await axios.put(
          `http://localhost:5555/api/products/${editingProduct._id}`,
          data
        );
        toast.success("Product updated successfully!");
      } else {
        await axios.post(
          'http://localhost:5555/api/products',
          data
        );
        toast.success("Product added successfully!");
      }

      fetchData();
      setIsModalOpen(false);

    } catch (error) {
      console.log(error.response?.data);
      toast.error(error.response?.data?.message || "Submit failed");
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8 px-2 md:px-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Vault Inventory</h1>
          <p className="text-gray-500 font-medium mt-1 flex items-center gap-2">
            <Package className="w-4 h-4" /> Managing {products.length} instruments
          </p>
        </div>
        <button 
          onClick={() => handleOpenModal()} 
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          <Plus className="w-5 h-5" /> Add New Product
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-32">
          <Loader2 className="animate-spin w-12 h-12 text-indigo-600" />
        </div>
      ) : (
        <div className="bg-white-50 rounded-2xl border border-gray-200 shadow-sm overflow-hidden mx-2 md:mx-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-green-950 border-b border-green-300">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-violet-100 tracking-wider">Image</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-violet-100 tracking-wider">Product</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-violet-100 tracking-wider">Category</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-violet-100 tracking-wider">Price</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-violet-100 tracking-wider">Stock</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-violet-100 tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-green-300">
                {products.map((product) => (
                  <tr key={product._id} className="hover:bg-indigo-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-50 border border-gray-200 flex-shrink-0 shadow-sm">
                        {product.image ? (
                          <img src={`http://localhost:5555${product.image}`} className="w-full h-full object-cover" alt={product.name} />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            <ImageIcon className="w-6 h-6" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900">{product.name}</div>
                      <div className="text-xs text-gray-500 truncate w-48 mt-0.5">{product.description}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1.5 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-lg border border-indigo-100">
                        {product.category?.name || 'General'}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-gray-900">
                      ${product.price}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                        product.stock <= 5 
                        ? 'bg-red-50 text-red-600 border-red-100' 
                        : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                      }`}>
                        {product.stock <= 5 && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>}
                        {product.stock} Units
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleOpenModal(product)} 
                          // className="p-2 text-gray-400 hover:text-indigo-600 transition-colors hover:bg-indigo-50 rounded-lg"
                          className="p-2 text-indigo-600 transition-colors hover:bg-indigo-600 hover:text-red-100 rounded-lg"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleDelete(product._id)} 
                          // className="p-2 text-gray-400 hover:text-red-600 transition-colors hover:bg-red-50 rounded-lg"
                          className="p-2 text-red-600 transition-colors hover:bg-red-600 hover:text-red-100 rounded-lg"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">
                  {editingProduct ? 'Update Product' : 'Add to Vault'}
                </h2>
                <p className="text-sm text-gray-500 mt-1">Fill in the details below to save.</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Image Upload Dropzone area */}
              <div className="flex flex-col items-center justify-center gap-4 p-6 border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors relative">
                {imagePreview ? (
                  <div className="relative group">
                    <img src={imagePreview} className="w-32 h-32 object-cover rounded-xl shadow-md border-4 border-white" alt="Preview" />
                    <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Upload className="w-6 h-6 text-white" />
                    </div>
                  </div>
                ) : (
                  <div className="w-20 h-20 bg-white shadow-sm border border-gray-200 rounded-xl flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-gray-400" />
                  </div>
                )}
                
                <label className="bg-white px-4 py-2 rounded-xl text-sm font-semibold text-gray-700 border border-gray-200 cursor-pointer hover:bg-gray-50 hover:text-indigo-600 shadow-sm transition-all flex items-center gap-2">
                  <Upload className="w-4 h-4" /> 
                  {imagePreview ? 'Change Image' : 'Upload Product Image'}
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Instrument Name</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl outline-none transition-all text-gray-900 font-medium" 
                  placeholder="e.g. Fender Stratocaster"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Category</label>
                  <select 
                    value={formData.category} 
                    onChange={(e) => setFormData({...formData, category: e.target.value})} 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl outline-none transition-all text-gray-900 font-medium appearance-none" 
                    required
                  >
                    <option value="" disabled>Select Category</option>
                    {categories.map(cat => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Price ($)</label>
                  <input 
                    type="number" 
                    required 
                    value={formData.price} 
                    onChange={(e) => setFormData({...formData, price: e.target.value})} 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl outline-none transition-all text-gray-900 font-medium" 
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Quantity in Stock</label>
                <input 
                  type="number" 
                  required 
                  value={formData.stock} 
                  onChange={(e) => setFormData({...formData, stock: e.target.value})} 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl outline-none transition-all text-gray-900 font-medium" 
                  placeholder="Enter quantity"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Full Description</label>
                <textarea 
                  rows="3" 
                  value={formData.description} 
                  onChange={(e) => setFormData({...formData, description: e.target.value})} 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl outline-none transition-all resize-none text-gray-900 font-medium"
                  placeholder="Describe the instrument..."
                ></textarea>
              </div>

              <div className="pt-2">
                <button 
                  type="submit" 
                  className="w-full py-3.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-md hover:shadow-lg flex justify-center items-center gap-2"
                >
                  {editingProduct ? 'Save Changes' : 'Confirm & Add Product'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminProducts;


































// import React, { useState, useEffect } from 'react';
// import AdminLayout from '../../layouts/AdminLayout';
// import { Plus, Edit, Trash2, X, Package, DollarSign, Layers, Loader2, Upload, ImageIcon } from 'lucide-react';
// import { toast } from 'react-toastify';
// import axios from 'axios';

// const AdminProducts = () => {
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingProduct, setEditingProduct] = useState(null);
//   const [imagePreview, setImagePreview] = useState(null);
  
//   const [formData, setFormData] = useState({
//     name: '',
//     category: '',
//     price: '',
//     stock: '',
//     description: '',
//     image: null 
//   });

//   // FETCH ALL FROM DATABASE
//   const fetchData = async () => {
//     setIsLoading(true);
//     try {
//       const [prodRes, catRes] = await Promise.all([
//         axios.get('http://localhost:5555/api/products'),
//         axios.get('http://localhost:5555/api/categories')
//       ]);
//       setProducts(prodRes.data);
//       setCategories(catRes.data);
//     } catch (error) {
//       toast.error("Database connection failed");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => { fetchData(); }, []);

//   const handleOpenModal = (product = null) => {
//     if (product) {
//       setEditingProduct(product);
//       setFormData({
//         name: product.name,
//         category: product.category?._id || product.category,
//         price: product.price,
//         stock: product.stock,
//         description: product.description || '',
//         image: null 
//       });
//       setImagePreview(product.image ? `http://localhost:5555${product.image}` : null);
//     } else {
//       setEditingProduct(null);
//       setImagePreview(null);
//       setFormData({ name: '', category: categories[0]?._id || '', price: '', stock: '', description: '', image: null });
//     }
//     setIsModalOpen(true);
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setFormData({ ...formData, image: file });
//       setImagePreview(URL.createObjectURL(file)); 
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Delete this product permanently?")) {
//       try {
//         await axios.delete(`http://localhost:5555/api/products/${id}`);
//         setProducts(products.filter(p => p._id !== id));
//         toast.success("Product deleted from database");
//       } catch (error) {
//         toast.error("Delete failed");
//       }
//     }
//   };

//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   const data = new FormData();
//   data.append('name', formData.name);
//   data.append('category', formData.category);
//   data.append('price', formData.price);
//   data.append('stock', formData.stock);
//   data.append('description', formData.description);

//   if (formData.image) {
//     data.append('image', formData.image);
//   }

//   try {
//     if (editingProduct) {
//       await axios.put(
//         `http://localhost:5555/api/products/${editingProduct._id}`,
//         data
//       );
//       toast.success("Database entry updated!");
//     } else {
//       await axios.post(
//         'http://localhost:5555/api/products',
//         data
//       );
//       toast.success("Saved to database!");
//     }

//     fetchData();
//     setIsModalOpen(false);

//   } catch (error) {
//     console.log(error.response?.data);
//     toast.error(error.response?.data?.message || "Submit failed");
//   }
// };

//   return (
//     <AdminLayout>
//       <div className="flex justify-between items-center mb-8 px-4">
//         <div>
//           <h1 className="text-3xl font-black text-slate-900 tracking-tight">Vault Inventory</h1>
//           <p className="text-slate-500 text-sm">Managing {products.length} instruments</p>
//         </div>
//         <button onClick={() => handleOpenModal()} className="bg-slate-950 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-600 transition-all shadow-xl">
//           <Plus className="w-5 h-5" /> Add New Product
//         </button>
//       </div>

//       {isLoading ? (
//         <div className="flex justify-center py-20"><Loader2 className="animate-spin w-10 h-10 text-blue-600" /></div>
//       ) : (
//         <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden mx-4">
//           <table className="w-full text-left">
//             <thead className="bg-slate-50 border-b border-slate-100">
//               <tr>
//                 <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Image</th>
//                 <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Product</th>
//                 <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Category</th>
//                 <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Price</th>
//                 <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Stock</th>
//                 <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Description</th>
//                 <th className="px-6 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-50">
//               {products.map((product) => (
//                 <tr key={product._id} className="hover:bg-slate-50/50 transition-colors group">
//                   <td className="px-6 py-4">
//                     <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0">
//                       {product.image ? (
//                         <img src={`http://localhost:5555${product.image}`} className="w-full h-full object-cover" alt={product.name} />
//                       ) : (
//                         <div className="w-full h-full flex items-center justify-center text-slate-300"><ImageIcon className="w-5 h-5" /></div>
//                       )}
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 font-bold text-slate-900">{product.name}</td>
//                   <td className="px-6 py-4">
//                     <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-lg">
//                       {product.category?.name || 'General'}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 font-black text-slate-900">${product.price}</td>
//                   <td className="px-6 py-4">
//                     <span className={`text-xs font-bold ${product.stock <= 5 ? 'text-rose-500' : 'text-emerald-600'}`}>
//                       {product.stock} Units
//                     </span>
//                   </td>
//                   <td className="px-6 py-4">
//                     <span className={`text-xs font-bold ${product.stock <= 5 ? 'text-rose-500' : 'text-emerald-600'}`}>
//                       {product.description} 
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 text-right">
//                     <div className="flex justify-end gap-1">
//                       <button onClick={() => handleOpenModal(product)} className="p-2 text-slate-400 hover:text-blue-600 transition-all hover:bg-blue-50 rounded-xl"><Edit className="w-5 h-5" /></button>
//                       <button onClick={() => handleDelete(product._id)} className="p-2 text-slate-400 hover:text-rose-500 transition-all hover:bg-rose-50 rounded-xl"><Trash2 className="w-5 h-5" /></button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/30 backdrop-blur-sm">
//           <div className="bg-white w-full max-w-lg rounded-[2.5rem] py-[19px] px-7 shadow-2xl overflow-y-auto max-h-[90vh]">
//             {/* <div className="flex justify-center items-center mb-3"> */}
//             <div className="flex justify-between items-center mb-3">
//               <h2 className="text-2xl font-black text-slate-900">{editingProduct ? 'Update Product' : 'Add to Vault'}</h2>
//               <button onClick={() => setIsModalOpen(false)}><X className="w-6 h-6 text-slate-400" /></button>
//             </div>
//             <form onSubmit={handleSubmit} className="space-y-3">
//               {/* <div className="flex flex-col items-center gap-1 p-1 border-2 border-dashed border-slate-100 rounded-3xl bg-slate-50/50"> */}
//               {/* <div className="flex items-center justify-center gap-1 p-1 border-2 border-dashed border-slate-100 rounded-3xl bg-slate-50/50"> */}
//               <div className="flex justify-center items-center gap-16 p-1 border-2 border-dashed border-slate-100 rounded-3xl bg-slate-50/50">
//                 {imagePreview ? (
//                   <img src={imagePreview} className="w-32 h-32 object-cover rounded-2xl shadow-md border-4 border-white" alt="Preview" />
//                 ) : (
//                   <div className="w-32 h-32 bg-slate-100 rounded-2xl flex items-center justify-center"><ImageIcon className="w-10 h-10 text-slate-300" /></div>
//                 )}
//                 {/* {imagePreview ? (
//                   <img src={imagePreview} className="w-32 h-32 object-cover rounded-2xl shadow-md border-4 border-white" alt="Preview" />
//                 ) : (
//                   <div className="w-32 h-32 bg-slate-100 rounded-2xl flex items-center justify-center"><ImageIcon className="w-10 h-10 text-slate-300" /></div>
//                 )} */}
//                 <label className="bg-white px-4 py-2 rounded-xl text-xs font-bold text-slate-950 border border-slate-200 cursor-pointer hover:bg-slate-50 flex items-center gap-2">
//                   <Upload className="w-4 h-4" /> Upload Product Image
//                   <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
//                 </label>
//               </div>

//               <div>
//                 <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Instrument Name</label>
//                 <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-5 py-2 bg-slate-100 border-none rounded-xl" />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Category</label>
//                   <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full px-5 py-2 bg-slate-100 border-none rounded-xl" required>
//                     <option value="">Select Category</option>
//                     {categories.map(cat => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Price ($)</label>
//                   <input type="number" required value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="w-full px-5 py-2 bg-slate-100 border-none rounded-xl" />
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Quantity in Stock</label>
//                 <input type="number" required value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} className="w-full px-5 py-2 bg-slate-100 border-none rounded-xl" />
//               </div>

//               <div>
//                 <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 ml-1">Full Description</label>
//                 <textarea rows="3" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-5 py-3 bg-slate-100 border-none rounded-xl resize-none"></textarea>
//                 {/* <textarea rows="3" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-5 py-3 bg-slate-100 border-none rounded-xl resize-none h-12"></textarea> */}
//               </div>

//               <button type="submit" className="w-full py-3 bg-slate-950 text-white rounded-2xl font-black hover:bg-blue-600 transition-all shadow-lg">
//                 {editingProduct ? 'Save Database Changes' : 'Confirm & Add to Database'}
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </AdminLayout>
//   );
// };

// export default AdminProducts;
