import React from 'react';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom';

// Public Pages
import Home from './src/pages/Home';
import About from './src/pages/About';
import Contact from './src/pages/Contact';
import Login from './src/pages/Login';
import Register from './src/pages/Register';
import Instruments from './src/pages/Instruments';
import ProductDetails from './src/pages/ProductDetail';
import Cart from './src/pages/Cart';
import NotFound from './src/pages/NotFound';

// Admin Pages
import AdminLogin from './src/pages/AdminLogin';
import AdminDashboard from './src/pages/admin/AdminDashboard';
import AdminProducts from './src/pages/admin/AdminProducts';
import AdminCategories from './src/pages/admin/AdminCategories';
import AdminOrders from './src/pages/admin/AdminOrders';

// Context
import { CartProvider } from './src/context/CartContext';
import AdminRoute from './src/components/admin/AdminRoute';

export default function App() {
  return (
    <Theme appearance="inherit" radius="large" scaling="100%">
      <CartProvider>
        {/* <BrowserRouter> */}
          <Router>
            <main className="min-h-screen font-sans">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/instruments" element={<Instruments />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

                {/* Auth Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/adminLogin" element={<AdminLogin />} />

                {/* Admin Management Routes */}
                {/* Admin Management Routes */}
                <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
                <Route path="/admin/products" element={<AdminRoute><AdminProducts /></AdminRoute>} />
                <Route path="/admin/categories" element={<AdminRoute><AdminCategories /></AdminRoute>} />
                <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />


                {/* 404 Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>

              {/* Global Toast Notifications */}
              <ToastContainer
                position="bottom-right"
                autoClose={3000}
                newestOnTop
                closeOnClick
                pauseOnHover
                theme="colored"
              />
            </main>
          </Router>
        {/* </BrowserRouter> */}
      </CartProvider>
    </Theme>
  );
}
















// import React from 'react';
// import '@radix-ui/themes/styles.css';
// import { Theme } from '@radix-ui/themes';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// import Home from './src/pages/Home';
// // import Jobs from './src/pages/Jobs';
// import About from './src/pages/About';
// import Contact from './src/pages/Contact';
// import Login from './src/pages/Login';
// import AdminLogin from './src/pages/AdminLogin';
// import Register from './src/pages/Register';
// // import StudentDashboard from './src/pages/StudentDashboard';
// // import RecruiterDashboard from './src/pages/RecruiterDashboard';
// // import AdminDashboard from './src/pages/AdminDashboard';
// import NotFound from './src/pages/NotFound';
// import Instruments from './src/pages/Instruments';
// import ProductDetails from './src/pages/ProductDetail';
// import Cart from './src/pages/Cart';
// // import ProtectedRoute from './src/components/ProtectedRoute';

// import AdminDashboard from './src/pages/admin/AdminDashboard';

// import { CartProvider } from './src/context/CartContext'; // Import your provider

// export default function App() {
//   return (
//     <Theme appearance="inherit" radius="large" scaling="100%">
//       <CartProvider>

//         <Router>
//           <main className="min-h-screen font-sans">
//             <Routes>
//               <Route path="/" element={<Home />} />
//               <Route path="/product/:id" element={<ProductDetails />} />
//               <Route path="/cart" element={<Cart />} />
//               {/* <Route path="/jobs" element={<Jobs />} /> */}
//               <Route path="/instruments" element={<Instruments />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/contact" element={<Contact />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/adminLogin" element={<AdminLogin />} />
//               <Route path="/register" element={<Register />} />
//               <Route path="/adminDashboard" element={<AdminDashboard />} />
//               {/* <Route 
//               path="/student-dashboard" 
//               element={
//                 <ProtectedRoute allowedRoles={['student']}>
//                 <StudentDashboard />
//                 </ProtectedRoute>
//                 } 
//                 />
//                 <Route 
//                 path="/recruiter-dashboard" 
//                 element={
//                   <ProtectedRoute allowedRoles={['recruiter']}>
//                   <RecruiterDashboard />
//                 </ProtectedRoute>
//                 } 
//                 />
//             <Route 
//             path="/admin-dashboard" 
//             element={
//               <ProtectedRoute allowedRoles={['admin']}>
//               <AdminDashboard />
//               </ProtectedRoute>
//               } 
//             /> */}
//               <Route path="*" element={<NotFound />} />
//             </Routes>
//             <ToastContainer
//               position="top-right"
//               autoClose={3000}
//               newestOnTop
//               closeOnClick
//               pauseOnHover
//             />
//           </main>
//         </Router>
//       </CartProvider>
//     </Theme>
//   );
// }