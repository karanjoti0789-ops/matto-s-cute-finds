import { motion } from "framer-motion";
import mattoCharacter from "@/assets/matto-character.png";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative">
      {/* Decorative sparkles */}
      <motion.div
        className="absolute top-20 left-10 text-4xl"
        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        ✨
      </motion.div>
      <motion.div
        className="absolute top-32 right-16 text-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
      >
        💖
      </motion.div>
      <motion.div
        className="absolute bottom-40 left-20 text-2xl"
        animate={{ rotate: [0, 15, -15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        🌸
      </motion.div>

      {/* Main character */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="relative"
      >
        <motion.img
          src={mattoCharacter}
          alt="Matto - Cute Birthday Bear"
          className="w-48 h-48 md:w-64 md:h-64 drop-shadow-2xl"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Glow effect */}
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10" />
      </motion.div>

      {/* Birthday text */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-center mt-8"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold font-cute text-primary"
          style={{
            background: "linear-gradient(135deg, hsl(350 80% 75%), hsl(15 85% 75%), hsl(340 70% 60%))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Happy Birthday!
        </motion.h1>
        <motion.p
          className="text-2xl md:text-4xl font-cute text-foreground/80 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          To the sweetest
        </motion.p>
        <motion.h2
          className="text-6xl md:text-8xl font-bold font-cute text-primary mt-2"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, type: "spring" }}
        >
          Matto 💕
        </motion.h2>
      </motion.div>

      {/* Birthday wishes */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="text-lg md:text-xl text-muted-foreground text-center max-w-md mt-6 font-cute"
      >
        Wishing you a day filled with love, joy, and all the cute things! 🎂✨
      </motion.p>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <span className="text-2xl">↓</span>
      </motion.div>
    </section>
  );
};

export default HeroSection;
