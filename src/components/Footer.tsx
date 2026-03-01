import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-navy-dark text-primary-foreground/70 border-t border-navy-light/15">
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gold flex items-center justify-center font-heading font-bold text-navy-dark text-sm">N</div>
            <span className="font-heading font-semibold text-primary-foreground">NEST</span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            North East Science & Technology — Advancing research and innovation across India's North-Eastern frontier, powered by IIT Guwahati.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-primary-foreground mb-3 text-sm uppercase tracking-wider">Quick Links</h4>
          <div className="space-y-2">
            {[
              { to: "/research", label: "Research" },
              { to: "/ne-impact", label: "NE Impact" },
              { to: "/about", label: "About Us" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="block text-sm hover:text-gold transition-colors">{l.label}</Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-primary-foreground mb-3 text-sm uppercase tracking-wider">Connect</h4>
          <p className="text-sm">IIT Guwahati Campus</p>
          <p className="text-sm">Guwahati, Assam 781039</p>
          <p className="text-sm mt-2">nest@iitg.ac.in</p>
        </div>
      </div>
      <div className="border-t border-navy-light/15 mt-8 pt-6 text-center text-xs">
        © {new Date().getFullYear()} NEST — IIT Guwahati. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
