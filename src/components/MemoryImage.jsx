export default function MemoryImage({ memory }) {
  if (memory.image) {
    return (
      <img
        className="memory-image"
        src={memory.image}
        alt={memory.caption}
        loading="lazy"
      />
    );
  }

  return (
    <span className="memory-image photo-placeholder">{memory.placeholder}</span>
  );
}
