import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { ka } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import type { Database } from "@/integrations/supabase/types";

type Service = Database["public"]["Tables"]["services"]["Row"];
type TimeSlot = Database["public"]["Tables"]["available_time_slots"]["Row"];

const BookingForm = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([]);
  const [selectedService, setSelectedService] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    checkUser();
    fetchServices();
    fetchTimeSlots();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setUser(session?.user ?? null);
  };

  const fetchServices = async () => {
    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_active", true)
      .order("name");

    if (error) {
      toast({
        title: "შეცდომა",
        description: "სერვისების ჩატვირთვა ვერ მოხერხდა",
        variant: "destructive",
      });
      return;
    }

    setServices(data || []);
  };

  const fetchTimeSlots = async () => {
    const { data, error } = await supabase
      .from("available_time_slots")
      .select("*")
      .eq("is_active", true)
      .order("time");

    if (error) {
      toast({
        title: "შეცდომა",
        description: "დროის სლოტების ჩატვირთვა ვერ მოხერხდა",
        variant: "destructive",
      });
      return;
    }

    setTimeSlots(data || []);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast({
        title: "საჭიროა ავტორიზაცია",
        description: "ჩაწერისთვის საჭიროა სისტემაში შესვლა",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    if (!selectedService || !selectedDate || !selectedTime) {
      toast({
        title: "შეავსეთ ყველა ველი",
        description: "გთხოვთ აირჩიოთ სერვისი, თარიღი და დრო",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    const selectedServiceData = services.find(s => s.id === selectedService);
    
    const { error } = await supabase.from("bookings").insert({
      user_id: user.id,
      service_id: selectedService,
      booking_date: format(selectedDate, "yyyy-MM-dd"),
      booking_time: selectedTime,
      total_amount: selectedServiceData?.price || 0,
      notes: notes || null,
      status: "pending",
      payment_status: "unpaid",
    });

    if (error) {
      toast({
        title: "ჩაწერის შეცდომა",
        description: error.message,
        variant: "destructive",
      });
    } else {
      toast({
        title: "წარმატებული ჩაწერა!",
        description: "თქვენი ჩაწერა წარმატებით შეინახა. ჩვენ დაგიკავშირდებით",
      });
      
      // Reset form
      setSelectedService("");
      setSelectedDate(undefined);
      setSelectedTime("");
      setNotes("");
    }

    setLoading(false);
  };

  return (
    <section id="booking" className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            ჩაწერა <span className="text-gold">კონსულტაციაზე</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            აირჩიეთ სერვისი, თარიღი და დრო თქვენი მოხერხებულობისთვის
          </p>
        </div>

        <Card className="max-w-2xl mx-auto border-2 border-gold/20 shadow-gold">
          <CardHeader>
            <CardTitle className="text-2xl font-serif">ახალი ჩაწერა</CardTitle>
            <CardDescription>
              შეავსეთ ფორმა და ჩვენ დაგიკავშირდებით დასადასტურებლად
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="service">აირჩიეთ სერვისი *</Label>
                <Select value={selectedService} onValueChange={setSelectedService} required>
                  <SelectTrigger>
                    <SelectValue placeholder="სერვისის არჩევა" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name} - {service.price} ₾
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>აირჩიეთ თარიღი *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !selectedDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, "PPP", { locale: ka }) : "თარიღის არჩევა"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="time">აირჩიეთ დრო *</Label>
                <Select value={selectedTime} onValueChange={setSelectedTime} required>
                  <SelectTrigger>
                    <SelectValue placeholder="დროის არჩევა" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot.id} value={slot.time}>
                        {slot.time.substring(0, 5)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">შენიშვნები (არასავალდებულო)</Label>
                <Textarea
                  id="notes"
                  placeholder="დამატებითი ინფორმაცია..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gold hover:bg-gold-dark text-primary font-semibold py-6 text-lg"
                disabled={loading}
              >
                {loading ? "იტვირთება..." : "ჩაწერის დადასტურება"}
              </Button>

              {!user && (
                <p className="text-sm text-center text-muted-foreground">
                  ჩაწერისთვის საჭიროა{" "}
                  <a href="/auth" className="text-gold hover:underline">
                    სისტემაში შესვლა
                  </a>
                </p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default BookingForm;
