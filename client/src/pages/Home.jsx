import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, Star, ArrowRight, Music, Guitar, Piano, Loader2, Eye, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

export default function Home() {
  const { t } = useTranslation();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [instruments, setInstruments] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          axios.get('http://localhost:5555/api/products'),
          axios.get('http://localhost:5555/api/categories')
        ]);
        setInstruments(prodRes.data.slice(0, 4));
        setCategories(catRes.data);
      } catch (error) {
        toast.error("Failed to load instruments.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />
      
      <main>
        {/* Hero Section */}
        {/* <section className="relative bg-gray-900 pt-32 pb-24 md:pt-40 md:pb-32 text-white overflow-hidden"> */}
        <section className="relative bg-gray-900 pt-32 pb-24 md:pt-10 md:pb-28 text-white overflow-hidden">
          {/* Ambient Gradient Background Blobs */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -ml-48 -mb-48 pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/20 rounded-full blur-[150px] pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                {/* <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-bold mb-6 backdrop-blur-md"> */}
                <div className="inline-flex items-center px-4 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-bold mb-4 backdrop-blur-md">
                  <Sparkles className="w-4 h-4 mr-2 text-indigo-400" /> {t('Welcome to the Vault')}
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-[1.1] tracking-tight">
                  Unleash Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">Inner Artist</span>
                </h1>
                <p className="text-lg text-gray-400 mb-10 max-w-xl leading-relaxed font-medium">
                  Discover premium instruments curated by experts. From vintage strings to modern keys, your next masterpiece starts right here.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link 
                    to="/instruments" 
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-lg hover:shadow-indigo-500/25 active:scale-[0.98] flex items-center justify-center"
                  >
                    Explore Gear <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                  <button 
                    onClick={() => navigate('/login')} 
                    className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white px-10 py-4 rounded-2xl font-bold transition-all flex items-center justify-center active:scale-[0.98]"
                  >
                    Artist Login
                  </button>
                </div>
              </div>
              
              <div className="hidden lg:block relative">
                {/* Image wrapper with gradient border effect */}
                <div className="relative p-2 bg-gradient-to-tr from-indigo-500/30 via-purple-500/30 to-cyan-500/30 rounded-[3rem] shadow-2xl backdrop-blur-sm">
                  <img 
                    src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&auto=format&fit=crop&q=80" 
                    className="rounded-[2.5rem] shadow-2xl border border-white/10" 
                    alt="Recording Studio" 
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        {/* <section className="py-12 -mt-16 relative z-20"> */}
        <section className="py-2 -mt-20 relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {categories.map((cat) => (
                <button 
                  key={cat._id}
                  onClick={() => navigate(`/instruments?category=${cat.name}`)}
                  className="group bg-white p-5 md:p-6 rounded-3xl shadow-sm hover:shadow-xl hover:shadow-indigo-100/50 border border-gray-100 flex items-center gap-4 md:gap-5 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-purple-600 group-hover:text-white transition-all duration-300 shadow-sm">
                    <Music className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{cat.productCount || 0} Items</p>
                    <h3 className="text-base md:text-lg font-extrabold text-gray-900 group-hover:text-indigo-600 transition-colors">{cat.name}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-4 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-4 gap-6">
              <div className="max-w-xl">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
                  Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Gear</span>
                </h2>
                <p className="text-gray-500 font-medium">Our latest arrivals from world-class manufacturers.</p>
              </div>
              <Link 
                to="/instruments" 
                className="px-6 py-3 bg-white border border-gray-200 shadow-sm rounded-xl text-gray-900 font-bold hover:border-indigo-300 hover:text-indigo-600 transition-all flex items-center gap-2"
              >
                Browse Full Vault <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 gap-4">
                <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
                <p className="text-indigo-600 font-bold uppercase tracking-widest text-xs">Opening the Vault...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {instruments.map((product) => (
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
                          onClick={() => {
                            addToCart(product);
                            toast.success(`${product.name} added to cart!`);
                          }}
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
                          onClick={() => {
                            addToCart(product);
                            toast.success(`${product.name} added to cart!`);
                          }}
                          className="bg-gray-50 text-indigo-600 p-3 rounded-xl hover:bg-indigo-600 hover:text-white transition-colors active:scale-95 border border-indigo-100"
                        >
                          <ShoppingCart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-6 px-4 bg-white">
          <div className="max-w-7xl mx-auto bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 rounded-[3rem] p-10 md:p-10 relative overflow-hidden text-center text-white shadow-2xl shadow-indigo-200">
            {/* Decorative background patterns */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight tracking-tight">Ready to Play?</h2>
              <p className="text-lg text-indigo-100 mb-4 font-medium">
                Join our artist newsletter and get <span className="text-white font-bold">10% off</span> your first premium purchase from the vault.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="artist@audiovault.com" 
                  className="flex-1 px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-indigo-200 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm transition-all" 
                />
                <button className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-50 hover:shadow-lg hover:-translate-y-0.5 transition-all active:scale-[0.98]">
                  Join Now
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}


























// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { Search, ShoppingCart, Star, ArrowRight, Music, Guitar, Piano, Loader2, Eye } from 'lucide-react'; // Added Eye icon
// import { useTranslation } from 'react-i18next';
// import axios from 'axios';
// import Header from '../components/Header';
// import Footer from '../components/Footer';
// import { useCart } from '../context/CartContext';
// import { toast } from 'react-toastify';

// export default function Home() {
//   const { t } = useTranslation();
//   const { addToCart } = useCart();
//   const navigate = useNavigate();

//   const [instruments, setInstruments] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [prodRes, catRes] = await Promise.all([
//           axios.get('http://localhost:5555/api/products'),
//           axios.get('http://localhost:5555/api/categories')
//         ]);
//         setInstruments(prodRes.data.slice(0, 4));
//         setCategories(catRes.data);
//       } catch (error) {
//         toast.error("Failed to load instruments.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   return (
//     <div className="min-h-screen bg-slate-50/50">
//       <Header />
      
//       <main>
//         {/* ... Hero and Categories sections remain same ... */}
//         {/* Hero Section */}
//         <section className="relative bg-slate-950 py-24 text-white overflow-hidden">
//           <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -mr-48 -mt-48"></div>
//           <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -ml-48 -mb-48"></div>
          
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center lg:text-left">
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//               <div>
//                 <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold mb-6">
//                   <Music className="w-4 h-4 mr-2" /> {t('Welcome to the Vault')}
//                 </div>
//                 <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight">
//                   Unleash Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Inner Artist</span>
//                 </h1>
//                 <p className="text-lg text-slate-400 mb-10 max-w-xl leading-relaxed">
//                   Discover premium instruments curated by experts. From vintage strings to modern keys, your next masterpiece starts here.
//                 </p>
//                 <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
//                   <Link to="/instruments" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-black transition-all shadow-xl shadow-blue-900/20 hover:-translate-y-1 flex items-center justify-center">
//                     Explore Gear <ArrowRight className="ml-2 w-5 h-5" />
//                   </Link>
//                   <button onClick={() => navigate('/login')} className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white px-10 py-5 rounded-2xl font-bold transition-all flex items-center justify-center">
//                     Artist Login
//                   </button>
//                 </div>
//               </div>
//               <div className="hidden lg:block">
//                 <div className="relative p-4 bg-gradient-to-tr from-white/5 to-transparent rounded-[3rem] border border-white/10 shadow-2xl">
//                   <img src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&auto=format&fit=crop&q=80" className="rounded-[2.5rem] shadow-2xl" alt="Studio" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Categories Section - Dynamic from Backend */}
//         <section className="py-16 -mt-12 relative z-20">
//           <div className="max-w-7xl mx-auto px-4">
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//               {categories.map((cat) => (
//                 <button 
//                   key={cat._id}
//                   onClick={() => navigate(`/instruments?category=${cat.name}`)}
//                   className="group bg-white p-6 rounded-[2rem] shadow-xl shadow-slate-200/50 hover:shadow-blue-200/50 border border-slate-100 flex items-center gap-5 transition-all hover:-translate-y-2"
//                 >
//                   <div className="w-14 h-14 bg-slate-950 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-colors">
//                     <Music className="w-6 h-6 text-white" />
//                   </div>
//                   <div className="text-left">
//                     <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{cat.productCount || 0} Items</p>
//                     <h3 className="text-lg font-black text-slate-900 uppercase">{cat.name}</h3>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Featured Products Section */}
//         <section className="py-24 bg-white">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
//               <div className="max-w-xl">
//                 <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight uppercase italic underline decoration-blue-600 decoration-8 underline-offset-8">Featured Gear</h2>
//                 <p className="text-slate-500 font-medium">Our latest arrivals from world-class manufacturers.</p>
//               </div>
//               <Link to="/instruments" className="px-6 py-3 bg-slate-100 rounded-xl text-slate-900 font-bold hover:bg-slate-200 transition-all flex items-center gap-2">
//                 Browse Full Vault <ArrowRight className="w-4 h-4" />
//               </Link>
//             </div>

//             {loading ? (
//               <div className="flex flex-col items-center justify-center py-20 gap-4">
//                 <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
//                 <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Opening the Vault...</p>
//               </div>
//             ) : (
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
//                 {instruments.map((product) => (
//                   <div key={product._id} className="group flex flex-col">
//                     {/* Image Container with Hover Overlay */}
//                     <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-slate-100 border border-slate-100 transition-all group-hover:shadow-2xl group-hover:shadow-blue-100 group-hover:-translate-y-2">
//                       <img
//                         src={`http://localhost:5555${product.image}`}
//                         alt={product.name}
//                         className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                       />
                      
//                       {/* Hover Actions Overlay (Matching Instruments Page) */}
//                       <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
//                         <Link 
//                           to={`/product/${product._id}`}
//                           className="p-4 bg-white text-slate-900 rounded-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-xl"
//                         >
//                           <Eye className="w-5 h-5" />
//                         </Link>
//                         <button 
//                           onClick={() => {
//                             addToCart(product);
//                             toast.success(`${product.name} added to cart!`);
//                           }}
//                           className="p-4 bg-white text-slate-900 rounded-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:scale-110 shadow-xl"
//                         >
//                           <ShoppingCart className="w-5 h-5" />
//                         </button>
//                       </div>

//                       {/* Rating Badge */}
//                       <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl flex items-center shadow-sm">
//                         <Star className="w-3 h-3 text-amber-500 fill-amber-500 mr-1.5" />
//                         <span className="text-[10px] font-black text-slate-900">4.9</span>
//                       </div>
//                     </div>

//                     {/* Product Details */}
//                     <div className="mt-6 px-2 flex flex-col flex-1">
//                       <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2">
//                         {product.category?.name || 'Instrument'}
//                       </span>
//                       <Link to={`/product/${product._id}`}>
//                         <h3 className="text-xl font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-1">
//                           {product.name}
//                         </h3>
//                       </Link>
                      
//                       <div className="mt-4 flex items-center justify-between">
//                         <div className="flex flex-col">
//                            <span className="text-[10px] text-slate-400 font-black uppercase tracking-tighter">Vault Price</span>
//                            <span className="text-2xl font-black text-slate-900">${product.price?.toLocaleString()}</span>
//                         </div>
//                         {/* Quick Cart Action */}
//                         <button 
//                           onClick={() => {
//                             addToCart(product);
//                             toast.success(`${product.name} added to cart!`);
//                           }}
//                           className="bg-slate-950 text-white p-4 rounded-2xl hover:bg-blue-600 transition-all shadow-xl active:scale-95"
//                         >
//                           <ShoppingCart className="w-5 h-5" />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </section>

//         {/* ... Newsletter section remains same ... */}
//         <section className="py-24 px-4">
//           <div className="max-w-7xl mx-auto bg-blue-600 rounded-[4rem] p-12 md:p-24 relative overflow-hidden text-center text-white">
//             <div className="relative z-10 max-w-2xl mx-auto">
//               <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Ready to Play?</h2>
//               <p className="text-lg text-blue-100 mb-12 font-medium opacity-80">
//                 Join our artist newsletter and get 10% off your first premium purchase from the vault.
//               </p>
//               <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
//                 <input type="email" placeholder="artist@audiovault.com" className="flex-1 px-8 py-5 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50" />
//                 <button className="bg-white text-blue-600 px-8 py-5 rounded-2xl font-black hover:bg-blue-50 transition-all">
//                   Join Now
//                 </button>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </div>
//   );
// }