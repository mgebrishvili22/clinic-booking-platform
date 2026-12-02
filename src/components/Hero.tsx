import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";
import heroCover from "@/assets/hero-cover.jpg";
import { Link } from "react-router-dom";
import { useSiteMedia } from "@/hooks/useSiteMedia";

const Hero = () => {
  const media = useSiteMedia(["hero_cover"]);
  const bg = media.hero_cover || heroCover;
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ 
          backgroundImage: `url(${bg})`,
        }}
      />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/90 via-foreground/70 to-foreground/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10" />
      
      {/* Animated Gold Accent Lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-gold opacity-80" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-gold opacity-80" />
      

      {/* Main Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          
          {/* Decorative Element */}
          <div className="flex items-center justify-center gap-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">ესთეტიკური ცენტრი</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold" />
          </div>
          
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-cream leading-tight opacity-0 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            თქვენი სილამაზის{" "}
            <span className="text-gradient-gold">გარდაქმნა</span>
          </h1>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-cream/80 max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            თანამედროვე ტექნოლოგიები და პროფესიონალური მომსახურება თქვენი ლამაზი სახისა და სხეულისთვის
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center pt-6 opacity-0 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <a href="tel:+995500000000">
              <Button 
                size="lg" 
                className="group bg-gradient-gold hover:opacity-90 text-foreground font-semibold px-8 py-6 text-lg rounded-full shadow-gold transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <Phone className="mr-2 h-5 w-5 transition-transform group-hover:rotate-12" />
                დაგვიკავშირდით
              </Button>
            </a>
            <Link to="/services">
              <Button 
                variant="outline" 
                size="lg"
                className="group border-2 border-gold/50 bg-transparent text-cream hover:bg-gold hover:text-foreground hover:border-gold font-semibold px-8 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105"
              >
                ჩვენი სერვისები
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background via-background/50 to-transparent" />
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 opacity-0 animate-fade-in" style={{ animationDelay: '1.2s' }}>
        <div className="w-6 h-10 border-2 border-gold/40 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-gold rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
