import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Phone, Heart, Shield, AlertTriangle } from "lucide-react";

const ProBono = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-6">
          <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Pomoc Pro Bono
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Pro Bono
            </h1>
            <div className="section-divider mb-8" />
            <p className="text-muted-foreground leading-relaxed">
              Oferujemy bezpłatną pomoc prawną osobom dotkniętym przemocą domową
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {/* Alert Box */}
            <AnimatedSection animation="fade-up">
              <div className="premium-card p-8 md:p-12 mb-8 border-gold/30">
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-full bg-gold/10 flex-shrink-0">
                    <Shield className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-6">
                      Zgłoszenie przemocy domowej
                    </h2>
                    <div className="space-y-4 text-muted-foreground">
                      <p className="leading-relaxed">
                        Jeżeli Ty lub ktoś z Twoich bliskich doświadcza przemocy domowej, możesz zgłosić się do nas po bezpłatną pomoc prawną. Działamy dyskretnie i z pełnym poszanowaniem prywatności.
                      </p>
                      <p className="leading-relaxed">
                        Aby umożliwić nam szybką reakcję, prosimy o przygotowanie następujących informacji:
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Required Info */}
            <AnimatedSection animation="fade-up" delay={200}>
              <div className="premium-card p-8 md:p-12 mb-8">
                <h3 className="font-serif text-xl text-foreground mb-6 flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-gold" />
                  Dane potrzebne do szybkiej reakcji:
                </h3>
                <ul className="space-y-4">
                  {[
                    "Imię i nazwisko osoby zgłaszającej",
                    "Numer telefonu kontaktowego",
                    "Krótki opis sytuacji",
                    "Miejsce zamieszkania (miejscowość)",
                    "Czy sytuacja wymaga natychmiastowej interwencji",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-gold text-sm font-medium">{index + 1}</span>
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            {/* Anonymity Note */}
            <AnimatedSection animation="fade-up" delay={300}>
              <div className="premium-card p-8 md:p-12 mb-12 bg-muted/30">
                <div className="flex items-start gap-4">
                  <Heart className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif text-lg text-foreground mb-3">
                      Deklaracja anonimowości
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      Wszystkie zgłoszenia traktowane są z najwyższą dyskrecją. Możesz pozostać anonimowy/a – nie wymagamy podania pełnych danych osobowych, jeśli nie czujesz się z tym komfortowo. Twoje bezpieczeństwo jest dla nas priorytetem.
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* CTA */}
            <AnimatedSection animation="scale" delay={400}>
              <div className="text-center">
                <p className="text-gold text-sm tracking-[0.2em] uppercase mb-4">
                  Potrzebujesz pomocy?
                </p>
                <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-8">
                  Zadzwoń teraz
                </h3>
                <a
                  href="tel:+48790778888"
                  className="premium-button inline-flex items-center gap-4 px-12 py-6 text-accent-foreground font-medium text-xl tracking-wide group"
                >
                  <Phone className="w-6 h-6" />
                  <span>+48 790 778 888</span>
                </a>
                <p className="text-muted-foreground text-sm mt-6">
                  Jesteśmy dostępni od poniedziałku do piątku w godzinach 9:00 - 18:00
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProBono;
