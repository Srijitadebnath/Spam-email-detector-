import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Activity, ArrowRight, Zap, Lock } from 'lucide-react';


export default function Landing() {
  const navigate = useNavigate();
useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const token = params.get('token');

  if (token) {
    localStorage.clear();                       
    localStorage.setItem('access_token', token); 
    window.history.replaceState({}, '', '/landing'); 
  }
}, []);
  return (
    <div className="min-h-screen pt-20 px-4 pb-12 relative overflow-y-auto">
      <div className="max-w-6xl mx-auto">

        {/* Header Section */}
        <div className="text-center space-y-6 mb-20 animate-[fade-in-up_0.8s_ease-out]">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-[var(--color-brand-navy-lighter)]/50 border border-[var(--color-brand-teal)]/30 backdrop-blur-md mb-4">
            <ShieldCheck size={18} className="text-[var(--color-brand-teal)]" />
            <span className="text-sm font-medium text-[var(--color-brand-mint)]">Enterprise Grade Protection</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold font-[var(--font-heading)] text-white tracking-tight leading-tight">
            Advanced Email <br />
            <span className="text-gradient">Threat Analysis</span>
          </h1>

          <p className="text-xl text-[var(--color-brand-gray-dark)] max-w-2xl mx-auto font-light">
            Harness the power of AI to automatically detect, classify, and visualize spam and ham emails before they reach your inbox.
          </p>

          <div className="pt-8">
            <button
              onClick={() => navigate('/dashboard')}
              className="group relative px-8 py-4 bg-[var(--color-brand-navy-lighter)] hover:bg-[var(--color-brand-teal)]/20 border border-[var(--color-brand-teal)]/50 rounded-2xl transition-all duration-300 overflow-hidden flex items-center mx-auto space-x-3 backdrop-blur-md"
            >
              <div className="absolute inset-0 w-1/4 h-full bg-gradient-to-r from-transparent via-[var(--color-brand-teal)]/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <Activity className="text-[var(--color-brand-teal)] group-hover:text-[var(--color-brand-mint)] transition-colors" />
              <span className="text-lg font-bold text-white group-hover:text-[var(--color-brand-mint)] transition-colors">Start Analysis</span>
              <ArrowRight className="text-[var(--color-brand-teal)] group-hover:text-[var(--color-brand-mint)] transition-colors group-hover:translate-x-1 duration-300" />
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 animate-[fade-in-up_1s_ease-out_0.2s_both]">
          {[
            {
              icon: <Zap className="text-[var(--color-brand-salmon)]" size={32} />,
              title: "Real-time Detection",
              desc: "Instantly process incoming emails and separate malicious spam from important ham."
            },
            {
              icon: <Activity className="text-[var(--color-brand-teal)]" size={32} />,
              title: "Visual Dashboard",
              desc: "Gain deep insights with graphical analysis and metrics on your email traffic."
            },
            {
              icon: <Lock className="text-[var(--color-brand-pink)]" size={32} />,
              title: "Secure Processing",
              desc: "Your data is processed locally with state-of-the-art privacy measures."
            }
          ].map((feature, idx) => (
            <div key={idx} className="bg-glass p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 border border-white/5">
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-brand-navy)] flex items-center justify-center mb-6 shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white mb-3 font-[var(--font-heading)]">{feature.title}</h3>
              <p className="text-[var(--color-brand-gray-dark)] leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          100% { transform: translateX(400%); }
        }
      `}} />
    </div>
  );
}
