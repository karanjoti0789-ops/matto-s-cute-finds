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
              y: [0, -40, 0],
              rotate: [0, 360],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 4 + Math.random() * 6,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {["✨", "💖", "⭐", "🌸", "💫", "🎈"][i % 6]}
          </motion.div>
        ))}
      </div>

      {/* Main characters */}
      <div className="flex flex-col md:flex-row items-center gap-8 relative z-10 mb-8">
        <motion.div
          initial={{ x: -100, opacity: 0, rotate: -20 }}
          animate={{ x: 0, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 10 }}
          className="relative"
        >
          <motion.img
            src="/bunny.png"
            alt="Cute Bunny"
            className="w-48 h-48 md:w-64 md:h-64 drop-shadow-2xl"
            animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative"
        >
          <motion.img
            src="/bubu.png"
            alt="Bubu & Dudu"
            className="w-56 h-56 md:w-80 md:h-80 drop-shadow-[0_0_20px_rgba(255,182,193,0.5)]"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Floating stickers decoration */}
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute text-3xl md:text-4xl pointer-events-none"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            initial={{ scale: 0 }}
            animate={{
              scale: [0, 1.2, 1],
              x: [0, (i % 2 === 0 ? 30 : -30), 0],
              y: [0, -20, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
              scale: { duration: 0.5 }
            }}
          >
            {["🍬", "🎀", "🧸", "🍰", "🌟", "💖"][i]}
          </motion.span>
        ))}
      </div>

      {/* Birthday text */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="text-center z-10"
      >
        <motion.h1
          className="text-5xl md:text-8xl font-bold font-cute text-pink-deep drop-shadow-md"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          Happy Birthday
        </motion.h1>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: "spring" }}
          className="mt-4"
        >
          <span className="text-6xl md:text-9xl font-bold font-cute text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary via-coral to-primary bg-300% animate-gradient">
            Sister! 💕
          </span>
        </motion.div>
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
