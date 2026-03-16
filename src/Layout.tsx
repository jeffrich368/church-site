import React, { useState, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import {
  Church,
  Heart,
  Menu,
  X,
  Facebook,
  Instagram,
  Mail,
  Phone,
  Youtube,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Layout: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Visit", path: "/visit" },
    { name: "Sermons", path: "/sermons" },
    { name: "Events", path: "/events" },
    { name: "About", path: "/about" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      {/* NAVIGATION */}
      <nav className="sticky top-0 z-60 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-xl text-stone-900 group"
          >
            <Church
              className="text-emerald-600 group-hover:scale-110 transition-transform"
              size={28}
            />
            <span className="tracking-tight">GRACE</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition ${
                  location.pathname === link.path
                    ? "text-emerald-600"
                    : "text-stone-600 hover:text-emerald-600"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/give"
              className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-emerald-700 transition active:scale-95"
            >
              <Heart size={16} fill="currentColor" /> Give
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-stone-600 z-70"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-white border-b border-stone-200 shadow-xl"
            >
              <div className="px-4 py-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-2xl font-serif font-bold text-stone-800"
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/give"
                  className="flex items-center justify-center gap-2 bg-emerald-600 text-white p-4 rounded-xl font-bold"
                >
                  <Heart size={20} /> Give Now
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* DYNAMIC CONTENT */}
      <main className="grow">
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="bg-stone-900 text-stone-400 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 text-white font-bold text-xl mb-6">
              <Church className="text-emerald-500" size={24} />
              <span>GRACE</span>
            </div>
            <p className="text-sm leading-relaxed">
              A community following Jesus, seeking the renewal of our city, and
              finding hope in the gospel together.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
              Explore
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition">
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  to="/sermons"
                  className="hover:text-emerald-400 transition"
                >
                  Sermons
                </Link>
              </li>
              <li>
                <Link
                  to="/events"
                  className="hover:text-emerald-400 transition"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  to="/give"
                  className="hover:text-emerald-400 transition text-emerald-500"
                >
                  Give Online
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
              Contact
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={16} /> info@gracechurch.org
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} /> (555) 123-4567
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1">
                  123 Faith Lane, Springfield, IL 62704
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
              Follow Us
            </h4>
            <div className="flex gap-4">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-stone-800 text-[10px] text-center uppercase tracking-[0.2em]">
          © {new Date().getFullYear()} Grace Community Church.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
