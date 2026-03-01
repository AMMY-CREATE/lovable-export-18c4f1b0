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
    <div className="min-h-screen pt-20">
      <section className="py-16 bg-hero-gradient">
        <div className="container mx-auto px-4">
          <SectionHeading
            light
            badge="Regional Focus"
            title="The North East Impact"
            subtitle="Tailored research and innovation strategies for each of the 8 North-Eastern states of India."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="space-y-3">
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
                  className="w-full flex items-center justify-between p-5 bg-card rounded-xl shadow-nest-card hover:shadow-nest-card-hover transition-all text-left"
                >
                  <div className="flex items-center gap-3">
                    <MapPin size={20} className="text-gold shrink-0" />
                    <span className="font-heading font-semibold text-foreground text-lg">{state.name}</span>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`text-muted-foreground transition-transform ${expanded === state.name ? "rotate-180" : ""}`}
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
                      <div className="grid md:grid-cols-2 gap-6 p-6 bg-card/50 rounded-b-xl border-x border-b border-border">
                        <div>
                          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold-dark mb-3">Key Challenges</h4>
                          <ul className="space-y-2">
                            {state.challenges.map((c) => (
                              <li key={c} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 shrink-0" />
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold uppercase tracking-wider text-teal mb-3">Research Focus</h4>
                          <ul className="space-y-2">
                            {state.focus.map((f) => (
                              <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="w-1.5 h-1.5 rounded-full bg-teal mt-1.5 shrink-0" />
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
