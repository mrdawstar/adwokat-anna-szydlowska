import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img src={logo} alt="Logo" className="w-12 h-12" />
              <div>
                <p className="text-xs tracking-[0.15em] text-gold uppercase">
                  Kancelaria Adwokacka
                </p>
                <p className="font-serif text-lg text-foreground">
                  Anna Szydłowska
                </p>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Profesjonalna obsługa prawna osób fizycznych oraz przedsiębiorców w zakresie prawa cywilnego, karnego, rodzinnego i gospodarczego.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-foreground mb-6">Nawigacja</h4>
            <ul className="space-y-3">
              {[
                { name: "Strona Główna", path: "/" },
                { name: "Oferta", path: "/oferta" },
                { name: "Pro Bono", path: "/pro-bono" },
                { name: "Aktualności", path: "/aktualnosci" },
                { name: "Kontakt", path: "/kontakt" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-foreground mb-6">Kontakt</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+48790778888"
                  className="flex items-center gap-3 text-muted-foreground text-sm hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  +48 790 778 888
                </a>
              </li>
              <li>
                <a
                  href="mailto:anna.szydlowska@adwokatura.pl"
                  className="flex items-center gap-3 text-muted-foreground text-sm hover:text-gold transition-colors"
                >
                  <Mail className="w-4 h-4 text-gold" />
                  anna.szydlowska@adwokatura.pl
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/Adwokat.Anna.Szydlowska#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground text-sm hover:text-gold transition-colors"
                >
                  <Facebook className="w-4 h-4 text-gold" />
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-serif text-lg text-foreground mb-6">Lokalizacje</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-sm">
                  ul. Obrońców 26 lok. 4<br />03-927 Warszawa
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-sm">
                  Al. Jerozolimskie 29 lok. 6<br />00-508 Warszawa
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                <span className="text-muted-foreground text-sm">
                  ul. 11 Listopada 19 lok. 48<br />91-370 Łódź
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              © Copyright 2025 Anna Szydłowska | Stworzone w ramach{" "}
              <a
                href="https://atwi.pl"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                atwi.pl
              </a>
            </p>
            <div className="section-divider hidden md:block" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
