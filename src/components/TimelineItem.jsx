import useReveal from "../hooks/useReveal.js";

export default function TimelineItem({ month, isOpen, onToggle }) {
  const [ref, isVisible] = useReveal();
  const panelId = `month-panel-${month.number}`;

  return (
    <li
      ref={ref}
      className={`timeline-item reveal ${isVisible ? "is-visible" : ""} ${isOpen ? "is-open" : ""}`}
    >
      <span className="timeline-marker" aria-hidden="true">
        {isOpen ? "♥" : month.number}
      </span>

      <article className="timeline-card">
        <h3>
          <button
            type="button"
            className="timeline-toggle"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={panelId}
          >
            <span className="timeline-month">Month {month.number}</span>
            <span className="timeline-title">{month.title}</span>
            <span className="timeline-plus" aria-hidden="true">+</span>
          </button>
        </h3>

        <div id={panelId} className="timeline-panel">
          <div className="timeline-panel-inner">
            <p>{month.description}</p>
            {month.photo ? (
              <img
                className="timeline-photo"
                src={month.photo}
                alt={`Memory from month ${month.number}`}
                loading="lazy"
              />
            ) : (
              <div className="timeline-photo photo-placeholder">{month.placeholder}</div>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}
