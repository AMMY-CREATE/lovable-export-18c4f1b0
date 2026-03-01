import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { ExternalLink } from "lucide-react";

const projects = [
  { title: "Flood Early-Warning System", desc: "Real-time monitoring using IoT sensors and ML models for Brahmaputra basin flood prediction.", tags: ["AI", "Climate", "IoT"], img: "https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=600&q=80" },
  { title: "Medicinal Plant Genomics", desc: "Sequencing and digitizing knowledge of traditional NE medicinal plants for pharmaceutical development.", tags: ["Genomics", "Healthcare"], img: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&q=80" },
  { title: "Bamboo Composite Materials", desc: "Engineering sustainable bamboo-based composites for construction in seismic zones of NE India.", tags: ["Materials", "Sustainability"], img: "https://images.unsplash.com/photo-1524666041070-9d87656c25bb?w=600&q=80" },
  { title: "NE Language Processing", desc: "Building NLP models for under-resourced North-Eastern languages including Bodo, Mizo, and Khasi.", tags: ["AI", "Language"], img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80" },
  { title: "Solar Micro-Grid Network", desc: "Deploying decentralized solar micro-grids to power remote villages across Arunachal Pradesh.", tags: ["Energy", "Sustainability"], img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80" },
  { title: "Telemedicine Platform", desc: "Connecting rural health centers to specialist doctors via low-bandwidth optimized video consultations.", tags: ["Healthcare", "IoT"], img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80" },
];

const tagColors: Record<string, string> = {
  AI: "bg-gold/15 text-gold-dark",
  Climate: "bg-teal/15 text-teal",
  IoT: "bg-navy-light/15 text-navy-light",
  Genomics: "bg-gold/15 text-gold-dark",
  Healthcare: "bg-teal/15 text-teal",
  Materials: "bg-navy-light/15 text-navy-light",
  Sustainability: "bg-teal/15 text-teal",
  Language: "bg-gold/15 text-gold-dark",
  Energy: "bg-gold/15 text-gold-dark",
};

const Research = () => (
  <div className="min-h-screen pt-20">
    <section className="py-16 bg-hero-gradient">
      <div className="container mx-auto px-4">
        <SectionHeading
          light
          badge="Research & Projects"
          title="Driving Innovation in the North East"
          subtitle="Explore our portfolio of interdisciplinary research projects addressing regional challenges."
        />
      </div>
    </section>

    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group bg-card rounded-xl overflow-hidden shadow-nest-card hover:shadow-nest-card-hover transition-all"
            >
              <div className="h-44 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tags.map((t) => (
                    <span key={t} className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${tagColors[t] || "bg-muted text-muted-foreground"}`}>
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-heading font-semibold text-foreground text-lg mb-1.5 group-hover:text-gold-dark transition-colors">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                <button className="mt-4 inline-flex items-center gap-1 text-sm text-gold-dark font-medium hover:text-gold transition-colors">
                  Learn More <ExternalLink size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Research;
