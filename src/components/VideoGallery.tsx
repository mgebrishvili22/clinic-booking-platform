import { Card } from "@/components/ui/card";
import { Play } from "lucide-react";
import { useSiteMedia } from "@/hooks/useSiteMedia";

const VideoGallery = () => {
  const media = useSiteMedia(["gallery_1", "gallery_2", "gallery_3"]);
  const defaults = [
    {
      title: "Soprano Titanium ლაზერული ეპილაცია",
      thumbnail: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80"
    },
    {
      title: "სახის წმენდის პროცედურა",
      thumbnail: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80"
    },
    {
      title: "ჩვენი ცენტრი",
      thumbnail: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80"
    }
  ];
  const videoPlaceholders = defaults.map((d, i) => ({
    title: d.title,
    thumbnail: media[`gallery_${i + 1}`] || d.thumbnail,
  }));

  return (
    <section className="py-20 bg-cream-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            ვიდეო <span className="text-gold">გალერეა</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            გაეცანით ჩვენს სერვისებს და ცენტრს
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {videoPlaceholders.map((video, index) => (
            <Card 
              key={index}
              className="group overflow-hidden cursor-pointer hover:shadow-gold transition-all duration-300"
            >
              <div className="relative aspect-video">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/30 transition-colors flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-gold flex items-center justify-center group-hover:scale-110 transition-transform shadow-gold">
                    <Play className="h-6 w-6 text-primary fill-current ml-1" />
                  </div>
                </div>
              </div>
              <div className="p-4 bg-card">
                <h3 className="font-semibold text-foreground">{video.title}</h3>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8 text-sm text-muted-foreground">
          <p>* ვიდეოები იტვირთება და განახლდება რეგულარულად</p>
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;
