// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { 
//   Briefcase, 
//   Clock, 
//   CheckCircle, 
//   XCircle, 
//   Calendar,
//   TrendingUp,
//   Bell
// } from 'lucide-react';
// import { useTranslation } from 'react-i18next';
// import Header from '../components/Header';
// import Footer from '../components/Footer';
// import LoadingSpinner from '../components/LoadingSpinner';

// export default function StudentDashboard() {
//   const { t } = useTranslation();
//   const [loading, setLoading] = useState(true);
//   const [dashboardData, setDashboardData] = useState({
//     applications: [],
//     tasks: [],
//     stats: {
//       totalApplications: 0,
//       pendingApplications: 0,
//       acceptedApplications: 0,
//       completedTasks: 0
//     },
//     recentActivity: [],
//     notifications: []
//   });

//   useEffect(() => {
//     // Mock data loading
//     setTimeout(() => {
//       setDashboardData({
//         applications: [
//           {
//             id: '1',
//             jobTitle: 'Frontend Developer Intern',
//             company: 'Tech Solutions Ethiopia',
//             status: 'pending',
//             appliedDate: '2024-01-15',
//             deadline: '2024-02-15'
//           },
//           {
//             id: '2',
//             jobTitle: 'Data Analyst',
//             company: 'Ethiopian Airlines',
//             status: 'shortlisted',
//             appliedDate: '2024-01-10',
//             deadline: '2024-02-20'
//           },
//           {
//             id: '3',
//             jobTitle: 'Marketing Intern',
//             company: 'Dashen Bank',
//             status: 'rejected',
//             appliedDate: '2024-01-05',
//             deadline: '2024-02-25'
//           }
//         ],
//         tasks: [
//           {
//             id: '1',
//             title: 'Complete React Tutorial',
//             company: 'Tech Solutions Ethiopia',
//             dueDate: '2024-02-10',
//             status: 'pending',
//             description: 'Build a simple todo app using React hooks'
//           },
//           {
//             id: '2',
//             title: 'Market Research Report',
//             company: 'Dashen Bank',
//             dueDate: '2024-02-08',
//             status: 'completed',
//             description: 'Analyze competitor marketing strategies'
//           }
//         ],
//         stats: {
//           totalApplications: 8,
//           pendingApplications: 3,
//           acceptedApplications: 2,
//           completedTasks: 5
//         },
//         recentActivity: [
//           {
//             id: '1',
//             type: 'application',
//             message: 'Application for Frontend Developer Intern was shortlisted',
//             timestamp: '2024-01-20T10:30:00Z'
//           },
//           {
//             id: '2',
//             type: 'task',
//             message: 'New task assigned: Complete React Tutorial',
//             timestamp: '2024-01-19T14:15:00Z'
//           }
//         ],
//         notifications: [
//           {
//             id: '1',
//             message: 'Task deadline approaching: Market Research Report',
//             type: 'warning',
//             timestamp: '2024-01-21T09:00:00Z'
//           }
//         ]
//       });
//       setLoading(false);
//     }, 1000);
//   }, []);

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'pending': return 'text-yellow-600 bg-yellow-100';
//       case 'shortlisted': return 'text-blue-600 bg-blue-100';
//       case 'accepted': return 'text-green-600 bg-green-100';
//       case 'rejected': return 'text-red-600 bg-red-100';
//       case 'completed': return 'text-green-600 bg-green-100';
//       default: return 'text-gray-600 bg-gray-100';
//     }
//   };

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'pending': return <Clock className="w-4 h-4" />;
//       case 'shortlisted': return <TrendingUp className="w-4 h-4" />;
//       case 'accepted': return <CheckCircle className="w-4 h-4" />;
//       case 'rejected': return <XCircle className="w-4 h-4" />;
//       case 'completed': return <CheckCircle className="w-4 h-4" />;
//       default: return <Clock className="w-4 h-4" />;
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50">
//         <Header />
//         <div className="flex justify-center items-center h-96">
//           <LoadingSpinner size="lg" />
//         </div>
//         <Footer />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Header />
      
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             {t('dashboard.student.welcome')}
//           </h1>
//           <p className="text-gray-600">
//             {t('dashboard.student.subtitle')}
//           </p>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//             <div className="flex items-center">
//               <div className="bg-blue-100 p-3 rounded-lg">
//                 <Briefcase className="w-6 h-6 text-blue-600" />
//               </div>
//               <div className="ml-4">
//                 <p className="text-sm font-medium text-gray-600">{t('dashboard.stats.totalApplications')}</p>
//                 <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.totalApplications}</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//             <div className="flex items-center">
//               <div className="bg-yellow-100 p-3 rounded-lg">
//                 <Clock className="w-6 h-6 text-yellow-600" />
//               </div>
//               <div className="ml-4">
//                 <p className="text-sm font-medium text-gray-600">{t('dashboard.stats.pending')}</p>
//                 <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.pendingApplications}</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//             <div className="flex items-center">
//               <div className="bg-green-100 p-3 rounded-lg">
//                 <CheckCircle className="w-6 h-6 text-green-600" />
//               </div>
//               <div className="ml-4">
//                 <p className="text-sm font-medium text-gray-600">{t('dashboard.stats.accepted')}</p>
//                 <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.acceptedApplications}</p>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//             <div className="flex items-center">
//               <div className="bg-purple-100 p-3 rounded-lg">
//                 <Calendar className="w-6 h-6 text-purple-600" />
//               </div>
//               <div className="ml-4">
//                 <p className="text-sm font-medium text-gray-600">{t('dashboard.stats.completedTasks')}</p>
//                 <p className="text-2xl font-bold text-gray-900">{dashboardData.stats.completedTasks}</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Recent Applications */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200">
//               <div className="px-6 py-4 border-b border-gray-200">
//                 <div className="flex justify-between items-center">
//                   <h2 className="text-lg font-semibold text-gray-900">
//                     {t('dashboard.student.recentApplications')}
//                   </h2>
//                   <Link
//                     to="/applications"
//                     className="text-blue-600 hover:text-blue-700 text-sm font-medium"
//                   >
//                     {t('dashboard.viewAll')}
//                   </Link>
//                 </div>
//               </div>
//               <div className="p-6">
//                 <div className="space-y-4">
//                   {dashboardData.applications.map((application) => (
//                     <div key={application.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
//                       <div className="flex items-center space-x-4">
//                         <div className="bg-white p-2 rounded-lg">
//                           <Briefcase className="w-5 h-5 text-gray-600" />
//                         </div>
//                         <div>
//                           <h3 className="font-medium text-gray-900">{application.jobTitle}</h3>
//                           <p className="text-sm text-gray-600">{application.company}</p>
//                         </div>
//                       </div>
//                       <div className="text-right">
//                         <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
//                           {getStatusIcon(application.status)}
//                           <span className="ml-1">{t(`status.${application.status}`)}</span>
//                         </span>
//                         <p className="text-xs text-gray-500 mt-1">
//                           {t('dashboard.applied')}: {new Date(application.appliedDate).toLocaleDateString()}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Tasks */}
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200 mt-6">
//               <div className="px-6 py-4 border-b border-gray-200">
//                 <div className="flex justify-between items-center">
//                   <h2 className="text-lg font-semibold text-gray-900">
//                     {t('dashboard.student.assignedTasks')}
//                   </h2>
//                   <Link
//                     to="/tasks"
//                     className="text-blue-600 hover:text-blue-700 text-sm font-medium"
//                   >
//                     {t('dashboard.viewAll')}
//                   </Link>
//                 </div>
//               </div>
//               <div className="p-6">
//                 <div className="space-y-4">
//                   {dashboardData.tasks.map((task) => (
//                     <div key={task.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
//                       <div className="flex items-center space-x-4">
//                         <div className="bg-white p-2 rounded-lg">
//                           <Calendar className="w-5 h-5 text-gray-600" />
//                         </div>
//                         <div>
//                           <h3 className="font-medium text-gray-900">{task.title}</h3>
//                           <p className="text-sm text-gray-600">{task.company}</p>
//                           <p className="text-xs text-gray-500 mt-1">{task.description}</p>
//                         </div>
//                       </div>
//                       <div className="text-right">
//                         <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
//                           {getStatusIcon(task.status)}
//                           <span className="ml-1">{t(`status.${task.status}`)}</span>
//                         </span>
//                         <p className="text-xs text-gray-500 mt-1">
//                           {t('dashboard.due')}: {new Date(task.dueDate).toLocaleDateString()}
//                         </p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="space-y-6">
//             {/* Quick Actions */}
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//               <h3 className="text-lg font-semibold text-gray-900 mb-4">
//                 {t('dashboard.quickActions')}
//               </h3>
//               <div className="space-y-3">
//                 <Link
//                   to="/jobs"
//                   className="block w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors text-center"
//                 >
//                   {t('dashboard.student.browseJobs')}
//                 </Link>
//                 <Link
//                   to="/profile"
//                   className="block w-full border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors text-center"
//                 >
//                   {t('dashboard.student.updateProfile')}
//                 </Link>
//                 <Link
//                   to="/messages"
//                   className="block w-full border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-md text-sm font-medium transition-colors text-center"
//                 >
//                   {t('dashboard.student.viewMessages')}
//                 </Link>
//               </div>
//             </div>

//             {/* Notifications */}
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-semibold text-gray-900">
//                   {t('dashboard.notifications')}
//                 </h3>
//                 <Bell className="w-5 h-5 text-gray-400" />
//               </div>
//               <div className="space-y-3">
//                 {dashboardData.notifications.map((notification) => (
//                   <div key={notification.id} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
//                     <p className="text-sm text-yellow-800">{notification.message}</p>
//                     <p className="text-xs text-yellow-600 mt-1">
//                       {new Date(notification.timestamp).toLocaleDateString()}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Recent Activity */}
//             <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//               <h3 className="text-lg font-semibold text-gray-900 mb-4">
//                 {t('dashboard.recentActivity')}
//               </h3>
//               <div className="space-y-3">
//                 {dashboardData.recentActivity.map((activity) => (
//                   <div key={activity.id} className="flex items-start space-x-3">
//                     <div className="bg-blue-100 p-1 rounded-full">
//                       {activity.type === 'application' ? (
//                         <Briefcase className="w-3 h-3 text-blue-600" />
//                       ) : (
//                         <Calendar className="w-3 h-3 text-blue-600" />
//                       )}
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-900">{activity.message}</p>
//                       <p className="text-xs text-gray-500">
//                         {new Date(activity.timestamp).toLocaleDateString()}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// }