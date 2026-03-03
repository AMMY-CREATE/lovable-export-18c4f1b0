import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { MapPin, ChevronDown } from "lucide-react";

const states = [
  { name: "Assam", challenges: ["Flooding & erosion", "Tea industry modernization", "Urban-rural digital divide"], focus: ["Climate resilience AI", "Agricultural tech", "Connectivity infrastructure"] },
  { name: "Meghalaya", challenges: ["Deforestation & mining impacts", "Water management", "Youth unemployment"], focus: ["Biodiversity conservation", "Sustainable mining tech", "Skill development platforms"] },
  { name: "Nagaland", challenges: ["Road connectivity", "Healthcare access", "Cultural preservation"], focus: ["Infrastructure engineering", "Telemedicine", "Digital heritage archiving"] },
  { name: "Manipur", challenges: ["Border security tech", "Agricultural productivity", "Education access"], focus: ["Surveillance tech", "Precision agriculture", "E-learning platforms"] },
  { name: "Mizoram", challenges: ["Bamboo industry scaling", "Disaster preparedness", "Renewable energy"], focus: ["Bamboo composites", "Early warning systems", "Solar micro-grids"] },
  { name: "Tripura", challenges: ["Rubber plantation optimization", "Flood management", "Industrial growth"], focus: ["Agri-tech solutions", "Water resource engineering", "Manufacturing innovation"] },
  { name: "Arunachal Pradesh", challenges: ["Remote area connectivity", "Biodiversity documentation", "Energy access"], focus: ["Satellite communication", "Genomic cataloging", "Hydro & solar energy"] },
  { name: "Sikkim", challenges: ["Glacial lake outbursts", "Organic farming scaling", "Tourism sustainability"], focus: ["Glaciology research", "Organic certification tech", "Eco-tourism platforms"] },
];

const NEImpact = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="min-h-screen pt-24 bg-royal-ivory">
      {/* Hero Banner */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-royal-gold rounded-full blur-[120px] -ml-64 -mb-64" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading
            light
            badge="Regional Focus"
            title="The North East Impact"
            subtitle="Tailored research and innovation strategies for each of the 8 North-Eastern states of India."
          />
        </div>
      </section>

      {/* State Accordion */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {states.map((state, i) => (
              <motion.div
                key={state.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <button
                  onClick={() => setExpanded(expanded === state.name ? null : state.name)}
                  className="w-full flex items-center justify-between p-6 bg-white shadow-royal-card hover:shadow-royal transition-all text-left border-l-4 border-royal-gold"
                >
                  <div className="flex items-center gap-3">
                    <MapPin size={20} className="text-royal-gold shrink-0" />
                    <span className="font-heading font-bold text-royal-black text-lg">{state.name}</span>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`text-royal-charcoal transition-transform ${expanded === state.name ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {expanded === state.name && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="grid md:grid-cols-2 gap-6 p-6 bg-royal-champagne border-l-4 border-royal-gold border-t-0">
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-widest text-royal-maroon mb-3">Key Challenges</h4>
                          <ul className="space-y-2">
                            {state.challenges.map((c) => (
                              <li key={c} className="flex items-start gap-2 text-sm text-royal-charcoal">
                                <span className="w-1.5 h-1.5 rounded-full bg-royal-maroon mt-1.5 shrink-0" />
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-widest text-royal-green mb-3">Research Focus</h4>
                          <ul className="space-y-2">
                            {state.focus.map((f) => (
                              <li key={f} className="flex items-start gap-2 text-sm text-royal-charcoal">
                                <span className="w-1.5 h-1.5 rounded-full bg-royal-green mt-1.5 shrink-0" />
                                {f}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NEImpact;
