import React from 'react';
import { Shield, Award, Sparkles, Zap, Users } from 'lucide-react';

export default function About() {
  const stats = [
    { value: '150k+', label: 'Happy Customers' },
    { value: '50+', label: 'Premium Brands' },
    { value: '24/7', label: 'Tech Support' },
    { value: '99.9%', label: 'Delivery Rate' }
  ];

  const values = [
    {
      icon: <Zap className="text-cyan-400" size={24} />,
      title: 'Next-Gen Innovation',
      desc: 'We curate products that define the future of technology and workspace setup, ensuring you stay ahead of the curve.'
    },
    {
      icon: <Shield className="text-indigo-400" size={24} />,
      title: 'Premium Quality',
      desc: 'Every item goes through rigorous quality checks to deliver flawless performance, durability, and premium aesthetics.'
    },
    {
      icon: <Award className="text-violet-400" size={24} />,
      title: 'Curated Elegance',
      desc: 'We believe technology should look as good as it performs. Our design language focus is minimalistic and modern.'
    }
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen bg-slate-950 text-slate-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Banner Section */}
        <div className="relative rounded-none overflow-hidden glass-panel border border-slate-900 p-8 md:p-16 mb-16 shadow-2xl">
          {/* Decorative glow spots */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl"></div>

          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-wider text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 rounded-none mb-6">
              <Sparkles size={12} />
              OUR STORY
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 font-display">
              Redefining Your <br />
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-500 bg-clip-text text-transparent">
                Digital Environment
              </span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed mb-8">
              At VELOCE, we don't just sell tech gear; we build environments that fuel creativity and productivity.
              Founded in 2024, our mission is to deliver next-generation workspace tools, sleek audio, and premium accessories that seamlessly merge high-end performance with premium design.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-20">
          {stats.map((stat, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-none border border-slate-900 text-center glass-panel-hover">
              <div className="text-3xl md:text-4xl font-extrabold text-white font-display mb-1">{stat.value}</div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Core Values Section */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-white font-display tracking-tight mb-4">
              Our Core Principles
            </h2>
            <p className="text-slate-400">
              We hold ourselves to a standard that ensures every single customer feels the premium touch in both our products and service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val, idx) => (
              <div key={idx} className="bg-[#d6ebf0] p-8 rounded-none border border-[#aed6df] flex flex-col items-start shadow-sm hover:shadow-md transition-all duration-200">
                <div className="p-3 bg-slate-950 rounded-none border border-[#aed6df] mb-6">
                  {val.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3 font-display">{val.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Philosophy Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center rounded-none bg-[#d6ebf0] border border-[#aed6df] p-8 md:p-12 overflow-hidden relative shadow-sm">
          <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-violet-600/5 blur-3xl pointer-events-none"></div>
          <div>
            <h2 className="text-3xl font-extrabold text-white font-display tracking-tight mb-4">
              Designed For High Performers
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Whether you are an engineer writing the code of tomorrow, an artist painting digital dreams, or a gamer striving for the top ranks, the environment around you impacts your output.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              VELOCE focuses on premium ergonomics, ultra-responsive tactile inputs, clean cable layouts, and immersive lighting systems. We optimize the physical tools so you can focus entirely on your craft.
            </p>
            <div className="flex items-center gap-4 text-xs font-semibold tracking-wider text-slate-400">
              <div className="flex items-center gap-1.5"><Users size={16} className="text-cyan-400" /> Community Led</div>
              <div className="flex items-center gap-1.5"><Sparkles size={16} className="text-violet-400" /> Hand-picked Selection</div>
            </div>
          </div>
          <div className="relative flex justify-center items-center">
            {/* Visual element simulating a futuristic device render */}
            <div className="w-full aspect-video md:aspect-square max-w-md rounded-none bg-gradient-to-tr from-cyan-900/30 to-violet-950/30 border border-cyan-500/20 p-1 flex items-center justify-center relative overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-slate-950/60 z-0"></div>
              {/* Outer decorative ring */}
              <div className="w-64 h-64 rounded-full border border-dashed border-cyan-500/30 animate-spin z-10 flex items-center justify-center" style={{ animationDuration: '30s' }}>
                <div className="w-48 h-48 rounded-full border border-indigo-500/20 animate-reverse-spin"></div>
              </div>
              
              {/* Inner glowing element */}
              <div className="absolute w-32 h-32 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 blur-2xl opacity-40 z-10 animate-pulse"></div>
              <div className="absolute z-20 text-center px-6">
                <span className="text-xl font-bold tracking-widest text-white font-display block mb-1">VELOCE LABS</span>
                <span className="text-[10px] tracking-widest text-cyan-400 font-semibold uppercase block">Innovating daily</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
