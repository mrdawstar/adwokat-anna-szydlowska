import { useState } from "react";
import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Phone, Mail, MapPin, Send, Facebook, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const locations = [
  {
    city: "Warszawa - Praga",
    address: "ul. Obrońców 26 lok. 4",
    postalCode: "03-927 Warszawa",
  },
  {
    city: "Warszawa - Centrum",
    address: "Al. Jerozolimskie 29 lok. 6, III piętro (winda)",
    postalCode: "00-508 Warszawa",
  },
  {
    city: "Łódź",
    address: "ul. 11 Listopada 19 lok. 48, blok 26",
    postalCode: "91-370 Łódź",
  },
];

const Kontakt = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Imię jest wymagane";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email jest wymagany";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Podaj poprawny adres email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Wiadomość jest wymagana";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Wiadomość wysłana!",
      description: "Dziękujemy za kontakt. Odpowiemy najszybciej jak to możliwe.",
    });

    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-6">
          <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Skontaktuj się z nami
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Kontakt
            </h1>
            <div className="section-divider mb-8" />
            <p className="text-muted-foreground leading-relaxed">
              Kancelaria Adwokacka Anna Szydłowska<br />
              Jesteśmy do Twojej dyspozycji
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <AnimatedSection animation="slide-left">
                <div className="space-y-8">
                  <div>
                    <h2 className="font-serif text-2xl text-foreground mb-6">
                      Dane kontaktowe
                    </h2>
                    <div className="space-y-6">
                      <a
                        href="tel:+48790778888"
                        className="flex items-center gap-4 group"
                      >
                        <div className="p-3 rounded-full bg-gold/10 group-hover:bg-gold/20 transition-colors">
                          <Phone className="w-5 h-5 text-gold" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                            Telefon
                          </p>
                          <p className="text-foreground group-hover:text-gold transition-colors">
                            +48 790 778 888
                          </p>
                        </div>
                      </a>

                      <a
                        href="mailto:anna.szydlowska@adwokatura.pl"
                        className="flex items-center gap-4 group"
                      >
                        <div className="p-3 rounded-full bg-gold/10 group-hover:bg-gold/20 transition-colors">
                          <Mail className="w-5 h-5 text-gold" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                            Email
                          </p>
                          <p className="text-foreground group-hover:text-gold transition-colors">
                            anna.szydlowska@adwokatura.pl
                          </p>
                        </div>
                      </a>

                      <a
                        href="https://www.facebook.com/Adwokat.Anna.Szydlowska#"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 group"
                      >
                        <div className="p-3 rounded-full bg-gold/10 group-hover:bg-gold/20 transition-colors">
                          <Facebook className="w-5 h-5 text-gold" />
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                            Facebook
                          </p>
                          <p className="text-foreground group-hover:text-gold transition-colors">
                            Adwokat Anna Szydłowska
                          </p>
                        </div>
                      </a>
                    </div>
                  </div>

                  <div className="border-t border-border/30 pt-8">
                    <h3 className="font-serif text-xl text-foreground mb-6">
                      Lokalizacje
                    </h3>
                    <div className="space-y-6">
                      {locations.map((location, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="p-2 rounded-full bg-gold/10 mt-1">
                            <MapPin className="w-4 h-4 text-gold" />
                          </div>
                          <div>
                            <p className="text-foreground font-medium mb-1">
                              {location.city}
                            </p>
                            <p className="text-muted-foreground text-sm">
                              {location.address}
                            </p>
                            <p className="text-muted-foreground text-sm">
                              {location.postalCode}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              {/* Contact Form */}
              <AnimatedSection animation="slide-right">
                <div className="premium-card p-8 md:p-10">
                  <h2 className="font-serif text-2xl text-foreground mb-6">
                    Wyślij wiadomość
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm text-foreground mb-2"
                      >
                        Imię i nazwisko
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full bg-background/50 border ${
                          errors.name ? "border-destructive" : "border-border/50"
                        } rounded-lg px-4 py-4 text-foreground placeholder-muted-foreground focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300`}
                        placeholder="Jan Kowalski"
                      />
                      {errors.name && (
                        <p className="text-destructive text-xs mt-2">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm text-foreground mb-2"
                      >
                        Adres email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full bg-background/50 border ${
                          errors.email ? "border-destructive" : "border-border/50"
                        } rounded-lg px-4 py-4 text-foreground placeholder-muted-foreground focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300`}
                        placeholder="jan@example.com"
                      />
                      {errors.email && (
                        <p className="text-destructive text-xs mt-2">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm text-foreground mb-2"
                      >
                        Wiadomość
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className={`w-full bg-background/50 border ${
                          errors.message ? "border-destructive" : "border-border/50"
                        } rounded-lg px-4 py-4 text-foreground placeholder-muted-foreground focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all duration-300 resize-none`}
                        placeholder="Opisz swoją sprawę..."
                      />
                      {errors.message && (
                        <p className="text-destructive text-xs mt-2">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative w-full overflow-hidden px-8 py-4 bg-gradient-to-r from-gold to-gold-dark text-accent-foreground font-semibold tracking-wide rounded-lg flex items-center justify-center gap-3 shadow-lg shadow-gold/25 hover:shadow-xl hover:shadow-gold/40 transition-all duration-500 hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
                    >
                      <span className="relative z-10 flex items-center gap-3">
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                            Wysyłanie...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            Wyślij wiadomość
                          </>
                        )}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-gold-dark to-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </button>
                  </form>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Kontakt;
