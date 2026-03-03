import { motion } from "framer-motion";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

const SectionHeading = ({ badge, title, subtitle, light }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.5 }}
    className="text-center mb-12"
  >
    {badge && (
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4" style={{
        backgroundColor: light ? "rgba(201, 169, 97, 0.2)" : "rgba(201, 169, 97, 0.1)"
      }}>
        <span className={`w-2 h-2 rounded-full ${light ? "bg-white" : "bg-royal-gold"}`} />
        <span className={`text-sm font-medium uppercase tracking-widest ${light ? "text-white" : "text-royal-gold"
          }`}>
          {badge}
        </span>
      </div>
    )}
    <h2 className={`text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-3 ${light ? "text-white" : "text-royal-black"
      }`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`max-w-2xl mx-auto text-base lg:text-lg ${light ? "text-white/70" : "text-royal-charcoal"
        }`}>
        {subtitle}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
