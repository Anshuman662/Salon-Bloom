import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Sparkle, Tag } from "lucide-react";

const FEATURES = [
  {
    icon: CheckCircle2,
    title: "Expert Team",
    description: "Our stylists are continuously trained in the latest global trends and techniques."
  },
  {
    icon: Sparkle,
    title: "Premium Products",
    description: "We use only top-tier, gentle, and highly effective products for all treatments."
  },
  {
    icon: ShieldCheck,
    title: "Hygiene & Safety",
    description: "Uncompromising cleanliness protocols to ensure a safe, relaxing environment."
  },
  {
    icon: Tag,
    title: "Affordable Luxury",
    description: "Experience premium, high-end salon services at competitive and fair prices."
  }
];

export function Features() {
  return (
    <section id="why-us" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-black/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display text-4xl md:text-5xl font-semibold">
            Why Choose Noi Tre?
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto text-balance">
            We don't just cut hair or provide treatments; we craft experiences. Here's why our clients keep coming back.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-4">
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
