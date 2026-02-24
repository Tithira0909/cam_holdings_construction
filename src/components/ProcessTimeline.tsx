import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { processSteps } from '@/src/data/mockData';
import { MessageSquare, PenTool, FileCheck, HardHat, ShieldCheck, Key } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const icons = {
  MessageSquare,
  PenTool,
  FileCheck,
  HardHat,
  ShieldCheck,
  Key
};

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      const step = Math.min(Math.floor(v * processSteps.length), processSteps.length - 1);
      setActiveStep(step);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <section ref={containerRef} className="relative bg-white dark:bg-black py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-20">
        
        {/* Left Side: Sticky Progress */}
        <div className="lg:w-1/2 lg:sticky lg:top-40 h-fit">
          <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Our Methodology</span>
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal dark:text-white tracking-tight mb-8">
            How We Build <br />
            <span className="text-gold">Your Vision</span>
          </h2>
          
          <div className="space-y-4 relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gray-200 dark:bg-white/10" />
            <motion.div 
              style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
              className="absolute left-6 top-0 w-px bg-gold z-10"
            />

            {processSteps.map((step, idx) => (
              <div 
                key={step.id}
                className={cn(
                  "flex items-center space-x-6 pl-2 py-4 transition-all duration-500",
                  activeStep === idx ? "opacity-100 translate-x-2" : "opacity-30"
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-20 transition-colors",
                  activeStep === idx ? "bg-gold text-white" : "bg-gray-100 dark:bg-white/5 text-charcoal dark:text-white"
                )}>
                  {step.id}
                </div>
                <span className="text-lg font-bold text-charcoal dark:text-white">{step.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="lg:w-1/2 space-y-[40vh] pb-[40vh]">
          {processSteps.map((step, idx) => {
            const Icon = icons[step.icon as keyof typeof icons];
            return (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-20% 0px -20% 0px" }}
                transition={{ duration: 0.6 }}
                className="bg-gray-50 dark:bg-white/5 p-12 rounded-3xl border border-gold/10 shadow-xl"
              >
                <div className="w-16 h-16 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-8">
                  <Icon size={32} />
                </div>
                <h3 className="text-3xl font-bold text-charcoal dark:text-white mb-6">{step.title}</h3>
                <p className="text-lg text-charcoal/70 dark:text-white/60 leading-relaxed">
                  {step.description}
                </p>
                <div className="mt-10 aspect-video rounded-2xl overflow-hidden bg-gray-200 dark:bg-white/10">
                   <img 
                    src={`https://picsum.photos/seed/process-${idx}/800/450`} 
                    alt={step.title}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                   />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
