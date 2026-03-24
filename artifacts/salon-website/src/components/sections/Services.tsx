import { motion } from "framer-motion";
import { Scissors, Droplet, Sparkles, Wand2, Frown, User } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const SERVICES = [
  {
    id: 1,
    title: "Haircut & Styling",
    description: "Precision cuts and styling for all hair types, men and women. Includes wash and blow-dry.",
    icon: Scissors,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Coloring & Highlights",
    description: "Balayage, global color, subtle highlights, or root touch-ups using premium, hair-safe products.",
    icon: Droplet,
    image: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2036&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Hair Treatments",
    description: "Revitalize your locks with keratin, smoothing, hair spa, and deep conditioning therapies.",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=1974&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Bridal & Party Makeup",
    description: "Complete makeup packages ensuring you look flawless for your most special occasions.",
    icon: Wand2,
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=2071&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Facial & Skin Care",
    description: "Rejuvenating facials, cleanups, hydrafacials, and glow treatments tailored to your skin type.",
    icon: Frown,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Waxing & Threading",
    description: "Gentle and hygienic full-body waxing and precise eyebrow shaping services.",
    icon: User,
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2070&auto=format&fit=crop"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 }
  }
};

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-primary font-medium tracking-widest uppercase text-sm">Our Offerings</h2>
          <h3 className="font-display text-4xl md:text-5xl font-semibold text-foreground">
            Premium Services
          </h3>
          <p className="text-muted-foreground text-lg">
            Indulge in our wide range of professional hair and beauty services designed to elevate your personal style.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={service.id}
                variants={itemVariants}
                className="group bg-card rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-xl transition-all duration-500 flex flex-col"
              >
                {/* Service Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/60 to-transparent z-10" />
                  <div className="absolute bottom-4 left-4 z-20 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                    <Icon size={20} />
                  </div>
                </div>

                {/* Service Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="font-display text-2xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-muted-foreground mb-6 flex-grow line-clamp-3">
                    {service.description}
                  </p>
                  <WhatsAppButton 
                    variant="outline" 
                    className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors"
                    text={`Book ${service.title.split(' ')[0]}`}
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
