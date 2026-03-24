import { motion } from "framer-motion";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
    >
      {/* Soft decorative background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-2/3 h-full bg-gradient-to-r from-secondary/60 to-transparent" />
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-primary/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left — Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="space-y-7 text-left"
        >
          <span className="inline-block py-1 px-4 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-widest uppercase border border-primary/20">
            Premium Beauty Studio
          </span>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-semibold text-foreground leading-[1.1]">
            Where Style <br />
            <span className="text-primary italic">Meets Elegance</span>
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
            Discover your best self at Noi Tre Unisex Salon. We offer premium hair styling, treatments, and beauty services tailored perfectly for you.
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-4 pt-2">
            <WhatsAppButton size="lg" text="Book an Appointment" className="px-8" />
            <a
              href="#services"
              className="inline-flex h-14 items-center justify-center rounded-full px-8 text-base font-medium border border-border hover:text-primary hover:border-primary transition-colors"
            >
              Explore Services
            </a>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="flex items-center gap-3 pt-4"
          >
            <div className="w-12 h-[1px] bg-gradient-to-r from-primary/50 to-transparent" />
            <span className="text-xs tracking-widest uppercase text-muted-foreground">Saket, New Delhi</span>
          </motion.div>
        </motion.div>

        {/* Right — Salon Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-md lg:max-w-full">
            {/* Decorative rings */}
            <div className="absolute -inset-3 rounded-[2.5rem] border border-primary/20 -z-10" />
            <div className="absolute -inset-6 rounded-[3rem] border border-primary/10 -z-10" />

            {/* Image frame */}
            <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-[3/4] w-full max-w-sm mx-auto lg:max-w-none">
              <img
                src={`${import.meta.env.BASE_URL}images/hero-couple.jpg`}
                alt="Noi Tre Unisex Salon"
                className="w-full h-full object-cover"
                style={{ objectPosition: "15% center" }}
              />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -bottom-5 -left-5 bg-card border border-border rounded-2xl px-5 py-3 shadow-xl"
            >
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Open Today</p>
              <p className="text-sm font-semibold text-foreground">10 AM – 8 PM</p>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
