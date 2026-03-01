import { motion } from "framer-motion";

const Hero = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-nest-indigo flex items-center justify-center">
            {/* Cinematic Background Layer */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10000ms] ease-linear scale-110"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1588392382834-a891154bca4d?auto=format&fit=crop&q=80')",
                    animation: "slow-zoom 20s infinite alternate"
                }}
            />

            {/* Mist Overlay */}
            <div className="absolute inset-0 z-10 mist-overlay opacity-60" />

            {/* Content */}
            <div className="relative z-20 text-center px-4 max-w-4xl">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-nest-gold font-heading tracking-[0.3em] uppercase text-sm mb-6 block"
                >
                    The Hidden Frontier
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.8 }}
                    className="text-6xl md:text-8xl text-nest-fog font-heading mb-8 leading-tight"
                >
                    North East India
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5, delay: 1.5 }}
                    className="text-nest-fog/80 text-lg md:text-xl font-body max-w-2xl mx-auto leading-relaxed italic"
                >
                    "Where the mountains touch the clouds, and every pulse tells a story of the land."
                </motion.p>
            </div>

            <style jsx>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
      `}</style>
        </section>
    );
};

export default Hero;
