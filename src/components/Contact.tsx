import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Facebook, Instagram, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-6">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">კონტაქტი</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground">
            დაგვიკავშირდით
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            ჩვენ მზად ვართ უპასუხოთ თქვენს ნებისმიერ კითხვას
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact Info Card */}
          <Card className="bg-card border-0 shadow-elegant overflow-hidden">
            <CardContent className="p-8 md:p-10 space-y-8">
              {/* Phone */}
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors duration-300">
                  <Phone className="h-6 w-6 text-gold" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-semibold text-lg text-foreground">ტელეფონი</h3>
                  <a 
                    href="tel:+995500000000" 
                    className="text-gold hover:text-gold-dark transition-colors text-xl font-bold block"
                  >
                    (+995) 5XX XXX XXX
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors duration-300">
                  <MapPin className="h-6 w-6 text-gold" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-semibold text-lg text-foreground">მისამართი</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    თბილისი<br />
                    თბილისი, საქართველო
                  </p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="flex items-start gap-5 group">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors duration-300">
                  <Clock className="h-6 w-6 text-gold" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif font-semibold text-lg text-foreground">სამუშაო საათები</h3>
                  <p className="text-muted-foreground">
                    ორშაბათი - შაბათი: 10:00 - 20:00
                  </p>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-6 border-t border-border">
                <h3 className="font-serif font-semibold text-lg text-foreground mb-5">სოციალური ქსელები</h3>
                <div className="flex gap-4">
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-gold/10 hover:bg-gold flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                  >
                    <Facebook className="h-5 w-5 text-gold group-hover:text-foreground transition-colors" />
                  </a>
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-gold/10 hover:bg-gold flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                  >
                    <Instagram className="h-5 w-5 text-gold group-hover:text-foreground transition-colors" />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Map Card */}
          <Card className="bg-card border-0 shadow-elegant overflow-hidden">
            <CardContent className="p-0 h-full min-h-[400px]">
              <iframe
                src="https://www.google.com/maps?q=Tbilisi,+Georgia&hl=en&z=12&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Clinic location - Tbilisi, Georgia"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </CardContent>
          </Card>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-16">
          <a href="tel:+995500000000">
            <Button 
              size="lg"
              className="group bg-gradient-gold hover:opacity-90 text-foreground font-semibold px-12 py-7 text-lg rounded-full shadow-gold transition-all duration-300 hover:scale-105"
            >
              <Phone className="mr-3 h-5 w-5 transition-transform group-hover:rotate-12" />
              ჩაწერეთ ვიზიტზე
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
