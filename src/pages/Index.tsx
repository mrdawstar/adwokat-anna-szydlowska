import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import QuoteSection from "@/components/home/QuoteSection";
import AboutSection from "@/components/home/AboutSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <QuoteSection />
      <AboutSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
