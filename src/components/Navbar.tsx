import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoGreen from "@/assets/logo-green.svg";
import logoWhite from "@/assets/logo-white.svg";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Rooms", href: "#rooms" },
    { label: "Amenities", href: "#amenities" },
    // { label: "Services", href: "/services" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2">
          <span
            className={`font-serif text-2xl md:text-3xl font-semibold tracking-wide transition-colors duration-300`}
          >
            {isScrolled && (
              <img
                className="h-9 md:h-12 w-auto"
                src={logoGreen}
                alt="Company Logo"
              />
            )}
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`font-sans text-sm tracking-wide transition-all duration-300 hover:opacity-70 ${
                isScrolled ? "text-foreground" : "text-sand"
              }`}
            >
              {link.label}
            </a>
          ))}
          <Button
            variant={isScrolled ? "hero" : "heroOutline"}
            size="lg"
            onClick={() => window.open("https://www.zotel.ai/hotels/g-de-casa-homestay", "_blank")}
          >
            Book Now
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? (
            <X className={`w-6 h-6 ${isScrolled ? "text-foreground" : "text-sand"}`} />
          ) : (
            <Menu className={`w-6 h-6 ${isScrolled ? "text-foreground" : "text-sand"}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-lg shadow-lg border-t border-border/50">
          <div className="flex flex-col py-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-6 py-3 text-foreground hover:bg-muted/30 transition-colors border-b border-border/30 last:border-b-0"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="px-6 pt-4 mt-2 border-t border-border/50">
              <Button 
                variant="hero" 
                size="lg" 
                className="w-full" 
                onClick={() => {
                  window.open("https://www.zotel.ai/hotels/g-de-casa-homestay", "_blank");
                  setIsMobileMenuOpen(false);
                }}
              >
                Book Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;