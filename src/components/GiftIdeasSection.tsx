import { motion } from "framer-motion";

const giftIdeas = [
  {
    title: "Cute Plushies",
    description: "Soft and huggable friends for Matto!",
    emoji: "🧸",
    color: "from-pink-soft to-peach",
  },
  {
    title: "Sticker Pack",
    description: "Decorate everything with kawaii stickers!",
    emoji: "🌟",
    color: "from-yellow-soft to-coral",
  },
  {
    title: "Sweet Treats",
    description: "Delicious cakes and candies!",
    emoji: "🍰",
    color: "from-peach to-primary",
  },
  {
    title: "Art Supplies",
    description: "Colors and brushes for creativity!",
    emoji: "🎨",
    color: "from-lavender to-pink-soft",
  },
  {
    title: "Cute Accessories",
    description: "Hair clips, pins, and more!",
    emoji: "🎀",
    color: "from-coral to-yellow-soft",
  },
  {
    title: "Cozy Blanket",
    description: "Soft and warm for movie nights!",
    emoji: "🌙",
    color: "from-primary to-lavender",
  },
];

const GiftIdeasSection = () => {
  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto"
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold font-cute text-center text-foreground mb-4"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          Gift Ideas for Matto 🎁
        </motion.h2>
        <p className="text-muted-foreground font-cute text-center mb-12">
          Perfect presents for the perfect person!
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {giftIdeas.map((gift, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div
                className={`bg-gradient-to-br ${gift.color} p-6 rounded-cute shadow-cute hover:shadow-cute-lg transition-all duration-300`}
              >
                <motion.span
                  className="text-5xl block mb-4"
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  {gift.emoji}
                </motion.span>
                <h3 className="text-xl font-bold font-cute text-foreground mb-2">
                  {gift.title}
                </h3>
                <p className="text-foreground/70 font-cute text-sm">
                  {gift.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default GiftIdeasSection;
