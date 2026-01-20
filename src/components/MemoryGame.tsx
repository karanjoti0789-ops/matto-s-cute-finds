import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const emojis = ["🎂", "💖", "🌸", "⭐", "🧁", "🎁", "🎈", "🦋"];

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const MemoryGame = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  const initializeGame = () => {
    const shuffledEmojis = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffledEmojis);
    setFlippedCards([]);
    setMoves(0);
    setGameWon(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (id: number) => {
    if (isLocked) return;
    if (flippedCards.length === 2) return;
    if (cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      setIsLocked(true);

      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          const matchedCards = [...cards];
          matchedCards[first].isMatched = true;
          matchedCards[second].isMatched = true;
          setCards(matchedCards);
          setFlippedCards([]);
          setIsLocked(false);

          // Check win condition
          if (matchedCards.every((c) => c.isMatched)) {
            setGameWon(true);
          }
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...cards];
          resetCards[first].isFlipped = false;
          resetCards[second].isFlipped = false;
          setCards(resetCards);
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-secondary/30 via-background to-secondary/30">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-lg mx-auto text-center"
      >
        <motion.h2
          className="text-4xl md:text-5xl font-bold font-cute text-foreground mb-4"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          Matto's Memory Game 🎮
        </motion.h2>
        <p className="text-muted-foreground font-cute mb-6">
          Match the cute pairs! Can you find them all?
        </p>

        <div className="flex justify-center gap-4 mb-6">
          <div className="bg-card rounded-cute px-4 py-2 shadow-cute">
            <span className="font-cute text-muted-foreground">Moves: </span>
            <span className="font-bold text-primary">{moves}</span>
          </div>
          <motion.button
            onClick={initializeGame}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-cute font-cute shadow-cute hover:shadow-cute-lg transition-shadow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            🔄 New Game
          </motion.button>
        </div>

        <div className="grid grid-cols-4 gap-3 max-w-sm mx-auto">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className={`aspect-square rounded-cute cursor-pointer flex items-center justify-center text-3xl shadow-cute ${
                card.isFlipped || card.isMatched
                  ? "bg-card"
                  : "bg-gradient-to-br from-primary to-coral"
              }`}
              whileHover={{ scale: card.isFlipped || card.isMatched ? 1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                rotateY: card.isFlipped || card.isMatched ? 180 : 0,
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.span
                animate={{
                  opacity: card.isFlipped || card.isMatched ? 1 : 0,
                  rotateY: card.isFlipped || card.isMatched ? 180 : 0,
                }}
              >
                {card.isFlipped || card.isMatched ? card.emoji : ""}
              </motion.span>
              {!card.isFlipped && !card.isMatched && (
                <span className="text-primary-foreground">?</span>
              )}
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {gameWon && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="mt-8 p-6 bg-card rounded-cute shadow-cute-lg"
            >
              <motion.div
                className="text-5xl mb-4"
                animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 0.5, repeat: 3 }}
              >
                🎉
              </motion.div>
              <h3 className="text-2xl font-bold font-cute text-primary mb-2">
                You Won, Matto!
              </h3>
              <p className="text-muted-foreground font-cute">
                Completed in {moves} moves! You're amazing! 💖
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default MemoryGame;
