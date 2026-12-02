import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Plus, Edit, Trash2, Upload } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { Database } from "@/integrations/supabase/types";

type Service = Database["public"]["Tables"]["services"]["Row"];

const ServicesManager = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  // Form state
  const [name, setName] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .order("name");

    if (error) {
      toast({
        title: "შეცდომა",
        description: "სერვისების ჩატვირთვა ვერ მოხერხდა",
        variant: "destructive",
      });
    } else {
      setServices(data || []);
    }
    setLoading(false);
  };

  const resetForm = () => {
    setName("");
    setNameEn("");
    setDescription("");
    setPrice("");
    setDuration("");
    setImageFile(null);
    setEditingService(null);
  };

  const openEditDialog = (service: Service) => {
    setEditingService(service);
    setName(service.name);
    setNameEn(service.name_en);
    setDescription(service.description);
    setPrice(service.price.toString());
    setDuration(service.duration_minutes.toString());
    setIsDialogOpen(true);
  };

  const uploadImage = async (file: File): Promise<string | null> => {
    try {
      setUploading(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('service-images')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage
        .from('service-images')
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      toast({
        title: "სურათის ატვირთვის შეცდომა",
        description: error instanceof Error ? error.message : "დაფიქსირდა შეცდომა",
        variant: "destructive",
      });
      return null;
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !nameEn || !description || !price || !duration) {
      toast({
        title: "შეავსეთ ყველა ველი",
        description: "ყველა ველის შევსება სავალდებულოა",
        variant: "destructive",
      });
      return;
    }

    let imageUrl = editingService?.image_url || null;
    
    if (imageFile) {
      imageUrl = await uploadImage(imageFile);
      if (!imageUrl) return;
    }

    const serviceData = {
      name,
      name_en: nameEn,
      description,
      price: parseFloat(price),
      duration_minutes: parseInt(duration),
      image_url: imageUrl,
    };

    if (editingService) {
      const { error } = await supabase
        .from("services")
        .update(serviceData)
        .eq("id", editingService.id);

      if (error) {
        toast({
          title: "განახლების შეცდომა",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "წარმატებული განახლება",
          description: "სერვისი წარმატებით განახლდა",
        });
        setIsDialogOpen(false);
        resetForm();
        fetchServices();
      }
    } else {
      const { error } = await supabase
        .from("services")
        .insert(serviceData);

      if (error) {
        toast({
          title: "შექმნის შეცდომა",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "წარმატებული შექმნა",
          description: "სერვისი წარმატებით შეიქმნა",
        });
        setIsDialogOpen(false);
        resetForm();
        fetchServices();
      }
    }
  };

  const deleteService = async (serviceId: string) => {
    if (!confirm("დარწმუნებული ხართ რომ გსურთ სერვისის წაშლა?")) {
      return;
    }

    const { error } = await supabase
      .from("services")
      .delete()
      .eq("id", serviceId);

    if (error) {
      toast({
        title: "წაშლის შეცდომა",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "წარმატებით წაიშალა",
        description: "სერვისი წარმატებით წაიშალა",
      });
      fetchServices();
    }
  };

  if (loading) {
    return <div className="text-center py-8">იტვირთება...</div>;
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>სერვისების მართვა</CardTitle>
              <CardDescription>სულ სერვისები: {services.length}</CardDescription>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={(open) => {
              setIsDialogOpen(open);
              if (!open) resetForm();
            }}>
              <DialogTrigger asChild>
                <Button className="bg-gold hover:bg-gold-dark text-primary">
                  <Plus className="mr-2 h-4 w-4" />
                  ახალი სერვისი
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingService ? "სერვისის რედაქტირება" : "ახალი სერვისი"}
                  </DialogTitle>
                  <DialogDescription>
                    შეავსეთ ფორმა სერვისის დასამატებლად ან რედაქტირებისთვის
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">დასახელება (ქართული) *</Label>
                    <Input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nameEn">დასახელება (ინგლისური) *</Label>
                    <Input
                      id="nameEn"
                      value={nameEn}
                      onChange={(e) => setNameEn(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">აღწერა *</Label>
                    <Textarea
                      id="description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={4}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price">ფასი (₾) *</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="duration">ხანგრძლივობა (წუთი) *</Label>
                      <Input
                        id="duration"
                        type="number"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="image">სურათი</Label>
                    <Input
                      id="image"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                    />
                    {editingService?.image_url && !imageFile && (
                      <img
                        src={editingService.image_url}
                        alt="Service"
                        className="mt-2 h-32 w-32 object-cover rounded"
                      />
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gold hover:bg-gold-dark text-primary"
                    disabled={uploading}
                  >
                    {uploading ? "იტვირთება..." : editingService ? "განახლება" : "შექმნა"}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {services.map((service) => (
              <Card key={service.id} className="border-2">
                <CardContent className="pt-6">
                  {service.image_url && (
                    <img
                      src={service.image_url}
                      alt={service.name}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                  )}
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{service.name}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                    <div className="flex justify-between items-center pt-4">
                      <div>
                        <span className="font-semibold">{service.price} ₾</span>
                        <span className="text-sm text-muted-foreground ml-2">
                          ({service.duration_minutes} წთ)
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEditDialog(service)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => deleteService(service.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ServicesManager;
