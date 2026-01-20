import { motion } from "framer-motion";

const stickerData = [
  { img: "/bunny.png", label: "Chubby Bunny", color: "from-pink-soft to-peach" },
  { img: "/bubu.png", label: "Bubu & Dudu", color: "from-primary to-coral" },
  { img: "/stars.png", label: "Sparkles", color: "from-yellow-soft to-peach" },
  { emoji: "🎂", label: "Cake", color: "from-pink-soft to-peach" },
  { emoji: "💖", label: "Love", color: "from-primary to-coral" },
  { emoji: "🌸", label: "Blossom", color: "from-pink-soft to-lavender" },
  { emoji: "⭐", label: "Star", color: "from-yellow-soft to-peach" },
  { emoji: "🧁", label: "Cupcake", color: "from-peach to-pink-soft" },
  { emoji: "🎁", label: "Gift", color: "from-coral to-primary" },
  { emoji: "🎈", label: "Balloon", color: "from-lavender to-pink-soft" },
  { emoji: "🦋", label: "Butterfly", color: "from-lavender to-peach" },
  { emoji: "🍓", label: "Strawberry", color: "from-primary to-pink-soft" },
  { emoji: "🎀", label: "Ribbon", color: "from-pink-soft to-primary" },
  { emoji: "🌈", label: "Rainbow", color: "from-yellow-soft to-lavender" },
  { emoji: "🍭", label: "Candy", color: "from-peach to-yellow-soft" },
  { emoji: "🪄", label: "Magic", color: "from-lavender to-primary" },
];

const CuteStickers = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-lavender/30 to-background overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-center"
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold font-cute text-foreground mb-4"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          Siblings' Special Stickers! ✨
        </motion.h2>
        <p className="text-muted-foreground font-cute mb-12 text-lg">
          Tap to see the cutest characters dance! 🐾
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 md:gap-6">
          {stickerData.map((sticker, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: index * 0.05,
              }}
              whileHover={{
                scale: 1.2,
                rotate: [0, -10, 10, -10, 0],
                transition: { duration: 0.3 },
              }}
              whileTap={{ scale: 0.9, rotate: 360 }}
              className={`aspect-square bg-gradient-to-br ${sticker.color} rounded-3xl p-3 shadow-xl cursor-pointer flex flex-col items-center justify-center border-4 border-white/50 backdrop-blur-sm`}
            >
              {sticker.img ? (
                <img src={sticker.img} alt={sticker.label} className="w-full h-full object-contain rounded-2xl" />
              ) : (
                <span className="text-4xl md:text-5xl">{sticker.emoji}</span>
              )}
              <span className="text-[10px] md:text-xs text-foreground/80 font-bold font-cute mt-2">
                {sticker.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Floating stickers decoration */}
        <div className="relative h-20 mt-8">
          {["🎂", "💖", "⭐", "🎁", "🌸"].map((emoji, i) => (
            <motion.span
              key={i}
              className="absolute text-3xl"
              style={{ left: `${15 + i * 18}%` }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CuteStickers;
