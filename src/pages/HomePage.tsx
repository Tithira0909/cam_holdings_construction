import { Hero } from '@/src/components/Hero';
import { Reveal } from '@/src/components/Reveal';
import { ProcessTimeline } from '@/src/components/ProcessTimeline';
import { HorizontalProjects } from '@/src/components/HorizontalProjects';
import { Stats } from '@/src/components/Stats';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Home, Paintbrush, Hammer } from 'lucide-react';

const services = [
  {
    title: 'Residential Construction',
    desc: 'Bespoke luxury homes tailored to your lifestyle and aesthetic preferences.',
    icon: Home,
    color: 'bg-blue-500/10 text-blue-500'
  },
  {
    title: 'Commercial Development',
    desc: 'High-performance office towers and retail spaces that drive business growth.',
    icon: Building2,
    color: 'bg-gold/10 text-gold'
  },
  {
    title: 'Interior Architecture',
    desc: 'Sophisticated interior designs that blend functionality with timeless luxury.',
    icon: Paintbrush,
    color: 'bg-purple-500/10 text-purple-500'
  },
  {
    title: 'Renovation & Restoration',
    desc: 'Revitalizing heritage properties and modernizing existing structures.',
    icon: Hammer,
    color: 'bg-emerald-500/10 text-emerald-500'
  }
];

export function HomePage() {
  return (
    <>
      <Hero />
      
      {/* Services Preview */}
      <section className="py-32 bg-white dark:bg-black px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-20">
            <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Our Expertise</span>
            <h2 className="text-4xl md:text-6xl font-bold text-charcoal dark:text-white tracking-tight">
              Building Excellence <br />
              <span className="text-gold">Across Sectors</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="group p-10 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gold/5 hover:border-gold/30 transition-all duration-500 hover:-translate-y-2">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${service.color}`}>
                    <service.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-charcoal dark:text-white mb-4">{service.title}</h3>
                  <p className="text-charcoal/60 dark:text-white/50 text-sm leading-relaxed mb-8">
                    {service.desc}
                  </p>
                  <Link to="/services" className="text-gold text-xs font-bold uppercase tracking-widest flex items-center space-x-2 group-hover:space-x-4 transition-all">
                    <span>Learn More</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Stats />
      <ProcessTimeline />
      <HorizontalProjects />

      {/* Testimonials */}
      <section className="py-32 bg-white dark:bg-black px-6 md:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-20">
            <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-6xl font-bold text-charcoal dark:text-white tracking-tight">
              What Our <span className="text-gold">Clients Say</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <Reveal key={i} delay={i * 0.15}>
                <div className="p-12 rounded-3xl bg-gray-50 dark:bg-white/5 border border-gold/10 relative">
                  <span className="absolute top-8 right-10 text-8xl text-gold/10 font-serif">“</span>
                  <p className="text-lg text-charcoal/70 dark:text-white/60 italic leading-relaxed mb-10 relative z-10">
                    "CAM Holdings transformed our vision into a reality that exceeded all expectations. Their attention to detail and commitment to quality is truly world-class."
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gold/20" />
                    <div>
                      <h4 className="font-bold text-charcoal dark:text-white">Anura Perera</h4>
                      <p className="text-[10px] uppercase tracking-widest text-gold">CEO, Luxury Living SL</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 md:px-12 bg-charcoal dark:bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://picsum.photos/seed/cta/1920/1080" 
            alt="Background" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Reveal>
            <h2 className="text-4xl md:text-7xl font-bold text-white tracking-tighter mb-10">
              Ready to Build Your <br />
              <span className="text-gold">Next Masterpiece?</span>
            </h2>
            <p className="text-white/60 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
              Contact our expert consultants today for a private session to discuss your luxury construction requirements.
            </p>
            <Link 
              to="/contact" 
              className="inline-block bg-gold text-white px-12 py-6 rounded-full font-bold text-xl hover:bg-gold/90 transition-all transform hover:scale-105"
            >
              Start Your Journey
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
