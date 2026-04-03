import React, { useState } from 'react';
import { Trash2, ShoppingBag, CreditCard, Truck, CheckCircle, Loader2, Sparkles, Receipt } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

export default function Cart() {
  const { cartItems, updateQty, removeItem, clearCart } = useCart();
  const navigate = useNavigate();
  
  // State Management
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [shippingData, setShippingData] = useState({ 
    fullName: '', 
    phone: '', 
    address: '', 
    city: '', 
    zip: '' 
  });

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  const handleInputChange = (e) => {
    setShippingData({ ...shippingData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    
    // 1. Authenticate User
    const userData = localStorage.getItem('user');
    if (!userData) {
      toast.error("Please login to complete your purchase");
      return navigate('/login');
    }

    const user = JSON.parse(userData);
    const userId = user._id || user.id || (user.user ? user.user._id : null);

    if (!userId) {
      toast.error("User session invalid. Please log out and back in.");
      return;
    }

    // 2. Prepare Payload
    const orderPayload = {
      user: userId,
      orderItems: cartItems.map(item => ({
        product: item._id,
        quantity: item.qty,
        price: item.price
      })),
      shippingAddress: shippingData,
      totalPrice: total
    };

    setIsSubmitting(true);

    try {
      // 3. API Call
      await axios.post('http://localhost:5555/api/orders', orderPayload);
      
      toast.success("Order Secured!");
      setOrderComplete(true);
      
      // 4. Cleanup
      clearCart(); 
    } catch (error) {
      toast.error(error.response?.data?.message || "Order processing failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  // SUCCESS SCREEN
  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans">
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl shadow-indigo-900/5 text-center max-w-lg w-full border border-gray-100 flex flex-col items-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500"></div>
          
          <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mb-8 shadow-inner">
            <CheckCircle className="w-12 h-12 text-emerald-500 animate-pulse" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">Vault Order Secured</h1>
          <p className="text-gray-500 mb-10 font-medium leading-relaxed">
            Your instruments are being expertly tuned, polished, and prepared for shipping.
          </p>
          <Link 
            to="/" 
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-lg hover:shadow-indigo-500/25 active:scale-[0.98]"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      <Header />
      <main className="flex-1 py-12 md:py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
          
          {/* Progress Tracker */}
          <div className="flex items-center justify-center gap-4 md:gap-8 mb-12 md:mb-4">
            <div className={`flex items-center gap-3 font-bold uppercase text-xs tracking-wider transition-colors ${!isCheckingOut ? 'text-indigo-600' : 'text-gray-400'}`}>
              <span className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all shadow-sm ${!isCheckingOut ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-white'}`}>01</span>
              <span className="hidden sm:block">Cart</span>
            </div>
            <div className={`h-[2px] w-12 md:w-20 rounded-full transition-colors ${isCheckingOut ? 'bg-indigo-500' : 'bg-gray-200'}`} />
            <div className={`flex items-center gap-3 font-bold uppercase text-xs tracking-wider transition-colors ${isCheckingOut ? 'text-indigo-600' : 'text-gray-400'}`}>
              <span className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all shadow-sm ${isCheckingOut ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-white'}`}>02</span>
              <span className="hidden sm:block">Checkout</span>
            </div>
          </div>

          {!isCheckingOut ? (
            /* --- CART VIEW --- */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              
              <div className="lg:col-span-8 space-y-6">
                {cartItems.length > 0 ? (
                  cartItems.map((item) => (
                    <div key={item._id} className="group bg-white p-5 md:p-6 rounded-[2rem] border border-gray-100 flex flex-col sm:flex-row gap-6 items-center hover:shadow-xl hover:shadow-indigo-50/50 transition-all duration-300">
                      
                      <div className="w-full sm:w-32 h-40 sm:h-32 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                        {item.image ? (
                          <img src={`http://localhost:5555${item.image}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={item.name} />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center"><ShoppingBag className="w-8 h-8 text-gray-300" /></div>
                        )}
                      </div>
                      
                      <div className="flex-1 text-center sm:text-left">
                        <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider">{item.category?.name || 'Instrument'}</span>
                        <h3 className="font-extrabold text-xl text-gray-900 mt-1">{item.name}</h3>
                        <p className="text-gray-900 font-extrabold text-2xl mt-2">${item.price.toLocaleString()}</p>
                      </div>
                      
                      <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto justify-between sm:justify-start">
                        <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200">
                          <button onClick={() => updateQty(item._id, item.qty - 1)} className="w-10 h-10 flex justify-center items-center font-bold text-gray-600 hover:text-indigo-600 hover:bg-white rounded-lg transition-colors">-</button>
                          <span className="px-2 font-extrabold text-gray-900 w-10 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item._id, item.qty + 1)} className="w-10 h-10 flex justify-center items-center font-bold text-gray-600 hover:text-indigo-600 hover:bg-white rounded-lg transition-colors">+</button>
                        </div>
                        <button onClick={() => removeItem(item._id)} className="text-gray-400 hover:text-rose-600 transition-colors p-3 bg-gray-50 hover:bg-rose-50 rounded-xl">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="bg-white p-20 rounded-[3rem] text-center border-2 border-dashed border-gray-200 shadow-sm">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <ShoppingBag className="w-8 h-8 text-gray-300" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight mb-2">Your Vault is Empty</h3>
                    <p className="text-gray-500 font-medium mb-6">Add some premium instruments to get started.</p>
                    <Link to="/instruments" className="inline-flex px-8 py-3 bg-indigo-50 text-indigo-600 rounded-xl font-bold hover:bg-indigo-100 transition-colors">
                      Browse Collection
                    </Link>
                  </div>
                )}
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-4">
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-indigo-900/5 sticky top-8">
                  <h2 className="text-xl font-extrabold text-gray-900 mb-8 tracking-tight flex items-center gap-2">
                    <Receipt className="w-5 h-5 text-indigo-500" /> Order Summary
                  </h2>
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-gray-500 font-bold text-sm">
                      <span>Subtotal</span> <span className="text-gray-900">${subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-gray-500 font-bold text-sm">
                      <span>V.A.T (5%)</span> <span className="text-gray-900">${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-gray-100 pt-6 mt-6 flex justify-between items-end">
                      <span className="text-gray-500 font-bold">Total</span> 
                      <span className="text-3xl font-extrabold text-gray-900">${total.toLocaleString()}</span>
                    </div>
                  </div>
                  <button 
                    disabled={cartItems.length === 0}
                    onClick={() => setIsCheckingOut(true)}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 disabled:opacity-50 disabled:pointer-events-none text-white py-4 rounded-2xl font-bold hover:shadow-lg hover:shadow-indigo-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout
                  </button>
                  <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold text-gray-400">
                    <Sparkles className="w-4 h-4 text-amber-400" /> Secure encrypted checkout
                  </div>
                </div>
              </div>

            </div>
          ) : (
            /* --- CHECKOUT VIEW --- */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              <form onSubmit={handlePlaceOrder} className="lg:col-span-8 space-y-8">
                
                {/* Shipping Form */}
                <div className="bg-white p-4 md:px-8 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500"></div>
                  <h3 className="text-xl font-extrabold mb-3 flex items-center gap-3 tracking-tight text-gray-900">
                    <div className="p-2 bg-indigo-50 rounded-lg"><Truck className="w-5 h-5 text-indigo-600" /></div>
                    Shipping Details
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <input required name="fullName" value={shippingData.fullName} onChange={handleInputChange} placeholder="Full Legal Name" className="w-full p-4 bg-gray-50 text-gray-900 font-medium placeholder:text-gray-400 rounded-xl border border-gray-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all" />
                    </div>
                    <div>
                      <input required name="phone" value={shippingData.phone} onChange={handleInputChange} placeholder="Contact Number" className="w-full p-4 bg-gray-50 text-gray-900 font-medium placeholder:text-gray-400 rounded-xl border border-gray-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all" />
                    </div>
                    <div className="md:col-span-2">
                      <input required name="address" value={shippingData.address} onChange={handleInputChange} placeholder="Street Address" className="w-full p-4 bg-gray-50 text-gray-900 font-medium placeholder:text-gray-400 rounded-xl border border-gray-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all" />
                    </div>
                    <div>
                      <input required name="city" value={shippingData.city} onChange={handleInputChange} placeholder="City" className="w-full p-4 bg-gray-50 text-gray-900 font-medium placeholder:text-gray-400 rounded-xl border border-gray-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all" />
                    </div>
                    <div>
                      <input required name="zip" value={shippingData.zip} onChange={handleInputChange} placeholder="Postal Code" className="w-full p-4 bg-gray-50 text-gray-900 font-medium placeholder:text-gray-400 rounded-xl border border-gray-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all" />
                    </div>
                  </div>
                </div>

                {/* Payment Form */}
                <div className="bg-white p-3 md:px-10 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-purple-500"></div>
                  <h3 className="text-xl font-extrabold mb-2 flex items-center gap-3 tracking-tight text-gray-900">
                    <div className="p-2 bg-purple-50 rounded-lg"><CreditCard className="w-5 h-5 text-purple-600" /></div>
                    Payment Method
                  </h3>
                  <div className="p-5 border-2 border-indigo-500 bg-indigo-50/50 rounded-2xl flex items-center gap-4 cursor-pointer">
                    <input type="radio" defaultChecked className="w-5 h-5 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
                    <span className="font-extrabold text-indigo-900 text-sm">Pay on Delivery (Cash/Card)</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col-reverse sm:flex-row gap-4 pt-0">
                  <button type="button" onClick={() => setIsCheckingOut(false)} className="px-8 py-4 bg-white border border-gray-200 rounded-2xl font-bold text-gray-500 hover:text-indigo-600 hover:border-indigo-200 transition-colors active:scale-[0.98]">
                    Back to Cart
                  </button>
                  <button type="submit" disabled={isSubmitting} className="flex-1 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 disabled:opacity-70 disabled:pointer-events-none text-white rounded-2xl font-bold hover:shadow-lg hover:shadow-indigo-500/25 transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                    {isSubmitting ? <Loader2 className="animate-spin w-5 h-5" /> : `Commit Order • $${total.toLocaleString()}`}
                  </button>
                </div>
              </form>

              {/* Order Manifest Sidebar (Dark Premium Card) */}
              <div className="lg:col-span-4">
                <div className="bg-gray-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-900/20 sticky top-8 relative overflow-hidden">
                  {/* Subtle decorative background gradient */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/20 rounded-full blur-[60px] pointer-events-none -mr-10 -mt-10"></div>
                  
                  <h3 className="text-lg font-extrabold mb-6 tracking-wide border-b border-white/10 pb-4 relative z-10">Order Manifest</h3>
                  
                  <div className="space-y-5 mb-8 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar relative z-10">
                    {cartItems.map(item => (
                      <div key={item._id} className="flex gap-4 items-center">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-white/5 shrink-0 border border-white/10">
                          {item.image && <img src={`http://localhost:5555${item.image}`} className="w-full h-full object-cover" alt={item.name} />}
                        </div>
                        <div className="flex-1 min-w-0">
                           <p className="text-sm font-bold truncate text-white">{item.name}</p>
                           <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Qty: {item.qty}</p>
                        </div>
                        <p className="text-sm font-extrabold text-indigo-300">${(item.price * item.qty).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="space-y-4 pt-6 border-t border-white/10 relative z-10">
                    <div className="flex justify-between items-end">
                      <span className="text-sm font-bold text-gray-400">Total</span>
                      <span className="text-3xl font-extrabold text-white">${total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}






































// import React, { useState } from 'react';
// import { Trash2, ArrowLeft, ShoppingBag, CreditCard, Truck, CheckCircle, ShieldCheck, Loader2 } from 'lucide-react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import Header from '../components/Header';
// import Footer from '../components/Footer';
// import { useCart } from '../context/CartContext';
// import { toast } from 'react-toastify';

// export default function Cart() {
//   const { cartItems, updateQty, removeItem, clearCart } = useCart();
//   const navigate = useNavigate();
  
//   // State Management
//   const [isCheckingOut, setIsCheckingOut] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [orderComplete, setOrderComplete] = useState(false);
//   const [shippingData, setShippingData] = useState({ 
//     fullName: '', 
//     phone: '', 
//     address: '', 
//     city: '', 
//     zip: '' 
//   });

//   // Calculations
//   const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
//   const tax = subtotal * 0.05;
//   const total = subtotal + tax;

//   const handleInputChange = (e) => {
//     setShippingData({ ...shippingData, [e.target.name]: e.target.value });
//   };

//   const handlePlaceOrder = async (e) => {
//     e.preventDefault();
    
//     // 1. Authenticate User
//     const userData = localStorage.getItem('user');
//     if (!userData) {
//       toast.error("Please login to complete your purchase");
//       return navigate('/login');
//     }

//     const user = JSON.parse(userData);
//     // Fallback logic to find ID regardless of backend structure
//     const userId = user._id || user.id || (user.user ? user.user._id : null);

//     if (!userId) {
//       toast.error("User session invalid. Please log out and back in.");
//       return;
//     }

//     // 2. Prepare Payload
//     const orderPayload = {
//       user: userId,
//       orderItems: cartItems.map(item => ({
//         product: item._id,
//         quantity: item.qty,
//         price: item.price
//       })),
//       shippingAddress: shippingData,
//       totalPrice: total
//     };

//     setIsSubmitting(true);

//     try {
//       // 3. API Call
//       await axios.post('http://localhost:5555/api/orders', orderPayload);
      
//       toast.success("Order Secured!");
//       setOrderComplete(true);
      
//       // 4. Cleanup
//       clearCart(); 
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Order processing failed");
//     } finally {
//       setIsSubmitting(false);
//     }
//   }; // <--- Fixed: Function now closes correctly here

//   if (orderComplete) {
//     return (
//       <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
//         <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
//           <CheckCircle className="w-14 h-14 text-emerald-500 animate-pulse" />
//         </div>
//         <h1 className="text-4xl font-black text-slate-900 mb-2 uppercase italic">Vault Order Secured</h1>
//         <p className="text-slate-500 mb-8 text-center max-w-md">Your instruments are being tuned and prepared for shipping.</p>
//         <Link to="/" className="bg-slate-950 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-600 transition-all shadow-xl">Return to Homepage</Link>
//       </div>
//     );
//   }

//   return (
//     <>
//       <Header />
//       <div className="min-h-screen bg-slate-50/50 py-16">
//         <div className="max-w-6xl mx-auto px-4">
          
//           {/* Progress Tracker */}
//           <div className="flex items-center justify-center gap-8 mb-16">
//             <div className={`flex items-center gap-3 font-black uppercase text-xs tracking-widest ${!isCheckingOut ? 'text-blue-600' : 'text-slate-300'}`}>
//               <span className={`w-10 h-10 rounded-2xl border-2 flex items-center justify-center ${!isCheckingOut ? 'border-blue-600 bg-blue-50' : 'border-slate-200'}`}>01</span>
//               Cart
//             </div>
//             <div className="h-[2px] w-16 bg-slate-200" />
//             <div className={`flex items-center gap-3 font-black uppercase text-xs tracking-widest ${isCheckingOut ? 'text-blue-600' : 'text-slate-300'}`}>
//               <span className={`w-10 h-10 rounded-2xl border-2 flex items-center justify-center ${isCheckingOut ? 'border-blue-600 bg-blue-50' : 'border-slate-200'}`}>02</span>
//               Checkout
//             </div>
//           </div>

//           {!isCheckingOut ? (
//             /* --- CART VIEW --- */
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
//               <div className="lg:col-span-2 space-y-6">
//                 {cartItems.length > 0 ? (
//                   cartItems.map((item) => (
//                     <div key={item._id} className="group bg-white p-6 rounded-[2.5rem] border border-slate-100 flex flex-wrap sm:flex-nowrap gap-8 items-center hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500">
//                       <div className="w-32 h-32 rounded-3xl overflow-hidden bg-slate-50 border border-slate-100">
//                         <img src={`http://localhost:5555${item.image}`} className="w-full h-full object-cover" alt={item.name} />
//                       </div>
//                       <div className="flex-1">
//                         <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{item.category?.name || 'Instrument'}</span>
//                         <h3 className="font-bold text-xl text-slate-900 mt-1">{item.name}</h3>
//                         <p className="text-slate-900 font-black text-2xl mt-2">${item.price.toLocaleString()}</p>
//                       </div>
//                       <div className="flex items-center gap-6">
//                         <div className="flex items-center bg-slate-100 rounded-2xl p-1 border border-slate-200">
//                           <button onClick={() => updateQty(item._id, item.qty - 1)} className="w-10 h-10 flex justify-center items-center font-bold">-</button>
//                           <span className="px-4 font-black text-slate-900 w-10 text-center">{item.qty}</span>
//                           <button onClick={() => updateQty(item._id, item.qty + 1)} className="w-10 h-10 flex justify-center items-center font-bold">+</button>
//                         </div>
//                         <button onClick={() => removeItem(item._id)} className="text-slate-300 hover:text-rose-500 transition-colors p-3 bg-slate-50 rounded-2xl">
//                           <Trash2 className="w-5 h-5" />
//                         </button>
//                       </div>
//                     </div>
//                   ))
//                 ) : (
//                   <div className="bg-white p-24 rounded-[3.5rem] text-center border-2 border-dashed border-slate-200">
//                     <ShoppingBag className="w-10 h-10 text-slate-200 mx-auto mb-6" />
//                     <h3 className="text-2xl font-black text-slate-900 uppercase italic">Your Vault is Empty</h3>
//                     <Link to="/instruments" className="text-blue-600 font-bold hover:underline mt-4 block">Browse Collection</Link>
//                   </div>
//                 )}
//               </div>

//               <div className="bg-white p-10 rounded-[3rem] border border-slate-100 h-fit shadow-2xl">
//                 <h2 className="text-2xl font-black text-slate-900 mb-10 uppercase italic underline decoration-blue-600 decoration-4 underline-offset-8">Summary</h2>
//                 <div className="space-y-5 mb-10">
//                   <div className="flex justify-between text-slate-500 font-bold text-sm"><span>Subtotal</span> <span>${subtotal.toLocaleString()}</span></div>
//                   <div className="flex justify-between text-slate-500 font-bold text-sm"><span>V.A.T (5%)</span> <span>${tax.toFixed(2)}</span></div>
//                   <div className="border-t border-slate-100 pt-8 flex justify-between text-3xl font-black text-slate-900">
//                     <span>Total</span> <span>${total.toLocaleString()}</span>
//                   </div>
//                 </div>
//                 <button 
//                   disabled={cartItems.length === 0}
//                   onClick={() => setIsCheckingOut(true)}
//                   className="w-full bg-slate-950 text-white py-6 rounded-2xl font-black hover:bg-blue-600 transition-all uppercase tracking-widest text-xs"
//                 >
//                   Proceed to Checkout
//                 </button>
//               </div>
//             </div>
//           ) : (
//             /* --- CHECKOUT VIEW --- */
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
//               <form onSubmit={handlePlaceOrder} className="lg:col-span-2 space-y-8">
//                 <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
//                   <h3 className="text-xl font-black mb-8 flex items-center gap-3 uppercase italic"><Truck className="w-6 h-6 text-blue-600" /> Shipping Info</h3>
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                     <input required name="fullName" value={shippingData.fullName} onChange={handleInputChange} placeholder="Full Legal Name" className="p-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600" />
//                     <input required name="phone" value={shippingData.phone} onChange={handleInputChange} placeholder="Contact Number" className="p-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600" />
//                     <input required name="address" value={shippingData.address} onChange={handleInputChange} placeholder="Street Address" className="md:col-span-2 p-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600" />
//                     <input required name="city" value={shippingData.city} onChange={handleInputChange} placeholder="City" className="p-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600" />
//                     <input required name="zip" value={shippingData.zip} onChange={handleInputChange} placeholder="Postal Code" className="p-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-600" />
//                   </div>
//                 </div>

//                 <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
//                   <h3 className="text-xl font-black mb-8 flex items-center gap-3 uppercase italic"><CreditCard className="w-6 h-6 text-blue-600" /> Payment</h3>
//                   <div className="p-6 border-2 border-blue-600 bg-blue-50 rounded-[2rem] flex items-center gap-4">
//                     <input type="radio" defaultChecked className="w-6 h-6 text-blue-600" />
//                     <span className="font-black text-slate-900 uppercase text-xs tracking-widest">Cash on delivery</span>
//                   </div>
//                 </div>

//                 <div className="flex flex-col sm:flex-row gap-5">
//                    <button type="button" onClick={() => setIsCheckingOut(false)} className="px-10 py-5 bg-white border border-slate-200 rounded-2xl font-black text-slate-400 hover:text-slate-900 transition-colors uppercase text-xs">
//                       Back to Cart
//                    </button>
//                    <button type="submit" disabled={isSubmitting} className="flex-1 px-10 py-5 bg-slate-950 text-white rounded-2xl font-black hover:bg-blue-600 transition-all shadow-2xl flex items-center justify-center gap-3 uppercase text-xs tracking-widest">
//                      {isSubmitting ? <Loader2 className="animate-spin" /> : `Commit Order • $${total.toFixed(2)}`}
//                    </button>
//                 </div>
//               </form>

//               {/* Order Manifest Sticky Summary */}
//               <div className="bg-slate-950 p-10 rounded-[3.5rem] text-white h-fit shadow-2xl sticky top-8">
//                  <h3 className="text-lg font-black mb-8 italic uppercase tracking-widest border-b border-white/10 pb-4">Order Manifest</h3>
//                  <div className="space-y-6 mb-10 max-h-60 overflow-y-auto pr-2">
//                    {cartItems.map(item => (
//                      <div key={item._id} className="flex gap-4 items-center">
//                         <img src={`http://localhost:5555${item.image}`} className="w-14 h-14 rounded-xl object-cover bg-white/5" alt={item.name} />
//                         <div className="flex-1">
//                             <p className="text-xs font-bold line-clamp-1">{item.name}</p>
//                             <p className="text-[10px] text-slate-500 font-bold">Qty: {item.qty}</p>
//                         </div>
//                         <p className="text-sm font-black">${(item.price * item.qty).toLocaleString()}</p>
//                      </div>
//                    ))}
//                  </div>
//                  <div className="space-y-4 pt-8 border-t border-white/10">
//                     <div className="flex justify-between text-2xl font-black italic"><span>TOTAL</span><span>${total.toFixed(2)}</span></div>
//                  </div>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// }