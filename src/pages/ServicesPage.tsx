import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Droplets, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useSiteMedia } from "@/hooks/useSiteMedia";

const ServicesPage = () => {
  const media = useSiteMedia([
    "service_laser_image",
    "service_laser_video",
    "service_facial_image",
    "service_facial_video",
  ]);
  const services = [
    {
      icon: Sparkles,
      title: "ლაზერული ეპილაცია",
      subtitle: "Soprano Titanium 2025",
      description: "უახლესი თაობის ლაზერული ეპილაციის სისტემა - უმტკივნეულო, ეფექტური და სწრაფი. შესაფერისია ყველა ტიპის კანისთვის.",
      deviceImage: media.service_laser_image || "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
      features: [
        "უმტკივნეულო პროცედურა",
        "სწრაფი შედეგები",
        "ხანგრძლივი ეფექტი",
        "ყველა ტიპის კანისთვის",
        "Soprano Titanium ტექნოლოგია",
        "4 სხვადასხვა ტალღის სიგრძე"
      ],
      video: media.service_laser_video || "https://www.youtube.com/embed/dQw4w9WgXcQ"
    },
    {
      icon: Droplets,
      title: "სახის წმენდა",
      subtitle: "Hydrafacial სისტემა",
      description: "პროფესიონალური სახის წმენდის პროცედურა თანამედროვე ტექნოლოგიით - ღრმა გაწმენდა და კანის განახლება.",
      deviceImage: media.service_facial_image || "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
      features: [
        "ღრმა გაწმენდა",
        "კანის განახლება",
        "ჰიდრატაცია",
        "მყისიერი შედეგი",
        "უმტკივნეულო პროცედურა",
        "ყველა ტიპის კანისთვის"
      ],
      video: media.service_facial_video || "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-background to-cream-dark">
      <div className="container mx-auto px-4 py-12">
        <Link to="/">
          <Button variant="ghost" className="mb-8 hover:bg-gold/10">
            <ArrowLeft className="mr-2 h-4 w-4" />
            უკან მთავარ გვერდზე
          </Button>
        </Link>

        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground">
            ჩვენი <span className="text-gold">სერვისები</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            პროფესიონალური მომსახურება უახლესი ტექნოლოგიებით და თანამედროვე აპარატურით
          </p>
        </div>

        <div className="space-y-20">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="overflow-hidden border-2 hover:border-gold transition-all duration-300 shadow-elegant hover:shadow-gold"
            >
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="p-8 lg:p-12 space-y-6">
                    <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center">
                      <service.icon className="h-10 w-10 text-gold" />
                    </div>
                    
                    <div className="space-y-3">
                      <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                        {service.title}
                      </h2>
                      <p className="text-gold text-xl font-semibold">{service.subtitle}</p>
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {service.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-4">
                      <h3 className="text-xl font-semibold text-foreground">პროცედურის უპირატესობები:</h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <div className="w-2 h-2 rounded-full bg-gold mr-3 mt-2 flex-shrink-0" />
                            <span className="text-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link to="/#contact">
                      <Button 
                        size="lg" 
                        className="bg-gold hover:bg-gold-dark text-primary font-semibold mt-6 rounded-full shadow-gold transition-all hover:scale-105"
                      >
                        ჩაწერა კონსულტაციაზე
                      </Button>
                    </Link>
                  </div>

                  <div className="space-y-4 p-4 lg:p-8 bg-cream-dark/30">
                    <div className="rounded-lg overflow-hidden shadow-lg">
                      <img 
                        src={service.deviceImage} 
                        alt={service.title}
                        className="w-full h-64 lg:h-80 object-cover"
                      />
                    </div>
                    
                    <div className="rounded-lg overflow-hidden shadow-lg">
                      <iframe
                        className="w-full h-64 lg:h-80"
                        src={service.video}
                        title={`${service.title} ვიდეო`}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
