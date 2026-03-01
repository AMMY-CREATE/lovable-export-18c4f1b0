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
  { icon: Target, title: "Mission", desc: "Bridge world-class research with grassroots development needs of India's North East." },
  { icon: Eye, title: "Vision", desc: "A scientifically empowered North East that leads in sustainable innovation and self-reliance." },
  { icon: GraduationCap, title: "Academic Excellence", desc: "Rooted in the research tradition of IIT Guwahati with interdisciplinary collaboration." },
  { icon: Building, title: "IITG Ecosystem", desc: "Part of IIT Guwahati's broader mission to serve as a knowledge hub for the entire NE region." },
];

const About = () => (
  <div className="min-h-screen pt-20">
    <section className="py-16 bg-hero-gradient">
      <div className="container mx-auto px-4">
        <SectionHeading
          light
          badge="About Us"
          title="Who We Are"
          subtitle="NEST is an IIT Guwahati initiative dedicated to advancing science and technology across India's North-Eastern frontier."
        />
      </div>
    </section>

    {/* Pillars */}
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 shadow-nest-card text-center"
            >
              <p.icon className="mx-auto mb-3 text-gold" size={32} />
              <h3 className="font-heading font-semibold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Timeline */}
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <SectionHeading badge="Our Journey" title="Timeline" subtitle="Key milestones in NEST's evolution." />
        <div className="max-w-2xl mx-auto relative">
          <div className="absolute left-[22px] top-0 bottom-0 w-px bg-border" />
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex gap-5 mb-8 relative"
            >
              <div className="w-11 h-11 rounded-full bg-gold/15 border-2 border-gold flex items-center justify-center shrink-0 z-10">
                <span className="text-xs font-heading font-bold text-gold-dark">{t.year}</span>
              </div>
              <div className="pt-1.5">
                <h4 className="font-heading font-semibold text-foreground">{t.title}</h4>
                <p className="text-sm text-muted-foreground">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
