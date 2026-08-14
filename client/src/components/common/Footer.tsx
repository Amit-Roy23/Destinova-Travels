import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin, Send, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { Button } from './Button';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-teal-500/20">
                <Compass className="w-5 h-5 text-slate-950" />
              </div>
              <span className="text-xl font-extrabold text-white">
                Destinova<span className="text-teal-400">.</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Destinova Travels curates extraordinary domestic and international journeys tailored for curious explorers, luxury seekers, and adventure lovers worldwide.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-teal-400 hover:border-teal-500/30 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-teal-400 hover:border-teal-500/30 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-teal-400 hover:border-teal-500/30 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-teal-400 hover:border-teal-500/30 transition-all">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/packages" className="hover:text-teal-300 transition-colors">All Tour Packages</Link></li>
              <li><Link to="/packages?category=international" className="hover:text-teal-300 transition-colors">International Escapes</Link></li>
              <li><Link to="/packages?category=domestic" className="hover:text-teal-300 transition-colors">Domestic Tours</Link></li>
              <li><Link to="/blog" className="hover:text-teal-300 transition-colors">Travel Blog & Guides</Link></li>
              <li><Link to="/about" className="hover:text-teal-300 transition-colors">About Destinova</Link></li>
            </ul>
          </div>

          {/* Top Destinations */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Top Destinations</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/packages?search=Bali" className="hover:text-teal-300 transition-colors">Bali, Indonesia</Link></li>
              <li><Link to="/packages?search=Swiss" className="hover:text-teal-300 transition-colors">Swiss Alps</Link></li>
              <li><Link to="/packages?search=Rajasthan" className="hover:text-teal-300 transition-colors">Rajasthan Palaces</Link></li>
              <li><Link to="/packages?search=Kerala" className="hover:text-teal-300 transition-colors">Kerala Backwaters</Link></li>
              <li><Link to="/contact" className="hover:text-teal-300 transition-colors">Custom Destination</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Get In Touch</h4>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>100 Ocean View Blvd, Suite 400, San Francisco, CA 94107</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-teal-400 shrink-0" />
              <span>+1 (800) 555-DESTINOVA</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-teal-400 shrink-0" />
              <span>concierge@destinova.com</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Destinova Travels Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <Link to="/admin/login" className="hover:text-teal-400 transition-colors">Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
