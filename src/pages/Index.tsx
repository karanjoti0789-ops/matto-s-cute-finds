import FloatingHearts from "@/components/FloatingHearts";
import HeroSection from "@/components/HeroSection";
import CuteStickers from "@/components/CuteStickers";
import MemoryGame from "@/components/MemoryGame";
import BirthdayWishes from "@/components/BirthdayWishes";
import FooterSection from "@/components/FooterSection";
import CatchBunnyGame from "@/components/CatchBunnyGame";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      <FloatingHearts />
      <main className="relative z-10">
        <HeroSection />
        <CuteStickers />
        <CatchBunnyGame />
        <MemoryGame />
        {/* <BirthdayWishes /> */}
        <FooterSection />
      </main>
    </div>
  );
};

export default Index;
