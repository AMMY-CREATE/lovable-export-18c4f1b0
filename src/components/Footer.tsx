import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-gradient-to-br from-royal-maroon to-royal-black text-royal-ivory pt-20 pb-8">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <div className="flex flex-wrap items-center gap-6 mb-8">
            <div className="flex items-center gap-4">
              <img src="/nest-logo.png" alt="NEST CLUSTER Logo" className="h-14 w-14 object-contain" />
              <div>
                <h3 className="font-decorative text-2xl font-semibold text-royal-gold italic leading-none">NEST</h3>
                <p className="font-heading text-xs tracking-widest text-royal-champagne uppercase mt-1">CLUSTER</p>
              </div>
            </div>
            <div className="h-10 w-px bg-royal-gold/30 hidden sm:block" />
            <div className="flex items-center gap-3">
              <img src="/iitg-logo.png" alt="IIT Guwahati Logo" className="h-12 w-12 object-contain brightness-110 shadow-sm" />
              <div className="max-w-[120px]">
                <p className="text-[10px] font-heading leading-tight text-royal-ivory uppercase tracking-wider">Indian Institute of Technology Guwahati</p>
              </div>
            </div>
          </div>
          <p className="text-sm text-royal-champagne mb-6 leading-relaxed">
            North Eastern Science and Technology Cluster (NEST CLUSTER) — A premier initiative for research, innovation, and regional impact, powered by IIT Guwahati.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-12 h-12 border-2 border-royal-gold rounded-full flex items-center justify-center hover:bg-royal-gold hover:text-white transition-all">
              <span className="font-bold">f</span>
            </a>
            <a href="#" className="w-12 h-12 border-2 border-royal-gold rounded-full flex items-center justify-center hover:bg-royal-gold hover:text-white transition-all">
              <span className="font-bold">📷</span>
            </a>
            <a href="#" className="w-12 h-12 border-2 border-royal-gold rounded-full flex items-center justify-center hover:bg-royal-gold hover:text-white transition-all">
              <span className="font-bold">✉</span>
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4 text-royal-gold">Quick Links</h4>
          <ul className="space-y-2">
            {[
              { to: "/research", label: "Research" },
              { to: "/ne-impact", label: "NE Impact" },
              { to: "/gallery", label: "Gallery" },
              { to: "/about", label: "About Us" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-royal-champagne hover:text-royal-gold transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-heading text-lg font-semibold mb-4 text-royal-gold">Connect</h4>
          <ul className="space-y-3 text-royal-champagne">
            <li className="flex items-center gap-3">
              <span className="w-8 h-8 border border-royal-gold rounded-full flex items-center justify-center text-xs">⌖</span>
              <span>IIT Guwahati Campus, Assam</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-8 h-8 border border-royal-gold rounded-full flex items-center justify-center text-xs">✉</span>
              <span>nest@iitg.ac.in</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 text-center text-royal-champagne">
        <p>© {new Date().getFullYear()} NEST — IIT Guwahati. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
