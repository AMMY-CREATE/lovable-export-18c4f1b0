import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronDown, Mountain, Users, Leaf, BookOpen } from "lucide-react";

const Hero = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [scrollY, setScrollY] = useState(0);
    const [displayCount, setDisplayCount] = useState({ population: 0, area: 0, languages: 0, states: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleScroll = () => {
            setScrollY(window.scrollY);
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Animate counters
    useEffect(() => {
        const targets = { population: 46, area: 262, languages: 700, states: 8 };
        const interval = setInterval(() => {
            setDisplayCount((prev) => ({
                population: prev.population < targets.population ? prev.population + 1 : targets.population,
                area: prev.area < targets.area ? prev.area + 3 : targets.area,
                languages: prev.languages < targets.languages ? prev.languages + 15 : targets.languages,
                states: prev.states < targets.states ? prev.states + 1 : targets.states,
            }));
        }, 30);

        return () => clearInterval(interval);
    }, []);

    // Calculate parallax offset based on mouse position
    const parallaxX = (mousePosition.x - window.innerWidth / 2) * 0.02;
    const parallaxY = (mousePosition.y - window.innerHeight / 2) * 0.02;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
        },
    };

    return (
        <section className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-nest-indigo via-nest-forest to-nest-indigo flex items-center justify-center group">
            {/* Atmospheric Background Layer with Parallax */}
            <motion.div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?auto=format&fit=crop&q=80&w=2000')",
                    x: parallaxX,
                    y: parallaxY,
                    backgroundAttachment: "fixed",
                }}
                animate={{
                    scale: isHovering ? 1.15 : 1.1,
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            />

            {/* Animated Grid Overlay */}
            <div className="absolute inset-0 z-5 opacity-10">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
            </div>

            {/* Multi-Layer Atmospheric Mist */}
            <motion.div
                className="absolute inset-0 z-8 bg-gradient-to-b from-transparent via-nest-indigo/30 to-nest-forest/40"
                animate={{
                    opacity: isHovering ? [0.3, 0.4, 0.3] : [0.5, 0.65, 0.5],
                }}
                transition={{ duration: 4, repeat: Infinity }}
            />

            {/* Animated Mist Overlay - Layer 1 (Foreground) */}
            <motion.div
                className="absolute inset-0 z-9"
                animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                style={{
                    backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(212,160,23,0.05) 0%, transparent 60%)",
                    backgroundSize: "200% 200%",
                }}
            />

            {/* Animated Mist Overlay - Layer 2 (Mid) */}
            <motion.div
                className="absolute inset-0 z-8"
                animate={{
                    backgroundPosition: ["0% 100%", "100% 0%"],
                    opacity: [0.2, 0.4, 0.2],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                style={{
                    backgroundImage: "radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.08) 0%, transparent 40%), radial-gradient(ellipse at 30% 70%, rgba(31,61,43,0.1) 0%, transparent 50%)",
                    backgroundSize: "200% 200%",
                }}
            />

            {/* Animated Mist Overlay - Layer 3 (Background) */}
            <motion.div
                className="absolute inset-0 z-7"
                animate={{
                    opacity: [0.25, 0.35, 0.25],
                }}
                transition={{ duration: 8, repeat: Infinity }}
                style={{
                    background: "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.05) 50%, rgba(31,61,43,0.15) 100%)",
                }}
            />

            {/* Animated Gradient Orbs */}
            <motion.div
                className="absolute top-20 left-10 w-72 h-72 bg-nest-gold/20 rounded-full blur-3xl z-5"
                animate={{
                    x: parallaxX * 0.5,
                    y: parallaxY * 0.5,
                    scale: isHovering ? 1.2 : 1,
                }}
                transition={{ duration: 0.8 }}
            />
            <motion.div
                className="absolute bottom-20 right-10 w-96 h-96 bg-nest-terra/20 rounded-full blur-3xl z-5"
                animate={{
                    x: -parallaxX * 0.3,
                    y: -parallaxY * 0.3,
                    scale: isHovering ? 0.9 : 1,
                }}
                transition={{ duration: 0.8 }}
            />

            {/* Floating Atmospheric Fog Elements */}
            <motion.div
                className="absolute -top-40 left-1/2 w-80 h-80 bg-white/5 rounded-full blur-3xl"
                animate={{
                    y: [0, 60, 0],
                    opacity: [0.2, 0.4, 0.2],
                    scale: [1, 1.1, 1],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute -bottom-32 right-1/3 w-96 h-96 bg-white/3 rounded-full blur-3xl"
                animate={{
                    y: [0, -50, 0],
                    opacity: [0.15, 0.3, 0.15],
                    x: [0, 40, 0],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute top-1/2 -left-40 w-72 h-72 bg-nest-forest/10 rounded-full blur-3xl"
                animate={{
                    y: [0, 30, 0],
                    x: [0, -20, 0],
                    opacity: [0.1, 0.25, 0.1],
                }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Floating Animated Elements */}
            <motion.div
                className="absolute top-1/3 left-1/4 w-20 h-20 border border-nest-gold/30 rounded-lg"
                animate={{
                    rotate: 360,
                    y: [0, -30, 0],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
                className="absolute top-1/4 right-1/4 w-16 h-16 border-2 border-nest-terra/20 rounded-full"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
                className="absolute bottom-1/3 left-1/3 w-12 h-12 bg-nest-gold/10 rounded-full blur-xl"
                animate={{
                    y: [0, 40, 0],
                    x: [0, 20, 0],
                }}
                transition={{ duration: 6, repeat: Infinity }}
            />

            {/* Main Content Container */}
            <motion.div
                className="relative z-20 text-center px-4 max-w-4xl"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
            >
                {/* Tagline with animated underline */}
                <motion.div
                    variants={itemVariants}
                    className="mb-6"
                >
                    <motion.span
                        className="text-nest-gold font-heading tracking-[0.3em] uppercase text-sm inline-block relative"
                        whileHover={{ letterSpacing: "0.5em" }}
                    >
                        The Hidden Frontier
                        <motion.div
                            className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-nest-gold to-nest-terra"
                            initial={{ width: 0 }}
                            animate={{ width: isHovering ? "100%" : "0%" }}
                            transition={{ duration: 0.5 }}
                        />
                    </motion.span>
                </motion.div>

                {/* Main Heading with Gradient Text */}
                <motion.div
                    variants={itemVariants}
                    className="mb-8 relative"
                >
                    <motion.div
                        className="absolute -inset-4 bg-gradient-to-r from-nest-gold/20 via-transparent to-nest-terra/20 rounded-lg blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        animate={{
                            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                        }}
                        transition={{ duration: 5, repeat: Infinity }}
                    />
                    <h1 className="text-6xl md:text-8xl font-heading mb-4 leading-tight bg-clip-text text-transparent bg-gradient-to-b from-nest-fog to-nest-gold relative z-10">
                        North East India
                    </h1>
                    <motion.div
                        className="h-1 bg-gradient-to-r from-transparent via-nest-gold to-transparent mx-auto max-w-md"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1, delay: 2 }}
                    />
                </motion.div>

                {/* Subheading with Better Typography */}
                <motion.p
                    variants={itemVariants}
                    className="text-nest-fog/90 text-lg md:text-xl font-body max-w-2xl mx-auto leading-relaxed italic mb-12 text-shadow"
                >
                    "Where the mountains touch the clouds, and every pulse tells a story of the land."
                </motion.p>

                {/* Interactive CTAs */}
                <motion.div
                    variants={itemVariants}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
                >
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212, 160, 23, 0.5)" }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 bg-nest-gold text-nest-indigo font-heading font-semibold rounded-lg transition-all duration-300 hover:shadow-lg cursor-pointer"
                    >
                        Explore Now
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(31, 61, 43, 0.3)" }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3 border-2 border-nest-fog text-nest-fog font-heading font-semibold rounded-lg transition-all duration-300 hover:bg-nest-fog hover:text-nest-indigo cursor-pointer"
                    >
                        Learn More
                    </motion.button>
                </motion.div>

                {/* Animated Statistics Cards */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 2.5 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
                >
                    {[
                        { label: "Million Population", value: displayCount.population, icon: Users, color: "from-nest-gold/20 to-nest-gold/10" },
                        { label: "Thousand Sq.Km", value: displayCount.area, icon: Mountain, color: "from-nest-terra/20 to-nest-terra/10" },
                        { label: "Languages Spoken", value: displayCount.languages, icon: BookOpen, color: "from-nest-forest/20 to-nest-forest/10" },
                        { label: "States & UTs", value: displayCount.states, icon: Leaf, color: "from-nest-terracotta/20 to-nest-terracotta/10" }
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 2.7 + i * 0.1 }}
                            whileHover={{ scale: 1.08 }}
                            className={`p-4 bg-gradient-to-br ${stat.color} backdrop-blur-sm border border-nest-fog/20 rounded-lg group cursor-pointer hover:border-nest-gold/40 transition-all duration-300`}
                        >
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                                className="flex justify-center mb-3"
                            >
                                <stat.icon className="text-nest-gold w-6 h-6 group-hover:text-nest-terra transition-colors" />
                            </motion.div>
                            <motion.h3
                                key={`stat-${i}-${displayCount[Object.keys(displayCount)[i] as keyof typeof displayCount]}`}
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                className="text-2xl font-heading text-nest-gold group-hover:text-nest-terra transition-colors"
                            >
                                {stat.value}+
                            </motion.h3>
                            <p className="text-xs text-nest-fog/70 font-body mt-2">{stat.label}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Scroll Indicator with Bounce Animation */}
            <motion.div
                className="absolute bottom-8 z-20 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
                animate={{ y: scrollY > 100 ? -40 : 0 }}
                transition={{ duration: 0.5 }}
            >
                <span className="text-nest-gold text-xs font-heading tracking-widest uppercase">Scroll to explore</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <ChevronDown className="text-nest-gold w-6 h-6" />
                </motion.div>
            </motion.div>

            {/* Enhanced CSS Animations */}
            <style jsx>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }

        @keyframes float-up {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes pulse-border {
          0%, 100% { border-color: rgba(212, 160, 23, 0.3); }
          50% { border-color: rgba(212, 160, 23, 0.6); }
        }

        .text-shadow {
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
        }

        .group:hover .text-shadow {
          text-shadow: 0 4px 20px rgba(212, 160, 23, 0.2);
        }

        .float-animation {
          animation: float-up 3s ease-in-out infinite;
        }

        .pulse-border-animation {
          animation: pulse-border 2s ease-in-out infinite;
        }
      `}</style>
        </section>
    );
};

export default Hero;
