'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  LogIn,
  ArrowRight,
  Zap,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { login } from '@/lib/store/authSlice';

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Enter a valid email';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    dispatch(
      login({
        id: 'u1',
        name: 'Arjun Patel',
        email,
        avatar: '',
        phone: '+91 98765 43210',
        role: 'customer',
        addresses: [],
        createdAt: new Date().toISOString(),
      })
    );
    setIsLoading(false);
    router.push('/');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel — Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative gradient-hero items-center justify-center p-12">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-kreeda-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-72 h-72 bg-kreeda-red/5 rounded-full blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
              backgroundSize: '60px 60px',
            }}
          />
        </div>
        <div className="relative z-10 max-w-md text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="w-24 h-24 gradient-gold rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-kreeda-gold">
              <span className="text-kreeda-black font-black text-4xl">K</span>
            </div>
            <h1 className="text-4xl font-black text-white tracking-tight">
              Welcome Back,
              <br />
              <span className="text-gradient-gold">Champion.</span>
            </h1>
            <p className="text-white/40 mt-4 text-sm leading-relaxed">
              Sign in to access your cart, orders, wishlist, and exclusive member deals.
            </p>
          </motion.div>

          <div className="mt-12 space-y-4">
            {[
              { icon: Zap, text: 'Lightning fast checkout' },
              { icon: ShieldCheck, text: 'Secure & encrypted payments' },
              { icon: Smartphone, text: 'Track orders in real-time' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.15 }}
                className="flex items-center gap-3 text-white/40"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <item.icon size={18} className="text-kreeda-gold" />
                </div>
                <span className="text-sm font-medium">{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl gradient-dark flex items-center justify-center">
              <span className="text-kreeda-gold font-black text-lg">K</span>
            </div>
            <span className="text-xl font-black tracking-tight">KREEDA</span>
          </div>

          <h2 className="text-3xl font-black text-kreeda-black tracking-tight">
            Sign In
          </h2>
          <p className="text-kreeda-gray-400 mt-2 text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-kreeda-gold font-semibold hover:text-kreeda-gold-dark transition-colors">
              Create one free
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-kreeda-gray-700 mb-2">
                Email Address
              </label>
              <div className="input-group-flipkart">
                <div className="icon-box">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
                  placeholder="Enter your email"
                  className={`input-flipkart ${
                    errors.email ? 'text-kreeda-red' : ''
                  }`}
                  id="login-email"
                  suppressHydrationWarning={true}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-kreeda-gray-700">
                  Password
                </label>
                <Link href="/forgot-password" className="text-xs text-kreeda-gold font-semibold hover:text-kreeda-gold-dark transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="input-group-flipkart">
                <div className="icon-box">
                  <Lock size={18} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }}
                  placeholder="Enter your password"
                  className={`input-flipkart ${
                    errors.password ? 'text-kreeda-red' : ''
                  }`}
                  id="login-password"
                  suppressHydrationWarning={true}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-4 text-kreeda-gray-400 hover:text-kreeda-gold transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 rounded border-kreeda-gray-300 text-kreeda-gold focus:ring-kreeda-gold/30 accent-amber-500"
              />
              <label htmlFor="remember" className="text-sm text-kreeda-gray-500">
                Remember me for 30 days
              </label>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2 py-4 gradient-gold text-kreeda-black font-bold rounded-xl text-sm hover:shadow-kreeda-gold transition-all duration-300 disabled:opacity-60"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-kreeda-black/20 border-t-kreeda-black rounded-full animate-spin" />
                  Signing in...
                </div>
              ) : (
                <>
                  <LogIn size={18} />
                  Sign In
                </>
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-kreeda-gray-200" />
            <span className="text-xs text-kreeda-gray-400 font-medium">or continue with</span>
            <div className="flex-1 h-px bg-kreeda-gray-200" />
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 bg-kreeda-gray-50 border border-kreeda-gray-200 rounded-xl text-sm font-semibold text-kreeda-gray-700 hover:bg-kreeda-gray-100 hover:border-kreeda-gray-300 transition-all">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-3 bg-kreeda-gray-50 border border-kreeda-gray-200 rounded-xl text-sm font-semibold text-kreeda-gray-700 hover:bg-kreeda-gray-100 hover:border-kreeda-gray-300 transition-all">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </button>
          </div>

          {/* Demo Account */}
          <div className="mt-8 p-4 bg-kreeda-gray-50 rounded-xl border border-kreeda-gray-100">
            <p className="text-xs text-kreeda-gray-500 font-medium mb-2">🧪 Demo Account</p>
            <button
              onClick={() => { setEmail('demo@kreeda.in'); setPassword('demo123456'); }}
              className="text-xs text-kreeda-gold font-semibold hover:text-kreeda-gold-dark transition-colors flex items-center gap-1"
            >
              Fill demo credentials <ArrowRight size={12} />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
