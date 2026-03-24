import { motion } from "framer-motion";
import { Scissors, Heart, Award } from "lucide-react";

export function About() {
  const stats = [
    { icon: Scissors, label: "Expert Stylists", desc: "Trained professionals" },
    { icon: Heart, label: "Happy Clients", desc: "Countless smiles" },
    { icon: Award, label: "Premium Quality", desc: "Top-tier products" },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Our Story</h2>
              <h3 className="font-display text-4xl md:text-5xl font-semibold text-foreground leading-tight">
                A Passion for <span className="italic text-primary">Beauty</span> & Well-being
              </h3>
            </div>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
              <p>
                Located in the heart of Saket, New Delhi, Noi Tre Unisex Salon was founded with a singular vision: to create a warm, welcoming space where artistry meets luxury.
              </p>
              <p>
                Our expert stylists and therapists bring years of experience and a keen eye for detail to every service. We believe that beauty is personal, which is why we take the time to understand your unique needs and preferences, ensuring you leave our studio feeling confident and refreshed.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="flex flex-col gap-2">
                    <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-primary mb-2">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>
                    <h4 className="font-semibold text-foreground">{stat.label}</h4>
                    <p className="text-sm text-muted-foreground">{stat.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src={`${import.meta.env.BASE_URL}images/salon-interior.jpg`}
                alt="Noi Tre Salon Interior" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl"></div>
            </div>
            
            {/* Decorative background element */}
            <div className="absolute -inset-4 bg-secondary/50 rounded-[2rem] -z-10 transform translate-x-4 translate-y-6"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
