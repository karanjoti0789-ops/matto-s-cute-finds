import { motion } from "framer-motion";
import stickersCollection from "@/assets/stickers-collection.png";

const stickers = [
  { emoji: "🎂", name: "Birthday Cake", delay: 0 },
  { emoji: "🎁", name: "Gift Box", delay: 0.1 },
  { emoji: "🎈", name: "Balloon", delay: 0.2 },
  { emoji: "💖", name: "Love Heart", delay: 0.3 },
  { emoji: "🌸", name: "Cherry Blossom", delay: 0.4 },
  { emoji: "⭐", name: "Star", delay: 0.5 },
  { emoji: "🧁", name: "Cupcake", delay: 0.6 },
  { emoji: "🍭", name: "Lollipop", delay: 0.7 },
  { emoji: "🌈", name: "Rainbow", delay: 0.8 },
  { emoji: "🦋", name: "Butterfly", delay: 0.9 },
  { emoji: "🍓", name: "Strawberry", delay: 1.0 },
  { emoji: "🎀", name: "Ribbon", delay: 1.1 },
];

const StickersSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-secondary/30 to-background">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold font-cute text-foreground mb-4"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          Matto's Cute Stickers ✨
        </motion.h2>
        <p className="text-muted-foreground font-cute mb-12">
          Collect them all for your special day!
        </p>

        {/* Sticker collection image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100 }}
          className="mb-12"
        >
          <img
            src={stickersCollection}
            alt="Cute sticker collection"
            className="w-full max-w-2xl mx-auto rounded-cute shadow-cute-lg"
          />
        </motion.div>

        {/* Interactive sticker grid */}
        <div className="grid grid-cols-4 md:grid-cols-6 gap-4 max-w-2xl mx-auto">
          {stickers.map((sticker, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 200,
                delay: sticker.delay,
              }}
              whileHover={{ scale: 1.3, rotate: [0, -10, 10, 0] }}
              whileTap={{ scale: 0.9 }}
              className="bg-card rounded-cute p-4 shadow-cute cursor-pointer hover:shadow-cute-lg transition-shadow"
            >
              <span className="text-4xl block">{sticker.emoji}</span>
              <span className="text-xs text-muted-foreground font-cute mt-2 block">
                {sticker.name}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default StickersSection;
