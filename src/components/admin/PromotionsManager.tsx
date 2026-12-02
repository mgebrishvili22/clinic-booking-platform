import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Plus, Edit, Trash2 } from "lucide-react";
import type { Database } from "@/integrations/supabase/types";

type Promotion = Database["public"]["Tables"]["promotions"]["Row"];

const PromotionsManager = () => {
  const [items, setItems] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Promotion | null>(null);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [discount, setDiscount] = useState("");
  const [validUntil, setValidUntil] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    fetch();
  }, []);

  const fetch = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("promotions").select("*").order("created_at", { ascending: false });
    if (error) toast({ title: "შეცდომა", description: error.message, variant: "destructive" });
    else setItems(data || []);
    setLoading(false);
  };

  const reset = () => {
    setEditing(null);
    setTitle("");
    setDescription("");
    setDiscount("");
    setValidUntil("");
    setIsActive(true);
    setImageFile(null);
  };

  const openEdit = (p: Promotion) => {
    setEditing(p);
    setTitle(p.title);
    setDescription(p.description);
    setDiscount(p.discount_percentage?.toString() || "");
    setValidUntil(p.valid_until ? p.valid_until.substring(0, 10) : "");
    setIsActive(p.is_active);
    setOpen(true);
  };

  const uploadImage = async (file: File) => {
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `promotions/${Date.now()}.${ext}`;
      const { error } = await supabase.storage.from("service-images").upload(path, file);
      if (error) throw error;
      return supabase.storage.from("service-images").getPublicUrl(path).data.publicUrl;
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    let image_url = editing?.image_url || null;
    if (imageFile) {
      try {
        image_url = await uploadImage(imageFile);
      } catch (err: any) {
        toast({ title: "ატვირთვის შეცდომა", description: err.message, variant: "destructive" });
        return;
      }
    }
    const payload = {
      title,
      description,
      discount_percentage: discount ? parseInt(discount) : null,
      valid_until: validUntil ? new Date(validUntil).toISOString() : null,
      is_active: isActive,
      image_url,
    };
    const res = editing
      ? await supabase.from("promotions").update(payload).eq("id", editing.id)
      : await supabase.from("promotions").insert(payload);
    if (res.error) toast({ title: "შეცდომა", description: res.error.message, variant: "destructive" });
    else {
      toast({ title: editing ? "განახლდა" : "შეიქმნა" });
      setOpen(false);
      reset();
      fetch();
    }
  };

  const remove = async (id: string) => {
    if (!confirm("წავშალოთ აქცია?")) return;
    const { error } = await supabase.from("promotions").delete().eq("id", id);
    if (error) toast({ title: "შეცდომა", description: error.message, variant: "destructive" });
    else {
      toast({ title: "წაშლილია" });
      fetch();
    }
  };

  if (loading) return <div className="text-center py-8">იტვირთება...</div>;

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>აქციები</CardTitle>
            <CardDescription>სულ: {items.length}</CardDescription>
          </div>
          <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) reset(); }}>
            <DialogTrigger asChild>
              <Button className="bg-gold hover:bg-gold-dark text-primary">
                <Plus className="mr-2 h-4 w-4" /> ახალი აქცია
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editing ? "აქციის რედაქტირება" : "ახალი აქცია"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={submit} className="space-y-4">
                <div className="space-y-2">
                  <Label>დასახელება *</Label>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>აღწერა *</Label>
                  <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>ფასდაკლება %</Label>
                    <Input type="number" min={0} max={100} value={discount} onChange={(e) => setDiscount(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>მოქმედებს მდე</Label>
                    <Input type="date" value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>სურათი</Label>
                  <Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
                </div>
                <div className="flex items-center justify-between">
                  <Label>აქტიური</Label>
                  <Switch checked={isActive} onCheckedChange={setIsActive} />
                </div>
                <Button type="submit" className="w-full bg-gold text-primary" disabled={uploading}>
                  {uploading ? "იტვირთება..." : editing ? "განახლება" : "შექმნა"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">ჯერ არ არის აქციები</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {items.map((p) => (
              <Card key={p.id} className="border-2">
                <CardContent className="pt-6 space-y-3">
                  {p.image_url && <img src={p.image_url} alt={p.title} className="w-full h-40 object-cover rounded" />}
                  <div className="flex items-start justify-between">
                    <h3 className="font-semibold">{p.title}</h3>
                    {p.discount_percentage && (
                      <span className="bg-gold text-primary px-2 py-1 rounded text-sm font-bold">
                        -{p.discount_percentage}%
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{p.description}</p>
                  <div className="flex justify-between items-center pt-2">
                    <span className={`text-xs px-2 py-1 rounded ${p.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`}>
                      {p.is_active ? "აქტიური" : "გათიშული"}
                    </span>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => openEdit(p)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => remove(p.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PromotionsManager;