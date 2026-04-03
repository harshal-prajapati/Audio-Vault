import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, LogIn, Music, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const from = location.state?.from?.pathname || '/';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock authentication
    setTimeout(() => {
      const mockUser = {
        id: '1',
        name: 'Alex Musician',
        email: formData.email,
        role: 'customer' 
      };

      localStorage.setItem('token', 'mock-jwt-token');
      localStorage.setItem('user', JSON.stringify(mockUser));
      
      toast.success(t('Welcome back to the Vault!'));
      
      // Redirect to where they came from or Home
      navigate(from, { replace: true });
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decorative Blurs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <Link to="/" className="flex flex-col items-center group">
            <div className="w-16 h-16 bg-slate-950 rounded-[2rem] flex items-center justify-center transition-all duration-500 group-hover:rotate-[15deg] shadow-2xl mb-4">
              <span className="text-white font-black text-2xl italic">V</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter">
              AUDIO<span className="text-blue-600">VAULT</span>
            </h2>
          </Link>
        </div>
        <p className="mt-4 text-center text-slate-500 font-medium">
          {/* {t('Sign in to access your gear & orders')} */}
          {t('Sign in to access')}
        </p>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white/80 backdrop-blur-xl py-10 px-6 shadow-2xl shadow-slate-200 sm:rounded-[2.5rem] sm:px-12 border border-white">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-xs font-black text-slate-400 uppercase tracking-widest ml-1 mb-2">
                {t('Email Address')}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="artist@audiovault.com"
                value={formData.email}
                onChange={handleChange}
                className="block w-full px-5 py-4 bg-slate-100/50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
              />
            </div>

            <div>
              <div className="flex justify-between items-center ml-1 mb-2">
                <label htmlFor="password" className="block text-xs font-black text-slate-400 uppercase tracking-widest">
                  {t('Password')}
                </label>
                {/* <Link to="/forgot-password" size="sm" className="text-xs font-bold text-blue-600 hover:text-blue-700">
                   {t('Forgot?')}
                </Link> */}
              </div>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full px-5 py-4 bg-slate-100/50 border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-blue-600 transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center items-center py-4 px-6 rounded-2xl text-base font-black text-white bg-slate-950 hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all shadow-xl disabled:bg-slate-400 disabled:shadow-none active:scale-[0.98]"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{t('Enter the Vault')}</span>
                    <LogIn className="w-5 h-5 ml-3" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* <div className="mt-8 pt-8 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-500 font-medium">
              {t(`New to AudioVault?`)}{' '}
              <Link to="/register" className="font-bold text-blue-600 hover:underline">
                {t('Create an Account')}
              </Link>
            </p>
          </div> */}
        </div>

        {/* Security Badge */}
        {/* <div className="mt-8 flex items-center justify-center gap-2 text-slate-400">
           <ShieldCheck className="w-4 h-4 text-emerald-500" />
           <span className="text-[10px] font-bold uppercase tracking-widest">Secure encrypted session</span>
        </div> */}
      </div>
    </div>
  );
}