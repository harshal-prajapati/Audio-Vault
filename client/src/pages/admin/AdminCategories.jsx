import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { Plus, Edit, Trash2, FolderTree, X, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';

const AdminCategories = () => {
  // 1. STATE MANAGEMENT
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', slug: '' });

  // 2. FETCH CATEGORIES FROM BACKEND
  const fetchCategories = async () => {
    setIsLoading(true);
    try {
      // Endpoint matches your backend route
      const res = await axios.get('http://localhost:5555/api/categories');
      setCategories(res.data);
    } catch (error) {
      toast.error("Failed to load categories from server");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 3. MODAL HANDLERS
  const handleOpenModal = (category = null) => {
    if (category) {
      setEditingCategory(category);
      setFormData({ name: category.name, slug: category.slug });
    } else {
      setEditingCategory(null);
      setFormData({ name: '', slug: '' });
    }
    setIsModalOpen(true);
  };

  // 4. DELETE OPERATION
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await axios.delete(`http://localhost:5555/api/categories/${id}`);
        setCategories(categories.filter(cat => cat._id !== id));
        toast.success("Category deleted successfully");
      } catch (error) {
        toast.error(error.response?.data?.message || "Delete failed");
      }
    }
  };

  // 5. SUBMIT (CREATE OR UPDATE)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        // UPDATE REQUEST
        const res = await axios.put(
          `http://localhost:5555/api/categories/${editingCategory._id}`, 
          formData
        );
        toast.success("Category updated");
      } else {
        // CREATE REQUEST
        const res = await axios.post('http://localhost:5555/api/categories', formData);
        toast.success("Category created");
      }
      
      fetchCategories(); // Refresh list to get updated counts/data
      setIsModalOpen(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  return (
    <AdminLayout>
      {/* Header */}
      <div className="flex justify-between items-center mb-8 px-2 md:px-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Categories</h1>
          <p className="text-gray-500 font-medium mt-1 flex items-center gap-2">
            <FolderTree className="w-4 h-4" /> Manage your inventory structure
          </p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          <Plus className="w-5 h-5" /> New Category
        </button>
      </div>

      {/* Table Section */}
      {isLoading ? (
        <div className="flex justify-center items-center py-32">
          <Loader2 className="animate-spin w-12 h-12 text-indigo-600" />
        </div>
      ) : (
        <div className="bg-white-50 rounded-2xl border border-gray-200 shadow-sm overflow-hidden mx-2 md:mx-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left whitespace-nowrap border-collapse">
              <thead className="bg-green-950 border-b border-green-300">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-purple-100 tracking-wider">Icon</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-purple-100 tracking-wider">Category Name</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-purple-100 tracking-wider">Slug</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-purple-100 tracking-wider text-center">Products</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-purple-100 tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-green-300">
                {categories.map((cat) => (
                  <tr key={cat._id} className="hover:bg-indigo-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="w-12 h-12 bg-indigo-50 border border-indigo-100 shadow-sm rounded-xl flex items-center justify-center">
                        <FolderTree className="w-6 h-6 text-indigo-600" />
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-900">{cat.name}</td>
                    <td className="px-6 py-4 text-gray-500 font-mono text-sm">/{cat.slug}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="px-3 py-1.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-lg text-xs font-semibold">
                        {cat.productCount || 0}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => handleOpenModal(cat)}
                          // className="p-2 text-gray-400 hover:text-indigo-600 transition-colors hover:bg-indigo-50 rounded-lg"
                          className="p-2 text-indigo-600 transition-colors hover:bg-indigo-600 hover:text-gray-100 rounded-lg"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleDelete(cat._id)}
                          // className="p-2 text-gray-400 hover:text-red-600 transition-colors hover:bg-red-50 rounded-lg"
                          className="p-2 text-red-600 transition-colors hover:bg-red-600 hover:text-gray-100 rounded-lg"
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

      {/* Modal for Add/Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
            
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">
                  {editingCategory ? 'Edit Category' : 'New Category'}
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
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Category Name</label>
                <input 
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl outline-none transition-all text-gray-900 font-medium"
                  placeholder="e.g. Bass Guitars"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 ml-1">Slug</label>
                <input 
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({...formData, slug: e.target.value.toLowerCase().replace(/ /g, '-')})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl outline-none transition-all text-gray-900 font-mono text-sm"
                  placeholder="e.g. bass-guitars"
                />
              </div>
              
              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full py-3.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-md hover:shadow-lg flex justify-center items-center gap-2"
                >
                  {editingCategory ? 'Save Changes' : 'Create Category'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminCategories;




























// import React, { useState, useEffect } from 'react';
// import AdminLayout from '../../layouts/AdminLayout';
// import { Plus, Edit, Trash2, FolderTree, X, Loader2 } from 'lucide-react';
// import { toast } from 'react-toastify';
// import axios from 'axios';

// const AdminCategories = () => {
//   // 1. STATE MANAGEMENT
//   const [categories, setCategories] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingCategory, setEditingCategory] = useState(null);
//   const [formData, setFormData] = useState({ name: '', slug: '' });

//   // 2. FETCH CATEGORIES FROM BACKEND
//   const fetchCategories = async () => {
//     setIsLoading(true);
//     try {
//       // Endpoint matches your backend route
//       const res = await axios.get('http://localhost:5555/api/categories');
//       setCategories(res.data);
//     } catch (error) {
//       toast.error("Failed to load categories from server");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//   }, []);

//   // 3. MODAL HANDLERS
//   const handleOpenModal = (category = null) => {
//     if (category) {
//       setEditingCategory(category);
//       setFormData({ name: category.name, slug: category.slug });
//     } else {
//       setEditingCategory(null);
//       setFormData({ name: '', slug: '' });
//     }
//     setIsModalOpen(true);
//   };

//   // 4. DELETE OPERATION
//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this category?")) {
//       try {
//         await axios.delete(`http://localhost:5555/api/categories/${id}`);
//         setCategories(categories.filter(cat => cat._id !== id));
//         toast.success("Category deleted successfully");
//       } catch (error) {
//         toast.error(error.response?.data?.message || "Delete failed");
//       }
//     }
//   };

//   // 5. SUBMIT (CREATE OR UPDATE)
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (editingCategory) {
//         // UPDATE REQUEST
//         const res = await axios.put(
//           `http://localhost:5555/api/categories/${editingCategory._id}`, 
//           formData
//         );
//         toast.success("Category updated");
//       } else {
//         // CREATE REQUEST
//         const res = await axios.post('http://localhost:5555/api/categories', formData);
//         toast.success("Category created");
//       }
      
//       fetchCategories(); // Refresh list to get updated counts/data
//       setIsModalOpen(false);
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Operation failed");
//     }
//   };

//   return (
//     <AdminLayout>
//       {/* Header */}
//       <div className="flex justify-between items-center mb-8">
//         <div>
//           <h1 className="text-3xl font-black text-slate-900 tracking-tight">Categories</h1>
//           <p className="text-slate-500 text-sm">Manage your inventory structure</p>
//         </div>
//         <button 
//           onClick={() => handleOpenModal()}
//           className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg"
//         >
//           <Plus className="w-5 h-5" /> New Category
//         </button>
//       </div>

//       {/* Table Section */}
//       {isLoading ? (
//         <div className="flex justify-center py-20">
//           <Loader2 className="animate-spin w-10 h-10 text-blue-600" />
//         </div>
//       ) : (
//         <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="bg-slate-50 border-b border-slate-100">
//                 <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Icon</th>
//                 <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Category Name</th>
//                 <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Slug</th>
//                 <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Products</th>
//                 <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-50">
//               {categories.map((cat) => (
//                 <tr key={cat._id} className="hover:bg-slate-50/50 transition-colors group">
//                   <td className="px-6 py-4">
//                     <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center">
//                       <FolderTree className="w-5 h-5 text-white" />
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 font-bold text-slate-900">{cat.name}</td>
//                   <td className="px-6 py-4 text-slate-500 font-mono text-sm">/{cat.slug}</td>
//                   <td className="px-6 py-4 text-center">
//                     <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold">
//                       {/* Using productCount from your backend controller logic */}
//                       {cat.productCount || 0}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 text-right">
//                     <div className="flex justify-end gap-2">
//                       <button 
//                         onClick={() => handleOpenModal(cat)}
//                         className="p-2 text-slate-400 hover:text-blue-600 hover:bg-white rounded-lg border border-transparent hover:border-slate-100 transition-all"
//                       >
//                         <Edit className="w-4 h-4" />
//                       </button>
//                       <button 
//                         onClick={() => handleDelete(cat._id)}
//                         className="p-2 text-slate-400 hover:text-rose-500 hover:bg-white rounded-lg border border-transparent hover:border-slate-100 transition-all"
//                       >
//                         <Trash2 className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* Modal for Add/Edit */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/20 backdrop-blur-sm">
//           <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-2xl font-black text-slate-900">
//                 {editingCategory ? 'Edit Category' : 'New Category'}
//               </h2>
//               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-900">
//                 <X className="w-6 h-6" />
//               </button>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-5">
//               <div>
//                 <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Category Name</label>
//                 <input 
//                   type="text"
//                   required
//                   value={formData.name}
//                   onChange={(e) => setFormData({...formData, name: e.target.value})}
//                   className="w-full px-5 py-4 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 transition-all"
//                   placeholder="e.g. Bass Guitars"
//                 />
//               </div>
//               <div>
//                 <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Slug</label>
//                 <input 
//                   type="text"
//                   required
//                   value={formData.slug}
//                   onChange={(e) => setFormData({...formData, slug: e.target.value.toLowerCase().replace(/ /g, '-')})}
//                   className="w-full px-5 py-4 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 transition-all font-mono"
//                   placeholder="e.g. bass-guitars"
//                 />
//               </div>
//               <button 
//                 type="submit"
//                 className="w-full py-4 bg-slate-950 text-white rounded-2xl font-black hover:bg-blue-600 transition-all shadow-lg"
//               >
//                 {editingCategory ? 'Save Changes' : 'Create Category'}
//               </button>
//             </form>
//           </div>
//         </div>
//       )}
//     </AdminLayout>
//   );
// };

// export default AdminCategories;