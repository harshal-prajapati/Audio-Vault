import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { 
  Loader2, 
  ShoppingCart, 
  Star, 
  ShieldCheck, 
  Truck, 
  ArrowLeft, 
  CheckCircle2,
  Sparkles,
  MapPin,
  Store,
  RefreshCw,
  Banknote,
  Eye,
  ChevronRight
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deliveryPincode, setDeliveryPincode] = useState('');
  
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProductData = async () => {
      setLoading(true);
      try {
        // Fetch current product
        const res = await axios.get(`http://localhost:5555/api/products/${id}`);
        const currentProduct = res.data;
        setProduct(currentProduct);

        // Fetch all products to populate sidebars
        const allProdsRes = await axios.get('http://localhost:5555/api/products');
        const allProds = allProdsRes.data;

        // Fetch similar products based on category
        if (currentProduct.category) {
          const catId = typeof currentProduct.category === 'object' ? currentProduct.category._id : currentProduct.category;
          
          const similar = allProds
            .filter(p => {
              const pCatId = typeof p.category === 'object' ? p.category?._id : p.category;
              return pCatId === catId && p._id !== currentProduct._id;
            })
            .slice(0, 4);
            
          setSimilarProducts(similar);
        }

        // Fetch Featured Products for the Right Sidebar (Mix up the list a bit)
        const featured = [...allProds]
          .filter(p => p._id !== currentProduct._id)
          .reverse() // Just reversing to show different items from the start
          .slice(0, 4);
        
        setFeaturedProducts(featured);

      } catch (error) {
        toast.error("Instrument not found in the vault");
        navigate('/instruments');
      } finally {
        setLoading(false);
      }
    };
    
    fetchProductData();
    // Scroll to top when ID changes so browsing through featured works nicely
    window.scrollTo(0, 0);
  }, [id, navigate]);

  // Mock function to calculate delivery date
  const getDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 4);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 font-sans">
      <div className="bg-white p-8 rounded-3xl shadow-xl shadow-indigo-100/50 flex flex-col items-center border border-gray-100">
        <Loader2 className="animate-spin w-10 h-10 text-indigo-600 mb-4" />
        <p className="text-indigo-600 font-bold uppercase tracking-widest text-xs">Inspecting Instrument...</p>
      </div>
    </div>
  );

  if (!product) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />

      <main className="flex-grow">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-8">
          
          <div className="flex justify-between">

            {/* Navigation */}
            <div className="flex justify-between items-center mb-8">
              <button 
                onClick={() => navigate(-1)}
                className="group flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-bold uppercase text-[10px] tracking-widest"
              >
                <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-100 group-hover:border-indigo-200 transition-colors">
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                </div>
                Back to Collection
              </button>
            </div>

            {/* Top Banner Offer */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 mb-6 flex items-center justify-center text-sm font-medium text-indigo-800">
              <Sparkles className="w-4 h-4 mr-2 text-indigo-500" />
              Apply vault offers at checkout for maximum savings!
            </div>
          </div>

          {/* Main 3-Column Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            
            {/* 1. Left: Visuals Section (Col span 4) */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-xl shadow-indigo-900/5 group">
                <img 
                  src={`http://localhost:5555${product.image}`} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                  alt={product.name} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                <div className="absolute top-4 left-4">
                   <span className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-sm border border-gray-100/50 text-[10px] font-extrabold uppercase tracking-widest text-indigo-600 flex items-center gap-1.5">
                      <ShieldCheck className="w-3 h-3 text-indigo-400" />
                      Vault Certified
                   </span>
                </div>
              </div>
              
              {/* <div className="grid grid-cols-4 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square rounded-xl bg-white border border-gray-100 overflow-hidden cursor-pointer hover:border-indigo-400 hover:shadow-md transition-all opacity-60 hover:opacity-100">
                    <img src={`http://localhost:5555${product.image}`} className="w-full h-full object-cover" alt={`Angle view ${i}`} />
                  </div>
                ))}
              </div> */}
            </div>

            {/* 2. Middle: Information Section (Col span 5) */}
            {/* Right: Information Section (Col span 7) - Consolidated into ONE unified card */}
            <div className="lg:col-span-5">
              <div className="bg-white p-2 md:p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-indigo-900/5 flex flex-col">
                
                {/* 1. Core Info */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider">
                    {product.category?.name || 'Instrument'}
                  </span>
                  <div className="flex items-center gap-1.5 px-2 py-1 bg-amber-50 border border-amber-100 rounded-md">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span className="text-xs font-extrabold text-amber-700">4.8</span>
                  </div>
                </div>

                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight leading-[1.2]">
                  {product.name}
                </h1>

                <div className="flex items-end gap-3 mb-8">
                  <span className="text-4xl font-extrabold text-gray-900 tracking-tight">
                    ${product.price?.toLocaleString()}
                  </span>
                  <span className="text-gray-400 line-through text-lg font-bold mb-1">
                    ${(product.price * 1.2).toFixed(0)}
                  </span>
                  <span className="text-emerald-600 font-bold text-sm mb-1.5 ml-2">20% Off</span>
                </div>

                {/* <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <button 
                    onClick={() => {
                      addToCart(product);
                      toast.success(`${product.name} added to cart!`);
                    }}
                    disabled={product.stock <= 0}
                    className="flex-1 bg-white border-2 border-indigo-600 text-indigo-600 py-3.5 rounded-xl font-bold transition-all hover:bg-indigo-50 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 text-sm"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button 
                    onClick={() => {
                      addToCart(product);
                      navigate('/cart');
                    }}
                    disabled={product.stock <= 0}
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white py-3.5 rounded-xl font-bold transition-all shadow-md hover:shadow-indigo-500/25 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
                  >
                    Buy Now
                  </button>
                </div> */}

                {/* Section Divider */}
                <hr className="border-gray-100 border-t-2 mb-2" />

                {/* 2. Delivery Details Block */}
                <div className="space-y-5 mb-8">
                  <h3 className="text-lg font-extrabold text-gray-900 mb-2">Delivery details</h3>
                  
                  {/* Location Picker */}
                  {/* <div className="flex items-center justify-between p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-gray-400" />
                      <div>
                        {deliveryPincode ? (
                          <p className="text-sm font-medium text-gray-900">Delivering to <span className="font-bold">{deliveryPincode}</span></p>
                        ) : (
                          <p className="text-sm font-medium text-gray-900">Location not set</p>
                        )}
                      </div>
                    </div>
                    <button className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
                      Change &rsaquo;
                    </button>
                  </div> */}

                  {/* Delivery Date */}
                  <div className="flex items-start gap-4 py-1">
                    <Truck className="w-5 h-5 text-gray-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-gray-900">Delivery by {getDeliveryDate()}</p>
                      {product.stock > 0 ? (
                        <p className="text-xs text-emerald-600 font-medium mt-0.5">In Stock ({product.stock} units)</p>
                      ) : (
                        <p className="text-xs text-rose-500 font-medium mt-0.5">Out of Stock</p>
                      )}
                    </div>
                  </div>

                  {/* Seller Info */}
                  <div className="flex items-start gap-4 py-1">
                    <Store className="w-5 h-5 text-gray-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        Fulfilled by <span className="font-bold text-gray-900">AudioVault Official</span>
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">4.9 ★ • Premium Merchant</p>
                    </div>
                  </div>
                  
                  {/* Service Icons */}
                  <div className="grid grid-cols-3 gap-2 pt-0 mt-2 border-t border-gray-50">
                    <div className="flex flex-col items-center text-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
                        <RefreshCw className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-gray-600 leading-tight">7 Days<br/>Replacement</span>
                    </div>
                    <div className="flex flex-col items-center text-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
                        <Banknote className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-gray-600 leading-tight">Cash on<br/>Delivery</span>
                    </div>
                    <div className="flex flex-col items-center text-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-gray-600 leading-tight">Vault<br/>Assured</span>
                    </div>
                  </div>
                </div>

                {/* Section Divider */}
                <hr className="border-gray-100 border-t-2 mb-4" />

                {/* 3. Product Highlights & Description */}
                <div>
                  <h3 className="text-lg font-extrabold text-gray-900 mb-6">Product Highlights</h3>
                  
                  <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
                    <div>
                      <p className="text-xs text-gray-500 font-medium mb-1">Brand</p>
                      <p className="text-sm font-bold text-gray-900">AudioVault Collection</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium mb-1">Condition</p>
                      <p className="text-sm font-bold text-gray-900">Brand New / Inspected</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium mb-1">Model Name</p>
                      <p className="text-sm font-bold text-gray-900 truncate pr-2">{product.name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium mb-1">Category</p>
                      <p className="text-sm font-bold text-gray-900">{product.category?.name || 'General Gear'}</p>
                    </div>
                  </div>

                  {/* Embedded Curator's Note */}
                  <div className="relative overflow-hidden group bg-gray-50 p-1 rounded-2xl border border-gray-100">
                    <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 rounded-l-2xl"></div>
                    <div className="pl-3">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-500 mb-2">
                        Curator's Description
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed font-medium">
                        {product.description || "A masterfully crafted piece for serious artists. Features premium build quality, exceptional tonal response, and rigorous quality control. Contact our specialists for full technical specifications."}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 mt-3 mb-0">
                  <button 
                    onClick={() => {
                      addToCart(product);
                      toast.success(`${product.name} added to cart!`);
                    }}
                    disabled={product.stock <= 0}
                    className="flex-1 bg-white border-2 border-indigo-600 text-indigo-600 py-3.5 rounded-xl font-bold transition-all hover:bg-indigo-50 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 text-sm"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                  <button 
                    onClick={() => {
                      addToCart(product);
                      navigate('/cart');
                    }}
                    disabled={product.stock <= 0}
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white py-3.5 rounded-xl font-bold transition-all shadow-md hover:shadow-indigo-500/25 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
                  >
                    Buy Now
                  </button>
                </div>

              </div>
            </div>

            {/* 3. Right: Featured Sidebar (Col span 3) */}
            <div className="lg:col-span-3 space-y-6 lg:sticky lg:top-24">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-extrabold text-gray-900 mb-5 flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                  Featured Instruments
                </h3>
                
                <div className="space-y-4">
                  {featuredProducts.map(fp => (
                    <Link 
                      key={fp._id} 
                      to={`/product/${fp._id}`} 
                      className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-indigo-50 transition-colors border border-transparent hover:border-indigo-100"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-200 shadow-sm">
                        <img 
                          src={`http://localhost:5555${fp.image}`} 
                          alt={fp.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">
                          {fp.name}
                        </h4>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-gray-500 font-extrabold">${fp.price?.toLocaleString()}</p>
                          <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-indigo-500 transition-colors" />
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link 
                  to="/instruments" 
                  className="mt-6 w-full flex items-center justify-center p-3 text-sm font-bold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors"
                >
                  View All Collection
                </Link>
              </div>

              {/* Trust Card Sidebar */}
              <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-3xl text-white shadow-xl shadow-indigo-200">
                <h4 className="font-extrabold mb-2">Need Expert Advice?</h4>
                <p className="text-indigo-100 text-xs leading-relaxed mb-4">
                  Our master luthiers and studio pros are available 24/7 to help you find your exact sound.
                </p>
                <Link to="/contact" className="inline-block px-5 py-2.5 bg-white text-indigo-600 text-xs font-bold rounded-lg hover:shadow-lg transition-shadow">
                  Contact Support
                </Link>
              </div>
            </div>

          </div>

          {/* Bottom: Similar Products Section (Full Width) */}
          {/* {similarProducts.length > 0 && (
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                  Similar <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Instruments</span>
                </h2>
                <Link to={`/instruments?category=${product.category?.name || 'All'}`} className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
                  View Category &rsaquo;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {similarProducts.map((simProduct) => (
                  <div key={simProduct._id} className="group flex flex-col bg-white rounded-3xl p-3 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300">
                    <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-gray-50">
                      <img
                        src={`http://localhost:5555${simProduct.image}`}
                        alt={simProduct.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gray-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                        <Link 
                          to={`/product/${simProduct._id}`}
                          className="p-3 bg-white text-gray-900 rounded-xl hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 shadow-lg"
                        >
                          <Eye className="w-5 h-5" />
                        </Link>
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            addToCart(simProduct);
                            toast.success(`${simProduct.name} added to cart!`);
                          }}
                          className="p-3 bg-white text-gray-900 rounded-xl hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 shadow-lg"
                        >
                          <ShoppingCart className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-4 px-2 pb-2 flex flex-col flex-1">
                      <Link to={`/product/${simProduct._id}`}>
                        <h3 className="text-base font-bold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-1">
                          {simProduct.name}
                        </h3>
                      </Link>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-lg font-extrabold text-gray-900">${simProduct.price?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )} */}
          {similarProducts.length > 0 && (
            <div className="pt-10 border-t border-gray-200">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                  Similar <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Instruments</span>
                </h2>
                <Link to={`/instruments?category=${product.category?.name || 'All'}`} className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
                  View Category &rsaquo;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {similarProducts.map((simProduct) => (
                  <div key={simProduct._id} className="group flex flex-col bg-white rounded-[2rem] p-3 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 hover:-translate-y-1">
                    
                    {/* Image Container */}
                    <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-gray-50">
                      <img
                        src={`http://localhost:5555${simProduct.image}`}
                        alt={simProduct.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      
                      {/* Hover Actions Overlay */}
                      <div className="absolute inset-0 bg-gray-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
                        <Link 
                          to={`/product/${simProduct._id}`}
                          className="p-3.5 bg-white text-gray-900 rounded-xl hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 shadow-lg"
                        >
                          <Eye className="w-5 h-5" />
                        </Link>
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            addToCart(simProduct);
                            toast.success(`${simProduct.name} added to cart!`);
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
                        {simProduct.category?.name || 'Instrument'}
                      </span>
                      <Link to={`/product/${simProduct._id}`}>
                        <h3 className="text-lg font-bold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-1">
                          {simProduct.name}
                        </h3>
                      </Link>
                      
                      <div className="mt-4 pt-4 border-t border-gray-100 flex items-end justify-between">
                        <div className="flex flex-col">
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Vault Price</span>
                          <span className="text-xl font-extrabold text-gray-900">${simProduct.price?.toLocaleString()}</span>
                        </div>
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            addToCart(simProduct);
                            toast.success(`${simProduct.name} added to cart!`);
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
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}


































// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate, Link } from 'react-router-dom';
// import axios from 'axios';
// import { 
//   Loader2, 
//   ShoppingCart, 
//   Star, 
//   ShieldCheck, 
//   Truck, 
//   ArrowLeft, 
//   CheckCircle2,
//   Sparkles,
//   MapPin,
//   Store,
//   RefreshCw,
//   Banknote,
//   Eye,
//   ChevronRight
// } from 'lucide-react';
// import { toast } from 'react-toastify';
// import { useCart } from '../context/CartContext';
// import Header from '../components/Header';
// import Footer from '../components/Footer';

// export default function ProductDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();
  
//   const [product, setProduct] = useState(null);
//   const [similarProducts, setSimilarProducts] = useState([]);
//   const [featuredProducts, setFeaturedProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [deliveryPincode, setDeliveryPincode] = useState('');
  
//   const { addToCart } = useCart();

//   useEffect(() => {
//     const fetchProductData = async () => {
//       setLoading(true);
//       try {
//         // Fetch current product
//         const res = await axios.get(`http://localhost:5555/api/products/${id}`);
//         const currentProduct = res.data;
//         setProduct(currentProduct);

//         // Fetch all products to populate sidebars
//         const allProdsRes = await axios.get('http://localhost:5555/api/products');
//         const allProds = allProdsRes.data;

//         // Fetch similar products based on category
//         if (currentProduct.category) {
//           const catId = typeof currentProduct.category === 'object' ? currentProduct.category._id : currentProduct.category;
          
//           const similar = allProds
//             .filter(p => {
//               const pCatId = typeof p.category === 'object' ? p.category?._id : p.category;
//               return pCatId === catId && p._id !== currentProduct._id;
//             })
//             .slice(0, 4);
            
//           setSimilarProducts(similar);
//         }

//         // Fetch Featured Products for the Right Sidebar (Mix up the list a bit)
//         const featured = [...allProds]
//           .filter(p => p._id !== currentProduct._id)
//           .reverse() // Just reversing to show different items from the start
//           .slice(0, 4);
        
//         setFeaturedProducts(featured);

//       } catch (error) {
//         toast.error("Instrument not found in the vault");
//         navigate('/instruments');
//       } finally {
//         setLoading(false);
//       }
//     };
    
//     fetchProductData();
//     // Scroll to top when ID changes so browsing through featured works nicely
//     window.scrollTo(0, 0);
//   }, [id, navigate]);

//   // Mock function to calculate delivery date
//   const getDeliveryDate = () => {
//     const date = new Date();
//     date.setDate(date.getDate() + 4);
//     return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
//   };

//   if (loading) return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 font-sans">
//       <div className="bg-white p-8 rounded-3xl shadow-xl shadow-indigo-100/50 flex flex-col items-center border border-gray-100">
//         <Loader2 className="animate-spin w-10 h-10 text-indigo-600 mb-4" />
//         <p className="text-indigo-600 font-bold uppercase tracking-widest text-xs">Inspecting Instrument...</p>
//       </div>
//     </div>
//   );

//   if (!product) return null;

//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
//       <Header />

//       <main className="flex-grow">
//         <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-8">
          
//           <div className="flex justify-between">

//             {/* Navigation */}
//             <div className="flex justify-between items-center mb-8">
//               <button 
//                 onClick={() => navigate(-1)}
//                 className="group flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors font-bold uppercase text-[10px] tracking-widest"
//               >
//                 <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-100 group-hover:border-indigo-200 transition-colors">
//                   <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
//                 </div>
//                 Back to Collection
//               </button>
//             </div>

//             {/* Top Banner Offer */}
//             <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 mb-6 flex items-center justify-center text-sm font-medium text-indigo-800">
//               <Sparkles className="w-4 h-4 mr-2 text-indigo-500" />
//               Apply vault offers at checkout for maximum savings!
//             </div>
//           </div>

//           {/* Main 3-Column Grid Layout */}
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
            
//             {/* 1. Left: Visuals Section (Col span 4) */}
//             <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
//               <div className="relative aspect-square rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-xl shadow-indigo-900/5 group">
//                 <img 
//                   src={`http://localhost:5555${product.image}`} 
//                   className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
//                   alt={product.name} 
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
//                 <div className="absolute top-4 left-4">
//                    <span className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-sm border border-gray-100/50 text-[10px] font-extrabold uppercase tracking-widest text-indigo-600 flex items-center gap-1.5">
//                       <ShieldCheck className="w-3 h-3 text-indigo-400" />
//                       Vault Certified
//                    </span>
//                 </div>
//               </div>
              
//               {/* <div className="grid grid-cols-4 gap-3">
//                 {[1, 2, 3, 4].map((i) => (
//                   <div key={i} className="aspect-square rounded-xl bg-white border border-gray-100 overflow-hidden cursor-pointer hover:border-indigo-400 hover:shadow-md transition-all opacity-60 hover:opacity-100">
//                     <img src={`http://localhost:5555${product.image}`} className="w-full h-full object-cover" alt={`Angle view ${i}`} />
//                   </div>
//                 ))}
//               </div> */}
//             </div>

//             {/* 2. Middle: Information Section (Col span 5) */}
//             <div className="lg:col-span-5 flex flex-col gap-6">
              
//               {/* Core Info */}
//               <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
//                 <div className="flex items-center gap-3 mb-4">
//                   <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-3 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider">
//                     {product.category?.name || 'Instrument'}
//                   </span>
//                   <div className="flex items-center gap-1.5 px-2 py-1 bg-amber-50 border border-amber-100 rounded-md">
//                     <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
//                     <span className="text-xs font-extrabold text-amber-700">4.8</span>
//                   </div>
//                 </div>

//                 <h1 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight leading-[1.2]">
//                   {product.name}
//                 </h1>

//                 <div className="flex items-end gap-3 mb-6">
//                   <span className="text-4xl font-extrabold text-gray-900 tracking-tight">
//                     ${product.price?.toLocaleString()}
//                   </span>
//                   <span className="text-gray-400 line-through text-lg font-bold mb-1">
//                     ${(product.price * 1.2).toFixed(0)}
//                   </span>
//                   <span className="text-emerald-600 font-bold text-sm mb-1.5 ml-2">20% Off</span>
//                 </div>

//                 <div className="flex flex-col sm:flex-row gap-3">
//                   <button 
//                     onClick={() => {
//                       addToCart(product);
//                       toast.success(`${product.name} added to cart!`);
//                     }}
//                     disabled={product.stock <= 0}
//                     className="flex-1 bg-white border-2 border-indigo-600 text-indigo-600 py-3.5 rounded-xl font-bold transition-all hover:bg-indigo-50 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 text-sm"
//                   >
//                     <ShoppingCart className="w-5 h-5" />
//                     Add to Cart
//                   </button>
//                   <button 
//                     onClick={() => {
//                       addToCart(product);
//                       navigate('/cart');
//                     }}
//                     disabled={product.stock <= 0}
//                     className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white py-3.5 rounded-xl font-bold transition-all shadow-md hover:shadow-indigo-500/25 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
//                   >
//                     Buy Now
//                   </button>
//                 </div>
//               </div>

//               {/* Delivery Details Block */}
//               <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
//                 <h3 className="text-lg font-extrabold text-gray-900 mb-2">Delivery details</h3>
                
//                 {/* Location Picker */}
//                 {/* <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
//                   <div className="flex items-center gap-3">
//                     <MapPin className="w-5 h-5 text-gray-400" />
//                     <div>
//                       {deliveryPincode ? (
//                         <p className="text-sm font-medium text-gray-900">Delivering to <span className="font-bold">{deliveryPincode}</span></p>
//                       ) : (
//                         <p className="text-sm font-medium text-gray-900">Location not set</p>
//                       )}
//                     </div>
//                   </div>
//                   <button className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
//                     Change &rsaquo;
//                   </button>
//                 </div> */}

//                 {/* Delivery Date */}
//                 <div className="flex items-start gap-4 py-2 border-b border-gray-50">
//                   <Truck className="w-5 h-5 text-gray-600 mt-0.5 shrink-0" />
//                   <div>
//                     <p className="text-sm font-bold text-gray-900">Delivery by {getDeliveryDate()}</p>
//                     {product.stock > 0 ? (
//                       <p className="text-xs text-emerald-600 font-medium mt-0.5">In Stock ({product.stock} units)</p>
//                     ) : (
//                       <p className="text-xs text-rose-500 font-medium mt-0.5">Out of Stock</p>
//                     )}
//                   </div>
//                 </div>

//                 {/* Seller Info */}
//                 <div className="flex items-start gap-4 py-2">
//                   <Store className="w-5 h-5 text-gray-600 mt-0.5 shrink-0" />
//                   <div>
//                     {/* <p className="text-sm font-medium text-gray-600"> */}
//                     <p className="text-md font-medium text-gray-600">
//                       Fulfilled by <span className="font-bold text-gray-900">AudioVault Official</span>
//                     </p>
//                     <p className="text-md text-gray-400 mt-0.5">4.9 ★ • Premium Merchant</p>
//                     {/* <p className="text-xs text-gray-400 mt-0.5">4.9 ★ • Premium Merchant</p> */}
//                   </div>
//                 </div>
                
//                 {/* Service Icons */}
//                 <div className="grid grid-cols-3 gap-2 pt-4 mt-2 border-t border-gray-100">
//                   <div className="flex flex-col items-center text-center gap-2">
//                     <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
//                       <RefreshCw className="w-4 h-4" />
//                     </div>
//                     <span className="text-[10px] font-bold text-gray-600 leading-tight">7 Days<br/>Replacement</span>
//                   </div>
//                   <div className="flex flex-col items-center text-center gap-2">
//                     <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
//                       <Banknote className="w-4 h-4" />
//                     </div>
//                     <span className="text-[10px] font-bold text-gray-600 leading-tight">Cash on<br/>Delivery</span>
//                   </div>
//                   <div className="flex flex-col items-center text-center gap-2">
//                     <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
//                       <ShieldCheck className="w-4 h-4" />
//                     </div>
//                     <span className="text-[10px] font-bold text-gray-600 leading-tight">Vault<br/>Assured</span>
//                   </div>
//                 </div>
//               </div>

//               {/* Product Highlights & Description */}
//               <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
//                 <h3 className="text-lg font-extrabold text-gray-900 mb-6">Product Highlights</h3>
                
//                 <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
//                   <div>
//                     <p className="text-xs text-gray-500 font-medium mb-1">Brand</p>
//                     <p className="text-sm font-bold text-gray-900">AudioVault Collection</p>
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-500 font-medium mb-1">Condition</p>
//                     <p className="text-sm font-bold text-gray-900">Brand New / Inspected</p>
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-500 font-medium mb-1">Model Name</p>
//                     <p className="text-sm font-bold text-gray-900 truncate pr-2">{product.name}</p>
//                   </div>
//                   <div>
//                     <p className="text-xs text-gray-500 font-medium mb-1">Category</p>
//                     <p className="text-sm font-bold text-gray-900">{product.category?.name || 'General Gear'}</p>
//                   </div>
//                 </div>

//                 <div className="relative overflow-hidden group">
//                   <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 rounded-full"></div>
//                   <div className="pl-5">
//                     <h3 className="text-xs font-extrabold uppercase tracking-wider text-indigo-500 mb-2">
//                       Curator's Description
//                     </h3>
//                     <p className="text-gray-600 text-sm leading-relaxed font-medium">
//                       {product.description || "A masterfully crafted piece for serious artists. Features premium build quality, exceptional tonal response, and rigorous quality control. Contact our specialists for full technical specifications."}
//                     </p>
//                   </div>
//                 </div>
//               </div>

//             </div>

//             {/* 3. Right: Featured Sidebar (Col span 3) */}
//             <div className="lg:col-span-3 space-y-6 lg:sticky lg:top-24">
//               <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
//                 <h3 className="text-lg font-extrabold text-gray-900 mb-5 flex items-center gap-2">
//                   <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
//                   Featured Gear
//                 </h3>
                
//                 <div className="space-y-4">
//                   {featuredProducts.map(fp => (
//                     <Link 
//                       key={fp._id} 
//                       to={`/product/${fp._id}`} 
//                       className="group flex items-center gap-4 p-3 rounded-2xl hover:bg-indigo-50 transition-colors border border-transparent hover:border-indigo-100"
//                     >
//                       <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-200 shadow-sm">
//                         <img 
//                           src={`http://localhost:5555${fp.image}`} 
//                           alt={fp.name} 
//                           className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
//                         />
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <h4 className="text-sm font-bold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">
//                           {fp.name}
//                         </h4>
//                         <div className="flex items-center justify-between mt-1">
//                           <p className="text-xs text-gray-500 font-extrabold">${fp.price?.toLocaleString()}</p>
//                           <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-indigo-500 transition-colors" />
//                         </div>
//                       </div>
//                     </Link>
//                   ))}
//                 </div>

//                 <Link 
//                   to="/instruments" 
//                   className="mt-6 w-full flex items-center justify-center p-3 text-sm font-bold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors"
//                 >
//                   View All Collection
//                 </Link>
//               </div>

//               {/* Trust Card Sidebar */}
//               <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-3xl text-white shadow-xl shadow-indigo-200">
//                 <h4 className="font-extrabold mb-2">Need Expert Advice?</h4>
//                 <p className="text-indigo-100 text-xs leading-relaxed mb-4">
//                   Our master luthiers and studio pros are available 24/7 to help you find your exact sound.
//                 </p>
//                 <Link to="/contact" className="inline-block px-5 py-2.5 bg-white text-indigo-600 text-xs font-bold rounded-lg hover:shadow-lg transition-shadow">
//                   Contact Support
//                 </Link>
//               </div>
//             </div>

//           </div>

//           {/* Bottom: Similar Products Section (Full Width) */}
//           {/* {similarProducts.length > 0 && (
//             <div className="pt-6 border-t border-gray-200">
//               <div className="flex items-center justify-between mb-2">
//                 <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
//                   Similar <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Instruments</span>
//                 </h2>
//                 <Link to={`/instruments?category=${product.category?.name || 'All'}`} className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
//                   View Category &rsaquo;
//                 </Link>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//                 {similarProducts.map((simProduct) => (
//                   <div key={simProduct._id} className="group flex flex-col bg-white rounded-3xl p-3 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300">
//                     <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-gray-50">
//                       <img
//                         src={`http://localhost:5555${simProduct.image}`}
//                         alt={simProduct.name}
//                         className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                       />
//                       <div className="absolute inset-0 bg-gray-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
//                         <Link 
//                           to={`/product/${simProduct._id}`}
//                           className="p-3 bg-white text-gray-900 rounded-xl hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 shadow-lg"
//                         >
//                           <Eye className="w-5 h-5" />
//                         </Link>
//                         <button 
//                           onClick={(e) => {
//                             e.preventDefault();
//                             addToCart(simProduct);
//                             toast.success(`${simProduct.name} added to cart!`);
//                           }}
//                           className="p-3 bg-white text-gray-900 rounded-xl hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 shadow-lg"
//                         >
//                           <ShoppingCart className="w-5 h-5" />
//                         </button>
//                       </div>
//                     </div>
//                     <div className="mt-4 px-2 pb-2 flex flex-col flex-1">
//                       <Link to={`/product/${simProduct._id}`}>
//                         <h3 className="text-base font-bold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-1">
//                           {simProduct.name}
//                         </h3>
//                       </Link>
//                       <div className="mt-2 flex items-center justify-between">
//                         <span className="text-lg font-extrabold text-gray-900">${simProduct.price?.toLocaleString()}</span>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )} */}
//           {similarProducts.length > 0 && (
//             <div className="pt-10 border-t border-gray-200">
//               <div className="flex items-center justify-between mb-8">
//                 <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
//                   Similar <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Instruments</span>
//                 </h2>
//                 <Link to={`/instruments?category=${product.category?.name || 'All'}`} className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
//                   View Category &rsaquo;
//                 </Link>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//                 {similarProducts.map((simProduct) => (
//                   <div key={simProduct._id} className="group flex flex-col bg-white rounded-[2rem] p-3 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 hover:-translate-y-1">
                    
//                     {/* Image Container */}
//                     <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-gray-50">
//                       <img
//                         src={`http://localhost:5555${simProduct.image}`}
//                         alt={simProduct.name}
//                         className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                       />
                      
//                       {/* Hover Actions Overlay */}
//                       <div className="absolute inset-0 bg-gray-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
//                         <Link 
//                           to={`/product/${simProduct._id}`}
//                           className="p-3.5 bg-white text-gray-900 rounded-xl hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 shadow-lg"
//                         >
//                           <Eye className="w-5 h-5" />
//                         </Link>
//                         <button 
//                           onClick={(e) => {
//                             e.preventDefault();
//                             addToCart(simProduct);
//                             toast.success(`${simProduct.name} added to cart!`);
//                           }}
//                           className="p-3.5 bg-white text-gray-900 rounded-xl hover:bg-indigo-600 hover:text-white transition-all transform hover:scale-105 shadow-lg"
//                         >
//                           <ShoppingCart className="w-5 h-5" />
//                         </button>
//                       </div>

//                       {/* Rating Badge */}
//                       <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-2.5 py-1.5 rounded-lg flex items-center shadow-sm border border-gray-100/50">
//                         <Star className="w-3 h-3 text-amber-500 fill-amber-500 mr-1.5" />
//                         <span className="text-[10px] font-extrabold text-gray-900">4.9</span>
//                       </div>
//                     </div>

//                     {/* Product Details */}
//                     <div className="mt-5 px-3 pb-3 flex flex-col flex-1">
//                       <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider mb-1.5">
//                         {simProduct.category?.name || 'Instrument'}
//                       </span>
//                       <Link to={`/product/${simProduct._id}`}>
//                         <h3 className="text-lg font-bold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-1">
//                           {simProduct.name}
//                         </h3>
//                       </Link>
                      
//                       <div className="mt-4 pt-4 border-t border-gray-100 flex items-end justify-between">
//                         <div className="flex flex-col">
//                           <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Vault Price</span>
//                           <span className="text-xl font-extrabold text-gray-900">${simProduct.price?.toLocaleString()}</span>
//                         </div>
//                         <button 
//                           onClick={(e) => {
//                             e.preventDefault();
//                             addToCart(simProduct);
//                             toast.success(`${simProduct.name} added to cart!`);
//                           }}
//                           className="bg-gray-50 text-indigo-600 p-3 rounded-xl hover:bg-indigo-600 hover:text-white transition-colors active:scale-95 border border-indigo-100"
//                         >
//                           <ShoppingCart className="w-4 h-4" />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// }