import { useState } from "react";
import Section from "./Section.jsx";
import SectionHeading from "./SectionHeading.jsx";
import ReasonCard from "./ReasonCard.jsx";
import { reasons, secretMessage } from "../data/reasons.js";
import "../styles/reasons.css";

export default function Reasons() {
  const [found, setFound] = useState([]);

  const handleReveal = (id) => {
    setFound((current) => (current.includes(id) ? current : [...current, id]));
  };

  const allFound = found.length === reasons.length;

  return (
    <Section id="reasons">
      <SectionHeading
        eyebrow="From My Heart"
        title="Reasons I Love You"
        subtitle="Open each one. There is something waiting at the end."
      />

      <ul className="reasons-grid">
        {reasons.map((reason) => (
          <ReasonCard key={reason.id} reason={reason} onReveal={handleReveal} />
        ))}
      </ul>

      <div className="reasons-footer" aria-live="polite">
        {allFound ? (
          <p className="glass-card secret-message">{secretMessage}</p>
        ) : (
          <p className="reasons-count">
            ♥ {found.length} of {reasons.length} found
          </p>
        )}
      </div>
    </Section>
  );
}
