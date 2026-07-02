import React, { useState } from 'react';
import { LogIn, UserPlus, Mail, Lock, User, ArrowRight, Github, Chrome, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'signup'
  const [formData, setFormData] = useState({ name: '', email: '', password: '', rememberMe: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate authentication
    setTimeout(() => {
      setIsSubmitting(false);
      setMessage(activeTab === 'login' ? 'Successfully logged in!' : 'Account successfully created!');
      setTimeout(() => {
        setMessage(null);
        navigate('/'); // Redirect to homepage on success
      }, 1500);
    }, 1200);
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center font-sans relative overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md px-4 relative z-10">
        
        {/* Card Container */}
        <div className="glass-panel border border-slate-900 rounded-none p-8 shadow-2xl">
          
          {/* Header Branding */}
          <div className="text-center mb-8">
            <span className="text-2xl font-bold tracking-widest text-white font-display block mb-1">
              VELOCE
            </span>
            <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold">
              Premium Tech Ecosystem
            </p>
          </div>

          {/* Tabs header */}
          <div className="grid grid-cols-2 bg-slate-950 border border-slate-900 rounded-none p-1 mb-8">
            <button
              onClick={() => { setActiveTab('login'); setMessage(null); }}
              className={`flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-none transition-all ${
                activeTab === 'login' 
                  ? 'bg-slate-900 text-indigo-400 border border-slate-800 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LogIn size={14} /> Login
            </button>
            <button
              onClick={() => { setActiveTab('signup'); setMessage(null); }}
              className={`flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-none transition-all ${
                activeTab === 'signup' 
                  ? 'bg-slate-900 text-indigo-400 border border-slate-800 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <UserPlus size={14} /> Sign Up
            </button>
          </div>

          {/* Feedback message */}
          {message && (
            <div className="mb-6 p-3 rounded-none border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-scale">
              <Check size={14} /> {message}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {activeTab === 'signup' && (
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Full Name</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-slate-950 border border-slate-900 rounded-none pl-11 pr-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600">
                  <Mail size={16} />
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full bg-slate-950 border border-slate-900 rounded-none pl-11 pr-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600">
                  <Lock size={16} />
                </span>
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-900 rounded-none pl-11 pr-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
                />
              </div>
            </div>

            {activeTab === 'login' && (
              <div className="flex items-center justify-between text-xs mt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-400 select-none">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="accent-cyan-400 rounded-none border-slate-800 bg-slate-950"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 mt-2 rounded-none font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>Processing...</>
              ) : activeTab === 'login' ? (
                <>
                  Sign In <ArrowRight size={12} />
                </>
              ) : (
                <>
                  Create Account <ArrowRight size={12} />
                </>
              )}
            </button>
          </form>

          {/* text divider */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-900"></span>
            </div>
            <span className="relative bg-slate-950 px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Or Connect With
            </span>
          </div>

          {/* Social login buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                setIsSubmitting(true);
                setTimeout(() => {
                  setIsSubmitting(false);
                  setMessage('Logged in with Google!');
                  setTimeout(() => { setMessage(null); navigate('/'); }, 1500);
                }, 1000);
              }}
              className="flex items-center justify-center gap-2 py-2.5 rounded-none border border-slate-900 bg-slate-900/40 hover:bg-slate-900/60 text-slate-300 text-xs font-semibold transition-all hover:border-slate-800"
            >
              <Chrome size={14} className="text-rose-500" /> Google
            </button>
            <button
              onClick={() => {
                setIsSubmitting(true);
                setTimeout(() => {
                  setIsSubmitting(false);
                  setMessage('Logged in with GitHub!');
                  setTimeout(() => { setMessage(null); navigate('/'); }, 1500);
                }, 1000);
              }}
              className="flex items-center justify-center gap-2 py-2.5 rounded-none border border-slate-900 bg-slate-900/40 hover:bg-slate-900/60 text-slate-300 text-xs font-semibold transition-all hover:border-slate-800"
            >
              <Github size={14} className="text-white" /> GitHub
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
