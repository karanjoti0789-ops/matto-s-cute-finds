import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const mottos = [
  {
    quote: "You MATTO the world to everyone who knows you! 💖",
    emoji: "🌟",
  },
  {
    quote: "No MATTO what happens, you'll always shine bright! ✨",
    emoji: "💫",
  },
  {
    quote: "You're MATTO be amazing – it's in your nature! 🌸",
    emoji: "🦋",
  },
  {
    quote: "MATTO how hard it gets, keep smiling! 😊",
    emoji: "🌈",
  },
  {
    quote: "The world is a better place with you in it, MATTO! 💕",
    emoji: "🎀",
  },
  {
    quote: "Dream big, little MATTO – the stars are waiting! ⭐",
    emoji: "🌙",
  },
  {
    quote: "You're not just cute, you MATTO everything perfect! 🧁",
    emoji: "🍰",
  },
  {
    quote: "MATTO where life takes you, spread your magic! 🪄",
    emoji: "✨",
  },
];

const MottoSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextMotto = () => {
    setCurrentIndex((prev) => (prev + 1) % mottos.length);
  };

  const prevMotto = () => {
    setCurrentIndex((prev) => (prev - 1 + mottos.length) % mottos.length);
  };

  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold font-cute text-foreground mb-4"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          Matto's Daily Motto 💌
        </motion.h2>
        <p className="text-muted-foreground font-cute mb-12">
          Special motivational messages just for you!
        </p>

        <div className="relative">
          <motion.div
            className="bg-gradient-to-br from-pink-soft via-peach to-yellow-soft p-8 md:p-12 rounded-cute shadow-cute-lg min-h-[200px] flex flex-col items-center justify-center"
            whileHover={{ scale: 1.02 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                <motion.span
                  className="text-6xl block mb-6"
                  animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {mottos[currentIndex].emoji}
                </motion.span>
                <p className="text-xl md:text-2xl font-cute font-bold text-foreground leading-relaxed">
                  "{mottos[currentIndex].quote}"
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Navigation buttons */}
          <div className="flex justify-center gap-4 mt-6">
            <motion.button
              onClick={prevMotto}
              className="bg-card p-3 rounded-full shadow-cute hover:shadow-cute-lg transition-shadow"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <span className="text-xl">←</span>
            </motion.button>
            <motion.button
              onClick={nextMotto}
              className="bg-card p-3 rounded-full shadow-cute hover:shadow-cute-lg transition-shadow"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <span className="text-xl">→</span>
            </motion.button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {mottos.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-primary/30"
                }`}
                whileHover={{ scale: 1.3 }}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default MottoSection;
