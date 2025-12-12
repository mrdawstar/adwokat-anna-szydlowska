import { useState } from "react";
import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { Calendar, Tag, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

interface Article {
  id: number;
  title: string;
  lead: string;
  date: string;
  category: string;
}

const articles: Article[] = [
  {
    id: 1,
    title: "Rozwód bez orzekania o winie – kiedy jest możliwy?",
    lead: "Rozwód bez orzekania o winie to często szybsze i mniej konfliktowe rozwiązanie dla małżonków decydujących się na zakończenie związku. Dowiedz się, jakie warunki muszą być spełnione.",
    date: "2025-01-10",
    category: "Prawo rodzinne",
  },
  {
    id: 2,
    title: "Odrzucenie spadku – termin i konsekwencje",
    lead: "Odrzucenie spadku jest możliwe w ciągu 6 miesięcy od dnia, w którym spadkobierca dowiedział się o tytule swego powołania. Jakie są skutki odrzucenia i na co zwrócić uwagę?",
    date: "2025-01-05",
    category: "Prawo spadkowe",
  },
  {
    id: 3,
    title: "Utrudnianie postępowania karnego – odpowiedzialność",
    lead: "Utrudnianie postępowania karnego to przestępstwo, które może dotyczyć zarówno świadków, jak i innych uczestników procesu. Poznaj konsekwencje prawne takiego działania.",
    date: "2024-12-28",
    category: "Prawo karne",
  },
  {
    id: 4,
    title: "Prawa i obowiązki świadka w postępowaniu karnym",
    lead: "Świadek w postępowaniu karnym ma zarówno prawa, jak i obowiązki. Czy można odmówić składania zeznań? Kiedy przysługuje prawo do odmowy odpowiedzi na pytanie?",
    date: "2024-12-20",
    category: "Prawo karne",
  },
  {
    id: 5,
    title: "Obrona konieczna – granice i skutki prawne",
    lead: "Obrona konieczna jest okolicznością wyłączającą bezprawność czynu. Kiedy możemy mówić o przekroczeniu granic obrony koniecznej i jakie są tego konsekwencje?",
    date: "2024-12-15",
    category: "Prawo karne",
  },
  {
    id: 6,
    title: "Nagrywanie rozmów – czy jest legalne?",
    lead: "Nagrywanie rozmów bez wiedzy rozmówcy budzi wiele wątpliwości prawnych. Kiedy nagranie może być dowodem w sądzie? Jakie są granice legalności?",
    date: "2024-12-10",
    category: "Prawo cywilne",
  },
  {
    id: 7,
    title: "Rozliczenie długów spadkodawcy",
    lead: "Przyjęcie spadku wiąże się również z odpowiedzialnością za długi spadkodawcy. Jak chronić się przed nadmiernym obciążeniem? Czym jest przyjęcie spadku z dobrodziejstwem inwentarza?",
    date: "2024-12-05",
    category: "Prawo spadkowe",
  },
  {
    id: 8,
    title: "Planowanie spadku – testament i darowizny",
    lead: "Planowanie spadku pozwala uniknąć konfliktów rodzinnych i zapewnić sprawiedliwy podział majątku. Jakie są formy testamentu? Kiedy warto rozważyć darowiznę za życia?",
    date: "2024-11-28",
    category: "Prawo spadkowe",
  },
  {
    id: 9,
    title: "Odbieranie korespondencji – skutki prawne nieodebrania",
    lead: "Nieodebranie korespondencji sądowej może mieć poważne konsekwencje prawne. Tzw. fikcja doręczenia oznacza, że pismo uznaje się za doręczone nawet bez jego faktycznego odebrania.",
    date: "2024-11-20",
    category: "Prawo cywilne",
  },
  {
    id: 10,
    title: "Unikaj kłopotów – przyjmij mandat czy odmów?",
    lead: "Otrzymanie mandatu karnego nie zawsze musi oznaczać jego przyjęcie. Kiedy warto odmówić przyjęcia mandatu i jakie są tego konsekwencje?",
    date: "2024-11-15",
    category: "Prawo wykroczeń",
  },
];

const ITEMS_PER_PAGE = 4;

const Aktualnosci = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(articles.length / ITEMS_PER_PAGE);

  const paginatedArticles = articles.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pl-PL", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-6">
          <AnimatedSection animation="fade-up" className="text-center max-w-3xl mx-auto">
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4">
              Blog prawniczy
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
              Aktualności
            </h1>
            <div className="section-divider mb-8" />
            <p className="text-muted-foreground leading-relaxed">
              Bądź na bieżąco z najważniejszymi informacjami prawnymi. Publikujemy artykuły i porady, które mogą być pomocne w codziennym życiu.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {paginatedArticles.map((article, index) => (
                <AnimatedSection
                  key={article.id}
                  animation="fade-up"
                  delay={index * 100}
                >
                  <article className="group relative bg-card border border-border/50 rounded-xl p-6 md:p-8 hover:border-gold/50 transition-all duration-500 cursor-pointer overflow-hidden">
                    {/* Hover Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-4 mb-4">
                          <span className="inline-flex items-center gap-2 text-xs text-gold bg-gold/10 border border-gold/20 px-4 py-1.5 rounded-full font-medium">
                            <Tag className="w-3 h-3" />
                            {article.category}
                          </span>
                          <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            {formatDate(article.date)}
                          </span>
                        </div>
                        <h2 className="font-serif text-xl md:text-2xl text-foreground mb-3 group-hover:text-gold transition-colors duration-300">
                          {article.title}
                        </h2>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {article.lead}
                        </p>
                        <div className="flex items-center gap-2 text-gold text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-2">
                          <span>Czytaj więcej</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>

                    {/* Bottom Accent */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </article>
                </AnimatedSection>
              ))}
            </div>

            {/* Pagination */}
            <AnimatedSection animation="fade-up" delay={500}>
              <div className="flex items-center justify-center gap-4 mt-12">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-3 bg-card border border-border/50 rounded-lg text-foreground hover:border-gold hover:text-gold hover:bg-gold/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-11 h-11 flex items-center justify-center text-sm font-medium rounded-lg transition-all duration-300 ${
                        currentPage === i + 1
                          ? "bg-gradient-to-br from-gold to-gold-dark text-accent-foreground shadow-lg shadow-gold/25"
                          : "bg-card border border-border/50 text-foreground hover:border-gold hover:text-gold hover:bg-gold/10"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-3 bg-card border border-border/50 rounded-lg text-foreground hover:border-gold hover:text-gold hover:bg-gold/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Aktualnosci;
