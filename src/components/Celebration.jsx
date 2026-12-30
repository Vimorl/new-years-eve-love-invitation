import React from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

const confetti = Array.from({ length: 42 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  delay: (i % 9) * 0.12,
  rotate: (i * 53) % 360,
}));
export default function Celebration({ data }) {
  return (
    <div className="celebration">
      {confetti.map((p) => (
        <motion.i
          key={p.id}
          className="confetti"
          style={{ left: p.left }}
          initial={{ y: "-10vh", opacity: 0, rotate: 0 }}
          animate={{
            y: "110vh",
            opacity: [0, 1, 1, 0],
            rotate: p.rotate + 360,
          }}
          transition={{
            duration: 4 + (p.id % 5),
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <motion.span
          key={i}
          className="float-heart"
          style={{ left: `${(i * 19) % 95}%` }}
          initial={{ y: 40, opacity: 0 }}
          animate={{
            y: -150,
            opacity: [0, 0.8, 0],
            x: [0, i % 2 ? 24 : -24, 0],
          }}
          transition={{
            duration: 3 + (i % 4),
            delay: i * 0.25,
            repeat: Infinity,
          }}
        >
          <Heart fill="currentColor" size={16 + (i % 3) * 5} />
        </motion.span>
      ))}
      <motion.div
        className="celebration-content"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 130, damping: 14 }}
      >
        <Sparkles className="celebrate-sparkle" size={30} />
        <p className="eyebrow">THE BEST YES</p>
        <h2>{data.confirmationTitle}</h2>
        <h3>It's a date!</h3>
        <p>{data.confirmationMessage}</p>
        <div className="celebrate-heart">
          <Heart fill="currentColor" size={34} />
        </div>
      </motion.div>
    </div>
  );
}
