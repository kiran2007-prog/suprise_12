import { useState } from "react";
import Section from "./Section.jsx";
import SectionHeading from "./SectionHeading.jsx";
import TimelineItem from "./TimelineItem.jsx";
import { months } from "../data/months.js";
import "../styles/journey.css";

export default function Journey() {
  const [openMonth, setOpenMonth] = useState(1);

  return (
    <Section id="journey">
      <SectionHeading
        eyebrow="Our Journey"
        title="Twelve Chapters"
        subtitle="Tap a month to open the memory"
      />

      <ol className="timeline">
        {months.map((month) => (
          <TimelineItem
            key={month.number}
            month={month}
            isOpen={openMonth === month.number}
            onToggle={() =>
              setOpenMonth(openMonth === month.number ? null : month.number)
            }
          />
        ))}
      </ol>
    </Section>
  );
}
