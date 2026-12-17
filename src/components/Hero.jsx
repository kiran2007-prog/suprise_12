import FloatingHearts from "./FloatingHearts.jsx";
import { config } from "../data/config.js";
import "../styles/hero.css";

export default function Hero() {
  const scrollToStory = () => {
    document.getElementById("journey")?.scrollIntoView();
  };

  return (
    <section id="home" className="hero">
      <div className="aurora aurora-one" aria-hidden="true" />
      <div className="aurora aurora-two" aria-hidden="true" />
      <FloatingHearts />

      <div className="hero-content">
        <p className="eyebrow hero-item">{config.anniversaryDate}</p>
        <h1 className="hero-title hero-item">12 Months</h1>
        <p className="hero-subtitle hero-item">
          A year of little moments that became my favourite story
        </p>
        <p className="hero-names hero-item">
          {config.yourName}
          <span className="hero-heart" aria-label="and">♥</span>
          {config.herName}
        </p>
        <button type="button" className="hero-button hero-item" onClick={scrollToStory}>
          Our Story ❤️
        </button>
      </div>

      <span className="scroll-line" aria-hidden="true" />
    </section>
  );
}
