import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter, ShoppingCart, Star, Eye, Loader2, Sparkles } from 'lucide-react';
import axios from 'axios';
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const Instruments = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Sync selectedCategory with URL parameters
  const selectedCategory = searchParams.get('category') || 'All';
  
  const { addToCart } = useCart();

  // Fetch Products and Categories from Backend
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [prodRes, catRes] = await Promise.all([
          axios.get('http://localhost:5555/api/products'),
          axios.get('http://localhost:5555/api/categories')
        ]);
        
        setProducts(prodRes.data);
        // Map category names and add 'All'
        const catNames = ['All', ...catRes.data.map(c => c.name)];
        setCategories(catNames);
      } catch (error) {
        toast.error("Failed to connect to the Vault.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filter products based on Category and Search Query
  const filteredProducts = products.filter(p => {
    const categoryMatch = selectedCategory === 'All' || 
                          (p.category?.name === selectedCategory);
    const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const handleCategoryChange = (cat) => {
    setSearchParams({ category: cat });
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-28 py-4">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Collection</span>
            </h1>
            <p className="text-gray-500 mt-3 font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              {isLoading ? 'Scanning inventory...' : `Showing ${filteredProducts.length} premium instruments`}
            </p>
          </div>

          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-indigo-500 transition-colors" />
            <input
              type="text"
              placeholder="Search gear or brands..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all shadow-sm font-medium text-gray-900 placeholder:text-gray-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-5">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 space-y-8 shrink-0">
            <div className="sticky top-24">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-5 flex items-center gap-2">
                <Filter className="w-4 h-4 text-indigo-500" /> Filter by Category
              </h3>
              <div className="flex flex-wrap lg:flex-col gap-3">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-5 py-3.5 rounded-2xl text-sm font-bold transition-all text-left border ${
                      selectedCategory === cat
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-lg shadow-indigo-200 scale-[1.02]'
                        : 'bg-white text-gray-600 border-gray-100 hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50/50 shadow-sm'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <section className="flex-1">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-32 gap-4 bg-white rounded-[3rem] border border-gray-100 shadow-sm">
                <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
                <p className="text-indigo-600 font-bold uppercase tracking-widest text-xs">Loading the Vault...</p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-white px-4 py-2 rounded-lg border border-gray-100 shadow-sm">
                    Catalog / <span className="text-indigo-600">{selectedCategory}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                  {filteredProducts.map((product) => (
                    <div key={product._id} className="group flex flex-col bg-white rounded-[2rem] p-3 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 hover:-translate-y-1">
                      
                      {/* Image Container */}
                      <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-gray-50">
                        <img
                          src={`http://localhost:5555${product.image}`}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        
                        {/* Hover Actions Overlay */}
                        <div className="absolute inset-0 bg-gray-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                          <Link 
                            to={`/product/${product._id}`}
                            className="p-3.5 bg-white text-gray-900 rounded-xl hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 shadow-lg"
                          >
                            <Eye className="w-5 h-5" />
                          </Link>
                          <button 
                            onClick={() => handleAddToCart(product)}
                            className="p-3.5 bg-white text-gray-900 rounded-xl hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 shadow-lg"
                          >
                            <ShoppingCart className="w-5 h-5" />
                          </button>
                        </div>

                        {/* Rating Badge */}
                        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-2.5 py-1.5 rounded-lg flex items-center shadow-sm border border-gray-100/50">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500 mr-1.5" />
                          <span className="text-[10px] font-extrabold text-gray-900">4.9</span>
                        </div>
                      </div>

                      {/* Product Details */}
                      <div className="mt-5 px-3 pb-3 flex flex-col flex-1">
                        <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider mb-1.5">
                          {product.category?.name || 'Instrument'}
                        </span>
                        <Link to={`/product/${product._id}`}>
                          <h3 className="text-lg font-bold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-1">
                            {product.name}
                          </h3>
                        </Link>
                        
                        <div className="mt-4 pt-4 border-t border-gray-100 flex items-end justify-between">
                          <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Vault Price</span>
                            <span className="text-xl font-extrabold text-gray-900">${product.price?.toLocaleString()}</span>
                          </div>
                          <button 
                            onClick={() => handleAddToCart(product)}
                            className="bg-gray-50 text-indigo-600 p-3 rounded-xl hover:bg-indigo-600 hover:text-white transition-colors active:scale-95 border border-indigo-100"
                          >
                            <ShoppingCart className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Empty State */}
                {filteredProducts.length === 0 && (
                  <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-gray-200 shadow-sm">
                    <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Search className="w-8 h-8 text-indigo-300" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight">Empty Vault</h3>
                    <p className="text-gray-500 mt-2 font-medium">We couldn't find any instruments matching your search criteria.</p>
                    <button 
                      onClick={() => {setSearchQuery(''); handleCategoryChange('All');}}
                      className="mt-8 px-6 py-3 bg-gray-100 text-gray-900 rounded-xl font-bold hover:bg-indigo-600 hover:text-white transition-all active:scale-95"
                    >
                      Reset Inventory View
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Instruments;































// import React, { useState, useEffect } from 'react';
// import { Link, useSearchParams } from 'react-router-dom';
// import { Search, Filter, SlidersHorizontal, ShoppingCart, Star, Eye, Loader2 } from 'lucide-react';
// import axios from 'axios';
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import { useCart } from '../context/CartContext';
// import { toast } from 'react-toastify';

// const Instruments = () => {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState(['All']);
//   const [isLoading, setIsLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState('');
  
//   // Sync selectedCategory with URL parameters
//   const selectedCategory = searchParams.get('category') || 'All';
  
//   const { addToCart } = useCart();

//   // Fetch Products and Categories from Backend
//   useEffect(() => {
//     const fetchData = async () => {
//       setIsLoading(true);
//       try {
//         const [prodRes, catRes] = await Promise.all([
//           axios.get('http://localhost:5555/api/products'),
//           axios.get('http://localhost:5555/api/categories')
//         ]);
        
//         setProducts(prodRes.data);
//         // Map category names and add 'All'
//         const catNames = ['All', ...catRes.data.map(c => c.name)];
//         setCategories(catNames);
//       } catch (error) {
//         toast.error("Failed to connect to the Vault.");
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   // Filter products based on Category and Search Query
//   const filteredProducts = products.filter(p => {
//     const categoryMatch = selectedCategory === 'All' || 
//                          (p.category?.name === selectedCategory);
//     const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
//     return categoryMatch && searchMatch;
//   });

//   const handleCategoryChange = (cat) => {
//     setSearchParams({ category: cat });
//   };

//   const handleAddToCart = (product) => {
//     addToCart(product);
//     toast.success(`${product.name} added to cart!`);
//   };

//   return (
//     <div className="min-h-screen bg-slate-50/50">
//       <Header />

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         {/* Page Header */}
//         <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
//           <div>
//             <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase italic underline decoration-blue-600 decoration-8 underline-offset-8">The Collection</h1>
//             <p className="text-slate-500 mt-4 font-medium uppercase tracking-widest text-xs">
//               {isLoading ? 'Scanning inventory...' : `Found ${filteredProducts.length} premium instruments`}
//             </p>
//           </div>

//           <div className="relative w-full md:w-96">
//             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
//             <input
//               type="text"
//               placeholder="Search gear or brands..."
//               className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-[1.5rem] focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all shadow-sm font-medium"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="flex flex-col lg:flex-row gap-12">
//           {/* Sidebar Filters */}
//           <aside className="w-full lg:w-64 space-y-10">
//             <div>
//               <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
//                 <Filter className="w-3 h-3 text-blue-600" /> Filter by Category
//               </h3>
//               <div className="flex flex-wrap lg:flex-col gap-3">
//                 {categories.map(cat => (
//                   <button
//                     key={cat}
//                     onClick={() => handleCategoryChange(cat)}
//                     className={`px-5 py-3 rounded-2xl text-sm font-bold transition-all text-left border ${selectedCategory === cat
//                         ? 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-200 scale-[1.02]'
//                         : 'bg-white text-slate-500 border-slate-100 hover:border-blue-200 hover:text-blue-600'
//                       }`}
//                   >
//                     {cat}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </aside>

//           {/* Products Grid */}
//           <section className="flex-1">
//             {isLoading ? (
//               <div className="flex flex-col items-center justify-center py-32 gap-4">
//                 <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
//                 <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading the Vault...</p>
//               </div>
//             ) : (
//               <>
//                 <div className="flex justify-between items-center mb-8">
//                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
//                     Catalog / {selectedCategory}
//                   </span>
//                   {/* <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
//                     <SlidersHorizontal className="w-4 h-4 text-blue-600" /> Sort: <span className="text-blue-600 underline">Recommended</span>
//                   </div> */}
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
//                   {filteredProducts.map((product) => (
//                     <div key={product._id} className="group flex flex-col">
//                       <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-slate-100 border border-slate-100 transition-all group-hover:shadow-2xl group-hover:shadow-blue-100 group-hover:-translate-y-2">
//                         <img
//                           src={`http://localhost:5555${product.image}`}
//                           alt={product.name}
//                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                         />
//                         <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
//                           <Link 
//                             to={`/product/${product._id}`}
//                             className="p-4 bg-white text-slate-900 rounded-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-xl"
//                           >
//                             <Eye className="w-5 h-5" />
//                           </Link>
//                           <button 
//                             onClick={() => handleAddToCart(product)}
//                             className="p-4 bg-white text-slate-900 rounded-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-xl"
//                           >
//                             <ShoppingCart className="w-5 h-5" />
//                           </button>
//                         </div>
//                         <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl flex items-center shadow-sm">
//                           <Star className="w-3 h-3 text-amber-500 fill-amber-500 mr-1.5" />
//                           <span className="text-[10px] font-black text-slate-900">4.9</span>
//                         </div>
//                       </div>

//                       <div className="mt-6 px-2 flex flex-col flex-1">
//                         <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2">
//                           {product.category?.name || 'Instrument'}
//                         </span>
//                         <Link to={`/product/${product._id}`}>
//                           <h3 className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-1">{product.name}</h3>
//                         </Link>
                        
//                         <div className="mt-4 flex items-center justify-between">
//                           <div className="flex flex-col">
//                              <span className="text-[10px] text-slate-400 font-black uppercase tracking-tighter">Vault Price</span>
//                              <span className="text-2xl font-black text-slate-900">${product.price?.toLocaleString()}</span>
//                           </div>
//                           <button 
//                             onClick={() => handleAddToCart(product)}
//                             className="bg-slate-950 text-white p-4 rounded-2xl hover:bg-blue-600 transition-all shadow-xl active:scale-95"
//                           >
//                             <ShoppingCart className="w-5 h-5" />
//                           </button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 {filteredProducts.length === 0 && (
//                   <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-slate-100 shadow-sm">
//                     <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
//                         <Search className="w-8 h-8 text-slate-200" />
//                     </div>
//                     <h3 className="text-2xl font-black text-slate-900 uppercase italic">Empty Vault</h3>
//                     <p className="text-slate-400 mt-2 font-medium">We couldn't find any instruments matching your search.</p>
//                     <button 
//                         onClick={() => {setSearchQuery(''); handleCategoryChange('All');}}
//                         className="mt-8 text-blue-600 font-bold uppercase tracking-widest text-[10px] hover:underline"
//                     >
//                         Reset Inventory View
//                     </button>
//                   </div>
//                 )}
//               </>
//             )}
//           </section>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default Instruments;