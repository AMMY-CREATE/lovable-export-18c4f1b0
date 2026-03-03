import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { GraduationCap, Target, Eye, Building } from "lucide-react";

const timeline = [
  { year: "2020", title: "Inception", desc: "NEST conceptualized as a research bridge between IIT Guwahati and the NE region." },
  { year: "2021", title: "Foundation", desc: "Core team assembled; first 5 research verticals established." },
  { year: "2022", title: "Expansion", desc: "Partnerships with state governments and international research bodies." },
  { year: "2023", title: "Impact", desc: "First wave of field deployments across Assam, Meghalaya, and Nagaland." },
  { year: "2024", title: "Growth", desc: "50+ active projects, 120+ researchers, and growing national recognition." },
  { year: "2025", title: "Vision 2030", desc: "Scaling to all 8 NE states with focus on sustainable, community-driven innovation." },
];

const pillars = [
  { icon: Target, title: "Mission", desc: "Bridge world-class research with grassroots development needs of India's North East.", color: "text-royal-maroon", bg: "bg-royal-maroon/10" },
  { icon: Eye, title: "Vision", desc: "A scientifically empowered North East that leads in sustainable innovation and self-reliance.", color: "text-royal-gold", bg: "bg-royal-gold/10" },
  { icon: GraduationCap, title: "Academic Excellence", desc: "Rooted in the research tradition of IIT Guwahati with interdisciplinary collaboration.", color: "text-royal-green", bg: "bg-royal-green/10" },
  { icon: Building, title: "IITG Ecosystem", desc: "Part of IIT Guwahati's broader mission to serve as a knowledge hub for the entire NE region.", color: "text-royal-purple", bg: "bg-royal-purple/10" },
];

const About = () => (
  <div className="min-h-screen pt-24 bg-royal-ivory">
    {/* Hero Banner */}
    <section className="py-20 bg-hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-royal-gold rounded-full blur-[120px] -ml-64 -mt-64" />
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading
          light
          badge="About Us"
          title="Who We Are"
          subtitle="NEST is an IIT Guwahati initiative dedicated to advancing science and technology across India's North-Eastern frontier."
        />
      </div>
    </section>

    {/* Pillars */}
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white p-8 shadow-royal-card hover:shadow-royal transition-all duration-300 text-center border-t-4 border-royal-gold group"
            >
              <div className={`w-16 h-16 ${p.bg} flex items-center justify-center mx-auto mb-4`}>
                <p.icon className={`${p.color}`} size={32} />
              </div>
              <h3 className="font-heading font-bold text-royal-black mb-3 text-lg">{p.title}</h3>
              <p className="text-sm text-royal-charcoal leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-20 px-6 bg-royal-champagne">
      <div className="max-w-4xl mx-auto">
        <SectionHeading badge="Our Journey" title="Timeline" subtitle="Key milestones in NEST's evolution." />
        <div className="max-w-2xl mx-auto relative">
          <div className="absolute left-[22px] top-0 bottom-0 w-px bg-royal-gold/30" />
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-5 mb-8 relative"
            >
              <div className="w-11 h-11 bg-royal-gold/15 border-2 border-royal-gold flex items-center justify-center shrink-0 z-10">
                <span className="text-xs font-heading font-bold text-royal-gold">{t.year}</span>
              </div>
              <div className="pt-1.5">
                <h4 className="font-heading font-bold text-royal-black">{t.title}</h4>
                <p className="text-sm text-royal-charcoal">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
