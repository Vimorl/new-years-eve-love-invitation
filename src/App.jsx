import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Heart } from "lucide-react";
import invitationData from "./data/invitationData";
import MusicPlayer from "./components/MusicPlayer";
import Celebration from "./components/Celebration";
import OpeningSection from "./sections/OpeningSection";
import LoveLetterSection from "./sections/LoveLetterSection";
import MemoriesSection from "./sections/MemoriesSection";
import InvitationSection from "./sections/InvitationSection";
import FinalSection from "./sections/FinalSection";
import "./styles/global.css";
import "./styles/animations.css";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [startMusic, setStartMusic] = useState(null);
  const reveal = () => {
    setOpened(true);
    window.setTimeout(
      () =>
        document
          .getElementById("love-letter")
          ?.scrollIntoView({ behavior: "smooth" }),
      180,
    );
  };
  const more = () => {
    setShowMore(true);
    document
      .getElementById("official-invitation")
      ?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <main>
      <MusicPlayer
        startSignal={opened}
        onStartReady={(fn) => setStartMusic(() => fn)}
      />
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="opening"
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.7 }}
          >
            <OpeningSection
              data={invitationData}
              onOpen={reveal}
              onMusicStart={() => startMusic?.()}
            />
          </motion.div>
        ) : accepted ? (
          <motion.div
            key="celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Celebration data={invitationData} />
          </motion.div>
        ) : (
          <motion.div
            key="story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="story-top">
              <span>
                <Heart size={13} fill="currentColor" /> MADE FOR YOU
              </span>
              <span>DECEMBER 31, 2026</span>
            </div>
            <div id="love-letter">
              <LoveLetterSection data={invitationData} />
            </div>
            <MemoriesSection data={invitationData} />
            <section className="more-memories scene">
              <div className="more-stars">✦　·　✧　·　✦</div>
              <p className="more-quote">“{invitationData.memoriesHeadline}”</p>
              <span>AND OUR STORY IS STILL BEING WRITTEN</span>
            </section>
            <div id="official-invitation">
              <InvitationSection data={invitationData} />
            </div>
            <FinalSection
              data={invitationData}
              onYes={() => setAccepted(true)}
              onMore={more}
            />
            <footer>
              MADE WITH LOVE · {invitationData.myName}{" "}
              <Heart size={12} fill="currentColor" />
            </footer>
            <button
              className="back-top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
            >
              <ArrowUp size={17} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
