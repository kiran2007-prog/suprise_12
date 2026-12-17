import { useEffect, useRef, useState } from "react";
import Section from "./Section.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { config } from "../data/config.js";
import "../styles/message.css";

const paragraphs = config.message.trim().split(/\n\s*\n/);

export default function SpecialMessage() {
  const [isOpen, setIsOpen] = useState(false);
  const letterRef = useRef(null);

  useEffect(() => {
    if (isOpen) letterRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  return (
    <Section id="message">
      <SectionHeading
        eyebrow="A Letter For You"
        title="From Me to You"
        subtitle="Some things deserve to be read slowly"
      />

      <div className="letter-stage">
        {isOpen ? (
          <article ref={letterRef} tabIndex={-1} className="letter">
            <p className="letter-greeting">My dearest {config.herName},</p>
            {paragraphs.map((text, index) => (
              <p
                key={index}
                className="letter-text"
                style={{ animationDelay: `${0.6 + index * 0.5}s` }}
              >
                {text}
              </p>
            ))}
            <p
              className="letter-sign"
              style={{ animationDelay: `${0.8 + paragraphs.length * 0.5}s` }}
            >
              Forever yours,
              <br />
              {config.yourName}
            </p>
          </article>
        ) : (
          <button type="button" className="envelope" onClick={() => setIsOpen(true)}>
            <span className="envelope-flap" aria-hidden="true" />
            <span className="envelope-seal" aria-hidden="true">♥</span>
            <span className="envelope-label">Open your letter</span>
          </button>
        )}
      </div>
    </Section>
  );
}
