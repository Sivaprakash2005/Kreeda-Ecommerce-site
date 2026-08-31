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
  User,
  Phone,
  ArrowRight,
  Check,
  Trophy,
  Gift,
  Percent,
} from 'lucide-react';
import { login } from '@/lib/store/authSlice';

export default function SignupPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const passwordStrength = (() => {
    const p = formData.password;
    if (!p) return 0;
    let score = 0;
    if (p.length >= 6) score++;
    if (p.length >= 10) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^a-zA-Z0-9]/.test(p)) score++;
    return score;
  })();

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Excellent'][passwordStrength];
  const strengthColor = ['', 'bg-kreeda-red', 'bg-orange-400', 'bg-yellow-400', 'bg-green-400', 'bg-green-500'][passwordStrength];

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.name.trim()) e.name = 'Name is required';
    if (!formData.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Enter a valid email';
    if (!formData.phone) e.phone = 'Phone is required';
    else if (!/^\+?\d{10,13}$/.test(formData.phone.replace(/\s/g, ''))) e.phone = 'Enter a valid phone number';
    if (!formData.password) e.password = 'Password is required';
    else if (formData.password.length < 6) e.password = 'At least 6 characters';
    if (formData.password !== formData.confirmPassword) e.confirmPassword = 'Passwords do not match';
    if (!agreedTerms) e.terms = 'You must accept the terms';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    dispatch(
      login({
        id: 'u1',
        name: formData.name,
        email: formData.email,
        avatar: '',
        phone: formData.phone,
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
      <div className="hidden lg:flex lg:w-[45%] relative gradient-hero items-center justify-center p-12">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-96 h-96 bg-kreeda-red/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-72 h-72 bg-kreeda-gold/5 rounded-full blur-3xl" />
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
              Join the
              <br />
              <span className="text-gradient-gold">Elite Squad.</span>
            </h1>
            <p className="text-white/40 mt-4 text-sm leading-relaxed">
              Create your KREEDA account and unlock exclusive member benefits.
            </p>
          </motion.div>

          <div className="mt-12 space-y-4">
            {[
              { icon: Gift, text: '15% off your first order' },
              { icon: Trophy, text: 'Earn rewards on every purchase' },
              { icon: Percent, text: 'Early access to flash sales' },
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
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-white overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md py-8"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl gradient-dark flex items-center justify-center">
              <span className="text-kreeda-gold font-black text-lg">K</span>
            </div>
            <span className="text-xl font-black tracking-tight">KREEDA</span>
          </div>

          <h2 className="text-3xl font-black text-kreeda-black tracking-tight">
            Create Account
          </h2>
          <p className="text-kreeda-gray-400 mt-2 text-sm">
            Already have an account?{' '}
            <Link href="/login" className="text-kreeda-gold font-semibold hover:text-kreeda-gold-dark transition-colors">
              Sign in
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-kreeda-gray-700 mb-2">Full Name</label>
              <div className="input-group-flipkart">
                <div className="icon-box">
                  <User size={18} />
                </div>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Your full name"
                  className={`input-flipkart ${errors.name ? 'text-kreeda-red' : ''}`}
                  id="signup-name"
                  suppressHydrationWarning={true}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-kreeda-gray-700 mb-2">Email Address</label>
              <div className="input-group-flipkart">
                <div className="icon-box">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  className={`input-flipkart ${errors.email ? 'text-kreeda-red' : ''}`}
                  id="signup-email"
                  suppressHydrationWarning={true}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-kreeda-gray-700 mb-2">Phone Number</label>
              <div className="input-group-flipkart">
                <div className="icon-box">
                  <Phone size={18} />
                </div>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  className={`input-flipkart ${errors.phone ? 'text-kreeda-red' : ''}`}
                  id="signup-phone"
                  suppressHydrationWarning={true}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-kreeda-gray-700 mb-2">Password</label>
              <div className="input-group-flipkart">
                <div className="icon-box">
                  <Lock size={18} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="Create a strong password"
                  className={`input-flipkart ${errors.password ? 'text-kreeda-red' : ''}`}
                  id="signup-password"
                  suppressHydrationWarning={true}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="px-4 text-kreeda-gray-400 hover:text-kreeda-gray-600">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {/* Password Strength */}
              {formData.password && (
                <div className="mt-2">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= passwordStrength ? strengthColor : 'bg-kreeda-gray-200'}`} />
                    ))}
                  </div>
                  <p className="text-xs text-kreeda-gray-400 mt-1">{strengthLabel}</p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-kreeda-gray-700 mb-2">Confirm Password</label>
              <div className="input-group-flipkart">
                <div className="icon-box">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                  placeholder="Confirm your password"
                  className={`input-flipkart ${errors.confirmPassword ? 'text-kreeda-red' : ''}`}
                  id="signup-confirm"
                  suppressHydrationWarning={true}
                />
                {formData.confirmPassword && formData.password === formData.confirmPassword && (
                  <div className="px-4">
                    <Check size={18} className="text-green-500" />
                  </div>
                )}
                {errors.confirmPassword && <p className="text-xs text-kreeda-red mt-1.5 ml-1">{errors.confirmPassword}</p>}
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                checked={agreedTerms}
                onChange={() => { setAgreedTerms(!agreedTerms); setErrors((p) => ({ ...p, terms: '' })); }}
                className="w-4 h-4 mt-0.5 rounded border-kreeda-gray-300 text-kreeda-gold focus:ring-kreeda-gold/30 accent-amber-500"
              />
              <label htmlFor="terms" className="text-xs text-kreeda-gray-500 leading-relaxed">
                I agree to the{' '}
                <Link href="/terms" className="text-kreeda-gold font-semibold">Terms of Service</Link> and{' '}
                <Link href="/privacy" className="text-kreeda-gold font-semibold">Privacy Policy</Link>
              </label>
            </div>
            {errors.terms && <p className="text-xs text-kreeda-red ml-1">{errors.terms}</p>}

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
                  Creating account...
                </div>
              ) : (
                <>
                  Create Account <ArrowRight size={16} />
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
