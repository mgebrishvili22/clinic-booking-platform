import { Phone, MapPin, Clock } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background relative overflow-hidden">
      {/* Gold accent line */}
      <div className="h-1 bg-gradient-gold" />
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img 
                src={logo} 
                alt="BE CONFIDENT" 
                className="h-14 w-14 object-contain opacity-90"
              />
              <div>
                <span className="font-serif font-bold text-xl text-cream block">BE CONFIDENT</span>
                <span className="text-gold text-xs tracking-[0.2em] uppercase">ესთეტიკური ცენტრი</span>
              </div>
            </div>
            <p className="text-cream/60 text-sm leading-relaxed max-w-xs">
              თანამედროვე ტექნოლოგიები და პროფესიონალური მომსახურება თქვენი სილამაზისთვის
            </p>
          </div>
          
          {/* Contact */}
          <div className="space-y-5">
            <h3 className="font-serif font-semibold text-lg text-cream">კონტაქტი</h3>
            <div className="space-y-4">
              <a href="tel:+995500000000" className="flex items-center gap-3 text-cream/70 hover:text-gold transition-colors group">
                <Phone className="h-4 w-4 text-gold" />
                <span>(+995) 5XX XXX XXX</span>
              </a>
              <div className="flex items-start gap-3 text-cream/70">
                <MapPin className="h-4 w-4 text-gold mt-0.5" />
                <span>თბილისი, საქართველო</span>
              </div>
              <div className="flex items-center gap-3 text-cream/70">
                <Clock className="h-4 w-4 text-gold" />
                <span>ორშ-შაბ: 10:00 - 20:00</span>
              </div>
            </div>
          </div>
          
          {/* Services */}
          <div className="space-y-5">
            <h3 className="font-serif font-semibold text-lg text-cream">სერვისები</h3>
            <ul className="space-y-3">
              <li>
                <a href="/services" className="text-cream/70 hover:text-gold transition-colors text-sm">
                  ლაზერული ეპილაცია
                </a>
              </li>
              <li>
                <a href="/services" className="text-cream/70 hover:text-gold transition-colors text-sm">
                  სახის წმენდა
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cream/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-cream/50 text-sm">
              © 2025 BE CONFIDENT. ყველა უფლება დაცულია.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://www.facebook.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-cream/50 hover:text-gold transition-colors text-sm"
              >
                Facebook
              </a>
              <span className="text-cream/30">•</span>
              <a 
                href="https://www.instagram.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-cream/50 hover:text-gold transition-colors text-sm"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
