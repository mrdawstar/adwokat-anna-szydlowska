import { Link } from "react-router-dom";
import { Phone, ArrowRight, MessageCircle } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";
import consultationImage from "@/assets/consultation.jpg";

const CTASection = () => {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={consultationImage} 
          alt="Konsultacja prawna" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-card via-card/95 to-card" />
      </div>

      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--gold)) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Decorative Lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection animation="fade-up" className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full mb-8">
            <MessageCircle className="w-4 h-4 text-gold" />
            <span className="text-gold text-sm tracking-wide">Pierwsza konsultacja bezpłatna</span>
          </div>

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
            Potrzebujesz <span className="gold-text">pomocy prawnej?</span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8" />
          
          <p className="text-muted-foreground mb-12 leading-relaxed text-lg">
            Oferujemy bezpłatną wstępną konsultację telefoniczną. Zadzwoń i omów swoją sprawę z doświadczonym adwokatem.
          </p>

<div className="flex flex-col sm:flex-row gap-4 justify-center">
  <a
    href="tel:+48790778888"
    className="group relative overflow-hidden px-8 py-5 bg-gradient-to-r from-gold to-gold-dark text-accent-foreground font-semibold tracking-wide rounded-xl flex items-center justify-center gap-4 shadow-xl shadow-gold/25 hover:shadow-2xl hover:shadow-gold/40 transition-all duration-500 hover:scale-105"
  >
    <span className="relative z-10 flex items-center gap-4">
      {/* Prosty kontener - przezroczysty tłem */}
      <div className="p-2 rounded-lg">
        {/* Ikona w kolorze czarnym/ciemnym, która zmienia się na białą przy hover całego przycisku */}
        <Phone className="w-5 h-5 text-gray-900 group-hover:text-white transition-colors duration-300" />
      </div>
      <span className="text-lg group-hover:text-white transition-colors duration-300">+48 790 778 888</span>
    </span>
    <div className="absolute inset-0 bg-gradient-to-r from-gold-dark to-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  </a>
  
  <Link
    to="/kontakt"
    className="group px-8 py-5 bg-transparent border-2 border-gold/50 text-foreground hover:border-gold hover:bg-gold/10 transition-all duration-300 font-medium tracking-wide rounded-xl flex items-center justify-center gap-3"
  >
    Formularz kontaktowy
    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
  </Link>
</div>

          {/* Trust Badges */}
          <div className="mt-16 pt-8 border-t border-border/30">
            <div className="flex flex-wrap justify-center gap-8 text-muted-foreground text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gold" />
                <span>Dyskrecja gwarantowana</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gold" />
                <span>Szybka odpowiedź</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gold" />
                <span>Profesjonalna obsługa</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CTASection;
