import { motion } from "framer-motion";
import mattoCharacter from "@/assets/matto-character.png";

const FooterSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-pink-soft/30 to-peach/30">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <motion.img
          src={mattoCharacter}
          alt="Matto"
          className="w-28 h-28 mx-auto mb-6"
          animate={{ y: [0, -8, 0], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <motion.h2
          className="text-3xl md:text-4xl font-bold font-cute text-foreground mb-4"
          initial={{ scale: 0.9 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
        >
          Have the Best Birthday Ever! 🎂
        </motion.h2>

        <motion.div
          className="text-6xl mb-6"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          💖
        </motion.div>

        <p className="text-muted-foreground font-cute mb-8 text-lg">
          Made with all my love for the most amazing <span className="text-primary font-bold">Matto</span>! ✨<br />
          May all your wishes come true today and always!
        </p>

        {/* Animated emoji row */}
        <div className="flex justify-center gap-3 text-4xl mb-8">
          {["🎈", "🎁", "🌸", "⭐", "🎂", "💕", "🧁"].map((emoji, index) => (
            <motion.span
              key={index}
              animate={{ y: [0, -15, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: index * 0.15,
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </div>

        {/* Final message card */}
        <motion.div
          className="bg-card rounded-cute p-6 shadow-cute-lg inline-block"
          whileHover={{ scale: 1.02 }}
        >
          <p className="font-cute text-foreground/80 text-lg">
            Remember: You're not just <span className="text-primary font-bold">Matto</span>,<br />
            you <span className="text-primary font-bold">MATTO</span> everything to us! 💖
          </p>
        </motion.div>

        <motion.p
          className="text-sm text-muted-foreground/60 font-cute mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          🎀 Created with love by your sibling 🎀
        </motion.p>
      </motion.div>
    </section>
  );
};

export default FooterSection;
