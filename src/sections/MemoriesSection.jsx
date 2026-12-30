import React from "react";
import MemoryBook from "../components/MemoryBook";
export default function MemoriesSection({ data }) {
  return (
    <section className="scene memories-scene section-pad">
      <div className="section-kicker">CHAPTER ONE · US</div>
      <h2 className="section-title">
        A book of <em>little moments.</em>
      </h2>
      <p className="section-intro">
        Every picture holds a feeling I never want to forget.
      </p>
      <MemoryBook memories={data.memories} />
      <p className="memory-hint">
        Tap a photo to take a closer look · Swipe or use the arrows to turn
        pages
      </p>
    </section>
  );
}
