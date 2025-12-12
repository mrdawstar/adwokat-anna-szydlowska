import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { name: "Strona Główna", path: "/" },
  { name: "Oferta", path: "/oferta" },
  { name: "Pro Bono", path: "/pro-bono" },
  { name: "Aktualności", path: "/aktualnosci" },
  { name: "Kontakt", path: "/kontakt" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      {/* Top bar */}
      <div className="hidden md:block border-b border-border/30">
        <div className="container mx-auto px-6 py-2">
          <div className="flex justify-end items-center gap-6 text-sm text-muted-foreground">
            <a
              href="tel:+48790778888"
              className="flex items-center gap-2 hover-gold"
            >
              <Phone className="w-3 h-3" />
              +48 790 778 888
            </a>
            <a
              href="mailto:anna.szydlowska@adwokatura.pl"
              className="flex items-center gap-2 hover-gold"
            >
              <Mail className="w-3 h-3" />
              anna.szydlowska@adwokatura.pl
            </a>
            <a
              href="https://www.facebook.com/Adwokat.Anna.Szydlowska#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover-gold"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4 group">
            <img
              src={logo}
              alt="Logo Kancelarii"
              className="w-12 h-12 md:w-14 md:h-14 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden sm:block">
              <p className="text-xs tracking-[0.2em] text-gold uppercase">
                Kancelaria Adwokacka
              </p>
              <p className="font-serif text-lg md:text-xl text-foreground">
                Anna Szydłowska
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-2 text-sm tracking-wide transition-colors duration-300 hover:text-gold ${
                  location.pathname === link.path
                    ? "text-gold"
                    : "text-foreground"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-300 ${
                    location.pathname === link.path ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-foreground hover:text-gold transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-4 py-4 border-t border-border/30">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                className={`py-2 text-base tracking-wide transition-all duration-300 hover:text-gold hover:translate-x-2 ${
                  location.pathname === link.path
                    ? "text-gold"
                    : "text-foreground"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center gap-4 pt-4 border-t border-border/30">
              <a
                href="tel:+48790778888"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4" />
                +48 790 778 888
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
