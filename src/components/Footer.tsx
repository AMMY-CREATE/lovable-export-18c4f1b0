import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-gradient-to-br from-royal-maroon to-royal-black text-royal-ivory pt-20 pb-8">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <h3 className="font-decorative text-2xl font-semibold text-royal-gold mb-4 italic">NEST</h3>
          <p className="text-sm text-royal-champagne mb-6 leading-relaxed">
            North East Science & Technology — Advancing research and innovation across India's North-Eastern frontier, powered by IIT Guwahati.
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
