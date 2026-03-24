import { motion } from "framer-motion";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="Abstract elegant background" 
          className="w-full h-full object-cover object-center"
        />
        {/* Soft overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 max-w-3xl"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-widest uppercase mb-4 border border-primary/20 backdrop-blur-sm">
            Premium Beauty Studio
          </span>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-semibold text-foreground leading-[1.1]">
            Where Style <br />
            <span className="text-primary italic">Meets Elegance</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mt-6 mb-10 text-balance">
            Discover your best self at Noi Tre Unisex Salon. We offer premium hair styling, treatments, and beauty services tailored perfectly for you.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <WhatsAppButton size="lg" text="Book an Appointment" className="w-full sm:w-auto px-8" />
            <a 
              href="#services" 
              className="inline-flex h-14 items-center justify-center rounded-full px-8 text-base font-medium transition-colors hover:text-primary"
            >
              Explore Services
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase text-muted-foreground">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/50 to-transparent" />
      </motion.div>
    </section>
  );
}
