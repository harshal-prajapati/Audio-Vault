
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, ShoppingCart, Plus, ChevronDown, Music } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCart } from '../context/CartContext';
import axios from 'axios';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [isInstrumentsHovered, setIsInstrumentsHovered] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isAuthenticated = !!localStorage.getItem('token');

  // Fetch Categories for the dropdown
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:5555/api/categories');
        setCategories(res.data);
      } catch (error) {
        console.error("Failed to load categories for nav menu", error);
      }
    };
    fetchCategories();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/Login');
  };

  const navigation = [
    { name: t('Home'), href: '/' },
    { name: t('Instruments'), href: '/instruments', isDropdown: true },
    { name: t('About'), href: '/about' },
    { name: t('Contact'), href: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-2xl border-b border-gray-100 shadow-sm font-sans">
      <nav className="w-full px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative max-w-7xl mx-auto">
        
        {/* LEFT SECTION: Logo */}
        <div className="flex-shrink-0 z-10">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:rotate-[15deg] group-hover:scale-110 shadow-lg shadow-indigo-500/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
              <span className="text-white font-black text-xl italic tracking-tighter relative z-10">V</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold text-gray-900 tracking-tighter leading-none">
                AUDIO<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">VAULT</span>
              </span>
            </div>
          </Link>
        </div>

        {/* CENTER SECTION: Nav Links (Hidden on Mobile) */}
        <div className="hidden lg:flex items-center space-x-1 bg-gray-50/80 p-1.5 rounded-2xl border border-gray-100 shadow-sm">
          {navigation.map((item) => (
            <div 
              key={item.name} 
              className="relative"
              onMouseEnter={() => item.isDropdown && setIsInstrumentsHovered(true)}
              onMouseLeave={() => item.isDropdown && setIsInstrumentsHovered(false)}
            >
              <Link
                to={item.href}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center gap-1 ${
                  location.pathname.includes(item.href) && item.href !== '/' || location.pathname === item.href
                    ? 'bg-white text-indigo-600 shadow-sm border border-gray-100/50'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-white/60'
                }`}
              >
                {item.name}
                {item.isDropdown && (
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isInstrumentsHovered ? 'rotate-180 text-indigo-500' : ''}`} />
                )}
              </Link>

              {/* Mega Menu Dropdown for Instruments */}
              {item.isDropdown && isInstrumentsHovered && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[270px]">
                  <div className="bg-white rounded-3xl shadow-2xl shadow-indigo-900/10 border border-gray-100 p-1 animate-in slide-in-from-top-2 fade-in duration-200">
                    <div className="grid grid-cols-2 gap-1">
                      <Link 
                        to="/instruments?category=All"
                        className="col-span-2 p-3 rounded-xl hover:bg-indigo-50 flex items-center gap-3 transition-colors group"
                        onClick={() => setIsInstrumentsHovered(false)}
                      >
                         <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                           <Music className="w-5 h-5" />
                         </div>
                         <div>
                           <p className="text-sm font-extrabold text-gray-900">View All Gear</p>
                           <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Full Collection</p>
                         </div>
                      </Link>
                      
                      <div className="col-span-2 h-[1px] bg-gray-300 my-0"></div>

                      {categories.map((cat) => (
                        <Link
                          key={cat._id}
                          to={`/instruments?category=${cat.name}`}
                          className="px-3 py-3 rounded-xl hover:bg-indigo-50 text-sm font-bold text-gray-700 hover:text-indigo-600 transition-colors"
                          onClick={() => setIsInstrumentsHovered(false)}
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* RIGHT SECTION: Cart + Plus Button */}
        <div className="flex items-center space-x-3 sm:space-x-4 z-10">
          
          {/* Cart with pulse effect */}
          <Link to="/cart" className="relative p-3 group transition-transform active:scale-95 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-100">
            <ShoppingCart className="w-5 h-5 text-gray-600 group-hover:text-indigo-600 transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-[9px] font-black text-white ring-4 ring-white animate-in zoom-in duration-300 shadow-sm">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Divider */}
          <div className="hidden sm:block h-8 w-[1px] bg-gray-200 mx-1" />

          {/* ABSOLUTE FAR RIGHT: The Plus / User Button */}
          <div className="flex items-center">
            {!isAuthenticated ? (
              <Link
                to="/Login"
                className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 transition-all duration-500 hover:rotate-90 shadow-lg hover:shadow-indigo-500/30 group relative overflow-hidden active:scale-95"
              >
                {/* Subtle shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                <Plus className="w-6 h-6 relative z-10" />
              </Link>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="w-11 h-11 bg-gray-900 text-white rounded-2xl flex items-center justify-center border border-gray-700 hover:border-indigo-500 transition-all shadow-lg hover:shadow-indigo-500/20 active:scale-95"
                >
                  <User className="w-5 h-5" />
                </button>
                
                {isUserMenuOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40"
                      onClick={() => setIsUserMenuOpen(false)}
                    ></div>
                    <div className="absolute right-0 mt-3 w-64 bg-white rounded-3xl shadow-2xl shadow-indigo-900/10 border border-gray-100 py-3 z-50 overflow-hidden animate-in slide-in-from-top-2 fade-in duration-200">
                      <div className="px-5 py-4 border-b border-gray-50 mb-2 bg-gray-50/50">
                        <p className="text-[10px] font-extrabold text-indigo-500 uppercase tracking-widest text-left mb-1">Account</p>
                        <p className="text-sm font-bold text-gray-900 truncate text-left">
                          {user?.fullname || 'Musician'}
                        </p>
                        {user?.email && (
                          <p className="text-xs font-medium text-gray-500 truncate text-left mt-0.5">{user.email}</p>
                        )}
                      </div>
                      
                      <div className="px-2 pt-1">
                        <button
                            onClick={handleLogout}
                            className="w-full text-left px-4 py-3 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-2xl transition-colors flex items-center gap-3"
                          >
                            <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden ml-2">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2.5 rounded-2xl bg-gray-50 text-gray-900 transition-all active:scale-95 border border-gray-200 hover:bg-gray-100"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* MOBILE NAV OVERLAY */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-[100%] left-0 w-full bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-2xl py-6 px-4 animate-in fade-in slide-in-from-top-4 duration-300 z-40 max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col gap-3 max-w-md mx-auto">
              {navigation.map((item) => (
                <div key={item.name}>
                  <Link
                    to={item.href}
                    className={`flex items-center justify-between p-4 rounded-2xl text-sm font-bold transition-all active:scale-95 ${
                      location.pathname === item.href || (location.pathname.includes(item.href) && item.href !== '/')
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-200'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-100'
                    }`}
                    onClick={(e) => {
                      if (!item.isDropdown) setIsMenuOpen(false);
                    }}
                  >
                    {item.name}
                  </Link>

                  {/* Mobile Categories list rendered inline directly underneath Instruments */}
                  {item.isDropdown && (
                    <div className="mt-2 pl-4 pr-2 py-2 border-l-2 border-indigo-100 ml-4 grid grid-cols-1 gap-2">
                       <Link
                          to="/instruments?category=All"
                          className="p-3 bg-white border border-gray-100 rounded-xl text-sm font-extrabold text-indigo-600 hover:bg-indigo-50"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          View All Gear
                        </Link>
                      {categories.map((cat) => (
                        <Link
                          key={cat._id}
                          to={`/instruments?category=${cat.name}`}
                          className="p-3 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-600 hover:text-indigo-600"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

































// import React, { useState } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { Menu, X, User, LogOut, ShoppingCart, Plus } from 'lucide-react';
// import { useTranslation } from 'react-i18next';
// import { useCart } from '../context/CartContext';

// export default function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { t } = useTranslation();

//   const { cartItems } = useCart();
//   const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

//   const user = JSON.parse(localStorage.getItem('user') || '{}');
//   const isAuthenticated = !!localStorage.getItem('token');

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/Login');
//   };

//   const navigation = [
//     { name: t('Home'), href: '/' },
//     { name: t('Instruments'), href: '/instruments' },
//     { name: t('About'), href: '/about' },
//     { name: t('Contact'), href: '/contact' }
//   ];

//   return (
//     <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-2xl border-b border-gray-100 shadow-sm font-sans">
//       <nav className="w-full px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative max-w-7xl mx-auto">
        
//         {/* LEFT SECTION: Logo */}
//         <div className="flex-shrink-0 z-10">
//           <Link to="/" className="flex items-center space-x-3 group">
//             <div className="w-11 h-11 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:rotate-[15deg] group-hover:scale-110 shadow-lg shadow-indigo-500/30 relative overflow-hidden">
//               <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
//               <span className="text-white font-black text-xl italic tracking-tighter relative z-10">V</span>
//             </div>
//             <div className="flex flex-col">
//               <span className="text-xl font-extrabold text-gray-900 tracking-tighter leading-none">
//                 AUDIO<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">VAULT</span>
//               </span>
//             </div>
//           </Link>
//         </div>

//         {/* CENTER SECTION: Nav Links (Hidden on Mobile) */}
//         <div className="hidden lg:flex items-center space-x-1 bg-gray-50/80 p-1.5 rounded-2xl border border-gray-100 shadow-sm">
//           {navigation.map((item) => (
//             <Link
//               key={item.name}
//               to={item.href}
//               className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
//                 location.pathname === item.href
//                   ? 'bg-white text-indigo-600 shadow-sm border border-gray-100/50'
//                   : 'text-gray-500 hover:text-gray-900 hover:bg-white/60'
//               }`}
//             >
//               {item.name}
//             </Link>
//           ))}
//         </div>

//         {/* RIGHT SECTION: Cart + Plus Button */}
//         <div className="flex items-center space-x-3 sm:space-x-4 z-10">
          
//           {/* Cart with pulse effect */}
//           <Link to="/cart" className="relative p-3 group transition-transform active:scale-95 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-100">
//             <ShoppingCart className="w-5 h-5 text-gray-600 group-hover:text-indigo-600 transition-colors" />
//             {totalItems > 0 && (
//               <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-[9px] font-black text-white ring-4 ring-white animate-in zoom-in duration-300 shadow-sm">
//                 {totalItems}
//               </span>
//             )}
//           </Link>

//           {/* Divider */}
//           <div className="hidden sm:block h-8 w-[1px] bg-gray-200 mx-1" />

//           {/* ABSOLUTE FAR RIGHT: The Plus / User Button */}
//           <div className="flex items-center">
//             {!isAuthenticated ? (
//               <Link
//                 to="/Login"
//                 className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 transition-all duration-500 hover:rotate-90 shadow-lg hover:shadow-indigo-500/30 group relative overflow-hidden active:scale-95"
//               >
//                 {/* Subtle shine effect on hover */}
//                 <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/30 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
//                 <Plus className="w-6 h-6 relative z-10" />
//               </Link>
//             ) : (
//               <div className="relative">
//                 <button
//                   onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
//                   className="w-11 h-11 bg-gray-900 text-white rounded-2xl flex items-center justify-center border border-gray-700 hover:border-indigo-500 transition-all shadow-lg hover:shadow-indigo-500/20 active:scale-95"
//                 >
//                   <User className="w-5 h-5" />
//                 </button>
                
//                 {isUserMenuOpen && (
//                   <>
//                     <div 
//                       className="fixed inset-0 z-40"
//                       onClick={() => setIsUserMenuOpen(false)}
//                     ></div>
//                     <div className="absolute right-0 mt-3 w-64 bg-white rounded-3xl shadow-2xl shadow-indigo-900/10 border border-gray-100 py-3 z-50 overflow-hidden animate-in slide-in-from-top-2 fade-in duration-200">
//                       <div className="px-5 py-4 border-b border-gray-50 mb-2 bg-gray-50/50">
//                         <p className="text-[10px] font-extrabold text-indigo-500 uppercase tracking-widest text-left mb-1">Account</p>
//                         <p className="text-sm font-bold text-gray-900 truncate text-left">
//                           {user?.fullname || 'Musician'}
//                         </p>
//                         {user?.email && (
//                           <p className="text-xs font-medium text-gray-500 truncate text-left mt-0.5">{user.email}</p>
//                         )}
//                       </div>
                      
//                       <div className="px-2 pt-1">
//                         <button
//                             onClick={handleLogout}
//                             className="w-full text-left px-4 py-3 text-sm font-bold text-rose-600 hover:bg-rose-50 rounded-2xl transition-colors flex items-center gap-3"
//                           >
//                             <LogOut className="w-4 h-4" /> Sign Out
//                         </button>
//                       </div>
//                     </div>
//                   </>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* Mobile Menu Toggle */}
//           <div className="lg:hidden ml-2">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="p-2.5 rounded-2xl bg-gray-50 text-gray-900 transition-all active:scale-95 border border-gray-200 hover:bg-gray-100"
//             >
//               {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
//             </button>
//           </div>
//         </div>

//         {/* MOBILE NAV OVERLAY */}
//         {isMenuOpen && (
//           <div className="lg:hidden absolute top-[100%] left-0 w-full bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-2xl py-6 px-4 animate-in fade-in slide-in-from-top-4 duration-300 z-40">
//             <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
//               {navigation.map((item) => (
//                 <Link
//                   key={item.name}
//                   to={item.href}
//                   className={`flex items-center justify-center p-4 rounded-2xl text-sm font-bold transition-all active:scale-95 ${
//                     location.pathname === item.href
//                       ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-200'
//                       : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-100'
//                   }`}
//                   onClick={() => setIsMenuOpen(false)}
//                 >
//                   {item.name}
//                 </Link>
//               ))}
//             </div>
//           </div>
//         )}
//       </nav>
//     </header>
//   );
// }


















// // import React, { useState, useEffect } from 'react';
// // import { Link, useLocation, useNavigate } from 'react-router-dom';
// // import { Menu, X, User, LogOut, ShoppingCart, Plus } from 'lucide-react';
// // import { useTranslation } from 'react-i18next';
// // import { useCart } from '../context/CartContext';

// // export default function Header() {
// //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// //   const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
// //   const location = useLocation();
// //   const navigate = useNavigate();
// //   const { t } = useTranslation();

// //   const [userName, setUserName] = useState("Musician");

// //   const { cartItems } = useCart();
// //   const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

// //   const user = JSON.parse(localStorage.getItem('user') || '{}');
// //   // const user = userData ? JSON.parse(userData) : null;
// //   const isAuthenticated = !!localStorage.getItem('token');

// //   const handleLogout = () => {
// //     localStorage.removeItem('token');
// //     localStorage.removeItem('user');
// //     // navigate('/adminLogin');
// //     navigate('/Login');
// //   };

// //   const navigation = [
// //     { name: t('Home'), href: '/' },
// //     { name: t('Instruments'), href: '/instruments' },
// //     { name: t('About'), href: '/about' },
// //     { name: t('Contact'), href: '/contact' }
// //   ];

// // //   useEffect(() => {
// // //   const userData = localStorage.getItem('user');
// // //   if (userData) {
// // //     const user = JSON.parse(userData);
// // //     // Use the name from the database object
// // //     setUserName(user.name || "Musician"); 
// // //   }
// // // }, []);

// //   return (
// //     <header className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
// //       {/* Outer container with no max-width to allow elements to reach the edge */}
// //       <nav className="w-full px-4 sm:px-8 h-20 flex items-center justify-between relative">
        
// //         {/* LEFT SECTION: Logo */}
// //         <div className="flex-shrink-0 z-10">
// //           <Link to="/" className="flex items-center space-x-3 group">
// //             <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:rotate-[15deg] group-hover:scale-110 shadow-xl shadow-slate-900/20">
// //               <span className="text-white font-black text-xl italic tracking-tighter">V</span>
// //             </div>
// //             <div className="flex flex-col">
// //               <span className="text-lg font-black text-slate-950 tracking-tighter leading-none">
// //                 AUDIO<span className="text-blue-600">VAULT</span>
// //               </span>
// //               {/* <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Addis Ababa</span> */}
// //             </div>
// //           </Link>
// //         </div>

// //         {/* CENTER SECTION: Nav Links (Hidden on Mobile) */}
// //         <div className="hidden lg:flex items-center space-x-1 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/50">
// //           {navigation.map((item) => (
// //             <Link
// //               key={item.name}
// //               to={item.href}
// //               className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
// //                 location.pathname === item.href
// //                   ? 'bg-white text-blue-600 shadow-sm'
// //                   : 'text-slate-500 hover:text-slate-950 hover:bg-white/50'
// //               }`}
// //             >
// //               {item.name}
// //             </Link>
// //           ))}
// //         </div>

// //         {/* RIGHT SECTION: Cart + Plus Button */}
// //         <div className="flex items-center space-x-4 z-10">
          
// //           {/* Cart with pulse effect */}
// //           <Link to="/cart" className="relative p-3 group transition-transform active:scale-90 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md">
// //             <ShoppingCart className="w-6 h-6 text-slate-700 group-hover:text-blue-600 transition-colors" />
// //             {totalItems > 0 && (
// //               <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-[10px] font-black text-white ring-4 ring-white animate-in zoom-in duration-300">
// //                 {totalItems}
// //               </span>
// //             )}
// //           </Link>

// //           {/* Divider */}
// //           <div className="hidden sm:block h-8 w-[1px] bg-slate-200 mx-2" />

// //           {/* ABSOLUTE FAR RIGHT: The Plus / User Button */}
// //           <div className="flex items-center">
// //             {!isAuthenticated ? (
// //               <Link
// //                 // to="/adminLogin"
// //                 to="/Login"
// //                 className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-950 text-white hover:bg-blue-600 transition-all duration-500 hover:rotate-90 shadow-2xl shadow-blue-500/20 group relative overflow-hidden"
// //               >
// //                 {/* Subtle shine effect on hover */}
// //                 <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
// //                 <Plus className="w-7 h-7" />
// //               </Link>
// //             ) : (
// //               <div className="relative">
// //                 <button
// //                   onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
// //                   className="w-12 h-12 bg-slate-950 text-white rounded-2xl flex items-center justify-center border-2 border-slate-200 hover:border-blue-500 transition-all shadow-lg"
// //                 >
// //                   <User className="w-6 h-6" />
// //                 </button>
                
// //                 {isUserMenuOpen && (
// //                   <div className="absolute right-0 mt-4 w-60 bg-white rounded-3xl shadow-2xl border border-slate-100 py-3 z-50 overflow-hidden animate-in slide-in-from-top-2 duration-200">
// //                     <div className="px-5 py-3 border-b border-slate-50 mb-2">
// //                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">Account</p>
// //                        <p className="text-sm font-bold text-slate-900 truncate text-left">
// //                          {/* This looks for the name in your user object, falls back to Musician */}
// //                          {user?.fullname || 'Musician'}
// //                        </p>
// //                        {user?.email && (
// //                          <p className="text-[11px] text-slate-500 truncate text-left">{user.email}</p>
// //                        )}
// //                     </div>
// //                     {/* <Link to="/profile" className="block px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors">My Profile</Link>
// //                     <Link to="/orders" className="block px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors">Orders</Link> */}
// //                     {/* <div className="px-2 mt-2 pt-2 border-t border-slate-50">
// //                       <button
// //                         onClick={handleLogout}
// //                         className="w-full text-left px-4 py-3 text-sm font-black text-rose-500 hover:bg-rose-50 rounded-2xl transition-colors flex items-center gap-3"
// //                       >
// //                         <LogOut className="w-4 h-4" /> Sign Out
// //                       </button>
// //                     </div> */}
                    
// //                     <button
// //                         onClick={handleLogout}
// //                         className="w-full text-left px-4 py-3 text-sm font-black text-rose-500 hover:bg-rose-50 rounded-2xl transition-colors flex items-center gap-3"
// //                       >
// //                         <LogOut className="w-4 h-4" /> Sign Out
// //                     </button>
// //                   </div>
// //                 )}
// //               </div>
// //             )}
// //           </div>

// //           {/* Mobile Menu Toggle (Only visible on small screens) */}
// //           <div className="lg:hidden">
// //             <button
// //               onClick={() => setIsMenuOpen(!isMenuOpen)}
// //               className="p-3 rounded-2xl bg-slate-100 text-slate-900 transition-all active:scale-95"
// //             >
// //               {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
// //             </button>
// //           </div>
// //         </div>

// //         {/* MOBILE NAV OVERLAY */}
// //         {isMenuOpen && (
// //           <div className="lg:hidden absolute top-[100%] left-0 w-full bg-white border-t border-slate-100 shadow-2xl py-6 px-4 animate-in fade-in slide-in-from-top-4 duration-300">
// //             <div className="grid grid-cols-2 gap-3">
// //               {navigation.map((item) => (
// //                 <Link
// //                   key={item.name}
// //                   to={item.href}
// //                   className={`flex items-center justify-center p-4 rounded-2xl text-sm font-bold transition-all ${
// //                     location.pathname === item.href
// //                       ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
// //                       : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
// //                   }`}
// //                   onClick={() => setIsMenuOpen(false)}
// //                 >
// //                   {item.name}
// //                 </Link>
// //               ))}
// //             </div>
// //           </div>
// //         )}
// //       </nav>
// //     </header>
// //   );
// // }
































// // // import React, { useState, useEffect } from 'react';
// // // import { Link, useLocation, useNavigate } from 'react-router-dom';
// // // import { Menu, X, User, LogOut, ShoppingCart, Plus } from 'lucide-react';
// // // import { useTranslation } from 'react-i18next';
// // // import { useCart } from '../context/CartContext';

// // // export default function Header() {
// // //   const [isMenuOpen, setIsMenuOpen] = useState(false);
// // //   const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
// // //   const location = useLocation();
// // //   const navigate = useNavigate();
// // //   const { t } = useTranslation();

// // //   const [userName, setUserName] = useState("Musician");

// // //   const { cartItems } = useCart();
// // //   const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

// // //   const user = JSON.parse(localStorage.getItem('user') || '{}');
// // //   const isAuthenticated = !!localStorage.getItem('token');

// // //   const handleLogout = () => {
// // //     localStorage.removeItem('token');
// // //     localStorage.removeItem('user');
// // //     // navigate('/adminLogin');
// // //     navigate('/Login');
// // //   };

// // //   const navigation = [
// // //     { name: t('Home'), href: '/' },
// // //     { name: t('Instruments'), href: '/instruments' },
// // //     { name: t('About'), href: '/about' },
// // //     { name: t('Contact'), href: '/contact' }
// // //   ];

// // // //   useEffect(() => {
// // // //   const userData = localStorage.getItem('user');
// // // //   if (userData) {
// // // //     const user = JSON.parse(userData);
// // // //     // Use the name from the database object
// // // //     setUserName(user.name || "Musician"); 
// // // //   }
// // // // }, []);

// // //   return (
// // //     <header className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
// // //       {/* Outer container with no max-width to allow elements to reach the edge */}
// // //       <nav className="w-full px-4 sm:px-8 h-20 flex items-center justify-between relative">
        
// // //         {/* LEFT SECTION: Logo */}
// // //         <div className="flex-shrink-0 z-10">
// // //           <Link to="/" className="flex items-center space-x-3 group">
// // //             <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:rotate-[15deg] group-hover:scale-110 shadow-xl shadow-slate-900/20">
// // //               <span className="text-white font-black text-xl italic tracking-tighter">V</span>
// // //             </div>
// // //             <div className="flex flex-col">
// // //               <span className="text-lg font-black text-slate-950 tracking-tighter leading-none">
// // //                 AUDIO<span className="text-blue-600">VAULT</span>
// // //               </span>
// // //               {/* <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Addis Ababa</span> */}
// // //             </div>
// // //           </Link>
// // //         </div>

// // //         {/* CENTER SECTION: Nav Links (Hidden on Mobile) */}
// // //         <div className="hidden lg:flex items-center space-x-1 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200/50">
// // //           {navigation.map((item) => (
// // //             <Link
// // //               key={item.name}
// // //               to={item.href}
// // //               className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
// // //                 location.pathname === item.href
// // //                   ? 'bg-white text-blue-600 shadow-sm'
// // //                   : 'text-slate-500 hover:text-slate-950 hover:bg-white/50'
// // //               }`}
// // //             >
// // //               {item.name}
// // //             </Link>
// // //           ))}
// // //         </div>

// // //         {/* RIGHT SECTION: Cart + Plus Button */}
// // //         <div className="flex items-center space-x-4 z-10">
          
// // //           {/* Cart with pulse effect */}
// // //           <Link to="/cart" className="relative p-3 group transition-transform active:scale-90 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md">
// // //             <ShoppingCart className="w-6 h-6 text-slate-700 group-hover:text-blue-600 transition-colors" />
// // //             {totalItems > 0 && (
// // //               <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-[10px] font-black text-white ring-4 ring-white animate-in zoom-in duration-300">
// // //                 {totalItems}
// // //               </span>
// // //             )}
// // //           </Link>

// // //           {/* Divider */}
// // //           <div className="hidden sm:block h-8 w-[1px] bg-slate-200 mx-2" />

// // //           {/* ABSOLUTE FAR RIGHT: The Plus / User Button */}
// // //           <div className="flex items-center">
// // //             {!isAuthenticated ? (
// // //               <Link
// // //                 // to="/adminLogin"
// // //                 to="/Login"
// // //                 className="w-12 h-12 flex items-center justify-center rounded-2xl bg-slate-950 text-white hover:bg-blue-600 transition-all duration-500 hover:rotate-90 shadow-2xl shadow-blue-500/20 group relative overflow-hidden"
// // //               >
// // //                 {/* Subtle shine effect on hover */}
// // //                 <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
// // //                 <Plus className="w-7 h-7" />
// // //               </Link>
// // //             ) : (
// // //               <div className="relative">
// // //                 <button
// // //                   onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
// // //                   className="w-12 h-12 bg-slate-950 text-white rounded-2xl flex items-center justify-center border-2 border-slate-200 hover:border-blue-500 transition-all shadow-lg"
// // //                 >
// // //                   <User className="w-6 h-6" />
// // //                 </button>
                
// // //                 {isUserMenuOpen && (
// // //                   <div className="absolute right-0 mt-4 w-60 bg-white rounded-3xl shadow-2xl border border-slate-100 py-3 z-50 overflow-hidden animate-in slide-in-from-top-2 duration-200">
// // //                     {/* <div className="px-5 py-3 border-b border-slate-50 mb-2">
// // //                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Account</p>
// // //                        <p className="text-sm font-bold text-slate-900 truncate">{user.name || 'Musician'}</p>
// // //                        <p className="text-sm font-bold text-slate-900 truncate">{username || 'Musician'}</p>
// // //                     </div> */}
// // //                     {/* <Link to="/profile" className="block px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors">My Profile</Link>
// // //                     <Link to="/orders" className="block px-5 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors">Orders</Link> */}
// // //                     {/* <div className="px-2 mt-2 pt-2 border-t border-slate-50">
// // //                       <button
// // //                         onClick={handleLogout}
// // //                         className="w-full text-left px-4 py-3 text-sm font-black text-rose-500 hover:bg-rose-50 rounded-2xl transition-colors flex items-center gap-3"
// // //                       >
// // //                         <LogOut className="w-4 h-4" /> Sign Out
// // //                       </button>
// // //                     </div> */}
// // //                     <button
// // //                         onClick={handleLogout}
// // //                         className="w-full text-left px-4 py-3 text-sm font-black text-rose-500 hover:bg-rose-50 rounded-2xl transition-colors flex items-center gap-3"
// // //                       >
// // //                         <LogOut className="w-4 h-4" /> Sign Out
// // //                     </button>
// // //                   </div>
// // //                 )}
// // //               </div>
// // //             )}
// // //           </div>

// // //           {/* Mobile Menu Toggle (Only visible on small screens) */}
// // //           <div className="lg:hidden">
// // //             <button
// // //               onClick={() => setIsMenuOpen(!isMenuOpen)}
// // //               className="p-3 rounded-2xl bg-slate-100 text-slate-900 transition-all active:scale-95"
// // //             >
// // //               {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* MOBILE NAV OVERLAY */}
// // //         {isMenuOpen && (
// // //           <div className="lg:hidden absolute top-[100%] left-0 w-full bg-white border-t border-slate-100 shadow-2xl py-6 px-4 animate-in fade-in slide-in-from-top-4 duration-300">
// // //             <div className="grid grid-cols-2 gap-3">
// // //               {navigation.map((item) => (
// // //                 <Link
// // //                   key={item.name}
// // //                   to={item.href}
// // //                   className={`flex items-center justify-center p-4 rounded-2xl text-sm font-bold transition-all ${
// // //                     location.pathname === item.href
// // //                       ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
// // //                       : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
// // //                   }`}
// // //                   onClick={() => setIsMenuOpen(false)}
// // //                 >
// // //                   {item.name}
// // //                 </Link>
// // //               ))}
// // //             </div>
// // //           </div>
// // //         )}
// // //       </nav>
// // //     </header>
// // //   );
// // // }