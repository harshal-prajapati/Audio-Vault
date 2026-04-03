// import React, { useState, useEffect } from 'react';
// import { Search, MapPin, Clock } from 'lucide-react';
// import { useTranslation } from 'react-i18next';
// import Header from '../components/Header';
// import Footer from '../components/Footer';
// import JobCard from '../components/JobCard';
// import LoadingSpinner from '../components/LoadingSpinner';

// export default function Jobs() {
//   const { t } = useTranslation();
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filters, setFilters] = useState({
//     type: '',
//     location: '',
//     duration: ''
//   });

//   // Mock data for demonstration
//   useEffect(() => {
//     const mockJobs = [
//       {
//         _id: '1',
//         title: 'Frontend Developer Intern',
//         company: 'Tech Solutions Ethiopia',
//         location: 'Addis Ababa',
//         type: 'internship',
//         duration: '3 months',
//         stipend: 5000,
//         deadline: '2024-02-15',
//         skills: ['React', 'JavaScript', 'CSS', 'HTML'],
//         description: 'Join our team as a frontend developer intern and work on exciting projects using modern web technologies.'
//       },
//       {
//         _id: '2',
//         title: 'Data Analyst',
//         company: 'Ethiopian Airlines',
//         location: 'Addis Ababa',
//         type: 'job',
//         duration: 'Full-time',
//         stipend: 15000,
//         deadline: '2024-02-20',
//         skills: ['Python', 'SQL', 'Excel', 'Tableau'],
//         description: 'Analyze flight data and passenger trends to help improve our services and operations.'
//       },
//       {
//         _id: '3',
//         title: 'Marketing Intern',
//         company: 'Dashen Bank',
//         location: 'Bahir Dar',
//         type: 'internship',
//         duration: '6 months',
//         stipend: 3000,
//         deadline: '2024-02-25',
//         skills: ['Digital Marketing', 'Social Media', 'Content Creation'],
//         description: 'Support our marketing team in developing and executing digital marketing campaigns.'
//       }
//     ];

//     setTimeout(() => {
//       setJobs(mockJobs);
//       setLoading(false);
//     }, 1000);
//   }, []);

//   const filteredJobs = jobs.filter(job => {
//     const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
//     const matchesType = !filters.type || job.type === filters.type;
//     const matchesLocation = !filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
//     const matchesDuration = !filters.duration || job.duration.toLowerCase().includes(filters.duration.toLowerCase());

//     return matchesSearch && matchesType && matchesLocation && matchesDuration;
//   });

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Header />
      
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-4">
//             {t('jobs.title')}
//           </h1>
//           <p className="text-gray-600">
//             {t('jobs.subtitle')}
//           </p>
//         </div>

//         {/* Search and Filters */}
//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="text"
//                 placeholder={t('jobs.search.placeholder')}
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//             </div>
            
//             <select
//               value={filters.type}
//               onChange={(e) => setFilters({...filters, type: e.target.value})}
//               className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             >
//               <option value="">{t('jobs.filters.allTypes')}</option>
//               <option value="job">{t('jobs.job')}</option>
//               <option value="internship">{t('jobs.internship')}</option>
//             </select>

//             <div className="relative">
//               <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="text"
//                 placeholder={t('jobs.filters.location')}
//                 value={filters.location}
//                 onChange={(e) => setFilters({...filters, location: e.target.value})}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//             </div>

//             <div className="relative">
//               <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//               <input
//                 type="text"
//                 placeholder={t('jobs.filters.duration')}
//                 value={filters.duration}
//                 onChange={(e) => setFilters({...filters, duration: e.target.value})}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Results */}
//         <div className="flex justify-between items-center mb-6">
//           <p className="text-gray-600">
//             {loading ? t('jobs.loading') : `${filteredJobs.length} ${t('jobs.found')}`}
//           </p>
//           <select className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
//             <option>{t('jobs.sort.newest')}</option>
//             <option>{t('jobs.sort.deadline')}</option>
//             <option>{t('jobs.sort.stipend')}</option>
//           </select>
//         </div>

//         {loading ? (
//           <div className="flex justify-center py-12">
//             <LoadingSpinner size="lg" />
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredJobs.map((job) => (
//               <JobCard key={job._id} job={job} />
//             ))}
//           </div>
//         )}

//         {!loading && filteredJobs.length === 0 && (
//           <div className="text-center py-12">
//             <p className="text-gray-500 text-lg">{t('jobs.noResults')}</p>
//             <p className="text-gray-400 mt-2">{t('jobs.tryDifferent')}</p>
//           </div>
//         )}
//       </main>

//       <Footer />
//     </div>
//   );
// }