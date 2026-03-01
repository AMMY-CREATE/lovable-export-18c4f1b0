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
    <div className="min-h-screen pt-20">
      <section className="py-16 bg-hero-gradient">
        <div className="container mx-auto px-4">
          <SectionHeading
            light
            badge="Media"
            title="Gallery"
            subtitle="Moments from our research, workshops, and field activities across the North East."
          />
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {images.map((img, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                onClick={() => setSelected(i)}
                className="aspect-square overflow-hidden rounded-xl group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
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
            className="fixed inset-0 z-50 bg-navy-dark/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button className="absolute top-6 right-6 text-primary-foreground/70 hover:text-primary-foreground" onClick={() => setSelected(null)}>
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={images[selected].src.replace("w=600", "w=1200")}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
