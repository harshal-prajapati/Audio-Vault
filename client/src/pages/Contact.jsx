
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Music, ShieldCheck, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success(t('contact.form.success') || "Message sent to our gear experts!");
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Expert Advice",
      details: 'support@audiovault.com',
      link: 'mailto:support@audiovault.com',
      color: 'text-indigo-600 group-hover:text-white',
      bg: 'bg-indigo-50 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-indigo-600 group-hover:shadow-indigo-200'
    },
    {
      icon: Phone,
      title: "Speak with a Musician",
      details: '+251 11 123 4567',
      link: 'tel:+251111234567',
      color: 'text-cyan-600 group-hover:text-white',
      bg: 'bg-cyan-50 group-hover:bg-gradient-to-br group-hover:from-cyan-400 group-hover:to-cyan-600 group-hover:shadow-cyan-200'
    },
    {
      icon: MapPin,
      title: "Our Showroom",
      details: 'Bole Road, Addis Ababa',
      link: '#',
      color: 'text-purple-600 group-hover:text-white',
      bg: 'bg-purple-50 group-hover:bg-gradient-to-br group-hover:from-purple-500 group-hover:to-purple-600 group-hover:shadow-purple-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gray-900 pt-32 pb-40 md:pt-10 md:pb-48 text-white">
          {/* Ambient Gradient Background Blobs */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -ml-48 -mb-48 pointer-events-none"></div>
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
            <Music className="absolute top-10 right-1/4 w-64 h-64 text-indigo-400 rotate-12" />
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-bold mb-6 backdrop-blur-md">
              <Sparkles className="w-4 h-4 mr-2 text-indigo-400" /> Concierge Service
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
              Let’s Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">Signature Sound</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-medium">
              Whether you need a video demo of a specific guitar or advice on studio monitors, our experts are ready to help.
            </p>
          </div>
        </section>

        {/* Main Contact Card */}
        <section className="-mt-32 relative z-10 pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-900/10 overflow-hidden border border-gray-100">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                
                {/* Form Column */}
                <div className="lg:col-span-7 p-8 md:p-12 xl:p-16 bg-white">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-100 shadow-sm">
                      <MessageCircle className="w-7 h-7 text-indigo-600" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Message the Shop</h2>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-medium text-gray-900"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-medium text-gray-900"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">What are you looking for?</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none appearance-none font-medium text-gray-900"
                      >
                        <option value="" disabled>Select a topic</option>
                        <option value="demo">Request a Video Demo</option>
                        <option value="shipping">Shipping & Logistics</option>
                        <option value="custom">Custom Shop / Pre-Orders</option>
                        <option value="warranty">Warranty & Repairs</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">How can we help?</label>
                      <textarea
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Tell us about the tone or gear you are interested in..."
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none resize-none font-medium text-gray-900"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-70 disabled:pointer-events-none text-white px-8 py-4 rounded-2xl font-bold transition-all active:scale-[0.98] shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2 mt-2"
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                </div>

                {/* Sidebar Information */}
                <div className="lg:col-span-5 bg-gray-900 p-8 md:p-12 xl:p-16 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <ShieldCheck className="w-48 h-48 -mr-10 -mt-10" />
                  </div>
                  
                  <div className="relative z-10">
                    <h2 className="text-2xl font-extrabold mb-4 tracking-tight">Direct Contact</h2>
                    <p className="text-gray-400 mb-10 leading-relaxed font-medium">
                      Our team consists of active musicians and technicians. We're here Monday through Saturday to help you find your next heirloom instrument.
                    </p>

                    <div className="space-y-8">
                      {contactInfo.map((info, index) => (
                        <div key={index} className="flex group items-center">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mr-5 shrink-0 transition-all duration-300 shadow-sm ${info.bg}`}>
                            <info.icon className={`w-6 h-6 transition-colors duration-300 ${info.color}`} />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                              {info.title}
                            </p>
                            <a href={info.link} className="text-lg font-bold hover:text-indigo-400 transition-colors">
                              {info.details}
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md">
                      <div className="flex items-center gap-3 mb-5 text-indigo-400">
                        <Clock className="w-5 h-5" />
                        <h3 className="font-extrabold tracking-wide">Store Hours</h3>
                      </div>
                      <div className="space-y-3 text-sm text-gray-300 font-medium">
                        <div className="flex justify-between items-center">
                          <span>Mon — Fri</span>
                          <span className="font-mono bg-white/10 px-2 py-1 rounded text-white">10:00 - 19:00</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Saturday</span>
                          <span className="font-mono bg-white/10 px-2 py-1 rounded text-white">11:00 - 17:00</span>
                        </div>
                        <div className="flex justify-between items-center text-rose-400 pt-2 border-t border-white/10">
                          <span>Sunday</span>
                          <span className="font-bold uppercase tracking-widest text-[10px]">Closed</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

































// import React, { useState } from 'react';
// import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Music, ShieldCheck } from 'lucide-react';
// import { useTranslation } from 'react-i18next';
// import { toast } from 'react-toastify';
// import Header from '../components/Header';
// import Footer from '../components/Footer';

// export default function Contact() {
//   const { t } = useTranslation();
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     subject: '',
//     message: ''
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setTimeout(() => {
//       toast.success(t('contact.form.success') || "Message sent to our gear experts!");
//       setFormData({ name: '', email: '', subject: '', message: '' });
//       setIsSubmitting(false);
//     }, 1000);
//   };

//   const contactInfo = [
//     {
//       icon: Mail,
//       title: "Expert Advice",
//       details: 'support@audiovault.com',
//       link: 'mailto:support@audiovault.com',
//       color: 'text-emerald-600',
//       bg: 'bg-emerald-50'
//     },
//     {
//       icon: Phone,
//       title: "Speak with a Musician",
//       details: '+251 11 123 4567',
//       link: 'tel:+251111234567',
//       color: 'text-blue-600',
//       bg: 'bg-blue-50'
//     },
//     {
//       icon: MapPin,
//       title: "Our Showroom",
//       details: 'Bole Road, Addis Ababa',
//       link: '#',
//       color: 'text-rose-600',
//       bg: 'bg-rose-50'
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-slate-50/50">
//       <Header />
      
//       <main>
//         {/* Hero Section */}
//         <section className="relative overflow-hidden bg-white pt-16 pb-32">
//           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
//             <Music className="absolute top-10 left-10 w-64 h-64 text-blue-600 rotate-12" />
//             <div className="absolute bottom-10 right-10 w-72 h-72 bg-indigo-400 rounded-full blur-3xl opacity-20"></div>
//           </div>
          
//           <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//             <span className="inline-block px-4 py-1.5 mb-4 text-sm font-semibold tracking-wide text-blue-600 uppercase bg-blue-50 rounded-full">
//               Concierge Service
//             </span>
//             <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
//               Let’s Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">Signature Sound</span>
//             </h1>
//             <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
//               Whether you need a video demo of a specific guitar or advice on studio monitors, our experts are ready to help.
//             </p>
//           </div>
//         </section>

//         {/* Main Contact Card */}
//         <section className="-mt-20 relative z-10 pb-20">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="bg-white rounded-3xl shadow-2xl shadow-blue-900/5 overflow-hidden border border-slate-100">
//               <div className="grid grid-cols-1 lg:grid-cols-12">
                
//                 {/* Form Column */}
//                 <div className="lg:col-span-7 p-8 md:p-12">
//                   <div className="flex items-center gap-3 mb-8">
//                     <div className="p-2 bg-blue-600 rounded-lg">
//                       <MessageCircle className="w-6 h-6 text-white" />
//                     </div>
//                     <h2 className="text-2xl font-bold text-slate-900">Message the Shop</h2>
//                   </div>

//                   <form onSubmit={handleSubmit} className="space-y-5">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
//                       <div className="space-y-2">
//                         <label className="text-sm font-semibold text-slate-700 ml-1">Your Name</label>
//                         <input
//                           type="text"
//                           name="name"
//                           value={formData.name}
//                           onChange={handleChange}
//                           required
//                           className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
//                         />
//                       </div>
//                       <div className="space-y-2">
//                         <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
//                         <input
//                           type="email"
//                           name="email"
//                           value={formData.email}
//                           onChange={handleChange}
//                           required
//                           className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none"
//                         />
//                       </div>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-sm font-semibold text-slate-700 ml-1">What are you looking for?</label>
//                       <select
//                         name="subject"
//                         value={formData.subject}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none appearance-none"
//                       >
//                         <option value="">Select a topic</option>
//                         <option value="demo">Request a Video Demo</option>
//                         <option value="shipping">Shipping & Logistics</option>
//                         <option value="custom">Custom Shop / Pre-Orders</option>
//                         <option value="warranty">Warranty & Repairs</option>
//                       </select>
//                     </div>

//                     <div className="space-y-2">
//                       <label className="text-sm font-semibold text-slate-700 ml-1">How can we help?</label>
//                       <textarea
//                         name="message"
//                         rows={5}
//                         value={formData.message}
//                         onChange={handleChange}
//                         required
//                         placeholder="Tell us about the tone or gear you are interested in..."
//                         className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none resize-none"
//                       />
//                     </div>

//                     <button
//                       type="submit"
//                       disabled={isSubmitting}
//                       className="group w-full bg-slate-900 hover:bg-blue-600 disabled:bg-slate-400 text-white px-8 py-4 rounded-xl font-bold transition-all transform active:scale-[0.98] shadow-lg flex items-center justify-center gap-2"
//                     >
//                       {isSubmitting ? (
//                         <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
//                       ) : (
//                         <>
//                           <span>Send Message</span>
//                           <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
//                         </>
//                       )}
//                     </button>
//                   </form>
//                 </div>

//                 {/* Sidebar Information */}
//                 <div className="lg:col-span-5 bg-slate-900 p-8 md:p-12 text-white relative">
//                   <div className="absolute top-0 right-0 p-8 opacity-10">
//                     <ShieldCheck className="w-32 h-32" />
//                   </div>
                  
//                   <h2 className="text-2xl font-bold mb-4">Direct Contact</h2>
//                   <p className="text-slate-400 mb-10 leading-relaxed">
//                     Our team consists of active musicians and technicians. We're here Monday through Saturday to help you find your next heirloom instrument.
//                   </p>

//                   <div className="space-y-8">
//                     {contactInfo.map((info, index) => (
//                       <div key={index} className="flex group items-center">
//                         <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mr-4 shrink-0 transition-transform group-hover:scale-110 ${info.bg}`}>
//                           <info.icon className={`w-6 h-6 ${info.color}`} />
//                         </div>
//                         <div>
//                           <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-0.5">
//                             {info.title}
//                           </p>
//                           <a href={info.link} className="text-lg font-semibold hover:text-blue-400 transition-colors">
//                             {info.details}
//                           </a>
//                         </div>
//                       </div>
//                     ))}
//                   </div>

//                   <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
//                     <div className="flex items-center gap-2 mb-4 text-blue-400">
//                       <Clock className="w-5 h-5" />
//                       <h3 className="font-bold">Store Hours</h3>
//                     </div>
//                     <div className="space-y-2 text-sm text-slate-300">
//                       <div className="flex justify-between">
//                         <span>Mon — Fri</span>
//                         <span className="font-mono">10:00 - 19:00</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span>Saturday</span>
//                         <span className="font-mono">11:00 - 17:00</span>
//                       </div>
//                       <div className="flex justify-between text-rose-400">
//                         <span>Sunday</span>
//                         <span className="font-mono uppercase">Closed</span>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Showroom/Map Section Placeholder */}
//         {/* <section className="py-24 bg-white">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//               <div>
//                 <h2 className="text-3xl font-bold text-slate-900 mb-6">Visit the Vault</h2>
//                 <p className="text-slate-600 mb-6 leading-relaxed">
//                   Experience our collection in person. Our climate-controlled showroom features private testing rooms where you can hear gear exactly how it was meant to be heard.
//                 </p>
//                 <div className="flex gap-4">
//                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex-1">
//                     <p className="text-sm font-bold text-slate-900">Private Demo</p>
//                     <p className="text-xs text-slate-500">Book a 1-hour session with a specialist.</p>
//                   </div>
//                   <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex-1">
//                     <p className="text-sm font-bold text-slate-900">Curbside Pickup</p>
//                     <p className="text-xs text-slate-500">Ready in 2 hours for in-stock gear.</p>
//                   </div>
//                 </div>
//               </div>
//               <div className="h-96 bg-slate-200 rounded-3xl overflow-hidden relative border-8 border-white shadow-xl">
//                  <div className="absolute inset-0 bg-slate-300 flex items-center justify-center">
//                     <p className="text-slate-500 font-medium italic">Interactive Map Placeholder</p>
//                  </div>
//               </div>
//             </div>
//           </div>
//         </section> */}
//       </main>

//       <Footer />
//     </div>
//   );
// }