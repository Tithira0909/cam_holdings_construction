import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-charcoal dark:bg-black text-white py-20 px-6 md:px-12 border-t border-gold/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex flex-col">
            <span className="text-2xl font-bold tracking-tighter">
              CAM <span className="text-gold">HOLDINGS</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-medium">
              (PVT) LTD
            </span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            Redefining luxury construction in Sri Lanka through precision engineering, sustainable practices, and timeless design.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-gold transition-colors">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-gold transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-gold transition-colors">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-gold font-bold uppercase tracking-widest text-xs mb-8">Quick Links</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/about" className="hover:text-gold transition-colors">Our Story</Link></li>
            <li><Link to="/projects" className="hover:text-gold transition-colors">Featured Projects</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Services</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-bold uppercase tracking-widest text-xs mb-8">Services</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/services" className="hover:text-gold transition-colors">Residential Construction</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Commercial Development</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Interior Architecture</Link></li>
            <li><Link to="/services" className="hover:text-gold transition-colors">Renovation & Restoration</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-bold uppercase tracking-widest text-xs mb-8">Contact Info</h4>
          <ul className="space-y-6 text-sm text-white/60">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-gold shrink-0" />
              <span>123 Construction Plaza, Galle Road, Colombo 03, Sri Lanka</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-gold shrink-0" />
              <span>+94 11 234 5678</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-gold shrink-0" />
              <span>info@camholdings.lk</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-white/40">
        <p>© 2024 CAM Holdings (PVT) LTD. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-gold">Privacy Policy</a>
          <a href="#" className="hover:text-gold">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
