import { useEffect, useRef } from "react";
import gsap from "gsap";
import statesData from "@/data/states.json";

const SevenSisters = () => {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!scrollRef.current) return;

        // Horizontal Parallax on Scroll
        gsap.to(scrollRef.current, {
            xPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: scrollRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            }
        });

        // Reveal Cards
        gsap.fromTo(".state-device",
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: ".state-device",
                    start: "top 80%",
                }
            }
        );
    }, []);

    return (
        <section className="py-24 px-6 bg-nest-indigo relative overflow-hidden">
            {/* Decorative Mist */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-nest-fog to-transparent opacity-10" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <span className="text-nest-gold font-heading tracking-[0.4em] uppercase text-xs mb-4 block">Interactive Frontier</span>
                    <h2 className="text-4xl md:text-6xl font-heading text-nest-fog mb-6 italic">The Seven Sisters</h2>
                    <p className="text-nest-fog/50 font-body max-w-xl mx-auto italic">Scroll inside each screen to explore the heartbeat of the state.</p>
                </div>

                <div ref={scrollRef} className="flex overflow-x-auto pb-12 gap-8 no-scrollbar snap-x snap-mandatory px-4 md:px-0">
                    {statesData.map((state, index) => (
                        <div
                            key={state.name}
                            className="state-device flex-shrink-0 w-[300px] snap-center"
                        >
                            {/* Mobile Device Frame */}
                            <div className="relative w-full aspect-[9/19.5] bg-black rounded-[2.5rem] border-[6px] border-[#222] shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden group">
                                {/* Notch */}
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-2xl z-50 flex items-center justify-center">
                                    <div className="w-8 h-1 bg-white/10 rounded-full" />
                                </div>

                                {/* Scrollable Content (Mini Website) */}
                                <div className="absolute inset-0 overflow-y-auto overflow-x-hidden no-scrollbar bg-nest-slate scroll-smooth">
                                    {/* Mini-Hero */}
                                    <div className="relative h-64 bg-cover bg-center" style={{ backgroundImage: `url(${state.image})` }}>
                                        <div className="absolute inset-0 bg-black/40" />
                                        <div className="absolute bottom-4 left-4 right-4 text-white">
                                            <span className="text-[10px] uppercase tracking-widest text-nest-gold mb-1 block">{state.highlight}</span>
                                            <h3 className="text-xl font-heading leading-tight">{state.name}</h3>
                                        </div>
                                    </div>

                                    {/* Body Content */}
                                    <div className="p-6 text-nest-fog/80 font-body text-sm space-y-6">
                                        <div className="space-y-2">
                                            <span className="text-[10px] uppercase text-nest-terracotta tracking-widest block">The Essence</span>
                                            <p className="italic leading-relaxed">"{state.accent}"</p>
                                        </div>

                                        <div className="h-px bg-white/10 w-full" />

                                        <div className="space-y-4">
                                            <p className="leading-relaxed opacity-70">
                                                {state.content}
                                            </p>
                                        </div>

                                        <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-2">
                                            <span className="text-[10px] uppercase text-nest-gold tracking-widest block">Regional Fact</span>
                                            <p className="text-xs">{state.fact}</p>
                                        </div>

                                        {/* Faux Gallery */}
                                        <div className="grid grid-cols-2 gap-2 pt-4">
                                            <div className="aspect-square bg-white/5 rounded-lg overflow-hidden">
                                                <img src={state.image} className="w-full h-full object-cover grayscale" />
                                            </div>
                                            <div className="aspect-square bg-white/5 rounded-lg border border-white/5 flex items-center justify-center p-2 text-center text-[10px]">
                                                Explore More
                                            </div>
                                        </div>

                                        <div className="h-20" /> {/* Spacer */}
                                    </div>
                                </div>

                                {/* Static Overlay Pattern */}
                                <div className="absolute inset-0 pointer-events-none border-[1px] border-white/10 rounded-[2.2rem] z-40" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SevenSisters;
