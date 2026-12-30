import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
export default function LoveLetterSection({ data }) {
  return (
    <section className="scene letter-scene section-pad">
      <div className="section-kicker">A NOTE FROM MY HEART</div>
      <motion.div
        className="letter-paper"
        initial={{ opacity: 0, y: 35, rotate: -1 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="letter-stamp">
          <Heart fill="currentColor" size={18} />
        </div>
        <p className="letter-to">To {data.girlfriendName},</p>
        {data.loveLetter.map((paragraph, i) => (
          <p key={i} className="letter-paragraph">
            {paragraph}
          </p>
        ))}
        <p className="letter-signature">
          Always, <em>{data.myName}</em> <span>♡</span>
        </p>
      </motion.div>
    </section>
  );
}
