import { motion } from "framer-motion";

const FloatingHearts = () => {
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 5 + Math.random() * 5,
    size: 10 + Math.random() * 20,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-primary opacity-30 select-none"
          style={{
            left: `${heart.left}%`,
            fontSize: heart.size,
          }}
          initial={{ y: "110vh", rotate: 0, opacity: 0 }}
          animate={{
            y: "-10vh",
            rotate: 360,
            opacity: [0, 0.4, 0.4, 0],
            x: [0, Math.sin(heart.id) * 30, 0]
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {["💖", "⭐", "✨", "🌸", "💕", "🎀"][heart.id % 6]}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
