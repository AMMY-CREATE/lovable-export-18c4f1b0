import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";

const Index = () => {
  useEffect(() => {
    // Scroll-triggered animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-on-scroll-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[data-animation-on-scroll]").forEach((el) => {
      el.classList.add("animate-on-scroll-hidden");
      observer.observe(el);
    });

    // Float animation
    document.querySelectorAll("[data-animation-loop]").forEach((el) => {
      if ((el as HTMLElement).dataset.animationLoop === "float") {
        el.classList.add("animation-float");
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="flex-grow">
      {/* ── Hero Section ── */}
      <section
        className="pt-32 pb-24 px-6 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #FAF8F3 0%, #F5F0E8 50%, #FFFBF0 100%)",
        }}
      >
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 opacity-10 pointer-events-none">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <circle cx="100" cy="100" r="80" fill="none" stroke="#C9A961" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="#C9A961" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="#C9A961" strokeWidth="0.5" />
            <path d="M100,20 L105,95 L100,100 L95,95 Z" fill="#C9A961" opacity="0.3" />
            <path d="M100,20 L105,95 L100,100 L95,95 Z" fill="#C9A961" opacity="0.3" transform="rotate(45 100 100)" />
            <path d="M100,20 L105,95 L100,100 L95,95 Z" fill="#C9A961" opacity="0.3" transform="rotate(90 100 100)" />
            <path d="M100,20 L105,95 L100,100 L95,95 Z" fill="#C9A961" opacity="0.3" transform="rotate(135 100 100)" />
            <path d="M100,20 L105,95 L100,100 L95,95 Z" fill="#C9A961" opacity="0.3" transform="rotate(180 100 100)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left column */}
            <div className="space-y-8" data-animation-on-scroll="fadeInUp">
              {/* Badge */}
              <div className="inline-flex items-center gap-3 border-2 border-[#C9A961] px-6 py-3 relative">
                <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#8B0000]" />
                <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#8B0000]" />
                <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#8B0000]" />
                <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#8B0000]" />
                <span className="text-[#C9A961] font-semibold text-sm tracking-wider uppercase">
                  The Hidden Frontier
                </span>
              </div>

              {/* Heading */}
              <div className="relative">
                <div className="absolute -top-4 left-0 text-[#C9A961] text-6xl opacity-20 font-serif">❈</div>
                <h1
                  className="font-bold text-4xl lg:text-5xl text-[#1A1A1A] leading-tight relative"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  North East India:
                  <span className="text-[#C9A961] block mt-2">A Collective Pulse</span>
                </h1>
                <div className="absolute -bottom-4 right-0 text-[#C9A961] text-6xl opacity-20 font-serif">❈</div>
              </div>

              {/* Subheading */}
              <p className="text-lg text-[#4A4A4A] leading-relaxed max-w-xl border-l-4 border-[#C9A961] pl-6">
                "Where the mountains touch the clouds, and every pulse tells a story of the land." Nestled within the
                Eastern Himalayas, discover the innovation rooted in heritage.
              </p>

              {/* Stats Card */}
              <div className="bg-white p-8 shadow-[0_8px_24px_rgba(212,175,55,0.2)] border-4 border-double border-[#C9A961] max-w-md relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A961] to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A961] to-transparent" />
                <div className="grid grid-cols-3 gap-6 text-center divide-x divide-[#C9A961]/20">
                  <div>
                    <p className="text-3xl font-bold text-[#C9A961] mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>07 <span className="text-2xl">&amp;</span> 01</p>
                    <p className="text-[10px] text-[#4A4A4A] uppercase tracking-widest leading-tight">Sisters <br /> &amp; Brother</p>
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[#8B0000] mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>50%</p>
                    <p className="text-[10px] text-[#4A4A4A] uppercase tracking-widest">Tea Share</p>
                  </div>
                  <div>
                    <div className="flex justify-center mb-1">
                      <Leaf className="w-6 h-6 text-[#C9A961]" />
                    </div>
                    <p className="text-[10px] text-[#4A4A4A] uppercase tracking-widest">Innovation</p>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/research"
                  className="relative bg-[#C9A961] text-white text-sm font-semibold px-8 py-3.5 shadow-[0_8px_24px_rgba(212,175,55,0.2)] hover:shadow-2xl transition-all duration-300 overflow-hidden group border-2 border-[#8B0000]"
                >
                  <span className="relative z-10 uppercase tracking-wider">Read the Chapters</span>
                  <div className="absolute inset-0 bg-[#8B0000] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </Link>
                <Link
                  to="/about"
                  className="relative bg-transparent text-[#C9A961] text-sm font-semibold px-8 py-3.5 border-2 border-[#C9A961] hover:bg-[#C9A961] hover:text-white transition-all duration-300"
                >
                  <span className="relative z-10 uppercase tracking-wider">Our Story</span>
                </Link>
              </div>
            </div>

            {/* Right column – image */}
            <div className="relative" data-animation-on-scroll="fadeInUp">
              {/* Frame corners */}
              <div className="absolute -top-6 -left-6 w-24 h-24 border-t-4 border-l-4 border-[#C9A961] z-20" />
              <div className="absolute -top-6 -right-6 w-24 h-24 border-t-4 border-r-4 border-[#C9A961] z-20" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 border-b-4 border-l-4 border-[#C9A961] z-20" />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-4 border-r-4 border-[#C9A961] z-20" />

              <div
                className="relative overflow-hidden shadow-2xl border-8 border-white"
                data-animation-loop="float"
              >
                <img
                  src="/hero-valley.png"
                  alt="Living Root Bridge in North East India"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 border-4 border-[#C9A961]/30 pointer-events-none" />

                <div className="absolute bottom-0 left-0 right-0 p-8 text-white bg-gradient-to-t from-black/60 to-transparent">
                  <div className="text-center border-t-2 border-b-2 border-[#C9A961] py-4">
                    <p
                      className="text-3xl italic mb-2 text-[#C9A961]"
                      style={{ fontFamily: "'Instrument Serif', serif" }}
                    >
                      "Rooted in the Land"
                    </p>
                    <p className="text-white/90 uppercase tracking-widest text-sm">
                      Reaching for the Future through Science
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-8 -left-8 bg-white shadow-[0_8px_24px_rgba(212,175,55,0.2)] p-8 max-w-xs border-4 border-double border-[#C9A961] hidden md:block">
                <div className="text-center relative">
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-[#C9A961]" />
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <img src="/iitg-logo.png" alt="IITG Logo" className="h-8 w-8 object-contain" />
                    <p className="text-[10px] text-[#4A4A4A] uppercase tracking-wider font-bold">IIT Guwahati</p>
                  </div>
                  <p className="text-3xl font-bold text-[#C9A961] mb-1 leading-none" style={{ fontFamily: "'Playfair Display', serif" }}>
                    NEST
                  </p>
                  <p className="text-[10px] text-[#4A4A4A] uppercase tracking-[0.2em] font-bold mt-1">CLUSTER</p>
                  <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-[#C9A961]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── The Collective Pulse: Seven Sisters & One Brother ── */}
      <section id="states" className="py-24 px-6 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16" data-animation-on-scroll="fadeInUp">
            <div className="inline-flex items-center gap-2 bg-[#C9A961]/10 px-4 py-2 rounded-full mb-4">
              <span className="w-2 h-2 bg-[#C9A961] rounded-full" />
              <span className="text-[#C9A961] font-medium text-sm uppercase tracking-widest">Regional Heritage</span>
            </div>
            <h2
              className="font-bold text-3xl lg:text-5xl text-[#1A1A1A] mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The Collective Pulse: 7 Sisters & 1 Brother
            </h2>
            <p className="text-lg text-[#4A4A4A] max-w-3xl mx-auto">
              Discover the unique identity of the Eight States, where ancient traditions meet the dawn of innovation across the North Eastern frontier.
            </p>
          </div>

          <div className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory no-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <style dangerouslySetInnerHTML={{ __html: `.no-scrollbar::-webkit-scrollbar { display: none; }` }} />

            {/* Arunachal Pradesh */}
            <div className="min-w-[320px] md:min-w-[380px] snap-center group relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-b-4 border-[#C9A961]" data-animation-on-scroll="fadeInUp">
              <div className="h-64 overflow-hidden">
                <img
                  src="/mizoram.png"
                  alt="Arunachal Pradesh Landscape - Dawn-Lit Mountains"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 bg-[#F5F0E8] group-hover:bg-white transition-colors duration-300">
                <p className="text-[10px] text-[#C9A961] uppercase tracking-widest mb-2 font-bold">Dawn-Lit Mountains</p>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Arunachal Pradesh
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  The Land of Dawn-Lit Mountains, where the sun first touches India, illuminating ancient monasteries.
                </p>
              </div>
            </div>

            {/* Assam */}
            <div className="min-w-[320px] md:min-w-[380px] snap-center group relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-b-4 border-[#8B0000]" data-animation-on-scroll="fadeInUp">
              <div className="h-64 overflow-hidden">
                <img
                  src="/assam.png"
                  alt="Assam Tea Culture"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 bg-[#F5F0E8] group-hover:bg-white transition-colors duration-300">
                <p className="text-[10px] text-[#8B0000] uppercase tracking-widest mb-2 font-bold">Heritage & Tea</p>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Assam
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  The Gateway to the North East, famous for its lush tea gardens and the mighty Brahmaputra river.
                </p>
              </div>
            </div>

            {/* Manipur */}
            <div className="min-w-[320px] md:min-w-[380px] snap-center group relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-b-4 border-[#6C3483]" data-animation-on-scroll="fadeInUp">
              <div className="h-64 overflow-hidden">
                <img
                  src="/manipur.png"
                  alt="Manipur Culture - Jewel of India"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 bg-[#F5F0E8] group-hover:bg-white transition-colors duration-300">
                <p className="text-[10px] text-[#6C3483] uppercase tracking-widest mb-2 font-bold">Jewel of India</p>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Manipur
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  The Jewel of India, home to the world's only floating national park on Loktak Lake.
                </p>
              </div>
            </div>

            {/* Meghalaya */}
            <div className="min-w-[320px] md:min-w-[380px] snap-center group relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-b-4 border-[#0E6655]" data-animation-on-scroll="fadeInUp">
              <div className="h-64 overflow-hidden">
                <img
                  src="/hero-valley.png"
                  alt="Meghalaya - Abode of Clouds"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 bg-[#F5F0E8] group-hover:bg-white transition-colors duration-300">
                <p className="text-[10px] text-[#0E6655] uppercase tracking-widest mb-2 font-bold">Abode of Clouds</p>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Meghalaya
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  The Abode of Clouds, featuring the crystal clear waters of Dawki and the majestic root bridges.
                </p>
              </div>
            </div>

            {/* Mizoram */}
            <div className="min-w-[320px] md:min-w-[380px] snap-center group relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-b-4 border-[#D35400]" data-animation-on-scroll="fadeInUp">
              <div className="h-64 overflow-hidden">
                <img
                  src="/mizoram.png"
                  alt="Mizoram Hills"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 bg-[#F5F0E8] group-hover:bg-white transition-colors duration-300">
                <p className="text-[10px] text-[#D35400] uppercase tracking-widest mb-2 font-bold">Hill People</p>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Mizoram
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  The Land of Hill People, known for its rolling mountains, bamboo forests, and vibrant festivals.
                </p>
              </div>
            </div>

            {/* Nagaland */}
            <div className="min-w-[320px] md:min-w-[380px] snap-center group relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-b-4 border-[#2471A3]" data-animation-on-scroll="fadeInUp">
              <div className="h-64 overflow-hidden">
                <img
                  src="/nagaland.png"
                  alt="Nagaland Festivals"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 bg-[#F5F0E8] group-hover:bg-white transition-colors duration-300">
                <p className="text-[10px] text-[#2471A3] uppercase tracking-widest mb-2 font-bold">Land of Festivals</p>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Nagaland
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  The Land of Festivals, home to diverse indigenous tribes and the world-famous Hornbill Festival.
                </p>
              </div>
            </div>

            {/* Tripura */}
            <div className="min-w-[320px] md:min-w-[380px] snap-center group relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-b-4 border-[#17A589]" data-animation-on-scroll="fadeInUp">
              <div className="h-64 overflow-hidden">
                <img
                  src="/tripura.png"
                  alt="Tripura Heritage"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 bg-[#F5F0E8] group-hover:bg-white transition-colors duration-300">
                <p className="text-[10px] text-[#17A589] uppercase tracking-widest mb-2 font-bold">Royal Heritage</p>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Tripura
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  A land of ancient palaces, rock-cut carvings, and breathtaking natural landscapes.
                </p>
              </div>
            </div>

            {/* Sikkim */}
            <div className="min-w-[320px] md:min-w-[380px] snap-center group relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-b-4 border-[#B9770E]" data-animation-on-scroll="fadeInUp">
              <div className="h-64 overflow-hidden">
                <img
                  src="/sikkim.png"
                  alt="Sikkim Mountains - Majestic Kanchenjunga"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 bg-[#F5F0E8] group-hover:bg-white transition-colors duration-300">
                <p className="text-[10px] text-[#B9770E] uppercase tracking-widest mb-2 font-bold">The Brother State</p>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Sikkim
                </h3>
                <p className="text-sm text-[#4A4A4A] leading-relaxed">
                  The "Brother" state, crowned by the majestic Kanchenjunga, a paradise of biodiversity and peace.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Frontier Insights: Research Section ── */}
      <section id="research" className="py-24 px-6 bg-[#F5F0E8] relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 opacity-5">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <circle cx="100" cy="100" r="80" fill="none" stroke="#C9A961" strokeWidth="2" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="#C9A961" strokeWidth="2" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div data-animation-on-scroll="fadeInUp">
              <div className="inline-flex items-center gap-2 bg-[#8B0000]/10 px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-[#8B0000] rounded-full" />
                <span className="text-[#8B0000] font-medium text-sm">Knowledge &amp; Impact</span>
              </div>
              <h2
                className="font-bold text-4xl lg:text-5xl text-[#1A1A1A] mb-8 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Frontier Insights:{" "}
                <span className="text-[#C9A961]">Indigenous Wisdom</span> Meets Modern Precision
              </h2>

              <div className="space-y-8">
                {[
                  {
                    num: "01",
                    color: "#C9A961",
                    bg: "bg-[#C9A961]/10",
                    border: "bg-[#C9A961]",
                    title: "Bio-Diversity Mapping",
                    desc: "Tracking the rare flora and fauna of the Eastern Himalayas using satellite precision and local expertise.",
                  },
                  {
                    num: "02",
                    color: "#8B0000",
                    bg: "bg-[#8B0000]/10",
                    border: "bg-[#8B0000]",
                    title: "Oral Tradition Archive",
                    desc: "Digitizing centuries of unwritten history from the tribal councils to preserve the soul of the land.",
                  },
                  {
                    num: "03",
                    color: "#196F3D",
                    bg: "bg-[#196F3D]/10",
                    border: "bg-[#196F3D]",
                    title: "Sustainable Weaving",
                    desc: "Modernizing the silk supply chain while preserving the weaver's autonomy and traditional patterns.",
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="flex gap-6 items-start p-6 bg-white shadow-[0_8px_24px_rgba(212,175,55,0.2)] relative group transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className={`absolute top-0 left-0 w-1 h-full ${item.border}`} />
                    <div
                      className={`w-16 h-16 ${item.bg} flex items-center justify-center flex-shrink-0 text-2xl`}
                      style={{ color: item.color, fontFamily: "'Instrument Serif', serif" }}
                    >
                      {item.num}
                    </div>
                    <div>
                      <h3
                        className="font-bold text-xl text-[#1A1A1A] mb-2 uppercase tracking-wide"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-[#4A4A4A] text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative" data-animation-on-scroll="fadeInUp">
              <div className="relative z-10 border-8 border-white shadow-2xl overflow-hidden">
                <img
                  src="/meghalaya.png"
                  alt="Knowledge Hub - Researching the North East Frontier"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-[#C9A961]/10 mix-blend-multiply" />
              </div>
              <div className="absolute -top-6 -right-6 w-full h-full border-4 border-[#C9A961] -z-[1]" />
              <div className="absolute -bottom-10 -left-10 bg-[#8B0000] text-white p-10 shadow-[0_8px_24px_rgba(212,175,55,0.2)] border-4 border-double border-white/20">
                <p className="text-5xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>50+</p>
                <p className="text-xs uppercase tracking-widest opacity-80">Ongoing Research Chapters</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Living Culture: Gallery Section ── */}
      <section id="gallery" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8" data-animation-on-scroll="fadeInUp">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-[#C9A961]/10 px-4 py-2 rounded-full mb-4">
                <span className="w-2 h-2 bg-[#C9A961] rounded-full" />
                <span className="text-[#C9A961] font-medium text-sm uppercase tracking-widest">Visual Pulse</span>
              </div>
              <h2 className="font-bold text-3xl lg:text-5xl text-[#1A1A1A]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Living Culture
              </h2>
            </div>
            <Link
              to="/gallery"
              className="text-[#C9A961] font-bold border-b-2 border-[#C9A961] pb-1 hover:text-[#8B0000] hover:border-[#8B0000] transition-all uppercase tracking-widest text-sm"
            >
              Explore Full Archive
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
            <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden" data-animation-on-scroll="fadeInUp">
              <img
                src="/gallery-nature.png"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Living Culture - The Spirit of North East"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white border-2 border-white px-6 py-2 uppercase tracking-widest font-bold">
                  View Story
                </span>
              </div>
            </div>
            <div className="relative group overflow-hidden" data-animation-on-scroll="fadeInUp">
              <img
                src="/nagaland.png"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Assam Tea Culture"
              />
            </div>
            <div className="relative group overflow-hidden" data-animation-on-scroll="fadeInUp">
              <img
                src="/sikkim.png"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Sikkim Monastery"
              />
            </div>
            <div className="md:col-span-2 relative group overflow-hidden" data-animation-on-scroll="fadeInUp">
              <img
                src="/hero-valley.png"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Arunachal Mountains"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Connect Section ── */}
      <section
        id="connect"
        className="py-24 px-6 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #8B0000 0%, #1A1A1A 100%)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#C9A961] rounded-full blur-[120px] -mr-96 -mt-96" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-12" data-animation-on-scroll="fadeInUp">
            <div className="w-16 h-16 border-2 border-[#C9A961] flex items-center justify-center mx-auto mb-6 transform rotate-45">
              <Leaf className="text-[#C9A961] w-8 h-8 -rotate-45" />
            </div>
            <h2
              className="font-bold text-3xl lg:text-5xl text-white mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Begin the Journey
            </h2>
            <p
              className="text-lg text-white/80 max-w-2xl mx-auto italic"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              "To know the land is to protect it. To know the people is to honor them."
            </p>
          </div>

          <div
            className="bg-white/95 backdrop-blur-sm p-8 md:p-12 shadow-2xl relative"
            data-animation-on-scroll="fadeInUp"
          >
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#C9A961]" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#C9A961]" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#C9A961]" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#C9A961]" />

            <form
              id="contact-form"
              className="space-y-6"
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  "Thank you for reaching out to NEST. Your inquiry has been received, and our research team will connect with you shortly.\n\nRooted in the Land, Reaching for the Future."
                );
                (e.target as HTMLFormElement).reset();
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[#1A1A1A] text-xs font-bold uppercase tracking-widest mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-[#FAF8F3] border-2 border-transparent focus:border-[#C9A961] focus:bg-white outline-none transition-all"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[#1A1A1A] text-xs font-bold uppercase tracking-widest mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-[#FAF8F3] border-2 border-transparent focus:border-[#C9A961] focus:bg-white outline-none transition-all"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#1A1A1A] text-xs font-bold uppercase tracking-widest mb-2">
                  Subject of Inquiry
                </label>
                <select className="w-full px-4 py-3 bg-[#FAF8F3] border-2 border-transparent focus:border-[#C9A961] focus:bg-white outline-none transition-all">
                  <option>Research Partnership</option>
                  <option>Heritage Documentation</option>
                  <option>Impact Investment</option>
                  <option>Media Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-[#1A1A1A] text-xs font-bold uppercase tracking-widest mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-[#FAF8F3] border-2 border-transparent focus:border-[#C9A961] focus:bg-white outline-none transition-all resize-none"
                  placeholder="How would you like to connect with NEST?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#C9A961] text-white font-bold py-4 uppercase tracking-widest hover:bg-[#8B0000] transition-all duration-300 shadow-[0_4px_20px_rgba(212,175,55,0.4)] relative overflow-hidden group"
              >
                <span className="relative z-10">Send Connection Request</span>
                <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
