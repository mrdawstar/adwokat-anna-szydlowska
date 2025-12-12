import AnimatedSection from "../ui/AnimatedSection";
import { Quote } from "lucide-react";
import lawBooksImage from "@/assets/law-books.jpg";

const QuoteSection = () => {
  return (
    <section className="py-24 bg-card relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={lawBooksImage} 
          alt="Książki prawnicze" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-card via-card/98 to-card" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-px bg-gradient-to-r from-gold/40 to-transparent" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-px bg-gradient-to-l from-gold/40 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection animation="fade-up" className="max-w-4xl mx-auto text-center">
          {/* Quote Icon */}
          <div className="flex justify-center mb-8">
            <div className="p-4 rounded-2xl bg-gold/10 border border-gold/20">
              <Quote className="w-10 h-10 text-gold" />
            </div>
          </div>

          <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground leading-relaxed mb-8 italic">
            "Długoletnie doświadczenie uczy, że najlepszą i najuczciwszą reklamą dla adwokatów jest{" "}
            <span className="gold-text not-italic font-semibold">fachowe i staranne</span>{" "}
            wykonywanie zawodu"
          </blockquote>

          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold" />
            <p className="text-gold text-sm tracking-[0.2em] uppercase">Nasza filozofia</p>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default QuoteSection;
