import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Droplets, Check } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Sparkles,
      title: "ლაზერული ეპილაცია",
      subtitle: "Soprano Titanium 2025",
      description: "უახლესი თაობის ლაზერული ეპილაციის სისტემა - უმტკივნეულო, ეფექტური და სწრაფი. შესაფერისია ყველა ტიპის კანისთვის.",
      features: [
        "უმტკივნეულო პროცედურა",
        "სწრაფი შედეგები",
        "ხანგრძლივი ეფექტი",
        "ყველა ტიპის კანისთვის"
      ]
    },
    {
      icon: Droplets,
      title: "სახის წმენდა",
      subtitle: "სპეციალური მოწყობილობით",
      description: "პროფესიონალური სახის წმენდის პროცედურა თანამედროვე ტექნოლოგიით - ღრმა გაწმენდა და კანის განახლება.",
      features: [
        "ღრმა გაწმენდა",
        "კანის განახლება",
        "ჰიდრატაცია",
        "მყისიერი შედეგი"
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-6">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">სერვისები</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground">
            ჩვენი <span className="text-gradient-gold">სერვისები</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            პროფესიონალური მომსახურება უახლესი ტექნოლოგიებით
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="group relative bg-card border-0 shadow-elegant hover:shadow-gold transition-all duration-500 overflow-hidden"
            >
              {/* Gold accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <CardContent className="p-8 md:p-10 space-y-8">
                {/* Icon */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gold/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-all duration-300">
                    <service.icon className="h-8 w-8 text-gold transition-transform duration-300 group-hover:scale-110" />
                  </div>
                </div>
                
                {/* Content */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gold font-semibold text-sm tracking-wide uppercase">{service.subtitle}</p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-4 pt-4 border-t border-border">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-foreground group/item">
                      <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover/item:bg-gold/20 transition-colors">
                        <Check className="w-3.5 h-3.5 text-gold" />
                      </div>
                      <span className="text-sm font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
