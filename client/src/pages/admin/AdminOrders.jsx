import React, { useState, useEffect } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import { ChevronDown, Loader2, MapPin, Phone, User, Image as ImageIcon, Eye, X, PackageOpen } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Refined status styles for the modern palette
  const getStatusStyles = (status) => {
    switch(status) {
      case 'Pending': return 'bg-amber-50 text-amber-700 border-amber-200 focus:ring-amber-200';
      case 'Working': return 'bg-indigo-50 text-indigo-700 border-indigo-200 focus:ring-indigo-200';
      case 'Completed': return 'bg-emerald-50 text-emerald-700 border-emerald-200 focus:ring-emerald-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200 focus:ring-gray-200';
    }
  };

  const fetchOrders = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get('http://localhost:5555/api/orders');
      setOrders(response.data);
    } catch (error) {
      toast.error("Failed to fetch orders from database");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await axios.put(`http://localhost:5555/api/orders/${orderId}`, { status: newStatus });
      toast.success(`Order updated to ${newStatus}`);
      fetchOrders();
    } catch (error) {
      toast.error("Status update failed");
    }
  };

  return (
    <AdminLayout>
      <div className="flex justify-between items-center mb-8 px-2 md:px-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Orders Master-List</h1>
          <p className="text-gray-500 font-medium mt-1 flex items-center gap-2">
            <PackageOpen className="w-4 h-4" /> Manage fulfillment & logistics
          </p>
        </div>
        <div className="bg-indigo-50 px-4 py-2 rounded-xl border border-indigo-100 shadow-sm text-sm font-bold text-indigo-700 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
          {orders.length} TOTAL SHIPMENTS
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-32">
          <Loader2 className="animate-spin w-12 h-12 text-indigo-600" />
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-green-300 shadow-sm overflow-hidden mx-2 md:mx-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left whitespace-nowrap">
              {/* <thead className="bg-gray-50/80 border-b border-gray-200"> */}
              <thead className="bg-green-950 border-b border-gray-200 ">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-purple-100 tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-purple-100 tracking-wider">Placement Date</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-purple-100 tracking-wider">Total Amount</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-purple-100 tracking-wider">Order Status</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase text-purple-100 tracking-wider text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-green-300">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-indigo-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900">{order.user?.fullname || order.user?.name || "Guest Artist"}</span>
                        <span className="text-xs text-gray-500 font-medium mt-0.5">{order.shippingAddress?.city || "Unknown City"}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-bold text-gray-900">${order.totalPrice?.toLocaleString()}</span>
                    </td>

                    {/* COMBINED STATUS & FULFILLMENT COLUMN */}
                    <td className="px-6 py-4">
                      <div className="relative group w-fit">
                        <select 
                          onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                          defaultValue={order.status}
                          className={`
                            appearance-none cursor-pointer
                            px-4 py-1.5 pr-8 rounded-lg border
                            text-xs font-bold uppercase tracking-wide
                            transition-all duration-200 outline-none focus:ring-2 focus:ring-offset-1
                            ${getStatusStyles(order.status)}
                          `}
                        >
                          <option value="Pending" className="bg-white text-gray-900">Pending</option>
                          <option value="Working" className="bg-white text-gray-900">Working</option>
                          <option value="Completed" className="bg-white text-gray-900">Completed</option>
                        </select>
                        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-current opacity-70">
                          <ChevronDown className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 inline-flex justify-center items-center text-gray-400 hover:text-indigo-600 transition-colors hover:bg-indigo-50 rounded-lg group-hover:text-indigo-500"
                        title="View Details"
                      >
                        <Eye className="w-5 h-5 text-indigo-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- ORDER DETAILS MODAL --- */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm transition-opacity">
          
          {/* Modal Content */}
          <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl animate-in fade-in zoom-in duration-200">
            
            {/* Header */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-md px-8 py-6 border-b border-gray-100 flex justify-between items-center z-10">
              <div>
                <h2 className="text-2xl font-extrabold text-gray-900">Order Manifest</h2>
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest mt-1">ID: #{selectedOrder._id.slice(-8).toUpperCase()}</p>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="p-2 bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Left Col: Customer & Shipping */}
                <div className="space-y-8">
                  <section>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Customer Info</h4>
                    <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                      <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
                        <User className="w-6 h-6" />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-sm font-bold text-gray-900 truncate">{selectedOrder.user?.fullname || selectedOrder.user?.name || "Guest Artist"}</p>
                        <p className="text-xs text-gray-500 truncate mt-0.5">{selectedOrder.user?.email}</p>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Shipping Address</h4>
                    <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-4">
                      <div className="flex items-center gap-3 text-sm font-semibold text-gray-700">
                        <div className="p-2 bg-white rounded-lg shadow-sm text-indigo-500 shrink-0"><Phone className="w-4 h-4" /></div> 
                        {selectedOrder.shippingAddress?.phone || "No phone provided"}
                      </div>
                      <div className="flex items-start gap-3 text-sm text-gray-600 leading-relaxed">
                        <div className="p-2 bg-white rounded-lg shadow-sm text-rose-500 shrink-0"><MapPin className="w-4 h-4" /></div>
                        <span className="mt-1">
                          {selectedOrder.shippingAddress?.address}<br />
                          <span className="font-medium text-gray-800">{selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.zip}</span>
                        </span>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Right Col: Products Manifest */}
                <div className="md:col-span-2 space-y-6">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Product Manifest</h4>
                  <div className="space-y-4">
                    {selectedOrder.orderItems.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-5 p-4 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100 flex items-center justify-center">
                          {item.product?.image ? (
                            <img src={`http://localhost:5555${item.product.image}`} className="w-full h-full object-cover" alt="" />
                          ) : (
                            <ImageIcon className="w-8 h-8 text-gray-300" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-wider mb-1">
                            {item.product?.category?.name || "Gear"}
                          </p>
                          <p className="text-base font-bold text-gray-900 truncate">
                            {item.product?.name || "Deleted Item"}
                          </p>
                          <p className="text-sm text-gray-500 font-medium mt-1">
                            Qty: <span className="text-gray-900 font-bold">{item.quantity}</span>
                          </p>
                        </div>
                        <div className="text-right pl-4">
                          <p className="text-xl font-extrabold text-gray-900">${item.price?.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary */}
                  <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between items-end">
                    <div>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Total Transaction</span>
                      <span className="text-sm font-medium text-gray-500">Paid via Secure Checkout</span>
                    </div>
                    <span className="text-4xl font-extrabold text-gray-900">${selectedOrder.totalPrice?.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminOrders;





























// import React, { useState, useEffect } from 'react';
// import AdminLayout from '../../layouts/AdminLayout';
// import { ChevronDown, ChevronUp, Loader2, MapPin, Phone, User, Calendar, Image as ImageIcon, ExternalLink, Eye, X } from 'lucide-react';
// import axios from 'axios';
// import { toast } from 'react-toastify';

// const AdminOrders = () => {
//   const [orders, setOrders] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [selectedOrder, setSelectedOrder] = useState(null); // Changed from expandedOrder

//   // Helper to get status styles for the combined column
//   const getStatusStyles = (status) => {
//     switch(status) {
//       case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200';
//       case 'Working': return 'bg-blue-100 text-blue-700 border-blue-200';
//       case 'Completed': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
//       default: return 'bg-slate-100 text-slate-700 border-slate-200';
//     }
//   };

//   const fetchOrders = async () => {
//     setIsLoading(true);
//     try {
//       const response = await axios.get('http://localhost:5555/api/orders');
//       setOrders(response.data);
//     } catch (error) {
//       toast.error("Failed to fetch orders from database");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const handleStatusUpdate = async (orderId, newStatus) => {
//     try {
//       await axios.put(`http://localhost:5555/api/orders/${orderId}`, { status: newStatus });
//       toast.success(`Order updated to ${newStatus}`);
//       fetchOrders();
//     } catch (error) {
//       toast.error("Status update failed");
//     }
//   };

//   const getStatusColor = (status) => {
//     switch(status) {
//       case 'Pending': return 'bg-amber-100 text-amber-700';
//       case 'Working': return 'bg-blue-100 text-blue-700';
//       case 'Completed': return 'bg-emerald-100 text-emerald-700';
//       default: return 'bg-slate-100 text-slate-700';
//     }
//   };

//   return (
//     <AdminLayout>
//       <div className="flex justify-between items-end mb-8">
//         <div>
//           <h1 className="text-3xl font-black text-slate-900 tracking-tight">Orders Master-List</h1>
//           <p className="text-slate-500 text-sm font-medium uppercase tracking-widest">Manage fulfillment & logistics</p>
//         </div>
//         <div className="bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm text-xs font-bold text-slate-400">
//           {orders.length} TOTAL SHIPMENTS
//         </div>
//       </div>

//       {isLoading ? (
//         <div className="flex justify-center py-20"><Loader2 className="animate-spin w-10 h-10 text-blue-600" /></div>
//       ) : (
//         <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden">
//           <table className="w-full text-left">
//             <thead>
//               <tr className="bg-slate-50/80 border-b border-slate-100">
//                 <th className="px-6 py-5 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Customer</th>
//                 <th className="px-6 py-5 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Placement Date</th>
//                 <th className="px-6 py-5 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Total Amount</th>
//                 {/* COMBINED COLUMN HEADER */}
//                 <th className="px-6 py-5 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Order Status</th>
//                 <th className="px-6 py-5 text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] text-center">Details</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-50">
//               {orders.map((order) => (
//                 <tr key={order._id} className="hover:bg-slate-50/50 transition-colors">
//                   <td className="px-6 py-4">
//                     <div className="flex flex-col">
//                       <span className="font-bold text-slate-900">{order.user?.fullname || order.user?.name || "Guest Artist"}</span>
//                       <span className="text-[10px] text-slate-400 font-medium">{order.shippingAddress?.city}</span>
//                     </div>
//                   </td>
//                   <td className="px-6 py-4 text-sm font-medium text-slate-600">
//                     {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
//                   </td>
//                   <td className="px-6 py-4">
//                     <span className="font-black text-slate-900">${order.totalPrice?.toLocaleString()}</span>
//                   </td>

//                   {/* COMBINED STATUS & FULFILLMENT COLUMN */}
//                   <td className="px-6 py-4">
//                     <div className="relative group w-fit">
//                       <select 
//                         onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
//                         defaultValue={order.status}
//                         className={`
//                           appearance-none cursor-pointer
//                           px-4 py-1.5 rounded-full border
//                           text-[10px] font-black uppercase tracking-tighter
//                           transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-400
//                           ${getStatusStyles(order.status)}
//                         `}
//                       >
//                         <option value="Pending" className="bg-white text-slate-900">Pending</option>
//                         <option value="Working" className="bg-white text-slate-900">Working</option>
//                         <option value="Completed" className="bg-white text-slate-900">Completed</option>
//                       </select>
//                       {/* Sub-indicator to show it's a dropdown */}
//                       <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
//                         <ChevronDown className="w-3 h-3" />
//                       </div>
//                     </div>
//                   </td>

//                   <td className="px-6 py-4 text-center">
//                     <button 
//                       onClick={() => setSelectedOrder(order)}
//                       className="p-2 hover:bg-blue-50 text-blue-600 rounded-full transition-colors group"
//                     >
//                       <Eye className="w-5 h-5 group-hover:scale-110 transition-transform" />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//       {/* --- ORDER DETAILS MODAL --- */}
//       {selectedOrder && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//           {/* Backdrop */}
//           <div 
//             className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"
//             onClick={() => setSelectedOrder(null)}
//           ></div>
          
//           {/* Modal Content */}
//           <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-300">
//             {/* Header */}
//             <div className="sticky top-0 bg-white/80 backdrop-blur-md px-8 py-6 border-b border-slate-100 flex justify-between items-center z-10">
//               <div>
//                 <h2 className="text-xl font-black text-slate-900">Order Manifest</h2>
//                 <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">ID: #{selectedOrder._id.slice(-8).toUpperCase()}</p>
//               </div>
//               <button 
//                 onClick={() => setSelectedOrder(null)}
//                 className="p-2 bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-600 rounded-full transition-colors"
//               >
//                 <X className="w-5 h-5" />
//               </button>
//             </div>

//             <div className="p-8">
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//                 {/* Left Col: Customer & Shipping */}
//                 <div className="space-y-8">
//                   <section>
//                     <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Customer Info</h4>
//                     <div className="space-y-3">
//                        <div className="flex items-center gap-3">
//                           <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
//                             <User className="w-5 h-5" />
//                           </div>
//                           <div>
//                             <p className="text-sm font-bold text-slate-900">{selectedOrder.user?.fullname || selectedOrder.user?.name || "Guest Artist"}</p>
//                             <p className="text-xs text-slate-500">{selectedOrder.user?.email}</p>
//                             {/* <p className="text-xs text-slate-500">{selectedOrder.user?.fullname}</p> */}
//                           </div>
//                        </div>
//                     </div>
//                   </section>

//                   <section>
//                     <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Shipping Address</h4>
//                     <div className="bg-slate-50 p-4 rounded-2xl space-y-3">
//                       <p className="text-sm font-bold text-slate-700 flex items-center gap-2">
//                         <Phone className="w-4 h-4 text-blue-500" /> {selectedOrder.shippingAddress?.phone}
//                       </p>
//                       <div className="text-sm text-slate-500 flex items-start gap-2 leading-relaxed">
//                         <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-rose-500" />
//                         <span>
//                           {selectedOrder.shippingAddress?.address}<br />
//                           {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.zip}
//                         </span>
//                       </div>
//                     </div>
//                   </section>
//                 </div>

//                 {/* Right Col: Products Manifest */}
//                 <div className="md:col-span-2 space-y-6">
//                   <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Product Manifest</h4>
//                   <div className="space-y-3">
//                     {selectedOrder.orderItems.map((item, idx) => (
//                       <div key={idx} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
//                         <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100">
//                           {item.product?.image ? (
//                             <img src={`http://localhost:5555${item.product.image}`} className="w-full h-full object-cover" alt="" />
//                           ) : (
//                             <div className="w-full h-full flex items-center justify-center text-slate-300"><ImageIcon className="w-6 h-6" /></div>
//                           )}
//                         </div>
//                         <div className="flex-1">
//                           <p className="text-[9px] font-black text-blue-500 uppercase tracking-tighter">{item.product?.category?.name || "Gear"}</p>
//                           <p className="text-base font-bold text-slate-900">{item.product?.name || "Deleted Item"}</p>
//                           <p className="text-xs text-slate-400 font-bold">Qty: {item.quantity}</p>
//                         </div>
//                         <div className="text-right">
//                           <p className="text-lg font-black text-slate-900">${item.price?.toLocaleString()}</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   {/* Summary */}
//                   <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
//                     <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Total Transaction</span>
//                     <span className="text-3xl font-black text-slate-900">${selectedOrder.totalPrice?.toLocaleString()}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </AdminLayout>
//   );
// };

// export default AdminOrders;