const symbols = ["♥", "✦", "♥", "•"];
const colors = ["#e8718d", "#f6c1cc", "#e6c08f", "#ffffff"];

const pieces = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  symbol: symbols[i % symbols.length],
  color: colors[(i * 3) % colors.length],
  left: (i * 53) % 100,
  size: 12 + ((i * 7) % 18),
  delay: ((i * 11) % 30) / 10,
  duration: 4 + ((i * 5) % 30) / 10,
  drift: ((i * 29) % 160) - 80,
}));

export default function Celebration() {
  return (
    <div className="celebration" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          style={{
            left: `${piece.left}%`,
            color: piece.color,
            fontSize: `${piece.size}px`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            "--drift": `${piece.drift}px`,
          }}
        >
          {piece.symbol}
        </span>
      ))}
    </div>
  );
}
