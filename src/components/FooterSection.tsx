import { motion } from "framer-motion";
import mattoCharacter from "@/assets/matto-character.png";

const FooterSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-secondary/50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <motion.img
          src={mattoCharacter}
          alt="Matto"
          className="w-32 h-32 mx-auto mb-6"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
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
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          💖
        </motion.div>
        
        <p className="text-muted-foreground font-cute mb-8">
          Made with love for the most amazing Matto! <br />
          May all your wishes come true! ✨
        </p>

        {/* Cute decorations */}
        <div className="flex justify-center gap-4 text-3xl">
          {["🎈", "🎁", "🌸", "⭐", "🎂"].map((emoji, index) => (
            <motion.span
              key={index}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: index * 0.2,
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </div>

        <motion.p
          className="text-sm text-muted-foreground/60 font-cute mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          From your loving sibling 💕
        </motion.p>
      </motion.div>
    </section>
  );
};

export default FooterSection;
