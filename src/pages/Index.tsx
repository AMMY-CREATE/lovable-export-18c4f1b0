import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import SevenSisters from "@/components/SevenSisters";
import { ArrowRight, BookOpen, Heart, Info, Camera } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-nest-fog selection:bg-nest-terracotta selection:text-white">
      {/* Hero Section */}
      <Hero />

      {/* Seven Sisters Section */}
      <SevenSisters />

      {/* Culture & Identity Section */}
      <section className="py-24 bg-nest-forest text-nest-fog overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="text-nest-gold font-heading tracking-widest uppercase text-sm mb-4 block">Our Identity</span>
              <h2 className="text-4xl md:text-5xl font-heading mb-8 leading-tight">Rooted in the Land, <br />Reaching for the Future.</h2>
              <p className="text-lg text-nest-fog/70 mb-8 leading-relaxed font-body">
                NEST (North East Science & Technology) is more than just a research initiative. It is a bridge between ancient wisdom and modern precision. We explore the hidden frontiers of the Seven Sisters, documenting the pulse of a living culture.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/research" className="flex items-center gap-2 px-6 py-3 bg-nest-terracotta hover:bg-nest-terracotta/90 transition-colors text-white font-heading tracking-wide">
                  Read the Chapters <BookOpen size={18} />
                </Link>
                <Link to="/about" className="flex items-center gap-2 px-6 py-3 border border-nest-fog/20 hover:bg-nest-fog/10 transition-colors text-nest-fog font-heading tracking-wide">
                  Our Story <Info size={18} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-nest-indigo overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1540324155974-7523202daa3f?auto=format&fit=crop&q=80"
                  alt="Traditional Weaver"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              {/* Floating Tribal Motif */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-nest-gold/30 p-2">
                <div className="w-full h-full border border-nest-gold/20 flex items-center justify-center p-4">
                  <div className="w-full h-px bg-nest-gold/40" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Research / Knowledge / Impact Section */}
      <section className="py-24 bg-white/50 border-y border-nest-fog">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-nest-terracotta font-heading tracking-widest uppercase text-sm mb-4 block">Knowledge & Impact</span>
              <h2 className="text-4xl md:text-5xl font-heading text-nest-indigo leading-tight">Frontier Insights</h2>
            </div>
            <p className="text-nest-slate/60 font-body max-w-sm italic">
              Structured data meeting indigenous wisdom to create sustainable impact across the region.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Bio-Diversity Mapping",
                desc: "Tracking the rare flora of the Eastern Himalayas using satellite precision.",
                tag: "Environmental",
                icon: <div className="w-10 h-10 rounded-full bg-nest-forest/10 flex items-center justify-center text-nest-forest mb-6"><Heart size={20} /></div>
              },
              {
                title: "Oral Tradition Archive",
                desc: "Digitizing centuries of unwritten history from the tribal councils of Nagaland.",
                tag: "Cultural",
                icon: <div className="w-10 h-10 rounded-full bg-nest-terracotta/10 flex items-center justify-center text-nest-terracotta mb-6"><BookOpen size={20} /></div>
              },
              {
                title: "Sustainable Weaving",
                desc: "Modernizing the silk supply chain while preserving the weaver's autonomy.",
                tag: "Economic",
                icon: <div className="w-10 h-10 rounded-full bg-nest-gold/10 flex items-center justify-center text-nest-gold mb-6"><Info size={20} /></div>
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-white border border-nest-fog hover:border-nest-terracotta/30 transition-all group cursor-pointer"
              >
                {item.icon}
                <span className="text-[10px] tracking-[0.2em] text-nest-slate/40 uppercase block mb-2">{item.tag}</span>
                <h3 className="text-xl font-heading text-nest-indigo mb-4 group-hover:text-nest-terracotta transition-colors">{item.title}</h3>
                <p className="text-nest-slate/70 font-body text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-nest-fog">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading text-nest-indigo">Living Culture</h2>
            <div className="tribal-divider" />
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {[
              "https://images.unsplash.com/photo-1596483571343-7f89768651c6?auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1598466173997-3f82821fb73b?auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1589136142511-97b7cb37207e?auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1594732832278-abd644401426?auto=format&fit=crop&q=80",
            ].map((url, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative group overflow-hidden bg-nest-slate"
              >
                <img src={url} alt={`Gallery ${i}`} className="w-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100" />
                <div className="absolute inset-0 bg-nest-indigo/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera className="text-white w-8 h-8" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-nest-indigo text-nest-fog">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-heading mb-6 tracking-widest uppercase">NEST</h2>
            <p className="max-w-md mx-auto mb-12 text-nest-fog/50 italic leading-relaxed">
              "To know the land is to protect it. To know the people is to honor them."
            </p>
            <div className="flex justify-center gap-8 mb-12">
              <Link to="/" className="text-sm font-heading hover:text-nest-gold transition-colors">Origins</Link>
              <Link to="/states" className="text-sm font-heading hover:text-nest-gold transition-colors">The States</Link>
              <Link to="/contact" className="text-sm font-heading hover:text-nest-gold transition-colors">Connect</Link>
            </div>
            <div className="text-[10px] tracking-[0.2em] text-nest-fog/20 uppercase">
              © 2024 NEST — North East India. All Rights Reserved.
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
