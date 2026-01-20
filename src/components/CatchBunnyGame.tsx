import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CatchBunnyGame = () => {
    const [score, setScore] = useState(0);
    const [bunnyPos, setBunnyPos] = useState({ top: "50%", left: "50%" });
    const [isPlaying, setIsPlaying] = useState(false);
    const [timeLeft, setTimeLeft] = useState(20);
    const containerRef = useRef<HTMLDivElement>(null);

    const moveBunny = () => {
        if (containerRef.current) {
            const container = containerRef.current;
            const maxX = container.clientWidth - 100;
            const maxY = container.clientHeight - 100;
            const newX = Math.random() * maxX;
            const newY = Math.random() * maxY;
            setBunnyPos({ top: `${newY}px`, left: `${newX}px` });
        }
    };

    useEffect(() => {
        let timer: any;
        if (isPlaying && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft((t) => t - 1);
                moveBunny();
            }, 1000);
        } else if (timeLeft === 0) {
            setIsPlaying(false);
        }
        return () => clearInterval(timer);
    }, [isPlaying, timeLeft]);

    const handleCatch = () => {
        if (!isPlaying) return;
        setScore((s) => s + 1);
        moveBunny();
    };

    const startGame = () => {
        setScore(0);
        setTimeLeft(20);
        setIsPlaying(true);
        moveBunny();
    };

    return (
        <section className="py-20 px-4">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold font-cute text-foreground mb-4">
                    Catch the Bunny! 🐰💨
                </h2>
                <p className="text-muted-foreground font-cute mb-8 text-lg">
                    The bunny is fast! How many times can you catch it?
                </p>

                <div className="flex justify-center gap-8 mb-8">
                    <div className="bg-white/50 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg border-2 border-primary/20">
                        <p className="text-sm font-cute text-muted-foreground underline">Score</p>
                        <p className="text-3xl font-bold font-cute text-primary">{score}</p>
                    </div>
                    <div className="bg-white/50 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg border-2 border-primary/20">
                        <p className="text-sm font-cute text-muted-foreground underline">Time Left</p>
                        <p className="text-3xl font-bold font-cute text-coral">{timeLeft}s</p>
                    </div>
                </div>

                {!isPlaying && timeLeft === 20 && (
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={startGame}
                        className="bg-primary text-primary-foreground px-8 py-4 rounded-3xl font-bold text-xl font-cute shadow-xl mb-8"
                    >
                        Start Game! 🎮
                    </motion.button>
                )}

                <div
                    ref={containerRef}
                    className="relative w-full h-[400px] bg-gradient-to-br from-lavender/20 to-pink-soft/20 rounded-3xl border-8 border-white/50 shadow-inner overflow-hidden cursor-crosshair"
                >
                    <AnimatePresence>
                        {isPlaying && (
                            <motion.div
                                key="bunny"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1, top: bunnyPos.top, left: bunnyPos.left }}
                                exit={{ scale: 0 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="absolute w-20 h-20 md:w-28 md:h-28 z-20"
                                onPointerDown={handleCatch}
                            >
                                <img
                                    src="/bunny.png"
                                    alt="Bunny"
                                    className="w-full h-full object-contain drop-shadow-lg"
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Random floating elements in background */}
                    {[...Array(10)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute text-2xl opacity-20 pointer-events-none"
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                            }}
                            animate={{
                                y: [0, -20, 0],
                                rotate: [0, 360],
                            }}
                            transition={{
                                duration: 3 + Math.random() * 3,
                                repeat: Infinity,
                                delay: i * 0.2,
                            }}
                        >
                            {["✨", "🌸", "⭐", "🍬"][i % 4]}
                        </motion.div>
                    ))}

                    {!isPlaying && timeLeft === 0 && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute inset-0 flex flex-col items-center justify-center bg-white/40 backdrop-blur-sm z-30"
                        >
                            <h3 className="text-4xl font-bold font-cute text-primary mb-4">Time's Up! 🏁</h3>
                            <p className="text-2xl font-cute text-foreground/80 mb-6">
                                You caught the bunny {score} times! 👏
                            </p>
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={startGame}
                                className="bg-primary text-primary-foreground px-8 py-4 rounded-3xl font-bold text-xl font-cute shadow-xl"
                            >
                                Play Again! 🔄
                            </motion.button>
                        </motion.div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default CatchBunnyGame;
