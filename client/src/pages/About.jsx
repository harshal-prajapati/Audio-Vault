import React from 'react';
import { Music, ShieldCheck, Truck, Headphones, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function About() {
  const { t } = useTranslation();

  const values = [
    {
      icon: ShieldCheck,
      title: "Authenticity Guaranteed",
      description: "Every instrument is verified and inspected by our master luthiers before it reaches your hands.",
      theme: 'text-indigo-600 bg-indigo-50 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-indigo-600 group-hover:text-white group-hover:shadow-indigo-200'
    },
    {
      icon: Truck,
      title: "Safe Global Shipping",
      description: "We use climate-controlled packaging and specialized carriers to ensure your gear arrives in tune.",
      theme: 'text-cyan-600 bg-cyan-50 group-hover:bg-gradient-to-br group-hover:from-cyan-400 group-hover:to-cyan-600 group-hover:text-white group-hover:shadow-cyan-200'
    },
    {
      icon: Headphones,
      title: "Expert Support",
      description: "Our team consists of active musicians who understand the gear they sell inside and out.",
      theme: 'text-purple-600 bg-purple-50 group-hover:bg-gradient-to-br group-hover:from-purple-500 group-hover:to-purple-600 group-hover:text-white group-hover:shadow-purple-200'
    },
    {
      icon: Music,
      title: "Musical Passion",
      description: "We don't just sell tools; we provide the means for your creative expression and artistic soul.",
      theme: 'text-emerald-600 bg-emerald-50 group-hover:bg-gradient-to-br group-hover:from-emerald-400 group-hover:to-emerald-600 group-hover:text-white group-hover:shadow-emerald-200'
    }
  ];

  const team = [
    {
      name: 'Elias Thorne',
      role: 'Master Luthier & Founder',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Over 20 years of experience restoring vintage guitars and orchestral strings.'
    },
    {
      name: 'Sarah Chen',
      role: 'Head of Quality Control',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'A professional percussionist dedicated to ensuring every kit sounds studio-ready.'
    },
    {
      name: 'Marcus Bekele',
      role: 'Vintage Gear Specialist',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Traverses the globe to source the rarest synthesizers and analog equipment.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header />
      
      <main>
        {/* Modern Hero Section */}
        <section className="relative overflow-hidden bg-gray-900 pt-32 pb-24 md:pt-10 md:pb-10 text-white">
          {/* Ambient Gradient Background Blobs */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -ml-48 -mb-48 pointer-events-none"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-bold mb-6 backdrop-blur-md">
                <Sparkles className="w-4 h-4 mr-2 text-indigo-400" /> Our Resonance
              </div>
              <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-8 leading-[1.1]">
                Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">Craftsmanship</span> Meets Creativity
              </h2>
              <p className="text-lg leading-relaxed text-gray-400 font-medium">
                Started in a small workshop, we've grown into a global community for musicians seeking the perfect sound.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0">
            <div className="lg:flex lg:items-center lg:gap-10">
              <div className="relative lg:w-1/2">
                {/* Image wrapper with soft gradient backdrop */}
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-[3rem] transform translate-x-4 translate-y-4 -z-10"></div>
                <div className="relative z-10 p-2 bg-white rounded-[3rem] shadow-xl border border-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Instrument workshop"
                    className="w-full h-auto object-cover rounded-[2.5rem]"
                  />
                </div>
              </div>
              
              <div className="mt-16 lg:mt-0 lg:w-1/2">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 flex items-center gap-4 tracking-tight">
                  <div className="h-10 w-1.5 bg-gradient-to-b from-indigo-500 to-purple-600 rounded-full"></div>
                  The Luthier’s Standard
                </h2>
                <p className="text-lg text-gray-600 mb-6 font-medium leading-relaxed">
                  We believe that an instrument is an extension of the artist. Our mission is to bridge the gap between world-class makers and passionate performers.
                </p>
                <p className="text-gray-500 text-base leading-relaxed">
                  Whether you are picking up your first guitar or looking for a heirloom-quality grand piano, we treat every sale as the beginning of a lifelong musical partnership.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-6 bg-white border-y border-gray-100 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-50/50 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 relative z-10">
            <div className="text-center mb-6">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Why Musicians Choose Us</h2>
              <div className="h-1.5 w-28 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <div key={index} className="group p-4 rounded-[2rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-indigo-100/50 hover:-translate-y-1.5 transition-all duration-300">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-all duration-500 ${value.theme}`}>
                    <value.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-500 font-medium leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        {/* <section className="py-6 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-1 tracking-tight">Meet the Curators</h2>
              <p className="text-gray-500 font-medium max-w-xl mx-auto">The musicians and master technicians behind our collection.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {team.map((member, index) => (
                <div key={index} className="flex flex-col items-center group">
                  <div className="relative mb-6">
                    Gradient ring on hover
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-indigo-500 to-purple-500 rounded-full blur opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
                    <div className="p-1 bg-white rounded-full shadow-lg relative z-10 transition-transform duration-500 group-hover:scale-[1.03]">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-48 h-48 rounded-full object-cover border-4 border-gray-50"
                      />
                    </div>
                  </div>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-[10px] font-bold text-indigo-600 tracking-widest uppercase mb-4">
                    {member.role}
                  </p>
                  <p className="text-gray-500 text-sm text-center max-w-xs leading-relaxed font-medium">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* Stats Section */}
        <section className="py-4 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 rounded-[3rem] p-12 lg:p-10 shadow-2xl shadow-indigo-200 relative overflow-hidden">
              {/* Decorative background patterns */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[80px] -mr-32 -mt-32 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/10 rounded-full blur-[80px] -ml-32 -mb-32 pointer-events-none"></div>
              <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
              
              <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
                <div className="space-y-3">
                  <div className="text-5xl md:text-6xl font-extrabold text-white">12k+</div>
                  <div className="text-indigo-200 font-bold uppercase tracking-wider text-xs">Instruments Sold</div>
                </div>
                <div className="space-y-3">
                  <div className="text-5xl md:text-6xl font-extrabold text-white">50+</div>
                  <div className="text-indigo-200 font-bold uppercase tracking-wider text-xs">Partner Brands</div>
                </div>
                <div className="space-y-3">
                  <div className="text-5xl md:text-6xl font-extrabold text-white">24h</div>
                  <div className="text-indigo-200 font-bold uppercase tracking-wider text-xs">Expert Setup</div>
                </div>
                <div className="space-y-3">
                  <div className="text-5xl md:text-6xl font-extrabold text-white">4.9</div>
                  <div className="text-indigo-200 font-bold uppercase tracking-wider text-xs">Customer Rating</div>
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

























// import React from 'react';
// import { Music, ShieldCheck, Truck, Headphones, Star, Zap, Heart } from 'lucide-react';
// import { useTranslation } from 'react-i18next';
// import Header from '../components/Header';
// import Footer from '../components/Footer';

// export default function About() {
//   const { t } = useTranslation();

//   const values = [
//     {
//       icon: ShieldCheck,
//       title: "Authenticity Guaranteed",
//       description: "Every instrument is verified and inspected by our master luthiers before it reaches your hands.",
//       theme: 'text-blue-600 bg-blue-50'
//     },
//     {
//       icon: Truck,
//       title: "Safe Global Shipping",
//       description: "We use climate-controlled packaging and specialized carriers to ensure your gear arrives in tune.",
//       theme: 'text-emerald-600 bg-emerald-50'
//     },
//     {
//       icon: Headphones,
//       title: "Expert Support",
//       description: "Our team consists of active musicians who understand the gear they sell inside and out.",
//       theme: 'text-rose-600 bg-rose-50'
//     },
//     {
//       icon: Music,
//       title: "Musical Passion",
//       description: "We don't just sell tools; we provide the means for your creative expression and artistic soul.",
//       theme: 'text-amber-600 bg-amber-50'
//     }
//   ];

//   const team = [
//     {
//       name: 'Elias Thorne',
//       role: 'Master Luthier & Founder',
//       image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
//       bio: 'Over 20 years of experience restoring vintage guitars and orchestral strings.'
//     },
//     {
//       name: 'Sarah Chen',
//       role: 'Head of Quality Control',
//       image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
//       bio: 'A professional percussionist dedicated to ensuring every kit sounds studio-ready.'
//     },
//     {
//       name: 'Marcus Bekele',
//       role: 'Vintage Gear Specialist',
//       image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
//       bio: 'Traverses the globe to source the rarest synthesizers and analog equipment.'
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Header />
      
//       <main>
//         {/* Modern Hero Section */}
//         <section className="relative overflow-hidden bg-slate-900 py-24 sm:py-32">
//           <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
//           <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
          
//           <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="text-center">
//               <h1 className="text-base font-semibold leading-7 text-blue-400 uppercase tracking-widest mb-4">
//                 Our Resonance
//               </h1>
//               <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl mb-8">
//                 Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Craftsmanship</span> Meets Creativity
//               </h2>
//               <p className="mx-auto max-w-2xl text-lg leading-8 text-slate-300">
//                 Started in a small workshop, we've grown into a global community for musicians seeking the perfect sound.
//               </p>
//             </div>
//           </div>
//         </section>

//         {/* Mission Section */}
//         <section className="py-24 relative">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="lg:flex lg:items-center lg:gap-16">
//               <div className="relative lg:w-1/2">
//                 <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
//                   <img
//                     src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
//                     alt="Instrument workshop"
//                     className="w-full h-auto object-cover"
//                   />
//                 </div>
//                 <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-blue-100 rounded-2xl -z-0"></div>
//               </div>
              
//               <div className="mt-16 lg:mt-0 lg:w-1/2">
//                 <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-2">
//                   <div className="h-8 w-1 bg-blue-600 rounded-full"></div>
//                   The Luthier’s Standard
//                 </h2>
//                 <p className="text-xl text-slate-600 mb-6 font-light leading-relaxed">
//                   We believe that an instrument is an extension of the artist. Our mission is to bridge the gap between world-class makers and passionate performers.
//                 </p>
//                 <p className="text-slate-500 text-lg leading-relaxed">
//                   Whether you are picking up your first guitar or looking for a heirloom-quality grand piano, we treat every sale as the beginning of a musical partnership.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Values Section */}
//         <section className="py-24 bg-white border-y border-slate-100">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="text-center mb-20">
//               <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Musicians Choose Us</h2>
//               <div className="h-1.5 w-20 bg-blue-600 mx-auto rounded-full"></div>
//             </div>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
//               {values.map((value, index) => (
//                 <div key={index} className="group p-8 rounded-3xl bg-slate-50 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
//                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${value.theme}`}>
//                     <value.icon className="w-7 h-7" />
//                   </div>
//                   <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
//                     {value.title}
//                   </h3>
//                   <p className="text-slate-600 leading-relaxed">
//                     {value.description}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Team Section */}
//         <section className="py-24">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="text-center mb-20">
//               <h2 className="text-3xl font-bold text-slate-900 mb-4">Meet the Curators</h2>
//               <p className="text-slate-500 max-w-xl mx-auto">The musicians and technicians behind our collection.</p>
//             </div>
            
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
//               {team.map((member, index) => (
//                 <div key={index} className="flex flex-col items-center group">
//                   <div className="relative mb-6">
//                     <div className="absolute inset-0 bg-blue-600 rounded-full scale-105 opacity-0 group-hover:opacity-10 group-hover:scale-110 transition-all duration-300"></div>
//                     <img
//                       src={member.image}
//                       alt={member.name}
//                       className="w-48 h-48 rounded-full object-cover border-4 border-white shadow-lg relative z-10 transition-transform duration-300 group-hover:scale-[1.02]"
//                     />
//                   </div>
//                   <h3 className="text-2xl font-bold text-slate-900 mb-1">{member.name}</h3>
//                   <p className="text-blue-600 font-semibold mb-4 text-sm tracking-widest uppercase">
//                     {member.role}
//                   </p>
//                   <p className="text-slate-600 text-center max-w-xs leading-relaxed">
//                     {member.bio}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Stats Section */}
//         <section className="pb-24">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-[3rem] p-12 lg:p-20 shadow-2xl relative overflow-hidden">
//               <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
              
//               <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
//                 <div className="space-y-2">
//                   <div className="text-5xl font-black text-white">12k+</div>
//                   <div className="text-blue-100 font-medium uppercase tracking-wider text-xs">Instruments Sold</div>
//                 </div>
//                 <div className="space-y-2">
//                   <div className="text-5xl font-black text-white">50+</div>
//                   <div className="text-blue-100 font-medium uppercase tracking-wider text-xs">Partner Brands</div>
//                 </div>
//                 <div className="space-y-2">
//                   <div className="text-5xl font-black text-white">24h</div>
//                   <div className="text-blue-100 font-medium uppercase tracking-wider text-xs">Expert Setup</div>
//                 </div>
//                 <div className="space-y-2">
//                   <div className="text-5xl font-black text-white">4.9/5</div>
//                   <div className="text-blue-100 font-medium uppercase tracking-wider text-xs">Customer Rating</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>

//       <Footer />
//     </div>
//   );
// }