import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2 } from "lucide-react";
import type { Database } from "@/integrations/supabase/types";

type Slot = Database["public"]["Tables"]["available_time_slots"]["Row"];

const TimeSlotsManager = () => {
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTime, setNewTime] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    fetchSlots();
  }, []);

  const fetchSlots = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("available_time_slots").select("*").order("time");
    if (error) toast({ title: "შეცდომა", description: error.message, variant: "destructive" });
    else setSlots(data || []);
    setLoading(false);
  };

  const add = async () => {
    if (!newTime) return;
    const { error } = await supabase.from("available_time_slots").insert({ time: newTime, is_active: true });
    if (error) toast({ title: "შეცდომა", description: error.message, variant: "destructive" });
    else {
      toast({ title: "დაემატა" });
      setNewTime("");
      fetchSlots();
    }
  };

  const toggle = async (id: string, is_active: boolean) => {
    const { error } = await supabase.from("available_time_slots").update({ is_active }).eq("id", id);
    if (error) toast({ title: "შეცდომა", description: error.message, variant: "destructive" });
    else fetchSlots();
  };

  const remove = async (id: string) => {
    if (!confirm("წავშალოთ დროის სლოტი?")) return;
    const { error } = await supabase.from("available_time_slots").delete().eq("id", id);
    if (error) toast({ title: "შეცდომა", description: error.message, variant: "destructive" });
    else {
      toast({ title: "წაშლილია" });
      fetchSlots();
    }
  };

  if (loading) return <div className="text-center py-8">იტვირთება...</div>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>დროის სლოტები</CardTitle>
        <CardDescription>დაამატეთ ან გათიშეთ ის საათები რომლებსაც კლიენტი აირჩევს ჩაწერისას</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)} className="max-w-[200px]" />
          <Button onClick={add} className="bg-gold text-primary">
            <Plus className="mr-2 h-4 w-4" /> დამატება
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {slots.map((s) => (
            <div key={s.id} className="flex items-center justify-between p-3 border-2 border-gold/20 rounded-lg">
              <span className="font-mono font-semibold">{s.time.substring(0, 5)}</span>
              <div className="flex items-center gap-2">
                <Switch checked={s.is_active} onCheckedChange={(v) => toggle(s.id, v)} />
                <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => remove(s.id)}>
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
          {slots.length === 0 && <p className="col-span-full text-center text-muted-foreground py-4">ჯერ არ არის სლოტები</p>}
        </div>
      </CardContent>
    </Card>
  );
};

export default TimeSlotsManager;