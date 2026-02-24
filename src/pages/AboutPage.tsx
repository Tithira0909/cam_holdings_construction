import { Reveal } from '@/src/components/Reveal';
import { Stats } from '@/src/components/Stats';
import { Shield, Target, Users, Award } from 'lucide-react';

const values = [
  {
    title: 'Uncompromising Quality',
    desc: 'We use only the finest materials and employ rigorous quality control measures to ensure every project meets our luxury standards.',
    icon: Shield
  },
  {
    title: 'Client-Centric Approach',
    desc: 'Your vision is our blueprint. We maintain transparent communication and collaborative partnerships throughout the construction journey.',
    icon: Users
  },
  {
    title: 'Innovative Engineering',
    desc: 'We leverage cutting-edge technology and sustainable practices to deliver future-proof structures that stand the test of time.',
    icon: Target
  },
  {
    title: 'Excellence in Design',
    desc: 'Our architectural designs blend aesthetic elegance with functional precision, creating spaces that inspire and endure.',
    icon: Award
  }
];

export function AboutPage() {
  return (
    <div className="pt-32 pb-20 bg-white dark:bg-black">
      {/* Story Section */}
      <section className="px-6 md:px-12 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <Reveal>
              <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Our Story</span>
              <h1 className="text-5xl md:text-7xl font-bold text-charcoal dark:text-white tracking-tighter mb-8">
                Building a <span className="text-gold">Legacy</span> of Luxury
              </h1>
              <p className="text-charcoal/60 dark:text-white/50 text-lg leading-relaxed mb-8">
                Founded in 2009, CAM Holdings (PVT) LTD has emerged as a premier construction and engineering firm in Sri Lanka. Our journey began with a simple vision: to redefine the standards of luxury living through precision, passion, and unparalleled craftsmanship.
              </p>
              <p className="text-charcoal/60 dark:text-white/50 text-lg leading-relaxed">
                Over the past 15 years, we have successfully delivered over 150 high-end projects, ranging from bespoke residential villas to iconic commercial towers. Our team of expert architects, engineers, and craftsmen work in harmony to transform complex visions into architectural masterpieces.
              </p>
            </Reveal>
            <Reveal direction="left" className="relative">
              <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/about-story/800/1000" 
                  alt="Our Story" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-gold p-10 rounded-3xl text-white hidden md:block shadow-xl">
                <span className="text-5xl font-bold block mb-2">15+</span>
                <span className="text-xs font-bold uppercase tracking-widest opacity-80">Years of Excellence</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Stats />

      {/* Values Section */}
      <section className="py-32 px-6 md:px-12 bg-gray-50 dark:bg-white/5">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-20">
            <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Our Values</span>
            <h2 className="text-4xl md:text-6xl font-bold text-charcoal dark:text-white tracking-tight">
              The Pillars of <span className="text-gold">Our Success</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <div className="bg-white dark:bg-charcoal p-10 rounded-3xl border border-gold/10 shadow-lg hover:border-gold/30 transition-all">
                  <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-8">
                    <value.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-charcoal dark:text-white mb-4">{value.title}</h3>
                  <p className="text-charcoal/60 dark:text-white/50 text-sm leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-20">
            <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Our Team</span>
            <h2 className="text-4xl md:text-6xl font-bold text-charcoal dark:text-white tracking-tight">
              Meet the <span className="text-gold">Visionaries</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Chandana Perera', role: 'Managing Director', img: 'https://picsum.photos/seed/team1/400/500' },
              { name: 'Aruni Silva', role: 'Chief Architect', img: 'https://picsum.photos/seed/team2/400/500' },
              { name: 'Mahesh Bandara', role: 'Head of Engineering', img: 'https://picsum.photos/seed/team3/400/500' }
            ].map((member, idx) => (
              <Reveal key={idx} delay={idx * 0.15}>
                <div className="group">
                  <div className="aspect-[3/4] rounded-3xl overflow-hidden mb-6 relative">
                    <img 
                      src={member.img} 
                      alt={member.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h4 className="text-2xl font-bold text-charcoal dark:text-white mb-1">{member.name}</h4>
                  <p className="text-gold font-bold uppercase tracking-widest text-[10px]">{member.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
