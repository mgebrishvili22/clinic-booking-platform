import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { LogOut, Calendar, Clock, ArrowLeft, User as UserIcon, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface Booking {
  id: string;
  booking_date: string;
  booking_time: string;
  status: string;
  payment_status: string;
  total_amount: number;
  notes: string | null;
  services: {
    name: string;
    name_en: string;
    duration_minutes: number;
  };
}

interface Profile {
  full_name: string;
  phone: string | null;
}

const ProfilePage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate("/auth");
      return;
    }

    setUser(session.user);
    await fetchProfile(session.user.id);
    await fetchBookings(session.user.id);
    setLoading(false);
  };

  const fetchProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("full_name, phone")
      .eq("id", userId)
      .single();

    if (error) {
      console.error("Error fetching profile:", error);
      return;
    }

    setProfile(data);
  };

  const fetchBookings = async (userId: string) => {
    const { data, error } = await supabase
      .from("bookings")
      .select(`
        id,
        booking_date,
        booking_time,
        status,
        payment_status,
        total_amount,
        notes,
        services (
          name,
          name_en,
          duration_minutes
        )
      `)
      .eq("user_id", userId)
      .order("booking_date", { ascending: false })
      .order("booking_time", { ascending: false });

    if (error) {
      console.error("Error fetching bookings:", error);
      toast({
        title: "შეცდომა",
        description: "ჯავშნების ჩატვირთვა ვერ მოხერხდა",
        variant: "destructive",
      });
      return;
    }

    setBookings(data || []);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" }> = {
      pending: { label: "მოლოდინში", variant: "secondary" },
      confirmed: { label: "დადასტურებული", variant: "default" },
      completed: { label: "დასრულებული", variant: "default" },
      cancelled: { label: "გაუქმებული", variant: "destructive" },
    };

    const statusInfo = statusMap[status] || { label: status, variant: "secondary" };
    return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>;
  };

  const getPaymentBadge = (status: string) => {
    const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "destructive" }> = {
      paid: { label: "გადახდილია", variant: "default" },
      unpaid: { label: "გადასახდელია", variant: "secondary" },
      refunded: { label: "დაბრუნდა", variant: "destructive" },
    };

    const statusInfo = statusMap[status] || { label: status, variant: "secondary" };
    return <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold mx-auto mb-4" />
          <p className="text-muted-foreground">იტვირთება...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-cream/20">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            მთავარ გვერდზე
          </Button>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="gap-2 border-gold text-gold hover:bg-gold hover:text-primary"
          >
            <LogOut className="h-4 w-4" />
            გასვლა
          </Button>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Profile Info Card */}
          <Card className="border-2 border-gold/20 shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <UserIcon className="h-6 w-6 text-gold" />
                ჩემი პროფილი
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <UserIcon className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">სახელი</p>
                    <p className="font-medium">{profile?.full_name || "არ არის მითითებული"}</p>
                  </div>
                </div>
                {profile?.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">ტელეფონი</p>
                      <p className="font-medium">{profile.phone}</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Bookings List */}
          <Card className="border-2 border-gold/20 shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Calendar className="h-6 w-6 text-gold" />
                ჩემი ჯავშნები
              </CardTitle>
            </CardHeader>
            <CardContent>
              {bookings.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-lg text-muted-foreground mb-2">არ გაქვთ არცერთი ჯავშანი</p>
                  <Button
                    onClick={() => navigate("/")}
                    className="bg-gold hover:bg-gold-dark text-primary"
                  >
                    ჯავშნის შექმნა
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="border rounded-lg p-4 hover:border-gold/50 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-lg text-foreground">
                            {booking.services.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {booking.services.name_en}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 items-end">
                          {getStatusBadge(booking.status)}
                          {getPaymentBadge(booking.payment_status)}
                        </div>
                      </div>

                      <Separator className="my-3" />

                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gold" />
                          <span className="text-muted-foreground">
                            {format(new Date(booking.booking_date), "dd/MM/yyyy")}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gold" />
                          <span className="text-muted-foreground">
                            {booking.booking_time.slice(0, 5)}
                          </span>
                        </div>
                        <div className="text-right md:text-left">
                          <span className="font-semibold text-gold">
                            {booking.total_amount} ₾
                          </span>
                        </div>
                      </div>

                      {booking.notes && (
                        <div className="mt-3 p-3 bg-muted/50 rounded text-sm">
                          <p className="text-muted-foreground">
                            <span className="font-medium">შენიშვნა:</span> {booking.notes}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
