import { Reveal } from '@/src/components/Reveal';
import { ProcessTimeline } from '@/src/components/ProcessTimeline';
import { Building2, Home, Paintbrush, Hammer, Ruler, HardHat, ShieldCheck, Zap } from 'lucide-react';

const services = [
  {
    title: 'Luxury Residential',
    desc: 'From minimalist modern villas to sprawling colonial-style estates, we build homes that are a true reflection of your personality and status.',
    icon: Home,
    features: ['Custom Architectural Design', 'Premium Material Sourcing', 'Smart Home Integration', 'Landscape Design']
  },
  {
    title: 'Commercial Excellence',
    desc: 'We deliver high-performance commercial spaces, including office towers, retail malls, and boutique hotels, designed for maximum ROI.',
    icon: Building2,
    features: ['Structural Engineering', 'Project Management', 'Sustainable Building', 'Safety Compliance']
  },
  {
    title: 'Interior Masterpieces',
    desc: 'Our interior architecture team creates sophisticated environments that blend luxury with functionality, using bespoke finishes and lighting.',
    icon: Paintbrush,
    features: ['Space Planning', 'Bespoke Furniture', 'Lighting Design', 'Material Selection']
  },
  {
    title: 'Renovation & Restoration',
    desc: 'We specialize in the careful restoration of heritage buildings and the modernization of existing structures to meet contemporary standards.',
    icon: Hammer,
    features: ['Structural Reinforcement', 'Historical Preservation', 'Modern Upgrades', 'Aesthetic Refinement']
  }
];

export function ServicesPage() {
  return (
    <div className="pt-32 bg-white dark:bg-black">
      <section className="px-6 md:px-12 mb-32">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center max-w-4xl mx-auto mb-24">
            <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Our Services</span>
            <h1 className="text-5xl md:text-7xl font-bold text-charcoal dark:text-white tracking-tighter mb-8">
              Precision <span className="text-gold">Engineering</span> <br />
              Tailored to You
            </h1>
            <p className="text-charcoal/60 dark:text-white/50 text-lg leading-relaxed">
              At CAM Holdings, we offer a comprehensive suite of construction and design services, ensuring a seamless journey from initial concept to final handover.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.map((service, idx) => (
              <Reveal key={idx} delay={idx * 0.1} direction={idx % 2 === 0 ? 'right' : 'left'}>
                <div className="group p-12 rounded-[40px] bg-gray-50 dark:bg-white/5 border border-gold/10 hover:border-gold/40 transition-all duration-500 h-full flex flex-col">
                  <div className="w-20 h-20 bg-gold/10 rounded-3xl flex items-center justify-center text-gold mb-10 group-hover:scale-110 transition-transform">
                    <service.icon size={40} />
                  </div>
                  <h3 className="text-3xl font-bold text-charcoal dark:text-white mb-6">{service.title}</h3>
                  <p className="text-charcoal/60 dark:text-white/50 text-lg leading-relaxed mb-10 flex-1">
                    {service.desc}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center space-x-3 text-sm font-bold text-charcoal/80 dark:text-white/80">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full py-4 rounded-2xl border border-gold text-gold font-bold uppercase tracking-widest hover:bg-gold hover:text-white transition-all">
                    Inquire Now
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline />

      {/* Why Choose Us */}
      <section className="py-32 px-6 md:px-12 bg-charcoal dark:bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <Reveal>
              <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Why Choose Us</span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
                The CAM Holdings <br />
                <span className="text-gold">Advantage</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-12">
                We don't just build structures; we build trust. Our commitment to excellence is reflected in every brick we lay and every design we create.
              </p>
              
              <div className="space-y-8">
                {[
                  { title: 'Expert Team', desc: 'Over 200+ skilled professionals dedicated to your project.', icon: HardHat },
                  { title: 'Rigorous QA', desc: '3-tier quality inspection process for zero-defect delivery.', icon: ShieldCheck },
                  { title: 'On-Time Delivery', desc: 'Advanced project management ensuring strict adherence to timelines.', icon: Zap }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-6">
                    <div className="w-12 h-12 bg-gold/20 rounded-xl flex items-center justify-center text-gold shrink-0">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-white/40 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal direction="left" className="relative">
              <div className="aspect-square rounded-[40px] overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/advantage/1000/1000" 
                  alt="Advantage" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
