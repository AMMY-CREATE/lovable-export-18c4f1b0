import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, MapPin } from "lucide-react";
import statesData from "@/data/states.json";

const SevenSisters = () => {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!scrollRef.current) return;

        const handleWheel = (e: WheelEvent) => {
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                const scrollAmount = e.deltaY > 0 ? 300 : -300;
                scrollRef.current!.scrollLeft += scrollAmount;
                e.preventDefault();
            }
        };

        scrollRef.current.addEventListener("wheel", handleWheel, { passive: false });
        return () => scrollRef.current?.removeEventListener("wheel", handleWheel);
    }, []);

    return (
        <section className="relative py-32 px-6 bg-gradient-to-b from-nest-indigo via-nest-indigo to-nest-forest overflow-hidden">
            {/* Animated Background Elements */}
            <motion.div
                className="absolute top-0 left-1/4 w-96 h-96 bg-nest-gold/5 rounded-full blur-3xl"
                animate={{ y: [0, 50, 0], x: [0, -30, 0] }}
                transition={{ duration: 12, repeat: Infinity }}
            />
            <motion.div
                className="absolute bottom-0 right-1/4 w-80 h-80 bg-nest-terra/5 rounded-full blur-3xl"
                animate={{ y: [0, -50, 0], x: [0, 30, 0] }}
                transition={{ duration: 14, repeat: Infinity, delay: 2 }}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-nest-gold font-heading tracking-[0.4em] uppercase text-xs mb-4 block"
                    >
                        Interactive Frontier
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-heading text-nest-fog mb-6 italic"
                    >
                        The Seven Sisters
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-nest-fog/50 font-body max-w-2xl mx-auto italic"
                    >
                        Scroll horizontally to explore each state's unique heritage, culture, and regional significance
                    </motion.p>
                </div>

                {/* Horizontal Scroll Container */}
                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto gap-6 pb-8 no-scrollbar snap-x snap-mandatory scroll-smooth -mx-6 px-6"
                >
                    <AnimatePresence>
                        {statesData.map((state, index) => (
                            <motion.div
                                key={state.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                viewport={{ once: true, margin: "-100px" }}
                                whileHover={{ y: -10 }}
                                className="flex-shrink-0 w-80 snap-center"
                            >
                                {/* Card */}
                                <div className="relative h-full bg-gradient-to-br from-nest-slate/80 to-nest-indigo/80 backdrop-blur-sm border border-nest-gold/20 rounded-2xl overflow-hidden group hover:border-nest-gold/40 transition-all duration-300 shadow-xl hover:shadow-2xl">
                                    {/* Hover Glow */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-nest-gold/10 to-nest-terra/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    {/* Header with Image */}
                                    <div className="relative h-48 overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url(${state.image})` }}>
                                        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60" />
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            transition={{ duration: 0.6, delay: index * 0.1 }}
                                            viewport={{ once: true }}
                                            className="absolute inset-0 flex flex-col justify-end p-6"
                                        >
                                            <span className="text-nest-gold text-xs font-heading tracking-widest uppercase mb-2 block">
                                                {state.highlight}
                                            </span>
                                            <h3 className="text-3xl font-heading text-nest-fog font-bold">{state.name}</h3>
                                        </motion.div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="p-6 space-y-6 relative z-10">
                                        {/* Essence */}
                                        <div className="space-y-2">
                                            <span className="text-[10px] uppercase text-nest-terracotta tracking-widest font-heading block">The Essence</span>
                                            <p className="text-nest-gold italic text-sm leading-relaxed font-body">
                                                "{state.accent}"
                                            </p>
                                        </div>

                                        {/* Divider */}
                                        <div className="h-px bg-gradient-to-r from-transparent via-nest-gold/30 to-transparent" />

                                        {/* Description */}
                                        <div className="space-y-3">
                                            <p className="text-nest-fog/80 font-body text-sm leading-relaxed">
                                                {state.content}
                                            </p>
                                        </div>

                                        {/* Regional Fact Box */}
                                        <motion.div
                                            whileHover={{ scale: 1.02 }}
                                            className="p-4 bg-gradient-to-br from-nest-gold/10 to-nest-terra/10 border border-nest-gold/20 rounded-lg space-y-2 cursor-pointer hover:border-nest-gold/40 transition-all"
                                        >
                                            <span className="text-[10px] uppercase text-nest-gold tracking-widest font-heading block">Regional Fact</span>
                                            <p className="text-xs text-nest-fog/80 leading-relaxed">{state.fact}</p>
                                        </motion.div>

                                        {/* Explore Button */}
                                        <motion.button
                                            whileHover={{ x: 5 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="w-full py-3 mt-4 bg-gradient-to-r from-nest-gold/20 to-nest-terra/20 border border-nest-gold/30 text-nest-gold font-heading text-sm tracking-wide rounded-lg hover:from-nest-gold/30 hover:to-nest-terra/30 hover:border-nest-gold/50 transition-all flex items-center justify-center gap-2 group"
                                        >
                                            Learn More
                                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </motion.button>
                                    </div>

                                    {/* Corner Accent */}
                                    <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-nest-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Scroll Hint */}
                <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex justify-center gap-2 mt-8 text-nest-gold text-xs font-heading tracking-widest uppercase"
                >
                    <ChevronRight className="w-4 h-4" />
                    Scroll to explore
                    <ChevronRight className="w-4 h-4" />
                </motion.div>
            </div>
        </section>
    );
};

export default SevenSisters;
