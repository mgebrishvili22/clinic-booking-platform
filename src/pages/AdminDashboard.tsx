import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import BookingsManager from "@/components/admin/BookingsManager";
import ServicesManager from "@/components/admin/ServicesManager";
import SiteMediaManager from "@/components/admin/SiteMediaManager";
import PromotionsManager from "@/components/admin/PromotionsManager";
import TimeSlotsManager from "@/components/admin/TimeSlotsManager";

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate("/auth");
        return;
      }

      const { data: roles, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .eq("role", "admin")
        .single();

      if (error || !roles) {
        toast({
          title: "წვდომა აკრძალულია",
          description: "თქვენ არ გაქვთ ადმინისტრატორის უფლებები",
          variant: "destructive",
        });
        navigate("/");
        return;
      }

      setIsAdmin(true);
    } catch (error) {
      console.error("Admin check error:", error);
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-muted-foreground">იტვირთება...</div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-background to-cream-dark">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground">
            Admin <span className="text-gold">Panel</span>
          </h1>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-gold text-gold hover:bg-gold hover:text-primary"
          >
            <LogOut className="mr-2 h-4 w-4" />
            გასვლა
          </Button>
        </div>

        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
            <TabsTrigger value="bookings">ჩაწერები</TabsTrigger>
            <TabsTrigger value="services">სერვისები</TabsTrigger>
            <TabsTrigger value="media">საიტის მედია</TabsTrigger>
            <TabsTrigger value="promotions">აქციები</TabsTrigger>
            <TabsTrigger value="slots">დროის სლოტები</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings">
            <BookingsManager />
          </TabsContent>

          <TabsContent value="services">
            <ServicesManager />
          </TabsContent>

          <TabsContent value="media">
            <SiteMediaManager />
          </TabsContent>

          <TabsContent value="promotions">
            <PromotionsManager />
          </TabsContent>

          <TabsContent value="slots">
            <TimeSlotsManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
