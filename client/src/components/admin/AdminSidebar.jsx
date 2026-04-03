import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Box, Tags, ClipboardList, LogOut, Rocket, ShieldCheck, Activity } from 'lucide-react';
import React from 'react';

const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Insights', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Vault Stock', href: '/admin/products', icon: Box },
    // { name: 'Collections', href: '/admin/categories', icon: Tags },
    { name: 'Categories', href: '/admin/categories', icon: Tags },
    { name: 'Order Log', href: '/admin/orders', icon: ClipboardList },
    // { name: 'Transaction Logs', href: '/admin/orders', icon: ClipboardList },
  ];

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_data');
    navigate('/Login');
  };

  return (
    <div className="w-72 min-h-screen bg-[#0f172a] text-white flex flex-col sticky top-0 shadow-[10px_0_30px_rgba(0,0,0,0.3)] border-r border-white/5">
      
      {/* Brand Header - Violet Gradient Theme */}
      <div className="px-8 py-12 flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-2xl flex items-center justify-center shadow-[0_8px_20px_rgba(139,92,246,0.3)]">
          <Rocket className="w-6 h-6 text-white fill-white/10" />
        </div>
        <div>
          <h2 className="text-xl font-black tracking-tighter leading-none">VAULT</h2>
          <p className="text-[10px] font-black text-violet-400 uppercase tracking-[0.3em] mt-1.5">Intelligence</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`group relative flex items-center gap-4 px-6 py-4 rounded-2xl transition-all duration-500 ${
                isActive 
                ? 'bg-violet-600/10 text-violet-400' 
                : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              {/* Active Indicator Glow */}
              {isActive && (
                <div className="absolute left-0 w-1 h-6 bg-violet-500 rounded-r-full shadow-[0_0_15px_rgba(139,92,246,0.8)]"></div>
              )}

              <item.icon className={`w-5 h-5 transition-all duration-300 ${isActive ? 'text-violet-400 scale-110' : 'text-slate-600 group-hover:text-slate-300'}`} />
              
              <span className={`text-sm font-bold tracking-wide ${isActive ? 'text-violet-100' : 'group-hover:text-white'}`}>
                {item.name}
              </span>

              {isActive && (
                <Activity className="ml-auto w-3 h-3 text-violet-500/50 animate-pulse" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer - Emerald Status Card */}
      <div className="p-6">
        {/* <div className="bg-slate-900/80 rounded-[2rem] p-6 border border-white/5 mb-6 backdrop-blur-md">
           <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Core Engine</span>
              </div>
              <span className="text-[10px] font-black text-emerald-400">99.9%</span>
           </div>
           
           <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full w-[94%] rounded-full"></div>
           </div>
           <p className="text-[9px] text-slate-500 mt-3 font-medium">All systems synchronized with encrypted cloud vault.</p>
        </div> */}
        
        <button 
          onClick={handleLogout} 
          className="flex items-center justify-center gap-3 w-full py-4 bg-white/5 text-slate-400 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] border border-white/5 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all duration-500 active:scale-95 group"
        >
          <LogOut className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Logout</span>
          {/* <span>Disconnect Session</span>/ */}
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;






















// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { LayoutDashboard, Box, Tags, ClipboardList, LogOut, Settings } from 'lucide-react';
// import React from 'react';

// const AdminSidebar = () => {
//   const location = useLocation();

//   const menuItems = [
//     { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
//     { name: 'Products', href: '/admin/products', icon: Box },
//     { name: 'Categories', href: '/admin/categories', icon: Tags },
//     { name: 'Orders', href: '/admin/orders', icon: ClipboardList },
//   ];

//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     // navigate('/adminLogin');
//     navigate('/Login');
//   };

//   return (
//     <div className="w-64 min-h-screen bg-slate-950 text-white flex flex-col sticky top-0">
//       <div className="p-8">
//         <Link to="/" className="flex items-center space-x-2">
//           <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center italic font-black text-white">V</div>
//           <span className="font-black tracking-tighter text-xl">VAULT <span className="text-blue-500 text-xs">ADMIN</span></span>
//         </Link>
//       </div>

//       <nav className="flex-1 px-4 space-y-2">
//         {menuItems.map((item) => (
//           <Link
//             key={item.name}
//             to={item.href}
//             className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
//               location.pathname === item.href 
//               ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
//               : 'text-slate-400 hover:bg-slate-900 hover:text-white'
//             }`}
//           >
//             <item.icon className="w-5 h-5" />
//             <span className="font-bold text-sm">{item.name}</span>
//           </Link>
//         ))}
//       </nav>

//       <div className="p-4 border-t border-slate-900">
//         <button onClick={handleLogout} className="flex items-center space-x-3 px-4 py-3 text-rose-400 hover:bg-rose-500/10 rounded-xl w-full transition-colors font-bold text-sm">
//           <LogOut className="w-5 h-5" />
//           <span>Exit Admin</span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default AdminSidebar;