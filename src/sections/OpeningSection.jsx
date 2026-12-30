import React from "react";
import { motion } from "framer-motion";
import Envelope from "../components/Envelope";
export default function OpeningSection({ data, onOpen, onMusicStart }) {
  return (
    <section className="scene opening-scene">
      <div className="ambient-glow" />
      <motion.div
        className="opening-copy"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <p className="eyebrow">{data.openingEyebrow}</p>
        <h1>
          {data.openingTitle}
          <span> ❤️</span>
        </h1>
        <p className="opening-sub">I made something just for you.</p>
      </motion.div>
      <Envelope onOpen={onOpen} onMusicStart={onMusicStart} />
      <div className="opening-foot">A SMALL SURPRISE · MADE WITH LOVE</div>
    </section>
  );
}
