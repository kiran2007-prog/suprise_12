const particles = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  isHeart: i % 3 === 0,
  left: (i * 37) % 100,
  size: 10 + ((i * 7) % 12),
  duration: 12 + ((i * 5) % 10),
  delay: -((i * 3) % 20),
}));

export default function FloatingHearts() {
  return (
    <div className="particles" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className={p.isHeart ? "particle particle-heart" : "particle particle-dot"}
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.isHeart ? "♥" : ""}
        </span>
      ))}
    </div>
  );
}
