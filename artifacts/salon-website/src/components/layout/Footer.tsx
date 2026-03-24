import { Instagram, Facebook, MapPin, Phone, Clock } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-foreground text-white/80 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="font-display text-3xl font-semibold text-white">Noi Tre</h3>
              <p className="text-xs uppercase tracking-[0.2em] text-primary mt-1">Unisex Salon</p>
            </div>
            <p className="text-sm leading-relaxed text-white/60 max-w-xs">
              Where Style Meets Elegance. A premium hair and beauty studio dedicated to helping you look and feel your absolute best.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {['Home', 'About', 'Services', 'Why Us', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    onClick={(e) => scrollToSection(e, `#${item.toLowerCase().replace(' ', '-')}`)}
                    className="hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-xl text-white mb-6">Visit Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="leading-relaxed">
                  Opp. Svelte Hotel, D-2 Block,<br />
                  Sector 6, Pushp Vihar,<br />
                  Saket, New Delhi
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 98295 59515</span>
              </li>
              <li className="flex gap-3 items-center">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <span>Mon-Sat: 10AM - 8PM<br/>Sun: 11AM - 6PM</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="space-y-6">
            <h4 className="font-display text-xl text-white">Book an Appointment</h4>
            <p className="text-sm text-white/60">
              Ready for a transformation? Message us on WhatsApp to secure your slot.
            </p>
            <WhatsAppButton variant="default" size="lg" className="w-full" />
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>&copy; {currentYear} Noi Tre Unisex Salon. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
