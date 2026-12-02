import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Upload, Trash2, Image as ImageIcon, Youtube } from "lucide-react";

type MediaRow = {
  id: string;
  slot: string;
  media_type: "image" | "video" | "youtube";
  url: string;
  title: string | null;
  sort_order: number;
};

// Predefined slots used across the site
const SITE_SLOTS = [
  { slot: "hero_cover", label: "მთავარი ფონური სურათი (Hero)", type: "image" as const },
  { slot: "service_laser_image", label: "ლაზერული ეპილაცია — აპარატის სურათი", type: "image" as const },
  { slot: "service_laser_video", label: "ლაზერული ეპილაცია — ვიდეო", type: "youtube" as const },
  { slot: "service_facial_image", label: "სახის წმენდა — აპარატის სურათი", type: "image" as const },
  { slot: "service_facial_video", label: "სახის წმენდა — ვიდეო", type: "youtube" as const },
  { slot: "gallery_1", label: "გალერეა — სლოტი 1", type: "image" as const },
  { slot: "gallery_2", label: "გალერეა — სლოტი 2", type: "image" as const },
  { slot: "gallery_3", label: "გალერეა — სლოტი 3", type: "image" as const },
];

const SiteMediaManager = () => {
  const [items, setItems] = useState<MediaRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("site_media").select("*").order("sort_order");
    if (error) {
      toast({ title: "შეცდომა", description: error.message, variant: "destructive" });
    } else {
      setItems((data as MediaRow[]) || []);
    }
    setLoading(false);
  };

  const getItem = (slot: string) => items.find((i) => i.slot === slot);

  const upsert = async (slot: string, payload: Partial<MediaRow>) => {
    const existing = getItem(slot);
    if (existing) {
      const { error } = await supabase.from("site_media").update(payload).eq("id", existing.id);
      if (error) {
        toast({ title: "შენახვის შეცდომა", description: error.message, variant: "destructive" });
        return;
      }
    } else {
      const { error } = await supabase.from("site_media").insert({
        slot,
        media_type: payload.media_type || "image",
        url: payload.url || "",
        title: payload.title ?? null,
        sort_order: payload.sort_order ?? 0,
      });
      if (error) {
        toast({ title: "შენახვის შეცდომა", description: error.message, variant: "destructive" });
        return;
      }
    }
    toast({ title: "შენახულია", description: "მედია წარმატებით განახლდა" });
    fetchItems();
  };

  const handleFileUpload = async (slot: string, file: File, mediaType: "image" | "video") => {
    setUploading(slot);
    try {
      const ext = file.name.split(".").pop();
      const path = `site/${slot}-${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage.from("service-images").upload(path, file, {
        upsert: true,
      });
      if (upErr) throw upErr;
      const { data } = supabase.storage.from("service-images").getPublicUrl(path);
      await upsert(slot, { media_type: mediaType, url: data.publicUrl });
    } catch (e: any) {
      toast({ title: "ატვირთვის შეცდომა", description: e.message, variant: "destructive" });
    } finally {
      setUploading(null);
    }
  };

  const handleDelete = async (slot: string) => {
    const existing = getItem(slot);
    if (!existing) return;
    if (!confirm("წავშალოთ ეს მედია?")) return;
    const { error } = await supabase.from("site_media").delete().eq("id", existing.id);
    if (error) {
      toast({ title: "შეცდომა", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "წაშლილია" });
      fetchItems();
    }
  };

  if (loading) return <div className="text-center py-8">იტვირთება...</div>;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>საიტის მედია — სურათები და ვიდეო</CardTitle>
          <CardDescription>
            ჩაანაცვლეთ მთავარი გვერდის სურათები, აპარატის ფოტოები და YouTube ვიდეოები. ცვლილებები მყისიერად ჩანს საიტზე.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {SITE_SLOTS.map((cfg) => {
          const item = getItem(cfg.slot);
          return (
            <Card key={cfg.slot} className="border-2 border-gold/10">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    {cfg.type === "image" ? (
                      <ImageIcon className="h-4 w-4 text-gold" />
                    ) : (
                      <Youtube className="h-4 w-4 text-gold" />
                    )}
                    {cfg.label}
                  </CardTitle>
                  {item && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(cfg.slot)}
                      className="h-8 w-8 text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {item?.url && cfg.type === "image" && (
                  <img src={item.url} alt={cfg.label} className="w-full h-40 object-cover rounded-md" />
                )}
                {item?.url && cfg.type !== "image" && (
                  <div className="aspect-video">
                    <iframe src={item.url} className="w-full h-full rounded-md" allowFullScreen />
                  </div>
                )}

                {cfg.type === "youtube" ? (
                  <div className="space-y-2">
                    <Label>YouTube embed URL</Label>
                    <div className="flex gap-2">
                      <Input
                        defaultValue={item?.url || ""}
                        placeholder="https://www.youtube.com/embed/..."
                        onBlur={(e) => {
                          if (e.target.value && e.target.value !== item?.url) {
                            upsert(cfg.slot, { media_type: "youtube", url: e.target.value });
                          }
                        }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      მაგ: https://www.youtube.com/embed/VIDEO_ID
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Label>ფაილის ატვირთვა</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleFileUpload(cfg.slot, f, "image");
                        }}
                        disabled={uploading === cfg.slot}
                      />
                      {uploading === cfg.slot && <Upload className="h-4 w-4 animate-pulse text-gold" />}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default SiteMediaManager;