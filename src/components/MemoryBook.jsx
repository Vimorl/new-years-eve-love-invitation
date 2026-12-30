import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ZoomIn, X } from "lucide-react";

function MemoryPhoto({ memory, index, onZoom }) {
  return <div className="polaroid">
    <div className="photo-frame" onClick={() => onZoom(memory)} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && onZoom(memory)}>
      <img src={memory.image} alt={memory.caption} onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement.classList.add("photo-placeholder"); }} />
      <span className="placeholder-copy">Your photo<br/>goes here</span>
      <span className="zoom-hint"><ZoomIn size={15}/></span>
    </div>
    <div className="photo-caption">{memory.caption}</div>
    <div className="photo-date">{memory.date || `Memory ${String(index + 1).padStart(2, "0")}`}</div>
  </div>;
}

export default function MemoryBook({ memories }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(null);
  const [direction, setDirection] = useState(1);
  const current = memories[index];
  const move = (step) => { setDirection(step); setIndex(i => (i + step + memories.length) % memories.length); };
  if (!memories?.length) return <p>Add memories in invitationData.js to fill this book.</p>;
  return <div className="memory-book-shell">
    <div className="book-topline"><span>THE LITTLE THINGS</span><span>{String(index + 1).padStart(2,"0")} / {String(memories.length).padStart(2,"0")}</span></div>
    <div className="book-stage">
      <div className="book-spine" />
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div key={index} className="book-page" custom={direction}
          initial={{ rotateY: direction > 0 ? 32 : -32, opacity: 0, x: direction > 0 ? 45 : -45 }}
          animate={{ rotateY: 0, opacity: 1, x: 0 }}
          exit={{ rotateY: direction > 0 ? -28 : 28, opacity: 0, x: direction > 0 ? -35 : 35 }}
          transition={{ duration: .48, ease: [0.22, 1, 0.36, 1] }}>
          <MemoryPhoto memory={current} index={index} onZoom={setZoomed}/>
        </motion.div>
      </AnimatePresence>
    </div>
    <div className="book-controls">
      <button className="round-button" onClick={() => move(-1)} aria-label="Previous memory"><ChevronLeft/></button>
      <div className="book-dots">{memories.map((m,i)=><button key={m.image + i} className={i===index ? "active" : ""} onClick={()=>{setDirection(i>index?1:-1);setIndex(i)}} aria-label={`Go to memory ${i+1}`}/>)}</div>
      <button className="round-button" onClick={() => move(1)} aria-label="Next memory"><ChevronRight/></button>
    </div>
    <AnimatePresence>{zoomed && <motion.div className="zoom-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setZoomed(null)}>
      <button className="zoom-close" aria-label="Close image" onClick={()=>setZoomed(null)}><X/></button>
      <motion.img src={zoomed.image} alt={zoomed.caption} initial={{scale:.85}} animate={{scale:1}} onClick={e=>e.stopPropagation()}/>
      <p>{zoomed.caption}</p>
    </motion.div>}</AnimatePresence>
  </div>;
}
