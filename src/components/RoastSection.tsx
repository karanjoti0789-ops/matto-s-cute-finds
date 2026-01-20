import { motion } from "framer-motion";

const roasts = [
  {
    text: "You're so short, you need a ladder to reach your own birthday cake! 🎂",
    emoji: "📏",
  },
  {
    text: "Another year older, still can't cook without burning water! 🔥",
    emoji: "👩‍🍳",
  },
  {
    text: "Your dance moves still look like a confused penguin! 🐧",
    emoji: "💃",
  },
  {
    text: "You borrow my stuff and 'forget' to return it... for 3 years! 😤",
    emoji: "👗",
  },
  {
    text: "You take 500 selfies to post ONE photo... classic Matto! 📸",
    emoji: "🤳",
  },
  {
    text: "Your room looks like a tornado had a fight with a unicorn! 🌪️",
    emoji: "🦄",
  },
];

const truths = [
  "But you're MY annoying little sister and I wouldn't trade you for anything! 💕",
  "Even though you're a menace, you're the best menace I know! 😂",
  "You may be chaotic, but you make life SO much more fun! ✨",
  "Despite everything, you're actually pretty cool... sometimes! 🙄💖",
];

const RoastSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-coral/10 to-background">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold font-cute text-foreground mb-4"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          Sister Roast Time 🔥
        </motion.h2>
        <p className="text-muted-foreground font-cute mb-12">
          Because what's a birthday without some sibling love? 😈
        </p>

        <div className="grid md:grid-cols-2 gap-4 mb-12">
          {roasts.map((roast, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 1 : -1 }}
              className="bg-card p-5 rounded-cute shadow-cute hover:shadow-cute-lg transition-all"
            >
              <motion.span
                className="text-4xl block mb-3"
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
              >
                {roast.emoji}
              </motion.span>
              <p className="font-cute text-foreground/80">{roast.text}</p>
            </motion.div>
          ))}
        </div>

        {/* The sweet part */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-pink-soft via-peach to-yellow-soft p-8 rounded-cute shadow-cute-lg"
        >
          <motion.span
            className="text-5xl block mb-4"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            💖
          </motion.span>
          <h3 className="text-2xl font-bold font-cute text-foreground mb-4">
            But seriously...
          </h3>
          <div className="space-y-3">
            {truths.map((truth, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.2 }}
                className="font-cute text-foreground/80 text-lg"
              >
                {truth}
              </motion.p>
            ))}
          </div>
        </motion.div>

        {/* Funny disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-sm text-muted-foreground/60 font-cute italic"
        >
          *No Mattos were harmed in the making of this roast 😂
        </motion.p>
      </motion.div>
    </section>
  );
};

export default RoastSection;
