import { useEffect, useRef, useState } from "react";
import Section from "./Section.jsx";
import Celebration from "./Celebration.jsx";
import { config } from "../data/config.js";
import "../styles/surprise.css";

export default function FinalSurprise() {
  const [isRevealed, setIsRevealed] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    if (isRevealed) titleRef.current?.focus({ preventScroll: true });
  }, [isRevealed]);

  return (
    <Section id="surprise" className="section-full surprise">
      <div className="surprise-content">
        {isRevealed ? (
          <>
            <Celebration />
            <div className="surprise-reveal">
              <span className="surprise-heart" aria-hidden="true">♥</span>
              <h2 ref={titleRef} tabIndex={-1}>
                Happy 12 Months ❤️
              </h2>
              <p className="surprise-message">
                Thank you for every laugh, every hug, and every ordinary day you
                made extraordinary. Here is to the next chapter, and all the ones
                after it.
              </p>
              <p className="surprise-names">
                {config.herName}, I love you.
                <br />
                <span>Always, {config.yourName}</span>
              </p>
              <button
                type="button"
                className="surprise-button"
                onClick={() => {
                  setIsRevealed(false);
                  document.getElementById("home")?.scrollIntoView();
                }}
              >
                Relive our story
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="surprise-teaser">One last thing...</h2>
            <button
              type="button"
              className="surprise-button"
              onClick={() => setIsRevealed(true)}
            >
              Open your surprise
            </button>
          </>
        )}
      </div>
    </Section>
  );
}
