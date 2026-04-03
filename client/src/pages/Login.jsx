import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, LogIn, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const from = location.state?.from?.pathname || "/";

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // REAL LOGIN (connected to backend)
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsLoading(true);

  //   try {
  //     const res = await axios.post(
  //       "http://localhost:5555/api/auth/login",
  //       formData,
  //       {
  //         headers: { "Content-Type": "application/json" },
  //       }
  //     );

  //     // Save JWT token
  //     localStorage.setItem("token", res.data.token);

  //     // Save user
  //     localStorage.setItem("user", JSON.stringify(res.data.user));

  //     toast.success("Login Successful 🎉");

  //     // 🔥 ROLE BASED REDIRECT
  //     // if (res.data.user.role === "admin") {
  //     //   navigate("/admin/dashboard");
  //     // } else {
  //     //   navigate(from, { replace: true });
  //     // }
  //     if (res.data.user.role === "admin") {
  //       navigate("/admin/dashboard", { replace: true });
  //     } else {
  //       navigate(from, { replace: true });
  //     }

  //   } catch (error) {
  //     console.log(error);
  //     toast.error(
  //       error.response?.data?.message || "Invalid email or password"
  //     );
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };
  const { refreshCartForUser } = useCart(); // 1. Make sure this hook is called at the top of your Login component
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5555/api/auth/login",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      // Save credentials to Storage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // 2. 🔥 TRIGGER INDIVIDUAL CART LOAD
      // This switches the storage key from 'guest_cart' to 'cart_USERID'
      refreshCartForUser(); 

      toast.success("Login Successful 🎉");

      // Role-based Redirect
      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        // 'from' usually points to where they were trying to go, or the homepage
        navigate(from || "/", { replace: true });
      }

    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <Link to="/" className="flex flex-col items-center group">
            <div className="w-16 h-16 bg-slate-950 rounded-[2rem] flex items-center justify-center shadow-2xl mb-4">
              <span className="text-white font-black text-2xl italic">V</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter">
              AUDIO<span className="text-blue-600">VAULT</span>
            </h2>
          </Link>
        </div>
        <p className="mt-4 text-center text-slate-500 font-medium">
          {t("Sign in to access your gear & orders")}
        </p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white py-10 px-6 shadow-2xl sm:rounded-[2.5rem] sm:px-12 border">

          <form className="space-y-6" onSubmit={handleSubmit}>

            {/* EMAIL */}
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1 mb-2">
                Email Address
              </label>
              <input
                name="email"
                type="email"
                required
                placeholder="artist@audiovault.com"
                value={formData.email}
                onChange={handleChange}
                className="block w-full px-5 py-4 bg-slate-100 border rounded-2xl"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full px-5 py-4 bg-slate-100 border rounded-2xl"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            {/* SUBMIT */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-4 px-6 rounded-2xl text-white bg-slate-950 hover:bg-blue-600 transition-all"
              >
                {isLoading ? "Logging in..." : "Enter the Vault"}
                {!isLoading && <LogIn className="w-5 h-5 ml-3" />}
              </button>
            </div>

          </form>

          <div className="mt-8 pt-8 border-t text-center">
            <p className="text-sm text-slate-500">
              New to AudioVault?{" "}
              <Link to="/register" className="font-bold text-blue-600 hover:underline">
                Create an Account
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span className="text-[10px] font-bold uppercase tracking-widest">
            Secure encrypted session
          </span>
        </div>
      </div>
    </div>
  );
}


























// import React, { useState } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { Eye, EyeOff, LogIn, Music, ShieldCheck } from 'lucide-react';
// import { useTranslation } from 'react-i18next';
// import { toast } from 'react-toastify';

// export default function Login() {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [showPassword, setShowPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });

//   const from = location.state?.from?.pathname || '/';

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     // Mock authentication
//     setTimeout(() => {
//       const mockUser = {
//         id: '1',
//         name: 'Alex Musician',
//         email: formData.email,
//         role: 'customer' 
//       };

//       localStorage.setItem('token', 'mock-jwt-token');
//       localStorage.setItem('user', JSON.stringify(mockUser));
      
//       toast.success(t('Welcome back to the Vault!'));
      
//       // Redirect to where they came from or Home
//       navigate(from, { replace: true });
//       setIsLoading(false);
//     }, 1200);
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
//       {/* Background Decorative Blurs */}
//       <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
//       <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

//       <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
//         <div className="flex justify-center">
//           <Link to="/" className="flex flex-col items-center group">
//             <div className="w-16 h-16 bg-slate-950 rounded-[2rem] flex items-center justify-center transition-all duration-500 group-hover:rotate-[15deg] shadow-2xl mb-4">
//               <span className="text-white font-black text-2xl italic">V</span>
//             </div>
//             <h2 className="text-3xl font-black text-slate-900 tracking-tighter">
//               AUDIO<span className="text-blue-600">VAULT</span>
//             </h2>
//           </Link>
//         </div>
//         <p className="mt-4 text-center text-slate-500 font-medium">
//           {t('Sign in to access your gear & orders')}
//         </p>
//       </div>

//       <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
//         <div className="bg-white/80 backdrop-blur-xl py-10 px-6 shadow-2xl shadow-slate-200 sm:rounded-[2.5rem] sm:px-12 border border-white">
//           <form className="space-y-6" onSubmit={handleSubmit}>
//             <div>
//               <label htmlFor="email" className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1 mb-2">
//                 {t('Email Address')}
//               </label>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 required
//                 placeholder="artist@audiovault.com"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="block w-full px-5 py-4 bg-slate-100/50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
//               />
//             </div>

//             <div>
//               <div className="flex justify-between items-center ml-1 mb-2">
//                 <label htmlFor="password" className="block text-xs font-black text-slate-400 uppercase tracking-widest">
//                   {t('Password')}
//                 </label>
//                 {/* <Link to="/forgot-password" size="sm" className="text-xs font-bold text-blue-600 hover:text-blue-700">
//                    {t('Forgot?')}
//                 </Link> */}
//               </div>
//               <div className="relative">
//                 <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? 'text' : 'password'}
//                   required
//                   placeholder="••••••••"
//                   value={formData.password}
//                   onChange={handleChange}
//                   className="block w-full px-5 py-4 bg-slate-100/50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
//                 />
//                 <button
//                   type="button"
//                   className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-blue-600 transition-colors"
//                   onClick={() => setShowPassword(!showPassword)}
//                 >
//                   {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                 </button>
//               </div>
//             </div>

//             <div className="pt-2">
//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className="w-full flex justify-center items-center py-4 px-6 rounded-2xl text-base font-black text-white bg-slate-950 hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all shadow-xl disabled:bg-slate-400 disabled:shadow-none active:scale-[0.98]"
//               >
//                 {isLoading ? (
//                   <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
//                 ) : (
//                   <>
//                     <span>{t('Enter the Vault')}</span>
//                     <LogIn className="w-5 h-5 ml-3" />
//                   </>
//                 )}
//               </button>
//             </div>
//           </form>

//           <div className="mt-8 pt-8 border-t border-slate-100 text-center">
//             <p className="text-sm text-slate-500 font-medium">
//               {t(`New to AudioVault?`)}{' '}
//               <Link to="/register" className="font-bold text-blue-600 hover:underline">
//                 {t('Create an Account')}
//               </Link>
//             </p>
//           </div>
//         </div>

//         {/* Security Badge */}
//         <div className="mt-8 flex items-center justify-center gap-2 text-slate-400">
//            <ShieldCheck className="w-4 h-4 text-emerald-500" />
//            <span className="text-[10px] font-bold uppercase tracking-widest">Secure encrypted session</span>
//         </div>
//       </div>
//     </div>
//   );
// }






















// // import React, { useState } from 'react';
// // import { Link, useNavigate, useLocation } from 'react-router-dom';
// // import { Eye, EyeOff, LogIn } from 'lucide-react';
// // import { useTranslation } from 'react-i18next';
// // import { toast } from 'react-toastify';

// // export default function Login() {
// //   const { t } = useTranslation();
// //   const navigate = useNavigate();
// //   const location = useLocation();
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [formData, setFormData] = useState({
// //     email: '',
// //     password: ''
// //   });

// //   const from = location.state?.from?.pathname || '/';

// //   const handleChange = (e) => {
// //     setFormData({
// //       ...formData,
// //       [e.target.name]: e.target.value
// //     });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setIsLoading(true);

// //     // Mock authentication
// //     setTimeout(() => {
// //       const mockUser = {
// //         id: '1',
// //         name: 'John Doe',
// //         email: formData.email,
// //         role: 'student' // This would come from the backend
// //       };

// //       localStorage.setItem('token', 'mock-jwt-token');
// //       localStorage.setItem('user', JSON.stringify(mockUser));
      
// //       toast.success(t('Login Success'));
      
// //       // Redirect based on role
// //       const dashboardPath = mockUser.role === 'student' ? '/student-dashboard' :
// //                            mockUser.role === 'recruiter' ? '/recruiter-dashboard' :
// //                            '/admin-dashboard';
      
// //       navigate(from === '/' ? dashboardPath : from, { replace: true });
// //       setIsLoading(false);
// //     }, 1000);
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
// //       <div className="sm:mx-auto sm:w-full sm:max-w-md">
// //         <div className="flex justify-center">
// //           <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
// //             <span className="text-white font-bold text-lg">IS</span>
// //           </div>
// //         </div>
// //         <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
// //           {t('Sign In')}
// //         </h2>
// //         <p className="mt-2 text-center text-sm text-gray-600">
// //           {t(`Don't have an account?`)}{' '}
// //           <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500">
// //             {t('Sign Up')}
// //           </Link>
// //         </p>
// //       </div>

// //       <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
// //         <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
// //           <form className="space-y-6" onSubmit={handleSubmit}>
// //             <div>
// //               <label htmlFor="email" className="block text-sm font-medium text-gray-700">
// //                 {t('Email')}
// //               </label>
// //               <div className="mt-1">
// //                 <input
// //                   id="email"
// //                   name="email"
// //                   type="email"
// //                   autoComplete="email"
// //                   required
// //                   value={formData.email}
// //                   onChange={handleChange}
// //                   className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //                 />
// //               </div>
// //             </div>

// //             <div>
// //               <label htmlFor="password" className="block text-sm font-medium text-gray-700">
// //                 {t('Password')}
// //               </label>
// //               <div className="mt-1 relative">
// //                 <input
// //                   id="password"
// //                   name="password"
// //                   type={showPassword ? 'text' : 'password'}
// //                   autoComplete="current-password"
// //                   required
// //                   value={formData.password}
// //                   onChange={handleChange}
// //                   className="appearance-none block w-full px-3 py-2 pr-10 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //                 />
// //                 <button
// //                   type="button"
// //                   className="absolute inset-y-0 right-0 pr-3 flex items-center"
// //                   onClick={() => setShowPassword(!showPassword)}
// //                 >
// //                   {showPassword ? (
// //                     <EyeOff className="h-5 w-5 text-gray-400" />
// //                   ) : (
// //                     <Eye className="h-5 w-5 text-gray-400" />
// //                   )}
// //                 </button>
// //               </div>
// //             </div>

// //             {/* <div className="flex items-center justify-between">
// //               <div className="flex items-center">
// //                 <input
// //                   id="remember-me"
// //                   name="remember-me"
// //                   type="checkbox"
// //                   className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
// //                 />
// //                 <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
// //                   {t('Remember Me')}
// //                 </label>
// //               </div>

// //               <div className="text-sm">
// //                 <Link to="/forgot-password" className="font-medium text-blue-600 hover:text-blue-500">
// //                   {t('Forgot Password?')}
// //                 </Link>
// //               </div>
// //             </div> */}

// //             <div>
// //               <button
// //                 type="submit"
// //                 disabled={isLoading}
// //                 className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400"
// //               >
// //                 {isLoading ? (
// //                   <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
// //                 ) : (
// //                   <>
// //                     <LogIn className="w-5 h-5 mr-2" />
// //                     {t('Sign In')}
// //                   </>
// //                 )}
// //               </button>
// //             </div>
// //           </form>

// //           <div className="mt-6">
// //             {/* <div className="relative">
// //               <div className="absolute inset-0 flex items-center">
// //                 <div className="w-full border-t border-gray-300" />
// //               </div>
// //               <div className="relative flex justify-center text-sm">
// //                 <span className="px-2 bg-white text-gray-500">{t('Demo Accounts')}</span>
// //               </div>
// //             </div> */}

// //             {/* <div className="mt-6 grid grid-cols-1 gap-3">
// //               <button
// //                 onClick={() => setFormData({ email: 'student@demo.com', password: 'demo123' })}
// //                 className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
// //               >
// //                 {t('Demo Artist')}
// //               </button>
// //               <button
// //                 onClick={() => setFormData({ email: 'recruiter@demo.com', password: 'demo123' })}
// //                 className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
// //               >
// //                 {t('Demo Musician')}
// //               </button>
// //             </div> */}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }