import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const images = [
  { src: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80", alt: "Lab research" },
  { src: "https://images.unsplash.com/photo-1581093458791-9d42e3c2fd45?w=600&q=80", alt: "Field work" },
  { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80", alt: "NE landscape" },
  { src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80", alt: "Technology" },
  { src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80", alt: "Workshop" },
  { src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80", alt: "Collaboration" },
  { src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80", alt: "Innovation" },
  { src: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&q=80", alt: "Conference" },
];

const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="min-h-screen pt-24 bg-royal-ivory">
      {/* Hero Banner */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-royal-gold rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading
            light
            badge="Visual Pulse"
            title="Gallery"
            subtitle="Moments from our research, workshops, and field activities across the North East."
          />
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                onClick={() => setSelected(i)}
                className="aspect-square overflow-hidden group relative shadow-royal-card"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white border-2 border-white px-4 py-2 uppercase tracking-widest text-xs font-bold">
                    View
                  </span>
                </div>
                {/* Gold corner accents */}
                <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-royal-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-royal-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-royal-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelected(null)}
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={images[selected].src.replace("w=600", "w=1200")}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] object-contain border-4 border-royal-gold/30"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
