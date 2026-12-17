import { useState } from "react";
import Section from "./Section.jsx";
import SectionHeading from "./SectionHeading.jsx";
import MemoryImage from "./MemoryImage.jsx";
import Lightbox from "./Lightbox.jsx";
import { memories } from "../data/memories.js";
import "../styles/gallery.css";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const step = (direction) => {
    setActiveIndex(
      (current) => (current + direction + memories.length) % memories.length
    );
  };

  return (
    <>
      <Section id="gallery">
        <SectionHeading
          eyebrow="Our Memories"
          title="Frozen in Time"
          subtitle="Tap a picture to look a little closer"
        />

        <ul className="gallery-grid">
          {memories.map((memory, index) => (
            <li key={memory.id}>
              <button
                type="button"
                className="memory-card"
                onClick={() => setActiveIndex(index)}
              >
                <span className="memory-frame">
                  <MemoryImage memory={memory} />
                </span>
                <span className="memory-date">{memory.date}</span>
                <span className="memory-caption">{memory.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </Section>

      {activeIndex !== null && (
        <Lightbox
          memory={memories[activeIndex]}
          onClose={() => setActiveIndex(null)}
          onStep={step}
        />
      )}
    </>
  );
}
