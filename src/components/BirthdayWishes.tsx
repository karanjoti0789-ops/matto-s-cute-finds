import { motion } from "framer-motion";
import mattoCharacter from "@/assets/matto-character.png";

const BirthdayWishes = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-pink-soft/30">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >
        <motion.div
          className="relative flex justify-center items-end gap-0 mb-8"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <img
            src="/bunny.png"
            alt="Bunny"
            className="w-32 h-32 md:w-44 md:h-44 -mr-8 z-10 drop-shadow-xl"
          />
          <img
            src="/bubu.png"
            alt="Bubu"
            className="w-40 h-40 md:w-56 md:h-56 z-0 drop-shadow-2xl"
          />
          {/* Sparkles around characters */}
          {[...Array(8)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5], rotate: [0, 180] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            >
              {["✨", "⭐", "💫"][i % 3]}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-cute p-8 md:p-12 shadow-cute-lg"
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold font-cute text-primary mb-6"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Dear Sister 💕
          </motion.h2>

          <div className="space-y-4 text-lg md:text-xl font-cute text-foreground/80 leading-relaxed">
            <p>
              On this special day, I wanted to create something as unique and wonderful as you are! 🎂
            </p>
            <p>
              You bring so much joy and happiness to everyone around you. Your smile lights up the room, and your kindness makes the world a better place. 💖
            </p>
            <p>
              May this year bring you endless adventures, lots of laughter, and all the cute things your heart desires! 🌈✨
            </p>
            <p className="text-primary font-bold pt-4">
              Happy Birthday, sweet Matto! 🎉
            </p>
          </div>

          <motion.div
            className="mt-8 flex justify-center gap-2 text-4xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {["🎂", "🎁", "💖", "🎈", "⭐"].map((emoji, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -10, 0], rotate: [0, -10, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }}
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>

          <motion.p
            className="mt-8 text-muted-foreground font-cute italic"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            With all my love,<br />
            Your Sibling 💕
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default BirthdayWishes;
