import { motion } from "framer-motion";
import mattoCharacter from "@/assets/matto-character.png";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl md:text-3xl opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 360],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {["✨", "💖", "⭐", "🌸", "💫"][i % 5]}
          </motion.div>
        ))}
      </div>

      {/* Main character */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 150, damping: 12 }}
        className="relative z-10"
      >
        <motion.img
          src={mattoCharacter}
          alt="Matto - Cute Birthday Bear"
          className="w-56 h-56 md:w-72 md:h-72 drop-shadow-2xl"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Glow effect */}
        <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full -z-10 scale-150" />
        
        {/* Floating hearts around character */}
        {[...Array(5)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl"
            style={{
              top: `${10 + i * 20}%`,
              left: i % 2 === 0 ? "-20%" : "100%",
            }}
            animate={{
              x: i % 2 === 0 ? [0, 20, 0] : [0, -20, 0],
              y: [0, -10, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          >
            💕
          </motion.span>
        ))}
      </motion.div>

      {/* Birthday text */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-center mt-8 z-10"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold font-cute text-pink-deep"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Happy Birthday!
        </motion.h1>
        <motion.p
          className="text-2xl md:text-3xl font-cute text-foreground/80 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          🎂 To the sweetest 🎂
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
        className="text-lg md:text-xl text-muted-foreground text-center max-w-md mt-6 font-cute z-10"
      >
        Wishing you a day filled with love, joy, and all the cute things! ✨🎁
      </motion.p>

      {/* Age badge */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring" }}
        className="mt-8 z-10"
      >
        <motion.div
          className="bg-gradient-to-r from-primary to-coral px-8 py-3 rounded-bubble shadow-cute-lg"
          whileHover={{ scale: 1.05 }}
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xl md:text-2xl font-bold font-cute text-primary-foreground">
            🎉 It's Your Special Day! 🎉
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <span className="text-2xl text-muted-foreground">↓ Scroll for surprises ↓</span>
      </motion.div>
    </section>
  );
};

export default HeroSection;
