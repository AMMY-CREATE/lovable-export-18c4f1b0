import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/research", label: "Research" },
  { to: "/ne-impact", label: "NE Impact" },
  { to: "/gallery", label: "Gallery" },
  { to: "/videos", label: "Videos" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-4 left-6 right-6 z-50">
      <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-royal px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img src="/nest-logo.png" alt="NEST CLUSTER Logo" className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110" />
          <div className="flex flex-col">
            <span className="font-decorative text-xl font-bold text-royal-maroon leading-none">NEST</span>
            <span className="font-heading text-[10px] tracking-[0.2em] text-royal-gold uppercase leading-none mt-1">CLUSTER</span>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors ${location.pathname === link.to
                ? "text-royal-gold"
                : "text-royal-black hover:text-royal-gold"
                }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-royal-black hover:text-royal-gold"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-sm rounded-b-xl shadow-royal mt-1 overflow-hidden"
          >
            <div className="px-6 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={`block px-3 py-2.5 text-sm font-medium transition-colors ${location.pathname === link.to
                    ? "text-royal-gold"
                    : "text-royal-black hover:text-royal-gold"
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
