import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import CuteStickers from "@/components/CuteStickers";
import MemoryGame from "@/components/MemoryGame";
import MottoSection from "@/components/MottoSection";
import RoastSection from "@/components/RoastSection";
import BirthdayWishes from "@/components/BirthdayWishes";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      <FloatingHearts />
      <main className="relative z-10">
        <HeroSection />
        <CuteStickers />
        <MemoryGame />
        <RoastSection />
        <MottoSection />
        <BirthdayWishes />
        <FooterSection />
      </main>
    </div>
  );
};

export default Index;
