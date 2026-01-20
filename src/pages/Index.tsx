import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import StickersSection from "@/components/StickersSection";
import GiftIdeasSection from "@/components/GiftIdeasSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      <FloatingHearts />
      <main className="relative z-10">
        <HeroSection />
        <StickersSection />
        <GiftIdeasSection />
        <FooterSection />
      </main>
    </div>
  );
};

export default Index;
