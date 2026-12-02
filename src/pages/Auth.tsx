import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import logo from "@/assets/logo.png";
import { z } from "zod";

const authSchema = z.object({
  email: z.string().email({ message: "არასწორი ელ-ფოსტის ფორმატი" }),
  password: z.string().min(6, { message: "პაროლი უნდა შეიცავდეს მინიმუმ 6 სიმბოლოს" }),
  fullName: z.string().min(2, { message: "სრული სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს" }).optional(),
  phone: z.string().optional(),
});

const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        navigate("/");
      }
    };
    checkUser();
  }, [navigate]);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const validatedData = authSchema.parse({ email, password, fullName, phone });
      setLoading(true);

      const { error } = await supabase.auth.signUp({
        email: validatedData.email,
        password: validatedData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/`,
          data: {
            full_name: validatedData.fullName,
            phone: validatedData.phone,
          },
        },
      });

      if (error) {
        if (error.message.includes("already registered")) {
          toast({
            title: "ეს ელ-ფოსტა უკვე რეგისტრირებულია",
            description: "გთხოვთ შეხვიდეთ თქვენს ანგარიშში",
            variant: "destructive",
          });
        } else {
          throw error;
        }
        return;
      }

      toast({
        title: "რეგისტრაცია წარმატებული!",
        description: "თქვენ წარმატებით დარეგისტრირდით",
      });
      
      navigate("/");
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "შეცდომა ვალიდაციაში",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "რეგისტრაციის შეცდომა",
          description: error instanceof Error ? error.message : "დაფიქსირდა შეცდომა",
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const validatedData = authSchema.parse({ email, password });
      setLoading(true);

      const { error } = await supabase.auth.signInWithPassword({
        email: validatedData.email,
        password: validatedData.password,
      });

      if (error) {
        if (error.message.includes("Invalid login credentials")) {
          toast({
            title: "არასწორი მონაცემები",
            description: "ელ-ფოსტა ან პაროლი არასწორია",
            variant: "destructive",
          });
        } else {
          throw error;
        }
        return;
      }

      toast({
        title: "წარმატებული ავტორიზაცია!",
        description: "კეთილი იყოს თქვენი დაბრუნება",
      });
      
      navigate("/");
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "შეცდომა ვალიდაციაში",
          description: error.errors[0].message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "ავტორიზაციის შეცდომა",
          description: error instanceof Error ? error.message : "დაფიქსირდა შეცდომა",
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-background to-cream-dark flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-2 border-gold/20 shadow-gold">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <img src={logo} alt="BE CONFIDENT" className="w-24 h-24 object-contain" />
          </div>
          <CardTitle className="text-3xl font-serif text-foreground">
            BE CONFIDENT
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            შეხვედით თქვენს ანგარიშში ან დარეგისტრირდით
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">შესვლა</TabsTrigger>
              <TabsTrigger value="signup">რეგისტრაცია</TabsTrigger>
            </TabsList>
            
            <TabsContent value="signin">
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email-signin">ელ-ფოსტა</Label>
                  <Input
                    id="email-signin"
                    type="email"
                    placeholder="თქვენი ელ-ფოსტა"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-signin">პაროლი</Label>
                  <Input
                    id="password-signin"
                    type="password"
                    placeholder="თქვენი პაროლი"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-dark text-primary font-semibold"
                  disabled={loading}
                >
                  {loading ? "იტვირთება..." : "შესვლა"}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="signup">
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullname">სრული სახელი</Label>
                  <Input
                    id="fullname"
                    type="text"
                    placeholder="თქვენი სრული სახელი"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">ტელეფონი</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+995 XXX XXX XXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={loading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email-signup">ელ-ფოსტა</Label>
                  <Input
                    id="email-signup"
                    type="email"
                    placeholder="თქვენი ელ-ფოსტა"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-signup">პაროლი</Label>
                  <Input
                    id="password-signup"
                    type="password"
                    placeholder="მინიმუმ 6 სიმბოლო"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-dark text-primary font-semibold"
                  disabled={loading}
                >
                  {loading ? "იტვირთება..." : "რეგისტრაცია"}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auth;
