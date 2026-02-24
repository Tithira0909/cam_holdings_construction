import React, { useState } from 'react';
import { Reveal } from '@/src/components/Reveal';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Residential',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', phone: '', projectType: 'Residential', message: '' });
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 bg-white dark:bg-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Reveal className="mb-20">
          <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Contact Us</span>
          <h1 className="text-5xl md:text-7xl font-bold text-charcoal dark:text-white tracking-tighter mb-8">
            Let's Build Your <br />
            <span className="text-gold">Future Together</span>
          </h1>
          <p className="text-charcoal/60 dark:text-white/50 text-lg max-w-2xl leading-relaxed">
            Whether you have a specific project in mind or just want to explore possibilities, our expert consultants are ready to assist you.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-12">
            <Reveal delay={0.1}>
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal dark:text-white mb-2 uppercase tracking-widest text-xs">Headquarters</h4>
                    <p className="text-charcoal/60 dark:text-white/50 text-sm leading-relaxed">
                      123 Construction Plaza, <br />
                      Galle Road, Colombo 03, <br />
                      Sri Lanka
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal dark:text-white mb-2 uppercase tracking-widest text-xs">Phone</h4>
                    <p className="text-charcoal/60 dark:text-white/50 text-sm leading-relaxed">
                      +94 11 234 5678 <br />
                      +94 77 123 4567
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal dark:text-white mb-2 uppercase tracking-widest text-xs">Email</h4>
                    <p className="text-charcoal/60 dark:text-white/50 text-sm leading-relaxed">
                      info@camholdings.lk <br />
                      sales@camholdings.lk
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-charcoal dark:text-white mb-2 uppercase tracking-widest text-xs">Business Hours</h4>
                    <p className="text-charcoal/60 dark:text-white/50 text-sm leading-relaxed">
                      Mon - Fri: 8:30 AM - 5:30 PM <br />
                      Sat: 9:00 AM - 1:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Map Placeholder */}
            <Reveal delay={0.2} className="aspect-square rounded-3xl bg-gray-100 dark:bg-white/5 border border-gold/10 overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center text-gold/20">
                <MapPin size={80} />
              </div>
              <img 
                src="https://picsum.photos/seed/map/600/600?blur=5" 
                alt="Map" 
                className="w-full h-full object-cover opacity-50 grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/80 dark:bg-black/80 backdrop-blur-md p-4 rounded-xl border border-gold/20">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gold mb-1">Visit Us</p>
                <p className="text-xs text-charcoal dark:text-white font-medium">Get directions on Google Maps</p>
              </div>
            </Reveal>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Reveal delay={0.3} className="bg-gray-50 dark:bg-white/5 p-8 md:p-16 rounded-[40px] border border-gold/10 shadow-2xl">
              {isSuccess ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Send size={40} />
                  </div>
                  <h3 className="text-3xl font-bold text-charcoal dark:text-white mb-4">Message Sent!</h3>
                  <p className="text-charcoal/60 dark:text-white/50 mb-10">
                    Thank you for reaching out. Our team will review your inquiry and get back to you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSuccess(false)}
                    className="text-gold font-bold uppercase tracking-widest hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 dark:text-white/40 ml-4">Full Name</label>
                      <input 
                        required
                        type="text" 
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                        placeholder="John Doe"
                        className="w-full bg-white dark:bg-white/5 border border-gold/10 rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-gold text-charcoal dark:text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 dark:text-white/40 ml-4">Email Address</label>
                      <input 
                        required
                        type="email" 
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                        placeholder="john@example.com"
                        className="w-full bg-white dark:bg-white/5 border border-gold/10 rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-gold text-charcoal dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 dark:text-white/40 ml-4">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        value={formState.phone}
                        onChange={(e) => setFormState({...formState, phone: e.target.value})}
                        placeholder="+94 77 123 4567"
                        className="w-full bg-white dark:bg-white/5 border border-gold/10 rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-gold text-charcoal dark:text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 dark:text-white/40 ml-4">Project Type</label>
                      <select 
                        value={formState.projectType}
                        onChange={(e) => setFormState({...formState, projectType: e.target.value})}
                        className="w-full bg-white dark:bg-white/5 border border-gold/10 rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-gold text-charcoal dark:text-white appearance-none"
                      >
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Interior">Interior</option>
                        <option value="Renovation">Renovation</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-charcoal/40 dark:text-white/40 ml-4">Your Message</label>
                    <textarea 
                      required
                      rows={6}
                      value={formState.message}
                      onChange={(e) => setFormState({...formState, message: e.target.value})}
                      placeholder="Tell us about your project vision..."
                      className="w-full bg-white dark:bg-white/5 border border-gold/10 rounded-2xl px-6 py-4 outline-none focus:ring-1 focus:ring-gold text-charcoal dark:text-white resize-none"
                    />
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full bg-gold text-white py-6 rounded-2xl font-bold text-lg flex items-center justify-center space-x-3 hover:bg-gold/90 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={20} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
