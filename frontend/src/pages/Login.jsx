import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn, CheckCircle2 } from 'lucide-react';

export default function Login() {
  const handleGoogleLogin = () => {
    window.location.href = "http://127.0.0.1:8000/login";
  };

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/landing');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Glassmorphism Card */}
        <div className="bg-glass rounded-3xl p-8 shadow-2xl relative overflow-hidden backdrop-blur-xl border border-white/10">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--color-brand-teal)] to-[var(--color-brand-mint)]" />

          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-white tracking-tight mb-2 font-[var(--font-heading)]">
              Email <span className="text-gradient">Detector</span>
            </h1>
            <p className="text-[var(--color-brand-gray-dark)] text-sm">Sign in to continue to the analysis platform.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-[var(--color-brand-gray-light)] ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--color-brand-gray-dark)] group-focus-within:text-[var(--color-brand-teal)] transition-colors">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  className="w-full pl-10 pr-4 py-3 bg-[var(--color-brand-navy)]/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent outline-none text-white transition-all placeholder-white/30"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[var(--color-brand-gray-light)] ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[var(--color-brand-gray-dark)] group-focus-within:text-[var(--color-brand-teal)] transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  className="w-full pl-10 pr-4 py-3 bg-[var(--color-brand-navy)]/50 border border-white/10 rounded-xl focus:ring-2 focus:ring-[var(--color-brand-teal)] focus:border-transparent outline-none text-white transition-all placeholder-white/30"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer group">
                <div className="relative flex items-center justify-center w-5 h-5 rounded border border-white/20 bg-[var(--color-brand-navy)]/50 group-hover:border-[var(--color-brand-teal)] transition-colors">
                  <input type="checkbox" className="peer absolute opacity-0 w-full h-full cursor-pointer" />
                  <CheckCircle2 size={14} className="opacity-0 peer-checked:opacity-100 text-[var(--color-brand-teal)] transition-opacity" />
                </div>
                <span className="text-sm text-[var(--color-brand-gray-dark)] group-hover:text-white transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-sm text-[var(--color-brand-teal)] hover:text-[var(--color-brand-mint)] transition-colors">Forgot password?</a>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-[var(--color-brand-teal)] to-[var(--color-brand-mint)] hover:from-[var(--color-brand-mint)] hover:to-[var(--color-brand-teal)] text-[var(--color-brand-navy-light)] font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(32,178,170,0.3)] hover:shadow-[0_0_25px_rgba(32,178,170,0.5)] transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2"
            >
              <span>Sign In</span>
              <LogIn size={18} />
            </button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[var(--color-brand-navy-light)]/40 text-[var(--color-brand-gray-dark)]">Or continue with</span>
              </div>
            </div>

            <div className="mt-6">
              <button onClick={handleGoogleLogin} className="w-full flex items-center justify-center py-3 px-4 border border-white/10 rounded-xl bg-[var(--color-brand-navy)]/30 hover:bg-[var(--color-brand-navy)]/60 text-white font-medium transition-all group">
                <svg className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Sign in with Google
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
