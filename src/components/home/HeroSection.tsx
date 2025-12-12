import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";
import heroImage from "@/assets/hero-law.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Kancelaria prawnicza" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-gold/40 to-transparent hidden lg:block" />
      <div className="absolute top-1/3 right-10 w-px h-48 bg-gradient-to-b from-transparent via-gold/40 to-transparent hidden lg:block" />
      <div className="absolute bottom-1/4 left-20 w-24 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent hidden lg:block" />

      <div className="container mx-auto px-6 py-32 relative z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <AnimatedSection animation="fade-up" delay={0}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full mb-8">
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-gold text-sm tracking-wide">Kancelaria Adwokacka</span>
            </div>
          </AnimatedSection>

          {/* Title */}
          <AnimatedSection animation="fade-up" delay={200}>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground mb-6 leading-tight">
              Anna <span className="gold-text">Szydłowska</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <div className="w-32 h-1 bg-gradient-to-r from-gold via-gold-light to-transparent mb-8" />
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={600}>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-12">
              Zapewniamy profesjonalną obsługę prawną osób fizycznych oraz przedsiębiorców z wieloletnim doświadczeniem i indywidualnym podejściem do każdej sprawy.
            </p>
          </AnimatedSection>

          {/* Services List */}
          <AnimatedSection animation="fade-up" delay={800}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mb-12">
              {[
                "Udzielanie porad prawnych",
                "Sporządzanie pism procesowych",
                "Opracowywanie umów cywilnoprawnych",
                "Reprezentacja przed sądami",
              ].map((service, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg hover:border-gold/50 hover:bg-card/80 transition-all duration-300 group"
                >
                  <div className="w-2 h-2 rounded-full bg-gold group-hover:scale-125 transition-transform" />
                  <span className="text-foreground/90 text-sm">{service}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* CTA Buttons */}
          <AnimatedSection animation="fade-up" delay={1000}>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/kontakt"
                className="group relative overflow-hidden px-8 py-4 bg-gradient-to-r from-gold to-gold-dark text-accent-foreground font-medium tracking-wide rounded-lg flex items-center justify-center gap-3 shadow-lg shadow-gold/20 hover:shadow-xl hover:shadow-gold/30 transition-all duration-500"
              >
                <span className="relative z-10 flex items-center gap-3">
                  <Phone className="w-5 h-5" />
                  Umów konsultację
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-gold-dark to-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
              <Link
                to="/oferta"
                className="group px-8 py-4 bg-transparent border-2 border-gold/50 text-foreground hover:border-gold hover:bg-gold/10 transition-all duration-300 font-medium tracking-wide rounded-lg flex items-center justify-center gap-2"
              >
                Poznaj ofertę
                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-muted-foreground text-xs tracking-widest uppercase">Przewiń</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent animate-pulse" />
      </div>
    </section>
  );
};

export default HeroSection;
