/**
 * Lightweight animated grid background — pure CSS, GPU-accelerated.
 * No canvas, no requestAnimationFrame, no per-frame calculations.
 */
export default function AnimatedGridBg() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Static grid pattern via CSS */}
      <div className="absolute inset-0 grid-bg opacity-[0.04]" />

      {/* Slow-moving glow orb 1 — diagonal sweep */}
      <div className="absolute w-[600px] h-[600px] rounded-full glow-orb-1" />

      {/* Slow-moving glow orb 2 — opposite direction */}
      <div className="absolute w-[500px] h-[500px] rounded-full glow-orb-2" />
    </div>
  );
}
