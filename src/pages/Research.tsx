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

const tagColors: Record<string, { bg: string; text: string }> = {
  AI: { bg: "bg-royal-gold/15", text: "text-royal-gold" },
  Climate: { bg: "bg-royal-teal/15", text: "text-royal-teal" },
  IoT: { bg: "bg-royal-purple/15", text: "text-royal-purple" },
  Genomics: { bg: "bg-royal-green/15", text: "text-royal-green" },
  Healthcare: { bg: "bg-royal-maroon/15", text: "text-royal-maroon" },
  Materials: { bg: "bg-royal-charcoal/15", text: "text-royal-charcoal" },
  Sustainability: { bg: "bg-royal-green/15", text: "text-royal-green" },
  Language: { bg: "bg-royal-purple/15", text: "text-royal-purple" },
  Energy: { bg: "bg-royal-gold/15", text: "text-royal-gold" },
};

const Research = () => (
  <div className="min-h-screen pt-24 bg-royal-ivory">
    {/* Hero Banner */}
    <section className="py-20 bg-hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-royal-gold rounded-full blur-[120px] -mr-64 -mt-64" />
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          light
          badge="Research & Projects"
          title="Driving Innovation in the North East"
          subtitle="Explore our portfolio of interdisciplinary research projects addressing regional challenges."
        />
      </div>
    </section>

    {/* Project Grid */}
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative overflow-hidden shadow-royal-card hover:shadow-royal transition-all duration-300 bg-white border-b-4 border-royal-gold"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6 bg-royal-champagne group-hover:bg-white transition-colors duration-300">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.tags.map((t) => {
                    const color = tagColors[t] || { bg: "bg-royal-gold/10", text: "text-royal-charcoal" };
                    return (
                      <span
                        key={t}
                        className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 ${color.bg} ${color.text}`}
                      >
                        {t}
                      </span>
                    );
                  })}
                </div>
                <h3
                  className="font-heading font-bold text-lg text-royal-black mb-2 group-hover:text-royal-gold transition-colors"
                >
                  {p.title}
                </h3>
                <p className="text-sm text-royal-charcoal leading-relaxed">{p.desc}</p>
                <button className="mt-4 inline-flex items-center gap-2 text-sm text-royal-gold font-semibold hover:text-royal-maroon transition-colors uppercase tracking-wider">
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
