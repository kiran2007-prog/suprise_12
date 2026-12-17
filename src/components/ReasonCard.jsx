import { useState } from "react";

const burst = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  x: Math.round(Math.cos((i / 8) * Math.PI * 2) * 90),
  y: Math.round(Math.sin((i / 8) * Math.PI * 2) * 90),
}));

export default function ReasonCard({ reason, onReveal }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleClick = () => {
    if (!isFlipped) {
      setBurstKey((key) => key + 1);
      onReveal(reason.id);
    }
    setIsFlipped(!isFlipped);
  };

  return (
    <li className="reason-item">
      <button
        type="button"
        className={`reason-card ${isFlipped ? "is-flipped" : ""}`}
        onClick={handleClick}
        aria-pressed={isFlipped}
      >
        <span className="reason-face reason-front" aria-hidden={isFlipped}>
          <span className="reason-icon">{reason.icon}</span>
          <span className="reason-title">{reason.title}</span>
          <span className="reason-hint">tap to reveal</span>
        </span>
        <span className="reason-face reason-back" aria-hidden={!isFlipped}>
          {reason.message}
        </span>
      </button>

      {burstKey > 0 && (
        <span key={burstKey} className="heart-burst" aria-hidden="true">
          {burst.map((heart) => (
            <span
              key={heart.id}
              style={{ "--x": `${heart.x}px`, "--y": `${heart.y}px` }}
            >
              ♥
            </span>
          ))}
        </span>
      )}
    </li>
  );
}
