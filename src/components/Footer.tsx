import { Church, Facebook, Instagram, Youtube, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-900 text-stone-400 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 text-white font-bold text-xl mb-6">
            <Church className="text-emerald-500" size={24} />
            <span>GRACE</span>
          </div>
          <p className="text-sm leading-relaxed">
            A community following Jesus, seeking the renewal of our city, and finding hope in the gospel together.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Explore</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/about" className="hover:text-emerald-400 transition">Our Story</Link></li>
            <li><Link to="/sermons" className="hover:text-emerald-400 transition">Sermons</Link></li>
            <li><Link to="/events" className="hover:text-emerald-400 transition">Events</Link></li>
            <li><Link to="/give" className="hover:text-emerald-400 transition">Give Online</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold mb-6">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3"><Mail size={16} /> info@grace.org</li>
            <li className="flex items-center gap-3"><Phone size={16} /> (555) 123-4567</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-white font-bold mb-6">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition">
              <Youtube size={18} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-stone-800 text-xs text-center">
        © {currentYear} Grace Community Church. All rights reserved.
      </div>
    </footer>
  );
}