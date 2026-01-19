import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", href: "/" },
    { name: "Services", href: "#services" },
    { name: "Avis", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span className={cn(
              "font-display font-black text-2xl tracking-tighter leading-none transition-colors",
              scrolled ? "text-primary" : "text-white"
            )}>
              CENTRE AUTO OKAY
            </span>
            <span className={cn(
              "text-xs font-medium tracking-widest uppercase",
              scrolled ? "text-accent" : "text-white/80"
            )}>
              Port-de-Bouc
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-accent uppercase tracking-wide",
                  scrolled ? "text-slate-700" : "text-white/90"
                )}
              >
                {link.name}
              </a>
            ))}
            <Button 
              className={cn(
                "font-bold uppercase tracking-wider", 
                scrolled ? "bg-primary hover:bg-primary/90" : "bg-accent hover:bg-accent/90 border-none"
              )}
              asChild
            >
              <a href="tel:0442064060">
                <Phone className="w-4 h-4 mr-2" />
                04 42 06 40 60
              </a>
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className={scrolled ? "text-slate-900" : "text-white"} /> : <Menu className={scrolled ? "text-slate-900" : "text-white"} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-border shadow-lg p-4 animate-in slide-in-from-top-5">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-semibold text-slate-800 py-2 border-b border-slate-100"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Button className="w-full bg-accent hover:bg-accent/90" asChild>
              <a href="tel:0442064060">
                <Phone className="w-4 h-4 mr-2" />
                Appeler l'atelier
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
