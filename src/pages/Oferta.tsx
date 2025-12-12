import { useState } from "react";
import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { ChevronDown, Scale, Gavel, Users, Building2, FileText, Globe, Coins } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCategory {
  id: string;
  icon: React.ElementType;
  title: string;
  items: string[];
}

const serviceCategories: ServiceCategory[] = [
  {
    id: "cywilne",
    icon: Scale,
    title: "Prawo cywilne",
    items: [
      "Sprawy o zapłatę",
      "Odszkodowania i zadośćuczynienia",
      "Windykacja należności",
      "Sprawy spadkowe (stwierdzenie nabycia spadku, dział spadku)",
      "Sprawy dotyczące nieruchomości (zasiedzenie, służebności, eksmisje)",
      "Ochrona dóbr osobistych",
      "Sprawy z zakresu prawa konsumenckiego",
      "Reprezentacja przed sądami wszystkich instancji",
    ],
  },
  {
    id: "karne",
    icon: Gavel,
    title: "Prawo karne",
    items: [
      "Obrona w sprawach karnych",
      "Obrona w sprawach o wykroczenia",
      "Reprezentacja osób pokrzywdzonych przestępstwem",
      "Sporządzanie prywatnych i subsydiarnych aktów oskarżenia",
      "Udział w postępowaniu przygotowawczym",
      "Apelacje i kasacje",
      "Wnioski o warunkowe przedterminowe zwolnienie",
      "Wnioski o przerwę w odbywaniu kary",
    ],
  },
  {
    id: "rodzinne",
    icon: Users,
    title: "Prawo rodzinne i opiekuńcze",
    items: [
      "Sprawy rozwodowe",
      "Separacja",
      "Alimenty",
      "Podział majątku wspólnego",
      "Władza rodzicielska",
      "Kontakty z dziećmi",
      "Ustalenie i zaprzeczenie ojcostwa",
      "Przysposobienie (adopcja)",
      "Ubezwłasnowolnienie",
    ],
  },
  {
    id: "gospodarcze",
    icon: Building2,
    title: "Prawo gospodarcze",
    items: [
      "Zakładanie i rejestracja spółek",
      "Obsługa prawna przedsiębiorców",
      "Sporządzanie i opiniowanie umów handlowych",
      "Windykacja należności od przedsiębiorców",
      "Sprawy przed sądami gospodarczymi",
      "Przekształcenia i likwidacje spółek",
      "Postępowania upadłościowe i restrukturyzacyjne",
    ],
  },
  {
    id: "administracyjne",
    icon: FileText,
    title: "Prawo administracyjne",
    items: [
      "Odwołania od decyzji administracyjnych",
      "Skargi do Wojewódzkiego Sądu Administracyjnego",
      "Skargi kasacyjne do Naczelnego Sądu Administracyjnego",
      "Sprawy dotyczące pozwoleń na budowę",
      "Sprawy dotyczące warunków zabudowy",
      "Postępowania przed organami administracji publicznej",
    ],
  },
  {
    id: "cudzoziemcy",
    icon: Globe,
    title: "Pomoc prawna dla cudzoziemców",
    items: [
      "Legalizacja pobytu cudzoziemców",
      "Zezwolenia na pobyt czasowy i stały",
      "Zezwolenia na pracę",
      "Obywatelstwo polskie",
      "Odwołania od decyzji w sprawach cudzoziemców",
      "Karty pobytu",
      "Wizy",
    ],
  },
];

const Oferta = () => {
  const [openCategory, setOpenCategory] = useState<string | null>("cywilne");

  const toggleCategory = (id: string) => {
    setOpenCategory(openCategory === id ? null : id);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-6">
          <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Zakres usług
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Nasza Oferta
            </h1>
            <div className="section-divider mb-8" />
            <p className="text-muted-foreground leading-relaxed">
              Świadczymy kompleksową pomoc prawną w różnych dziedzinach prawa. Każda sprawa traktowana jest indywidualnie z pełnym zaangażowaniem i profesjonalizmem.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Accordion */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-4">
            {serviceCategories.map((category, index) => (
              <AnimatedSection
                key={category.id}
                animation="fade-up"
                delay={index * 100}
              >
                <div className="group relative bg-card border border-border/50 rounded-xl overflow-hidden hover:border-gold/50 transition-all duration-500">
                  {/* Hover Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className="relative z-10 w-full p-6 flex items-center justify-between text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-4 rounded-xl bg-gradient-to-br from-gold/20 to-gold/5 group-hover:scale-110 transition-transform duration-300">
                        <category.icon className="w-6 h-6 text-gold" />
                      </div>
                      <h3 className="font-serif text-xl text-foreground group-hover:text-gold transition-colors">
                        {category.title}
                      </h3>
                    </div>
                    <div className={cn(
                      "p-2 rounded-lg bg-gold/10 transition-all duration-300",
                      openCategory === category.id && "bg-gold/20"
                    )}>
                      <ChevronDown
                        className={cn(
                          "w-5 h-5 text-gold transition-transform duration-300",
                          openCategory === category.id && "rotate-180"
                        )}
                      />
                    </div>
                  </button>
                  <div
                    className={cn(
                      "relative z-10 overflow-hidden transition-all duration-500",
                      openCategory === category.id
                        ? "max-h-[600px] opacity-100"
                        : "max-h-0 opacity-0"
                    )}
                  >
                    <div className="px-6 pb-6 pt-2">
                      <div className="border-t border-border/30 pt-6">
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {category.items.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 text-muted-foreground p-3 rounded-lg hover:bg-gold/5 transition-colors"
                            >
                              <div className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0" />
                              <span className="text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Accent */}
                  <div className={cn(
                    "absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold transition-transform duration-500 origin-left",
                    openCategory === category.id ? "scale-x-100" : "scale-x-0"
                  )} />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <AnimatedSection animation="fade-up" className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-full bg-gold/10">
                  <Coins className="w-8 h-8 text-gold" />
                </div>
              </div>
              <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
                Cennik
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                Wynagrodzenie
              </h2>
              <div className="section-divider mb-8" />
            </div>

            <div className="premium-card p-8 md:p-12">
              <div className="space-y-6 text-muted-foreground">
                <p className="leading-relaxed">
                  Wysokość wynagrodzenia ustalana jest z Klientem indywidualnie – w zależności od rodzaju i stopnia zawiłości sprawy. Stosowane są dwie podstawowe formy wynagrodzenia:
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-gold font-serif">1</span>
                    </div>
                    <div>
                      <h4 className="font-serif text-foreground mb-2">Wynagrodzenie ryczałtowe</h4>
                      <p className="text-sm">
                        Stała kwota za prowadzenie danego rodzaju sprawy, ustalana przed rozpoczęciem współpracy.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-gold font-serif">2</span>
                    </div>
                    <div>
                      <h4 className="font-serif text-foreground mb-2">Wynagrodzenie godzinowe</h4>
                      <p className="text-sm">
                        Rozliczenie według stawki godzinowej, szczególnie przy obsłudze prawnej przedsiębiorców.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border/30 pt-6 mt-6">
                  <p className="text-sm italic">
                    Pierwsza konsultacja telefoniczna jest bezpłatna. Skontaktuj się z nami, aby omówić szczegóły współpracy.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Oferta;
