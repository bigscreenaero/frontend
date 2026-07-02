import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle, Check, MessageSquare } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Contact() {
  const { addInquiry } = useApp();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      addInquiry(formData);
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: <Mail className="text-cyan-400" size={20} />,
      label: 'Email Us',
      value: 'ravechd@yahoo.com',
      desc: 'Our response time is typically under 24 hours.'
    },
    {
      icon: <Phone className="text-indigo-400" size={20} />,
      label: 'Call Us',
      value: ' 0172-4416646 ,  +91- 9814903739',
      desc: 'Available Monday to Saturday, 10:00 AM - 7:00 PM EST.'
    },
    {
      icon: <MapPin className="text-violet-400" size={20} />,
      label: ' Office',
      value: ' SCO- 2, 2nd Floor , Sector-17E ',
      desc: ' Chandigarh - 160017 INDIA'
    }
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen bg-slate-950 text-slate-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        
        {/* Contact Info and Contact Form Row */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start mb-20">
          
          {/* Info cards - Left Side (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((info, idx) => (
              <div 
                key={idx}
                className="bg-[#d6ebf0] p-6 rounded-none border border-[#aed6df] flex gap-4 shadow-sm hover:shadow-md transition-all duration-200"
              >
                <div className="h-10 w-10 shrink-0 rounded-none bg-slate-950 border border-[#aed6df] flex items-center justify-center">
                  {info.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-1">{info.label}</h3>
                  <p className="text-white font-bold text-base font-display">{info.value}</p>
                  <p className="text-slate-500 text-xs mt-1 leading-relaxed">{info.desc}</p>
                </div>
              </div>
            ))}

            
          </div>

          {/* Form - Right Side (3 cols) */}
          <div className="lg:col-span-3 bg-[#d6ebf0] rounded-none border border-[#aed6df] p-8 relative shadow-sm">
            <h2 className="text-xl font-bold text-white font-display mb-6">Send A Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-slate-950 border border-[#aed6df] rounded-none px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full bg-slate-950 border border-[#aed6df] rounded-none px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Order inquiry, Bulk order, custom project, etc."
                  className="w-full bg-slate-950 border border-[#aed6df] rounded-none px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full bg-slate-950 border border-[#aed6df] rounded-none px-4 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="w-full py-3 rounded-none font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>Sending...</>
                ) : isSuccess ? (
                  <span className="flex items-center gap-1 text-slate-950 font-bold"><Check size={14} /> Message Sent Successfully</span>
                ) : (
                  <>
                    Send Message <Send size={12} />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
