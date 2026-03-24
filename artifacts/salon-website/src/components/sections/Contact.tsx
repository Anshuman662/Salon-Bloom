import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Store } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            <div>
              <h2 className="text-primary font-medium tracking-widest uppercase text-sm mb-3">Get in Touch</h2>
              <h3 className="font-display text-4xl md:text-5xl font-semibold text-foreground mb-4">
                Visit Our Studio
              </h3>
              <p className="text-muted-foreground text-lg max-w-md text-balance">
                We'd love to see you. Book an appointment online or drop by our studio. Walk-ins are always welcome!
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-foreground mb-1">Location</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Opposite Svelte Hotel, D-2 Block,<br />
                    Sector 6, Pushp Vihar,<br />
                    Saket, New Delhi
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <Phone className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-foreground mb-1">Phone & WhatsApp</h4>
                  <p className="text-muted-foreground">+91 98295 59515</p>
                  <div className="mt-3">
                    <WhatsAppButton size="sm" variant="outline" text="Message Us" />
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center shrink-0">
                  <Clock className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-foreground mb-1">Opening Hours</h4>
                  <ul className="text-muted-foreground space-y-1">
                    <li className="flex justify-between w-48"><span>Monday - Saturday:</span> <span className="text-foreground font-medium">10AM - 8PM</span></li>
                    <li className="flex justify-between w-48"><span>Sunday:</span> <span className="text-foreground font-medium">11AM - 6PM</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image / Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-full min-h-[400px] w-full bg-muted rounded-2xl overflow-hidden relative group border border-border shadow-sm"
          >
            {/* abstract map replacement using an elegant image since embedding interactive maps requires keys */}
            {/* landing page contact premium salon storefront exterior or waiting area */}
            <img 
              src="https://pixabay.com/get/g1e387b4a3d69dc65440e37bd397c55f957dd5dff08f1cff222b3d10948a4d23e271fef7a478148d6d36eed28e12b02609f487bb2201917261edc0faadc8a8b8c_1280.jpg" 
              alt="Salon Location" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-black/20" />
            
            <div className="absolute bottom-6 left-6 right-6 glass p-6 rounded-xl flex items-center justify-between">
              <div>
                <h4 className="font-display text-xl font-semibold text-foreground">Noi Tre</h4>
                <p className="text-sm text-muted-foreground">Pushp Vihar, Saket</p>
              </div>
              <Store className="text-primary w-8 h-8 opacity-50" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
