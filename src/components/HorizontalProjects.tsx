import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { projects } from '@/src/data/mockData';
import { MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HorizontalProjects() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-charcoal dark:bg-black">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="px-6 md:px-12 mb-12 flex justify-between items-end max-w-7xl mx-auto w-full">
          <div>
            <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Portfolio</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
              Featured <span className="text-gold">Masterpieces</span>
            </h2>
          </div>
          <Link to="/projects" className="text-white/60 hover:text-gold flex items-center space-x-2 text-sm font-bold uppercase tracking-widest transition-colors mb-2">
            <span>View All Projects</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-12">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              className="group relative h-[450px] w-[350px] md:w-[550px] shrink-0 overflow-hidden rounded-3xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-10 flex flex-col justify-end">
                <div className="flex items-center space-x-2 text-gold text-xs font-bold uppercase tracking-widest mb-3">
                  <MapPin size={14} />
                  <span>{project.location}</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">{project.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-widest text-white border border-white/20">
                    {project.category}
                  </span>
                  <Link 
                    to={`/projects?id=${project.id}`}
                    className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-300"
                  >
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
