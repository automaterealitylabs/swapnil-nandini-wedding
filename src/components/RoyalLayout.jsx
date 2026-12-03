import { CornerFiligree, MughalArchFrame } from './Ornaments';

/**
 * Mobile-first royal layout shell with velvet backdrop, antique gold framing,
 * and strict horizontal-overflow protection.
 */
export function RoyalLayout({ children }) {
  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden royal-velvet-bg text-[#F5EBDD]">
      {/* Ambient warm sunset & teal radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(233,212,165,0.08),transparent_60%)]"
      />

      <main className="relative z-10 mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center px-4 py-8 sm:max-w-xl sm:px-6 sm:py-12 lg:max-w-3xl">
        <div className="relative w-full rounded-2xl border border-[#C6A15B]/30 bg-[#3B101B]/45 px-5 py-12 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-sm sm:px-10 sm:py-16">
          <MughalArchFrame />

          <CornerFiligree position="top-left" className="absolute left-2 top-2" />
          <CornerFiligree position="top-right" className="absolute right-2 top-2" />
          <CornerFiligree position="bottom-left" className="absolute bottom-2 left-2" />
          <CornerFiligree position="bottom-right" className="absolute bottom-2 right-2" />

          <div className="relative z-10">{children}</div>
        </div>
      </main>
    </div>
  );
}
