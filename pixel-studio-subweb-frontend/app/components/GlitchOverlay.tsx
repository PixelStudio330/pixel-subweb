"use client";

export default function GlitchOverlay({ isActive }: { isActive: boolean }) {
  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {/* Retro TV Scanlines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_4px,3px_100%] animate-vhs" />
      
      {/* Subtle CRT Flicker */}
      <div className="absolute inset-0 bg-white/5 opacity-[0.02] animate-pulse pointer-events-none" />

      {/* VHS Tracking Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.1)] animate-tracking" />
      
      <style jsx global>{`
        @keyframes vhs {
          0% { background-position: 0 0; }
          100% { background-position: 0 100%; }
        }
        @keyframes tracking {
          0% { transform: translateY(-100%); }
          12% { transform: translateY(100vh); }
          100% { transform: translateY(100vh); }
        }
        body {
          /* Adds that slightly fuzzy vintage color look without the shaking */
          filter: ${isActive ? 'contrast(1.1) brightness(1.05) saturate(1.2) sepia(0.05)' : 'none'};
          transition: filter 0.3s ease;
        }
      `}</style>
    </div>
  );
}