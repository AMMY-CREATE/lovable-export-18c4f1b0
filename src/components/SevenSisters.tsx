import { motion } from "framer-motion";

const states = [
    {
        name: "Arunachal Pradesh",
        color: "bg-[#1F3D2B]",
        accent: "The Land of Dawn-Lit Mountains",
        highlight: "Buddhist Heritage",
        fact: "Home to the Tawang Monastery, the second largest in the world.",
        image: "https://images.unsplash.com/photo-1626082895617-2c6de3476af7?auto=format&fit=crop&q=80"
    },
    {
        name: "Assam",
        color: "bg-[#B65C3A]",
        accent: "The Gateway to the North East",
        highlight: "Kamakhya & Tea",
        fact: "Produces over 50% of India's total tea production.",
        image: "https://images.unsplash.com/photo-1594732832278-abd644401426?auto=format&fit=crop&q=80"
    },
    {
        name: "Manipur",
        color: "bg-[#2B2E34]",
        accent: "The Jewel of India",
        highlight: "Raas Leela",
        fact: "Keibul Lamjao is the only floating national park in the world.",
        image: "https://images.unsplash.com/photo-1612439228723-936611593c66?auto=format&fit=crop&q=80"
    },
    {
        name: "Meghalaya",
        color: "bg-[#0E1626]",
        accent: "The Abode of Clouds",
        highlight: "Living Root Bridges",
        fact: "Mawsynram is officially the wettest place on Earth.",
        image: "https://images.unsplash.com/photo-1500628550463-c8881a54d4d4?auto=format&fit=crop&q=80"
    },
    {
        name: "Mizoram",
        color: "bg-[#D4A017]",
        accent: "The Land of Hill People",
        highlight: "Cheraw Dance",
        fact: "Features some of the highest literacy rates in India.",
        image: "https://images.unsplash.com/photo-1570114030704-3652610d4847?auto=format&fit=crop&q=80"
    },
    {
        name: "Nagaland",
        color: "bg-[#1F3D2B]",
        accent: "The Land of Festivals",
        highlight: "Hornbill Festival",
        fact: "A land of 16 major tribes, each with distinct customs and dress.",
        image: "https://images.unsplash.com/photo-1596483571343-7f89768651c6?auto=format&fit=crop&q=80"
    },
    {
        name: "Tripura",
        color: "bg-[#B65C3A]",
        accent: "The Queen of Pineapples",
        highlight: "Unakoti Rock Carvings",
        fact: "The Ujjayanta Palace served as the residence of the Manikya dynasty.",
        image: "https://images.unsplash.com/photo-1516685018646-527f181f3ee4?auto=format&fit=crop&q=80"
    },
];

const SevenSisters = () => {
    return (
        <section className="py-24 px-6 bg-nest-fog relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-nest-terracotta/5 rounded-full blur-3xl -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-nest-forest/5 rounded-full blur-3xl -ml-32 -mb-32" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <span className="text-nest-terracotta font-heading tracking-widest uppercase text-xs mb-4 block">The Seven Sisters</span>
                    <h2 className="text-4xl md:text-6xl font-heading text-nest-indigo mb-6">The Collective Pulse</h2>
                    <div className="tribal-divider !w-32 !my-0 mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {states.map((state, index) => (
                        <motion.div
                            key={state.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group"
                        >
                            <div className="relative h-[450px] overflow-hidden bg-nest-slate cursor-pointer">
                                <div
                                    className="absolute inset-0 transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                                    style={{ backgroundImage: `url(${state.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                                />
                                <div className={`absolute inset-0 ${state.color} opacity-40 group-hover:opacity-20 transition-opacity`} />

                                <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
                                    <span className="text-nest-gold font-body text-xs tracking-widest uppercase mb-2 transform transition-transform duration-500 group-hover:-translate-y-2">
                                        {state.highlight}
                                    </span>
                                    <h3 className="text-3xl font-heading text-white mb-4 transform transition-transform duration-500 group-hover:-translate-y-2">
                                        {state.name}
                                    </h3>

                                    <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden font-body text-nest-fog/90 text-sm leading-relaxed">
                                        <p className="mb-4 italic">{state.accent}</p>
                                        <div className="w-12 h-px bg-nest-gold/50 mb-4" />
                                        <p>{state.fact}</p>
                                    </div>
                                </div>

                                <div className="absolute inset-4 border border-nest-gold/0 group-hover:border-nest-gold/30 transition-all duration-700 pointer-events-none" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SevenSisters;
