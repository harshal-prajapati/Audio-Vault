import React, { useState, useEffect } from "react";
import AdminLayout from "../../layouts/AdminLayout";
import { Package, DollarSign, ShoppingCart, FolderTree, AlertCircle, Clock, Loader2, ArrowRight, TrendingUp } from "lucide-react";
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  
  // Dashboard Data State
  const [stats, setStats] = useState({
    revenue: 0,
    orders: 0,
    products: 0,
    categories: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      try {
        const [prodRes, catRes, orderRes] = await Promise.all([
          axios.get('http://localhost:5555/api/products'),
          axios.get('http://localhost:5555/api/categories'),
          axios.get('http://localhost:5555/api/orders')
        ]);

        const products = prodRes.data;
        const categories = catRes.data;
        const orders = orderRes.data;

        // Calculate total revenue from orders
        const totalRevenue = orders.reduce((acc, order) => acc + (order.totalPrice || 0), 0);

        setStats({
          revenue: totalRevenue,
          orders: orders.length,
          products: products.length,
          categories: categories.length
        });

        // Get the 5 most recent orders (assuming sorted by DB, or reverse it)
        setRecentOrders(orders.reverse().slice(0, 5));

        // Find products with 5 or fewer items in stock
        const lowStock = products.filter(p => p.stock <= 5).sort((a, b) => a.stock - b.stock);
        setLowStockProducts(lowStock.slice(0, 4));

      } catch (error) {
        toast.error("Failed to load dashboard data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // UI Configuration for stat cards
  const statCards = [
    { label: 'Total Revenue', value: `$${stats.revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Orders', value: stats.orders, icon: ShoppingCart, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Total Products', value: stats.products, icon: Package, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Categories', value: stats.categories, icon: FolderTree, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  ];

  // Helper for order status badges
  const getStatusBadge = (status) => {
    switch(status) {
      case 'Pending': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Working': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Completed': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <AdminLayout>
      <div className="px-2 md:px-6 mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Dashboard Overview</h1>
        <p className="text-gray-500 font-medium mt-1 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-indigo-500" /> Welcome back, Admin. Here is what's happening today.
        </p>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-32">
          <Loader2 className="animate-spin w-12 h-12 text-indigo-600" />
        </div>
      ) : (
        <div className="px-2 md:px-6 space-y-8">
          
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 group">
                <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                <p className="text-3xl font-extrabold text-gray-900 mt-1 tracking-tight">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Bottom Grid: Recent Orders & Inventory Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Recent Orders Table */}
            <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-3">
                  <div className="p-2 bg-indigo-50 rounded-lg"><Clock className="w-5 h-5 text-indigo-600" /></div>
                  Recent Orders
                </h2>
                <Link to="/admin/orders" className="text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 transition-colors">
                  View All <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-gray-50/80 rounded-xl">
                    <tr>
                      <th className="px-5 py-3 text-[10px] font-bold uppercase text-gray-500 tracking-wider rounded-l-xl">Customer</th>
                      <th className="px-5 py-3 text-[10px] font-bold uppercase text-gray-500 tracking-wider">Date</th>
                      <th className="px-5 py-3 text-[10px] font-bold uppercase text-gray-500 tracking-wider">Amount</th>
                      <th className="px-5 py-3 text-[10px] font-bold uppercase text-gray-500 tracking-wider rounded-r-xl">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {recentOrders.length > 0 ? (
                      recentOrders.map((order) => (
                        <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-5 py-4 font-semibold text-gray-900">
                            {order.user?.fullname || order.user?.name || "Guest"}
                          </td>
                          <td className="px-5 py-4 text-sm font-medium text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-4 font-extrabold text-gray-900">
                            ${order.totalPrice?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </td>
                          <td className="px-5 py-4">
                            <span className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${getStatusBadge(order.status)}`}>
                              {order.status || 'Pending'}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="px-5 py-8 text-center text-sm font-medium text-gray-500">
                          No orders placed yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Inventory Alerts Sidebar */}
            <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-900/20 relative overflow-hidden">
              {/* Subtle decorative background gradient */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/20 rounded-full blur-[60px] pointer-events-none -mr-10 -mt-10"></div>
              
              <h2 className="text-xl font-extrabold mb-8 flex items-center gap-3 relative z-10">
                <div className="p-2 bg-rose-500/20 rounded-lg"><AlertCircle className="w-5 h-5 text-rose-400" /></div>
                Inventory Alerts
              </h2>
              
              <div className="space-y-4 relative z-10">
                {lowStockProducts.length > 0 ? (
                  lowStockProducts.map((product) => (
                    <div key={product._id} className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <p className="text-[10px] font-extrabold text-rose-400 uppercase tracking-widest flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
                          Low Stock
                        </p>
                        <span className="px-2 py-0.5 bg-white/10 rounded text-xs font-bold text-white">
                          {product.stock} left
                        </span>
                      </div>
                      <p className="font-bold text-sm text-gray-100 truncate pr-2">{product.name}</p>
                      <p className="text-xs text-gray-400 mt-1">{product.category?.name || "Uncategorized"}</p>
                    </div>
                  ))
                ) : (
                  <div className="p-6 bg-white/5 border border-white/10 rounded-2xl text-center">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Package className="w-6 h-6 text-emerald-400" />
                    </div>
                    <p className="text-sm font-bold text-emerald-400">Inventory is healthy</p>
                    <p className="text-xs text-gray-400 mt-1">All products are well stocked.</p>
                  </div>
                )}
              </div>
              
              {lowStockProducts.length > 0 && (
                <div className="mt-6 pt-6 border-t border-white/10 text-center relative z-10">
                  <Link to="/admin/products" className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition-colors">
                    Manage Inventory →
                  </Link>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminDashboard;























// import React from "react";
// import AdminLayout from "../../layouts/AdminLayout";
// import { Users, Package, DollarSign, ShoppingCart, TrendingUp } from "lucide-react";

// const AdminDashboard = () => {
//   const stats = [
//     { label: 'Total Revenue', value: '$54,230', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
//     { label: 'Active Orders', value: '12', icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-50' },
//     { label: 'Total Products', value: '142', icon: Package, color: 'text-purple-600', bg: 'bg-purple-50' },
//     { label: 'New Customers', value: '48', icon: Users, color: 'text-orange-600', bg: 'bg-orange-50' },
//   ];

//   return (
//     <AdminLayout>

//       {/* Admin Dashboard */}
//       <div className="mb-10">
//         <h1 className="text-3xl font-black text-slate-900 tracking-tight">Dashboard Overview</h1>
//         <p className="text-slate-500 mt-1">Welcome back, Admin. Here is what's happening today.</p>
//       </div>

//     </AdminLayout>
//   );
// };

// export default AdminDashboard;