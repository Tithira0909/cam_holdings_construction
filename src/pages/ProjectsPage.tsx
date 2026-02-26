import { useState, useMemo, useEffect } from 'react';
import { Project } from '@/src/data/mockData';
import { Reveal } from '@/src/components/Reveal';
import { Search, Filter, MapPin, ArrowRight, X, Calendar, User, Maximize, Loader } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import api from '@/src/api';

const categories = ['All', 'Residential', 'Commercial', 'Renovation', 'Interior'];
const statuses = ['All', 'Ongoing', 'Completed'];

const API_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

const getImageUrl = (url: string) => {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  return `${API_BASE_URL}${url}`;
};

export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.get('/public/projects?limit=100');
        const mappedProjects = response.data.data.map((p: any) => ({
          ...p,
          description: p.short_description || p.description, // Use short description for list
          full_description: p.full_description || p.description,
          image: getImageUrl(p.image),
          category: p.category.charAt(0).toUpperCase() + p.category.slice(1), // Capitalize
          status: p.status.charAt(0).toUpperCase() + p.status.slice(1),
        }));
        setProjects(mappedProjects);
      } catch (error) {
        console.error('Failed to fetch projects', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                           p.location.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || p.category === category;
      const matchesStatus = status === 'All' || p.status === status;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [search, category, status, projects]);

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 bg-white dark:bg-black min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Reveal className="mb-20">
          <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">Portfolio</span>
          <h1 className="text-5xl md:text-7xl font-bold text-charcoal dark:text-white tracking-tighter mb-8">
            Our <span className="text-gold">Legacy</span> of Excellence
          </h1>
          <p className="text-charcoal/60 dark:text-white/50 text-lg max-w-2xl leading-relaxed">
            Explore our curated collection of luxury residential and commercial projects that define the modern landscape of Sri Lanka.
          </p>
        </Reveal>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-8 mb-16 items-start lg:items-center justify-between">
          <div className="relative w-full lg:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40 dark:text-white/40" size={20} />
            <input 
              type="text" 
              placeholder="Search by name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-white/5 border border-gold/10 rounded-2xl focus:ring-1 focus:ring-gold outline-none text-charcoal dark:text-white"
            />
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex items-center space-x-2 bg-gray-50 dark:bg-white/5 p-1 rounded-xl border border-gold/10">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                    category === cat ? "bg-gold text-white shadow-lg" : "text-charcoal/40 dark:text-white/40 hover:text-gold"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
           <div className="flex justify-center py-40">
             <Loader className="animate-spin text-gold" size={48} />
           </div>
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-6 left-6">
                    <span className={cn(
                      "px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-md border",
                      project.status === 'Completed' 
                        ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" 
                        : "bg-gold/20 text-gold border-gold/30"
                    )}>
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-charcoal transform scale-0 group-hover:scale-100 transition-transform duration-300">
                      <Maximize size={24} />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-gold text-[10px] font-bold uppercase tracking-widest">
                    <MapPin size={12} />
                    <span>{project.location}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-charcoal dark:text-white group-hover:text-gold transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-charcoal/50 dark:text-white/40 text-sm line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-charcoal/40 dark:text-white/40 text-xl">No projects found matching your criteria.</p>
            <button 
              onClick={() => {setSearch(''); setCategory('All'); setStatus('All');}}
              className="mt-6 text-gold font-bold uppercase tracking-widest hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="relative w-full max-w-6xl bg-white dark:bg-charcoal rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row h-full max-h-[90vh]"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-8 right-8 z-10 w-12 h-12 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <X size={24} />
              </button>

              <div className="lg:w-3/5 h-64 lg:h-auto overflow-hidden">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="lg:w-2/5 p-10 md:p-16 overflow-y-auto flex flex-col">
                <div className="mb-10">
                  <span className="text-gold font-bold uppercase tracking-widest text-xs mb-4 block">
                    {selectedProject.category}
                  </span>
                  <h2 className="text-4xl font-bold text-charcoal dark:text-white tracking-tight mb-6">
                    {selectedProject.title}
                  </h2>
                  <p className="text-charcoal/60 dark:text-white/50 leading-relaxed">
                    {(selectedProject as any).full_description || selectedProject.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8 mb-12">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-charcoal/40 dark:text-white/40 font-bold">Location</span>
                    <div className="flex items-center space-x-2 text-charcoal dark:text-white font-bold">
                      <MapPin size={14} className="text-gold" />
                      <span>{selectedProject.location}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-charcoal/40 dark:text-white/40 font-bold">Year</span>
                    <div className="flex items-center space-x-2 text-charcoal dark:text-white font-bold">
                      <Calendar size={14} className="text-gold" />
                      <span>{selectedProject.year}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-charcoal/40 dark:text-white/40 font-bold">Client</span>
                    <div className="flex items-center space-x-2 text-charcoal dark:text-white font-bold">
                      <User size={14} className="text-gold" />
                      <span>{selectedProject.client}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-charcoal/40 dark:text-white/40 font-bold">Area</span>
                    <div className="flex items-center space-x-2 text-charcoal dark:text-white font-bold">
                      <Maximize size={14} className="text-gold" />
                      <span>{selectedProject.area}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-auto">
                  <button className="w-full bg-gold text-white py-5 rounded-2xl font-bold hover:bg-gold/90 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                    Inquire About Project
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
