import { Link } from "react-router-dom";
import { MapPin, Scale, Users, Briefcase, ArrowRight, CheckCircle2 } from "lucide-react";
import AnimatedSection from "../ui/AnimatedSection";
import officeImage from "@/assets/office-law.jpg";
import justiceImage from "@/assets/justice-scales.jpg";

const services = [
  {
    icon: Scale,
    title: "Sprawy Cywilne",
    description:
      "Kompleksowa obsługa spraw cywilnych, w tym sprawy o zapłatę, odszkodowania, windykacja należności oraz sprawy spadkowe.",
  },
  {
    icon: Users,
    title: "Sprawy Rodzinne",
    description:
      "Sprawy rozwodowe, alimentacyjne, podział majątku, władza rodzicielska oraz kontakty z dziećmi.",
  },
  {
    icon: Briefcase,
    title: "Sprawy Karne",
    description:
      "Obrona w sprawach karnych i wykroczeniowych, reprezentacja osób pokrzywdzonych przestępstwem.",
  },
];

const features = [
  "Wieloletnie doświadczenie",
  "Indywidualne podejście",
  "Dyskrecja i poufność",
  "Skuteczne działanie",
];

const AboutSection = () => {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Main Content with Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Image Side */}
          <AnimatedSection animation="slide-left" className="relative">
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-lg overflow-hidden shadow-2xl shadow-gold/10">
                <img 
                  src={officeImage} 
                  alt="Biuro kancelarii prawnej" 
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-8 -right-8 md:right-8 bg-card border border-gold/30 rounded-lg p-6 shadow-xl backdrop-blur-sm max-w-xs">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-full bg-gold/20">
                    <Scale className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-foreground font-serif text-lg">15+ lat</p>
                    <p className="text-muted-foreground text-sm">doświadczenia</p>
                  </div>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
              </div>

              {/* Decorative Element */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-gold/30 rounded-lg -z-10" />
            </div>
          </AnimatedSection>

          {/* Content Side */}
          <AnimatedSection animation="slide-right">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Adwokat Warszawa Śródmieście
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6">
              Profesjonalna <span className="gold-text">Obsługa Prawna</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-gold to-transparent mb-8" />
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              Nasza kancelaria zapewnia indywidualne podejście do każdej sprawy oraz pełne zaangażowanie na każdym etapie postępowania. Oferujemy rzetelną analizę sytuacji prawnej, jasne przedstawienie możliwych rozwiązań oraz skuteczne reprezentowanie interesów Klientów przed sądami i organami. Dzięki wieloletniemu doświadczeniu możesz liczyć na fachową pomoc — niezależnie od tego, czy potrzebujesz wsparcia w sprawach cywilnych, rodzinnych, karnych czy gospodarczych.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-foreground/90 text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              to="/oferta"
              className="group inline-flex items-center gap-3 px-6 py-3 bg-gold/10 border border-gold/30 rounded-lg text-gold hover:bg-gold/20 hover:border-gold/50 transition-all duration-300"
            >
              <span className="font-medium">Poznaj pełną ofertę</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </AnimatedSection>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <AnimatedSection
              key={service.title}
              animation="fade-up"
              delay={index * 200}
            >
              <div className="group relative bg-card border border-border/50 rounded-lg p-8 h-full hover:border-gold/50 transition-all duration-500 overflow-hidden">
                {/* Hover Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-4 group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Location Info with Image */}
        <AnimatedSection animation="fade-up" delay={600}>
          <div className="relative rounded-xl overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={justiceImage} 
                alt="Sprawiedliwość" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
            </div>

            <div className="relative z-10 p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                  <div className="p-4 rounded-xl bg-gold/20 backdrop-blur-sm">
                    <MapPin className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-serif text-2xl text-foreground mb-2">
                      Lokalizacja Kancelarii
                    </h4>
                    <p className="text-muted-foreground">
                      Dogodna lokalizacja w centrum Warszawy oraz w Łodzi
                    </p>
                  </div>
                </div>
                <Link
                  to="/kontakt"
                  className="group flex items-center gap-3 px-6 py-3 bg-gold text-accent-foreground rounded-lg font-medium shadow-lg shadow-gold/20 hover:shadow-xl hover:shadow-gold/30 transition-all duration-300"
                >
                  <span>Zobacz lokalizacje</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default AboutSection;
