import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { User as UserIcon, LogIn, LogOut, Home, Sparkles } from "lucide-react";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const isHomePage = location.pathname === '/';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled || !isHomePage
        ? 'bg-background/95 backdrop-blur-xl border-b border-border shadow-elegant' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gold/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <img 
                src={logo} 
                alt="BE CONFIDENT" 
                className="relative h-11 w-11 object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="hidden sm:block">
              <span className={`font-serif font-bold text-lg tracking-wide transition-colors duration-300 ${
                scrolled || !isHomePage ? 'text-foreground' : 'text-cream'
              }`}>
                BE CONFIDENT
              </span>
              <p className={`text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${
                scrolled || !isHomePage ? 'text-gold' : 'text-gold-light'
              }`}>
                ესთეტიკური ცენტრი
              </p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-2 md:gap-4">
            <Link to="/">
              <Button 
                variant="ghost" 
                size="sm" 
                className={`gap-2 rounded-full transition-all duration-300 ${
                  scrolled || !isHomePage 
                    ? 'text-foreground hover:bg-gold/10 hover:text-gold' 
                    : 'text-cream hover:bg-cream/10'
                }`}
              >
                <Home className="h-4 w-4" />
                <span className="hidden sm:inline">მთავარი</span>
              </Button>
            </Link>
            
            <Link to="/services">
              <Button 
                variant="ghost" 
                size="sm" 
                className={`gap-2 rounded-full transition-all duration-300 ${
                  scrolled || !isHomePage 
                    ? 'text-foreground hover:bg-gold/10 hover:text-gold' 
                    : 'text-cream hover:bg-cream/10'
                }`}
              >
                <Sparkles className="h-4 w-4" />
                <span className="hidden sm:inline">სერვისები</span>
              </Button>
            </Link>

            {user ? (
              <>
                <Link to="/profile">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-2 rounded-full text-gold hover:bg-gold/10"
                  >
                    <UserIcon className="h-4 w-4" />
                    <span className="hidden sm:inline">პროფილი</span>
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleLogout}
                  className="gap-2 rounded-full border-gold/30 text-gold hover:bg-gold hover:text-foreground hover:border-gold transition-all duration-300"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">გასვლა</span>
                </Button>
              </>
            ) : (
              <Link to="/auth">
                <Button 
                  size="sm" 
                  className="gap-2 rounded-full bg-gradient-gold hover:opacity-90 text-foreground shadow-gold transition-all duration-300 hover:scale-105"
                >
                  <LogIn className="h-4 w-4" />
                  <span className="hidden sm:inline">შესვლა</span>
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
