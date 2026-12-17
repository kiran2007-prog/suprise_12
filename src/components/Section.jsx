import useReveal from "../hooks/useReveal.js";

export default function Section({ id, className = "", children }) {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id={id}
      ref={ref}
      className={`section reveal ${isVisible ? "is-visible" : ""} ${className}`}
    >
      <div className="container">{children}</div>
    </section>
  );
}
