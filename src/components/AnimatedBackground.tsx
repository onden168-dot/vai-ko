/** Moving aurora, a faint grid and rising sparks behind every page. Pure CSS. */
const SPARKS = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 2 + (i % 3),
  duration: 14 + ((i * 7) % 12),
  delay: -((i * 3.7) % 20),
}));

export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="aurora-a absolute -top-1/3 -left-1/4 h-[70vh] w-[70vw] rounded-full blur-[120px]" style={{ background: "var(--glow-a)" }} />
      <div className="aurora-b absolute top-1/4 -right-1/4 h-[60vh] w-[60vw] rounded-full blur-[130px]" style={{ background: "var(--glow-b)" }} />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "linear-gradient(rgb(255 255 255 / 0.5) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.5) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%)",
        }}
      />
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="particle absolute bottom-[-10px] rounded-full"
          style={{
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            background: i % 2 ? "var(--brand-to)" : "#fde68a",
            boxShadow: "0 0 8px currentColor",
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
