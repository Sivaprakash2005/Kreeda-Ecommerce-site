'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowLeft, ArrowRight, Check, KeyRound } from 'lucide-react';

type Step = 'email' | 'sent' | 'reset';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetErrors, setResetErrors] = useState<Record<string, string>>({});
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleSendReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) { setError('Email is required'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Enter a valid email'); return; }

    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    setStep('sent');
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!newPassword) errs.newPassword = 'Password is required';
    else if (newPassword.length < 6) errs.newPassword = 'At least 6 characters';
    if (newPassword !== confirmPassword) errs.confirmPassword = 'Passwords do not match';
    setResetErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    setResetSuccess(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-kreeda-gray-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-kreeda-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-kreeda-red/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="bg-white rounded-3xl shadow-kreeda border border-kreeda-gray-100 p-8 sm:p-10">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl gradient-dark flex items-center justify-center">
              <span className="text-kreeda-gold font-black text-lg">K</span>
            </div>
            <span className="text-xl font-black tracking-tight">KREEDA</span>
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Enter Email */}
            {step === 'email' && (
              <motion.div key="email" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="w-14 h-14 bg-kreeda-gold/10 rounded-2xl flex items-center justify-center mb-6">
                  <KeyRound size={24} className="text-kreeda-gold" />
                </div>
                <h2 className="text-2xl font-black text-kreeda-black tracking-tight">Forgot Password?</h2>
                <p className="text-kreeda-gray-400 mt-2 text-sm">
                  No worries! Enter your email and we&apos;ll send you a reset link.
                </p>

                <form onSubmit={handleSendReset} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-kreeda-gray-700 mb-2">Email Address</label>
                    <div className="relative">
                      <Mail size={18} className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-kreeda-gray-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(''); }}
                        placeholder="you@example.com"
                        className={`w-full pl-12 pr-4 py-3.5 bg-kreeda-gray-50 rounded-xl text-sm text-kreeda-black placeholder:text-kreeda-gray-400 focus:outline-none focus:ring-2 transition-all border ${
                          error ? 'border-kreeda-red focus:ring-kreeda-red/20' : 'border-transparent focus:ring-kreeda-gold/30 focus:border-kreeda-gold/20'
                        }`}
                        id="forgot-email"
                      />
                      {error && <p className="text-xs text-kreeda-red mt-1.5 ml-1">{error}</p>}
                    </div>
                  </div>
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 py-4 gradient-gold text-kreeda-black font-bold rounded-xl text-sm hover:shadow-kreeda-gold transition-all disabled:opacity-60"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-kreeda-black/20 border-t-kreeda-black rounded-full animate-spin" />
                        Sending...
                      </div>
                    ) : (
                      <>Send Reset Link <ArrowRight size={16} /></>
                    )}
                  </motion.button>
                </form>

                <Link href="/login" className="flex items-center justify-center gap-2 mt-6 text-sm text-kreeda-gray-500 hover:text-kreeda-black font-medium transition-colors">
                  <ArrowLeft size={16} /> Back to Sign In
                </Link>
              </motion.div>
            )}

            {/* Step 2: Email Sent */}
            {step === 'sent' && (
              <motion.div key="sent" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
                    <Check size={28} className="text-green-500" />
                  </motion.div>
                </div>
                <h2 className="text-2xl font-black text-kreeda-black tracking-tight">Check Your Email</h2>
                <p className="text-kreeda-gray-400 mt-3 text-sm leading-relaxed">
                  We&apos;ve sent a password reset link to
                  <br />
                  <span className="font-semibold text-kreeda-black">{email}</span>
                </p>

                <div className="mt-6 p-4 bg-kreeda-gray-50 rounded-xl text-xs text-kreeda-gray-500 leading-relaxed">
                  Didn&apos;t receive the email? Check your spam folder or{' '}
                  <button onClick={() => setStep('email')} className="text-kreeda-gold font-semibold hover:text-kreeda-gold-dark">try again</button>.
                </div>

                <button
                  onClick={() => setStep('reset')}
                  className="w-full flex items-center justify-center gap-2 mt-6 py-4 gradient-gold text-kreeda-black font-bold rounded-xl text-sm hover:shadow-kreeda-gold transition-all"
                >
                  I have the code, reset password <ArrowRight size={16} />
                </button>

                <Link href="/login" className="flex items-center justify-center gap-2 mt-4 text-sm text-kreeda-gray-500 hover:text-kreeda-black font-medium transition-colors">
                  <ArrowLeft size={16} /> Back to Sign In
                </Link>
              </motion.div>
            )}

            {/* Step 3: Reset Password */}
            {step === 'reset' && !resetSuccess && (
              <motion.div key="reset" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="w-14 h-14 bg-kreeda-gold/10 rounded-2xl flex items-center justify-center mb-6">
                  <KeyRound size={24} className="text-kreeda-gold" />
                </div>
                <h2 className="text-2xl font-black text-kreeda-black tracking-tight">Reset Password</h2>
                <p className="text-kreeda-gray-400 mt-2 text-sm">Enter your new password below.</p>

                <form onSubmit={handleResetPassword} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-kreeda-gray-700 mb-2">New Password</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => { setNewPassword(e.target.value); setResetErrors((p) => ({ ...p, newPassword: '' })); }}
                      placeholder="Enter new password"
                      className={`w-full px-4 py-3.5 bg-kreeda-gray-50 rounded-xl text-sm text-kreeda-black placeholder:text-kreeda-gray-400 focus:outline-none focus:ring-2 transition-all border ${
                        resetErrors.newPassword ? 'border-kreeda-red focus:ring-kreeda-red/20' : 'border-transparent focus:ring-kreeda-gold/30 focus:border-kreeda-gold/20'
                      }`}
                    />
                    {resetErrors.newPassword && <p className="text-xs text-kreeda-red mt-1.5 ml-1">{resetErrors.newPassword}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-kreeda-gray-700 mb-2">Confirm Password</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => { setConfirmPassword(e.target.value); setResetErrors((p) => ({ ...p, confirmPassword: '' })); }}
                      placeholder="Confirm new password"
                      className={`w-full px-4 py-3.5 bg-kreeda-gray-50 rounded-xl text-sm text-kreeda-black placeholder:text-kreeda-gray-400 focus:outline-none focus:ring-2 transition-all border ${
                        resetErrors.confirmPassword ? 'border-kreeda-red focus:ring-kreeda-red/20' : 'border-transparent focus:ring-kreeda-gold/30 focus:border-kreeda-gold/20'
                      }`}
                    />
                    {resetErrors.confirmPassword && <p className="text-xs text-kreeda-red mt-1.5 ml-1">{resetErrors.confirmPassword}</p>}
                  </div>
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 py-4 gradient-gold text-kreeda-black font-bold rounded-xl text-sm hover:shadow-kreeda-gold transition-all disabled:opacity-60"
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-kreeda-black/20 border-t-kreeda-black rounded-full animate-spin" />
                        Resetting...
                      </div>
                    ) : (
                      <>Reset Password <ArrowRight size={16} /></>
                    )}
                  </motion.button>
                </form>
              </motion.div>
            )}

            {/* Success */}
            {resetSuccess && (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
                    <Check size={28} className="text-green-500" />
                  </motion.div>
                </div>
                <h2 className="text-2xl font-black text-kreeda-black tracking-tight">Password Reset!</h2>
                <p className="text-kreeda-gray-400 mt-3 text-sm">
                  Your password has been successfully reset. You can now sign in with your new password.
                </p>
                <Link
                  href="/login"
                  className="w-full flex items-center justify-center gap-2 mt-6 py-4 gradient-gold text-kreeda-black font-bold rounded-xl text-sm hover:shadow-kreeda-gold transition-all"
                >
                  Go to Sign In <ArrowRight size={16} />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
