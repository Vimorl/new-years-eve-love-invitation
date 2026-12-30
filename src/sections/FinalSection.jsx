import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
export default function FinalSection({ data, onYes, onMore }) {
  return (
    <section className="scene final-scene section-pad">
      <motion.div
        className="final-glow"
        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <div className="section-kicker">AND NOW, ONE LITTLE QUESTION</div>
      <p className="final-prelude">So, {data.nickname}...</p>
      <h2>{data.question}</h2>
      <div className="final-actions">
        <motion.button
          className="primary-button yes-button"
          onClick={onYes}
          whileHover={{ scale: 1.04, y: -3 }}
          whileTap={{ scale: 0.97 }}
        >
          YES, MY LOVE <Heart size={17} fill="currentColor" />
        </motion.button>
        <button className="text-button" onClick={onMore}>
          Tell me more 😊
        </button>
      </div>
      <p className="final-footnote">
        No matter what, you make my year brighter.
      </p>
    </section>
  );
}
