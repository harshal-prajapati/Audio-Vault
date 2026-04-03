import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold">{t('Join the Symphony')}</h3>
            <p className="text-slate-400 text-sm mt-1">{t('Get weekly gear deals and masterclasses delivered to your inbox.')}</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <input 
              type="email" 
              placeholder={t('Enter your email')} 
              className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 flex-1 md:w-64"
            />
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-xl text-sm font-bold transition-colors">
              {t('Subscribe')}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
                <span className="text-white font-black text-lg italic">V</span>
              </div>
              <span className="text-xl font-black tracking-tighter uppercase">
                Audio<span className="text-blue-600">Vault</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              {t('Premium musical instruments for professionals and aspiring artists. We curate the finest gear to help you find your signature sound.')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-900 rounded-lg hover:text-blue-400 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-900 rounded-lg hover:text-blue-400 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-900 rounded-lg hover:text-blue-400 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-900 rounded-lg hover:text-blue-400 transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">{t('Shop')}</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/instruments" className="hover:text-blue-400 transition-colors">{t('Guitars')}</Link></li>
              <li><Link to="/instruments" className="hover:text-blue-400 transition-colors">{t('Keyboards & Pianos')}</Link></li>
              <li><Link to="/instruments" className="hover:text-blue-400 transition-colors">{t('Drums & Percussion')}</Link></li>
              <li><Link to="/instruments" className="hover:text-blue-400 transition-colors">{t('Recording Gear')}</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">{t('Support')}</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">{t('About Us')}</Link></li>
              <li><Link to="/contact" className="hover:text-blue-400 transition-colors">{t('Contact Specialist')}</Link></li>
              <li><Link to="/shipping" className="hover:text-blue-400 transition-colors">{t('Shipping Policy')}</Link></li>
              <li><Link to="/faq" className="hover:text-blue-400 transition-colors">{t('FAQs')}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">{t('Get in Touch')}</h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
                <span>Bole Road, Addis Ababa, Ethiopia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-600 shrink-0" />
                <span>+251 11 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                <span>support@audiovault.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © {currentYear} AudioVault. {t('Crafted for musicians by musicians.')}
          </p>
          
          {/* Payment Icons Placeholder */}
          <div className="flex items-center gap-4 grayscale opacity-50">
            <div className="h-6 w-10 bg-slate-800 rounded"></div>
            <div className="h-6 w-10 bg-slate-800 rounded"></div>
            <div className="h-6 w-10 bg-slate-800 rounded"></div>
            <div className="h-6 w-10 bg-slate-800 rounded"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}






















// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Facebook, Twitter, Linkedin, Mail } from 'lucide-react';
// import { useTranslation } from 'react-i18next';

// export default function Footer() {
//   const { t } = useTranslation();
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="bg-gray-900 text-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//           <div className="col-span-1 md:col-span-2">
//             <div className="flex items-center space-x-2 mb-4">
//               <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
//                 <span className="text-white font-bold text-sm">IS</span>
//               </div>
//               <span className="text-xl font-bold">{t('Instrument Shop')}</span>
//             </div>
//             <p className="text-gray-300 mb-4 max-w-md">
//               {t('Connecting Musicians with better instruments and empowering their artistic growth')}
//             </p>
//             <div className="flex space-x-4">
//               <a
//                 href="#"
//                 className="text-gray-400 hover:text-white transition-colors"
//                 aria-label="Facebook"
//               >
//                 <Facebook className="w-5 h-5" />
//               </a>
//               <a
//                 href="#"
//                 className="text-gray-400 hover:text-white transition-colors"
//                 aria-label="Twitter"
//               >
//                 <Twitter className="w-5 h-5" />
//               </a>
//               <a
//                 href="#"
//                 className="text-gray-400 hover:text-white transition-colors"
//                 aria-label="LinkedIn"
//               >
//                 <Linkedin className="w-5 h-5" />
//               </a>
//               <a
//                 href="mailto:contact@jobmanager.com"
//                 className="text-gray-400 hover:text-white transition-colors"
//                 aria-label="Email"
//               >
//                 <Mail className="w-5 h-5" />
//               </a>
//             </div>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold mb-4">{t('Quick Links')}</h3>
//             <ul className="space-y-2">
//               <li>
//                 <Link to="/jobs" className="text-gray-300 hover:text-white transition-colors">
//                   {t('Instruments')}
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/about" className="text-gray-300 hover:text-white transition-colors">
//                   {t('About')}
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">
//                   {t('Contact')}
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/help" className="text-gray-300 hover:text-white transition-colors">
//                   {t('Help')}
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-lg font-semibold mb-4">{t('Legal')}</h3>
//             <ul className="space-y-2">
//               <li>
//                 <Link to="/privacy" className="text-gray-300 hover:text-white transition-colors">
//                   {t('Privacy Policy')}
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/terms" className="text-gray-300 hover:text-white transition-colors">
//                   {t('Terms of Service')}
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/cookies" className="text-gray-300 hover:text-white transition-colors">
//                   {t('Cookies Policy')}
//                 </Link>
//               </li>
//             </ul>
//           </div>
//         </div>

//         <div className="border-t border-gray-800 mt-8 pt-8 text-center">
//           <p className="text-gray-400">
//             © {currentYear} {t('InstrumentShop')}. {t('All rights reserved')}
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }