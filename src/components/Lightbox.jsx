import { useEffect, useRef } from "react";
import MemoryImage from "./MemoryImage.jsx";

export default function Lightbox({ memory, onClose, onStep }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft") onStep(-1);
    if (event.key === "ArrowRight") onStep(1);
  };

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={memory.caption}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close();
      }}
    >
      <figure key={memory.id} className="lightbox-content">
        <MemoryImage memory={memory} />
        <figcaption>
          <span className="memory-date">{memory.date}</span>
          <span className="memory-caption">{memory.caption}</span>
        </figcaption>
      </figure>

      <div className="lightbox-controls">
        <button type="button" onClick={() => onStep(-1)} aria-label="Previous memory">
          ‹
        </button>
        <button type="button" onClick={() => dialogRef.current.close()} aria-label="Close">
          ✕
        </button>
        <button type="button" onClick={() => onStep(1)} aria-label="Next memory">
          ›
        </button>
      </div>
    </dialog>
  );
}
