import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, UserPlus, ShieldCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import axios from "axios"; // Added axios

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if any required field is an empty string
    const isFormIncomplete = Object.values(formData).some(value => value.trim() === "");

    if (isFormIncomplete) {
      toast.error("Please fill all fields");
      return;
    }

    // 1. Basic Validation
    if (formData.password !== formData.confirmPassword) {
      toast.error(t("Passwords do not match"));
      return;
    }

    setIsLoading(true);

    try {
      // 2. Real Registration Request
      const res = await axios.post(
        "http://localhost:5555/api/auth/register", 
        {
          fullname: formData.name, // CHANGED THIS LINE: Send 'fullname' instead of 'name'
          email: formData.email,
          password: formData.password,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      toast.success(t("Account created successfully! Please sign in."));
      
      // 3. Redirect to login
      navigate("/login");
      
    } catch (error) {
      console.log("Server Response Data:", error.response?.data); 
      const serverMessage = error.response?.data?.message || "Registration failed";
      toast.error(serverMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -ml-20 -mt-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl -mr-20 -mb-20"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <Link to="/" className="flex flex-col items-center group">
            <div className="w-16 h-16 bg-slate-950 rounded-[2rem] flex items-center justify-center transition-all duration-500 group-hover:rotate-[-15deg] shadow-2xl mb-4">
              <span className="text-white font-black text-2xl italic">V</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter text-center">
              AUDIO<span className="text-blue-600">VAULT</span>
            </h2>
          </Link>
        </div>
        <h2 className="mt-6 text-center text-xl font-bold text-slate-900">
          {t("Start your musical journey")}
        </h2>
        <p className="mt-2 text-center text-sm text-slate-500">
          {t("Already a member?")}{" "}
          <Link to="/login" className="font-bold text-blue-600 hover:underline">
            {t("Sign In")}
          </Link>
        </p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white/80 backdrop-blur-xl py-10 px-6 shadow-2xl shadow-slate-200 sm:rounded-[2.5rem] sm:px-12 border border-white">
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 mb-2">
                {t("Full Name")}
              </label>
              <input
                name="name"
                type="text"
                placeholder="example"
                required
                value={formData.name}
                onChange={handleChange}
                className="block w-full px-5 py-4 bg-slate-100/50 border border-slate-200 rounded-2xl text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 mb-2">
                {t("Email Address")}
              </label>
              <input
                name="email"
                type="email"
                placeholder="artist@audiovault.com"
                required
                value={formData.email}
                onChange={handleChange}
                className="block w-full px-5 py-4 bg-slate-100/50 border border-slate-200 rounded-2xl text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 mb-2">
                {t("Create Password")}
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full px-5 py-4 bg-slate-100/50 border border-slate-200 rounded-2xl text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-blue-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 mb-2">
                {t("Confirm Password")}
              </label>
              <div className="relative">
                <input
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="block w-full px-5 py-4 bg-slate-100/50 border border-slate-200 rounded-2xl text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-blue-600"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-4 px-6 rounded-2xl text-base font-black text-white bg-slate-950 hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all shadow-xl disabled:bg-slate-400 active:scale-[0.98] group"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{t("Join the Vault")}</span>
                    <UserPlus className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-[10px] text-slate-400 uppercase tracking-widest leading-loose">
            By joining, you agree to our <br />
            <Link to="/terms" className="text-blue-600 hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>
          </p>
        </div>

        {/* Security Info */}
        <div className="mt-8 flex items-center justify-center gap-2 text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span className="text-[10px] font-bold uppercase tracking-widest">
            Secure Encrypted Registration
          </span>
        </div>
      </div>
    </div>
  );
}































// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { Eye, EyeOff, UserPlus, Music, ShieldCheck } from 'lucide-react';
// import { useTranslation } from 'react-i18next';
// import { toast } from 'react-toastify';

// export default function Register() {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (formData.password !== formData.confirmPassword) {
//       toast.error(t('Passwords do not match'));
//       return;
//     }

//     setIsLoading(true);

//     // Mock registration logic
//     setTimeout(() => {
//       toast.success(t('Welcome to the community! Please sign in.'));
//       navigate('/login');
//       setIsLoading(false);
//     }, 1500);
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
//       {/* Background Decorative Blurs */}
//       <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -ml-20 -mt-20"></div>
//       <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl -mr-20 -mb-20"></div>

//       <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
//         <div className="flex justify-center">
//           <Link to="/" className="flex flex-col items-center group">
//             <div className="w-16 h-16 bg-slate-950 rounded-[2rem] flex items-center justify-center transition-all duration-500 group-hover:rotate-[-15deg] shadow-2xl mb-4">
//               <span className="text-white font-black text-2xl italic">V</span>
//             </div>
//             <h2 className="text-3xl font-black text-slate-900 tracking-tighter text-center">
//               AUDIO<span className="text-blue-600">VAULT</span>
//             </h2>
//           </Link>
//         </div>
//         <h2 className="mt-6 text-center text-xl font-bold text-slate-900">
//           {t('Start your musical journey')}
//         </h2>
//         <p className="mt-2 text-center text-sm text-slate-500">
//           {t('Already a member?')}{' '}
//           <Link to="/login" className="font-bold text-blue-600 hover:underline">
//             {t('Sign In')}
//           </Link>
//         </p>
//       </div>

//       <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
//         <div className="bg-white/80 backdrop-blur-xl py-10 px-6 shadow-2xl shadow-slate-200 sm:rounded-[2.5rem] sm:px-12 border border-white">
//           <form className="space-y-5" onSubmit={handleSubmit}>
//             {/* Full Name */}
//             <div>
//               <label htmlFor="name" className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 mb-2">
//                 {t('Full Name')}
//               </label>
//               <input
//                 id="name"
//                 name="name"
//                 type="text"
//                 placeholder="John Coltrane"
//                 required
//                 value={formData.name}
//                 onChange={handleChange}
//                 className="block w-full px-5 py-4 bg-slate-100/50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
//               />
//             </div>

//             {/* Email */}
//             <div>
//               <label htmlFor="email" className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 mb-2">
//                 {t('Email Address')}
//               </label>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 placeholder="artist@audiovault.com"
//                 required
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="block w-full px-5 py-4 bg-slate-100/50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
//               />
//             </div>

//             {/* Password */}
//             <div>
//               <label htmlFor="password" className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 mb-2">
//                 {t('Create Password')}
//               </label>
//               <div className="relative">
//                 <input
//                   id="password"
//                   name="password"
//                   type={showPassword ? 'text' : 'password'}
//                   placeholder="••••••••"
//                   required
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

//             {/* Confirm Password */}
//             <div>
//               <label htmlFor="confirmPassword" className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 mb-2">
//                 {t('Confirm Password')}
//               </label>
//               <div className="relative">
//                 <input
//                   id="confirmPassword"
//                   name="confirmPassword"
//                   type={showConfirmPassword ? 'text' : 'password'}
//                   placeholder="••••••••"
//                   required
//                   value={formData.confirmPassword}
//                   onChange={handleChange}
//                   className="block w-full px-5 py-4 bg-slate-100/50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
//                 />
//                 <button
//                   type="button"
//                   className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-blue-600 transition-colors"
//                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                 >
//                   {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                 </button>
//               </div>
//             </div>

//             {/* Submit Button */}
//             <div className="pt-4">
//               <button
//                 type="submit"
//                 disabled={isLoading}
//                 className="w-full flex justify-center items-center py-4 px-6 rounded-2xl text-base font-black text-white bg-slate-950 hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all shadow-xl disabled:bg-slate-400 disabled:shadow-none active:scale-[0.98] group"
//               >
//                 {isLoading ? (
//                   <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
//                 ) : (
//                   <>
//                     <span>{t('Join the Vault')}</span>
//                     <UserPlus className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
//                   </>
//                 )}
//               </button>
//             </div>
//           </form>

//           <p className="mt-8 text-center text-[10px] text-slate-400 uppercase tracking-widest leading-loose">
//             By joining, you agree to our <br />
//             <Link to="/terms" className="text-blue-600 hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>
//           </p>
//         </div>

//         {/* Security Info */}
//         <div className="mt-8 flex items-center justify-center gap-3 text-slate-400">
//            <div className="flex -space-x-2">
//               {[1,2,3].map(i => (
//                 <div key={i} className="w-6 h-6 rounded-full border-2 border-slate-50 bg-slate-200"></div>
//               ))}
//            </div>
//            <span className="text-[10px] font-bold uppercase tracking-widest">Join 1,000+ musicians</span>
//         </div>
//       </div>
//     </div>
//   );
// }




























// // import React, { useState } from 'react';
// // import { Link, useNavigate } from 'react-router-dom';
// // import { Eye, EyeOff, UserPlus } from 'lucide-react';
// // import { useTranslation } from 'react-i18next';
// // import { toast } from 'react-toastify';

// // export default function Register() {
// //   const { t } = useTranslation();
// //   const navigate = useNavigate();
// //   const [showPassword, setShowPassword] = useState(false);
// //   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [formData, setFormData] = useState({
// //     name: '',
// //     email: '',
// //     password: '',
// //     confirmPassword: '',
// //     role: 'student',
// //     university: '',
// //     department: '',
// //     year: '',
// //     company: '',
// //     position: ''
// //   });

// //   const handleChange = (e) => {
// //     setFormData({
// //       ...formData,
// //       [e.target.name]: e.target.value
// //     });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
    
// //     if (formData.password !== formData.confirmPassword) {
// //       toast.error(t('auth.passwordMismatch'));
// //       return;
// //     }

// //     setIsLoading(true);

// //     // Mock registration
// //     setTimeout(() => {
// //       toast.success(t('Registration Successful'));
// //       navigate('/login');
// //       setIsLoading(false);
// //     }, 1000);
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
// //       <div className="sm:mx-auto sm:w-full sm:max-w-md">
// //         <div className="flex justify-center">
// //           <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
// //             <span className="text-white font-bold text-lg">JM</span>
// //           </div>
// //         </div>
// //         <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
// //           {t('Create an Account')}
// //         </h2>
// //         <p className="mt-2 text-center text-sm text-gray-600">
// //           {t('Already have an account')}{' '}
// //           <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">
// //             {t('Sign In')}
// //           </Link>
// //         </p>
// //       </div>

// //       <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
// //         <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
// //           <form className="space-y-6" onSubmit={handleSubmit}>
// //             <div>
// //               <label htmlFor="name" className="block text-sm font-medium text-gray-700">
// //                 {t('FullName')}
// //               </label>
// //               <input
// //                 id="name"
// //                   placeholder='Enter your fullname'
// //                 name="name"
// //                 type="text"
// //                 required
// //                 value={formData.name}
// //                 onChange={handleChange}
// //                 className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //               />
// //             </div>

// //             <div>
// //               <label htmlFor="email" className="block text-sm font-medium text-gray-700">
// //                 {t('Email')}
// //               </label>
// //               <input
// //                 id="email"
// //                   placeholder='Enter your email'
// //                 name="email"
// //                 type="email"
// //                 required
// //                 value={formData.email}
// //                 onChange={handleChange}
// //                 className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //               />
// //             </div>

// //             {/* <div>
// //               <label htmlFor="role" className="block text-sm font-medium text-gray-700">
// //                 {t('role')}
// //               </label>
// //               <select
// //                 id="role"
// //                 name="role"
// //                 value={formData.role}
// //                 onChange={handleChange}
// //                 className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //               >
// //                 <option value="student">{t('auth.roles.student')}</option>
// //                 <option value="recruiter">{t('auth.roles.recruiter')}</option>
// //               </select>
// //             </div> */}

// //             {/* {formData.role === 'student' && (
// //               <>
// //                 <div>
// //                   <label htmlFor="university" className="block text-sm font-medium text-gray-700">
// //                     {t('auth.university')}
// //                   </label>
// //                   <input
// //                     id="university"
// //                     name="university"
// //                     type="text"
// //                     required
// //                     value={formData.university}
// //                     onChange={handleChange}
// //                     className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //                   />
// //                 </div>

// //                 <div className="grid grid-cols-2 gap-4">
// //                   <div>
// //                     <label htmlFor="department" className="block text-sm font-medium text-gray-700">
// //                       {t('auth.department')}
// //                     </label>
// //                     <input
// //                       id="department"
// //                       name="department"
// //                       type="text"
// //                       required
// //                       value={formData.department}
// //                       onChange={handleChange}
// //                       className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //                     />
// //                   </div>

// //                   <div>
// //                     <label htmlFor="year" className="block text-sm font-medium text-gray-700">
// //                       {t('auth.year')}
// //                     </label>
// //                     <select
// //                       id="year"
// //                       name="year"
// //                       value={formData.year}
// //                       onChange={handleChange}
// //                       required
// //                       className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //                     >
// //                       <option value="">{t('auth.selectYear')}</option>
// //                       <option value="1">1st Year</option>
// //                       <option value="2">2nd Year</option>
// //                       <option value="3">3rd Year</option>
// //                       <option value="4">4th Year</option>
// //                       <option value="5">5th Year</option>
// //                     </select>
// //                   </div>
// //                 </div>
// //               </>
// //             )} */}

// //             {/* {formData.role === 'recruiter' && (
// //               <>
// //                 <div>
// //                   <label htmlFor="company" className="block text-sm font-medium text-gray-700">
// //                     {t('auth.company')}
// //                   </label>
// //                   <input
// //                     id="company"
// //                     name="company"
// //                     type="text"
// //                     required
// //                     value={formData.company}
// //                     onChange={handleChange}
// //                     className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label htmlFor="position" className="block text-sm font-medium text-gray-700">
// //                     {t('auth.position')}
// //                   </label>
// //                   <input
// //                     id="position"
// //                     name="position"
// //                     type="text"
// //                     required
// //                     value={formData.position}
// //                     onChange={handleChange}
// //                     className="mt-1 appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //                   />
// //                 </div>
// //               </>
// //             )} */}

// //             <div>
// //               <label htmlFor="password" className="block text-sm font-medium text-gray-700">
// //                 {t('Password')}
// //               </label>
// //               <div className="mt-1 relative">
// //                 <input
// //                   id="password"
// //                   name="password"
// //                   placeholder='Enter your password'
// //                   type={showPassword ? 'text' : 'password'}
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

// //             <div>
// //               <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
// //                 {t('Confirm Password')}
// //               </label>
// //               <div className="mt-1 relative">
// //                 <input
// //                   id="confirmPassword"
// //                   placeholder='Confirm your password'
// //                   name="confirmPassword"
// //                   type={showConfirmPassword ? 'text' : 'password'}
// //                   required
// //                   value={formData.confirmPassword}
// //                   onChange={handleChange}
// //                   className="appearance-none block w-full px-3 py-2 pr-10 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
// //                 />
// //                 <button
// //                   type="button"
// //                   className="absolute inset-y-0 right-0 pr-3 flex items-center"
// //                   onClick={() => setShowConfirmPassword(!showConfirmPassword)}
// //                 >
// //                   {showConfirmPassword ? (
// //                     <EyeOff className="h-5 w-5 text-gray-400" />
// //                   ) : (
// //                     <Eye className="h-5 w-5 text-gray-400" />
// //                   )}
// //                 </button>
// //               </div>
// //             </div>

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
// //                     <UserPlus className="w-5 h-5 mr-2" />
// //                     {t('Create Account')}
// //                   </>
// //                 )}
// //               </button>
// //             </div>
// //           </form>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }