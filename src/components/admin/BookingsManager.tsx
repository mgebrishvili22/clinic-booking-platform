import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import { ka } from "date-fns/locale";
import { X, Filter, Phone as PhoneIcon, Trash2 } from "lucide-react";
import type { Database } from "@/integrations/supabase/types";

type Booking = Database["public"]["Tables"]["bookings"]["Row"] & {
  services: { name: string; id: string } | null;
  profiles: { full_name: string; phone: string | null } | null;
};

type Service = {
  id: string;
  name: string;
};

const BookingsManager = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filter states
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [selectedService, setSelectedService] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  
  const { toast } = useToast();

  useEffect(() => {
    fetchBookings();
    fetchServices();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [bookings, dateFrom, dateTo, selectedService, selectedStatus]);

  const fetchBookings = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("bookings")
      .select(`
        *,
        services (id, name),
        profiles (full_name, phone)
      `)
      .order("booking_date", { ascending: true })
      .order("booking_time", { ascending: true });

    if (error) {
      toast({
        title: "შეცდომა",
        description: "ჩაწერების ჩატვირთვა ვერ მოხერხდა",
        variant: "destructive",
      });
    } else {
      setBookings(data || []);
    }
    setLoading(false);
  };

  const fetchServices = async () => {
    const { data, error } = await supabase
      .from("services")
      .select("id, name")
      .eq("is_active", true)
      .order("name");

    if (!error && data) {
      setServices(data);
    }
  };

  const applyFilters = () => {
    let filtered = [...bookings];

    // Filter by date range
    if (dateFrom) {
      filtered = filtered.filter(
        (booking) => new Date(booking.booking_date) >= new Date(dateFrom)
      );
    }
    if (dateTo) {
      filtered = filtered.filter(
        (booking) => new Date(booking.booking_date) <= new Date(dateTo)
      );
    }

    // Filter by service
    if (selectedService !== "all") {
      filtered = filtered.filter(
        (booking) => booking.services?.id === selectedService
      );
    }

    // Filter by status
    if (selectedStatus !== "all") {
      filtered = filtered.filter((booking) => booking.status === selectedStatus);
    }

    setFilteredBookings(filtered);
  };

  const clearFilters = () => {
    setDateFrom("");
    setDateTo("");
    setSelectedService("all");
    setSelectedStatus("all");
  };

  const hasActiveFilters = dateFrom || dateTo || selectedService !== "all" || selectedStatus !== "all";

  const updateBookingStatus = async (bookingId: string, status: string) => {
    const { error } = await supabase
      .from("bookings")
      .update({ status })
      .eq("id", bookingId);

    if (error) {
      toast({
        title: "შეცდომა",
        description: "სტატუსის განახლება ვერ მოხერხდა",
        variant: "destructive",
      });
    } else {
      toast({
        title: "წარმატებული განახლება",
        description: "ჩაწერის სტატუსი განახლდა",
      });
      fetchBookings();
    }
  };

  const deleteBooking = async (bookingId: string) => {
    if (!confirm("დარწმუნებული ხართ რომ გსურთ ჩაწერის წაშლა?")) {
      return;
    }

    const { error } = await supabase
      .from("bookings")
      .delete()
      .eq("id", bookingId);

    if (error) {
      toast({
        title: "შეცდომა",
        description: "ჩაწერის წაშლა ვერ მოხერხდა",
        variant: "destructive",
      });
    } else {
      toast({
        title: "წარმატებით წაიშალა",
        description: "ჩაწერა წარმატებით წაიშალა",
      });
      fetchBookings();
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      pending: "secondary",
      confirmed: "default",
      cancelled: "destructive",
      completed: "default",
    };

    const labels: Record<string, string> = {
      pending: "მოლოდინში",
      confirmed: "დადასტურებული",
      cancelled: "გაუქმებული",
      completed: "დასრულებული",
    };

    return (
      <Badge variant={variants[status] || "default"}>
        {labels[status] || status}
      </Badge>
    );
  };

  if (loading) {
    return <div className="text-center py-8">იტვირთება...</div>;
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-gold" />
            ფილტრები
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dateFrom">თარიღიდან</Label>
              <Input
                id="dateFrom"
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="border-gold/30"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateTo">თარიღამდე</Label>
              <Input
                id="dateTo"
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="border-gold/30"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="service">სერვისი</Label>
              <Select value={selectedService} onValueChange={setSelectedService}>
                <SelectTrigger id="service" className="border-gold/30">
                  <SelectValue placeholder="ყველა სერვისი" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">ყველა სერვისი</SelectItem>
                  {services.map((service) => (
                    <SelectItem key={service.id} value={service.id}>
                      {service.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">სტატუსი</Label>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger id="status" className="border-gold/30">
                  <SelectValue placeholder="ყველა სტატუსი" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">ყველა სტატუსი</SelectItem>
                  <SelectItem value="pending">მოლოდინში</SelectItem>
                  <SelectItem value="confirmed">დადასტურებული</SelectItem>
                  <SelectItem value="completed">დასრულებული</SelectItem>
                  <SelectItem value="cancelled">გაუქმებული</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-4 flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="gap-2 border-gold/30 text-gold hover:bg-gold/10"
              >
                <X className="h-4 w-4" />
                ფილტრების გასუფთავება
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ჩაწერების მართვა</CardTitle>
          <CardDescription>
            ნაჩვენებია {filteredBookings.length} ჩაწერა {bookings.length}-დან
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredBookings.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              {bookings.length === 0
                ? "ჯერ არ არის არცერთი ჩაწერა"
                : "ფილტრის პარამეტრებს არ შეესაბამება არცერთი ჩაწერა"}
            </p>
          ) : (
            <div className="rounded-lg border border-gold/20 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gold/5">
                    <TableHead className="font-semibold">თარიღი</TableHead>
                    <TableHead className="font-semibold">საათი</TableHead>
                    <TableHead className="font-semibold">სახელი / გვარი</TableHead>
                    <TableHead className="font-semibold">ტელეფონი</TableHead>
                    <TableHead className="font-semibold">სხეულის ზონა / სერვისი</TableHead>
                    <TableHead className="font-semibold">თანხა</TableHead>
                    <TableHead className="font-semibold">დამატებითი ინფო</TableHead>
                    <TableHead className="font-semibold">სტატუსი</TableHead>
                    <TableHead className="font-semibold text-right">მოქმედებები</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBookings.map((booking) => (
                    <TableRow key={booking.id} className="hover:bg-gold/5">
                      <TableCell className="whitespace-nowrap">
                        {format(new Date(booking.booking_date), "dd MMM yyyy", { locale: ka })}
                      </TableCell>
                      <TableCell className="font-mono font-semibold text-gold">
                        {booking.booking_time.substring(0, 5)}
                      </TableCell>
                      <TableCell className="font-medium">
                        {booking.profiles?.full_name || "—"}
                      </TableCell>
                      <TableCell>
                        {booking.profiles?.phone ? (
                          <a
                            href={`tel:${booking.profiles.phone}`}
                            className="inline-flex items-center gap-1 text-gold hover:underline"
                          >
                            <PhoneIcon className="h-3 w-3" />
                            {booking.profiles.phone}
                          </a>
                        ) : (
                          "—"
                        )}
                      </TableCell>
                      <TableCell>{booking.services?.name || "—"}</TableCell>
                      <TableCell className="whitespace-nowrap">{booking.total_amount} ₾</TableCell>
                      <TableCell className="max-w-[220px] text-sm text-muted-foreground">
                        {booking.notes || "—"}
                      </TableCell>
                      <TableCell>{getStatusBadge(booking.status)}</TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-2">
                          <Select
                            value={booking.status}
                            onValueChange={(value) => updateBookingStatus(booking.id, value)}
                          >
                            <SelectTrigger className="h-8 w-[140px] text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">მოლოდინში</SelectItem>
                              <SelectItem value="confirmed">დადასტურებული</SelectItem>
                              <SelectItem value="completed">დასრულებული</SelectItem>
                              <SelectItem value="cancelled">გაუქმებული</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteBooking(booking.id)}
                            className="h-8 w-8 text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BookingsManager;
