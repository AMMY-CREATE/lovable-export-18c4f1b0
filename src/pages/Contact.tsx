import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill all fields.");
      return;
    }
    setSending(true);
    setTimeout(() => {
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
      setSending(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-24 bg-royal-ivory">
      {/* Hero Banner */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-royal-gold rounded-full blur-[120px] -mr-64 -mb-64" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading
            light
            badge="Get In Touch"
            title="Contact Us"
            subtitle="Have questions or want to collaborate? Reach out to the NEST team."
          />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-5 gap-10">
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2 space-y-8"
            >
              {[
                { icon: MapPin, label: "Address", value: "IIT Guwahati Campus\nGuwahati, Assam 781039" },
                { icon: Mail, label: "Email", value: "nest@iitg.ac.in" },
                { icon: Phone, label: "Phone", value: "+91-361-258-XXXX" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-royal-gold/10 flex items-center justify-center shrink-0">
                    <item.icon size={20} className="text-royal-gold" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-royal-black mb-1">{item.label}</h4>
                    <p className="text-sm text-royal-charcoal whitespace-pre-line">{item.value}</p>
                  </div>
                </div>
              ))}

              {/* Decorative quote */}
              <div className="mt-8 p-6 border-l-4 border-royal-gold bg-royal-champagne">
                <p className="text-royal-charcoal italic font-decorative text-lg">
                  "To know the land is to protect it. To know the people is to honor them."
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="md:col-span-3 bg-white p-8 shadow-royal relative"
            >
              {/* Ornamental corners */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-royal-gold" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-royal-gold" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-royal-gold" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-royal-gold" />

              <div className="space-y-5">
                <div>
                  <label className="block text-royal-black text-xs font-bold uppercase tracking-widest mb-2">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-royal-ivory border-2 border-transparent focus:border-royal-gold focus:bg-white outline-none transition-all text-sm text-royal-charcoal"
                    placeholder="Your name"
                    maxLength={100}
                  />
                </div>
                <div>
                  <label className="block text-royal-black text-xs font-bold uppercase tracking-widest mb-2">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-royal-ivory border-2 border-transparent focus:border-royal-gold focus:bg-white outline-none transition-all text-sm text-royal-charcoal"
                    placeholder="you@example.com"
                    maxLength={255}
                  />
                </div>
                <div>
                  <label className="block text-royal-black text-xs font-bold uppercase tracking-widest mb-2">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 bg-royal-ivory border-2 border-transparent focus:border-royal-gold focus:bg-white outline-none transition-all resize-none text-sm text-royal-charcoal"
                    placeholder="Your message..."
                    maxLength={1000}
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-royal-gold text-white font-bold py-4 uppercase tracking-widest hover:bg-royal-maroon transition-all duration-300 shadow-royal-cta relative overflow-hidden group disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <span className="relative z-10">{sending ? "Sending..." : "Send Message"}</span>
                  <Send size={16} className="relative z-10" />
                  <div className="absolute inset-0 bg-black/10 translate-y-full group-hover:translate-y-0 transition-transform" />
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
