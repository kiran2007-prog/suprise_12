import ScrollProgress from "./components/ScrollProgress.jsx";
import Hero from "./components/Hero.jsx";
import Journey from "./components/Journey.jsx";
import Gallery from "./components/Gallery.jsx";
import Reasons from "./components/Reasons.jsx";
import SpecialMessage from "./components/SpecialMessage.jsx";
import FinalSurprise from "./components/FinalSurprise.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#journey">
        Skip to our story
      </a>
      <ScrollProgress />
      <main>
        <Hero />
        <Journey />
        <Gallery />
        <Reasons />
        <SpecialMessage />
        <FinalSurprise />
      </main>
    </>
  );
}
