import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Envelope({ onOpen, onMusicStart }) {
  const [opening, setOpening] = useState(false);
  function openEnvelope() {
    if (opening) return;
    onMusicStart?.(); // Called directly inside the tap/click gesture for browser audio permission.
    setOpening(true);
    window.setTimeout(onOpen, 850);
  }
  return <div className="envelope-wrap">
    <motion.div className="envelope" initial={{ y: 24, rotate: -2, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} transition={{ duration: .9, ease: "easeOut" }}>
      <div className="envelope-back" />
      <motion.div className="letter-peek" animate={opening ? { y: -125, opacity: 0, rotate: -4 } : { y: [0, -8, 0] }} transition={opening ? { duration: .75 } : { repeat: Infinity, duration: 3, ease: "easeInOut" }}>
        <span>For you, with love</span><Heart size={17} fill="currentColor" />
      </motion.div>
      <div className="envelope-front" />
      <motion.div className="envelope-flap" animate={opening ? { rotateX: -165, opacity: .3 } : { rotateX: 0 }} transition={{ duration: .65, ease: "easeInOut" }} />
      <motion.div className="wax-seal" animate={opening ? { scale: .7, opacity: 0 } : { scale: 1, opacity: 1 }} transition={{ duration: .3 }}>
        <Heart size={22} fill="currentColor" />
      </motion.div>
    </motion.div>
    <motion.button className="primary-button" onClick={openEnvelope} disabled={opening} whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: .97 }}>
      {opening ? "Opening with love..." : "Open Your Surprise"} <span>↗</span>
    </motion.button>
  </div>;
}
