import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";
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

          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-full min-h-[450px] w-full rounded-2xl overflow-hidden border border-border shadow-sm"
          >
            <iframe
              title="Noi Tre Unisex Salon Location"
              src="https://maps.google.com/maps?q=Noi+Tre+Unisex+Salon,+D-2+Block,+Sector+6,+Pushp+Vihar,+Saket,+New+Delhi&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "450px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
