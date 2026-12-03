import { motion } from 'framer-motion';

/**
 * Royal entrance CTA button.
 * Supports a compact golden seal on mobile (centered on the palace doors)
 * or a full royal pill button on desktop.
 */
export function RoyalEntranceButton({
  onClick,
  disabled = false,
  primaryText = 'OPEN THE ROYAL GATE',
  marathiText = 'शुभविवाह सोहळ्यात प्रवेश करा',
  compact = false,
}) {
  if (compact) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        disabled={disabled}
        whileHover={disabled ? undefined : { scale: 1.05 }}
        whileTap={disabled ? undefined : { scale: 0.96 }}
        aria-label={`${primaryText} — ${marathiText}`}
        className="group relative flex flex-col items-center gap-1.5 cursor-pointer focus-visible:outline-none disabled:cursor-default disabled:opacity-60"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F5EBDD]/80 bg-gradient-to-br from-[#F3DFB2] via-[#C6A15B] to-[#8C682B] shadow-[0_0_24px_rgba(233,212,165,0.65),inset_0_1px_2px_rgba(255,255,255,0.6)] transition-transform duration-300 group-hover:shadow-[0_0_34px_rgba(245,235,221,0.85)] group-focus-visible:ring-2 group-focus-visible:ring-[#F5EBDD]">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5 text-[#261209]"
          >
            <path
              d="M12 3v18M5 12h14M12 3l3 3M12 3L9 6"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span
          className="whitespace-nowrap rounded-full border border-[#C6A15B]/55 bg-[#160D0E]/80 px-3 py-1 text-[9.5px] min-[360px]:text-[10px] font-bold uppercase tracking-[0.14em] min-[360px]:tracking-[0.2em] text-[#E9D4A5] backdrop-blur-sm shadow-lg"
          style={{ fontFamily: 'var(--font-royal)' }}
        >
          {primaryText}
        </span>
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      className="group relative inline-flex min-h-[54px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-full border border-[#C6A15B]/85 bg-gradient-to-b from-[#3B101B]/92 via-[#280A12]/94 to-[#160D0E]/96 px-7 py-2.5 text-center shadow-[0_8px_30px_rgba(0,0,0,0.75),0_0_24px_rgba(198,161,91,0.28)] backdrop-blur-sm transition-all duration-300 hover:border-[#E9D4A5] hover:shadow-[0_8px_34px_rgba(0,0,0,0.8),0_0_36px_rgba(233,212,165,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#160D0E] disabled:cursor-default disabled:opacity-65"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#E9D4A5]/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span
        className="relative z-10 text-xs sm:text-sm font-bold tracking-[0.2em] text-[#E9D4A5]"
        style={{ fontFamily: 'var(--font-royal)' }}
      >
        {primaryText}
      </span>
      <span
        className="relative z-10 mt-0.5 text-xs text-[#F5EBDD]/85"
        style={{ fontFamily: 'var(--font-marathi-body)' }}
        lang="mr"
      >
        {marathiText}
      </span>
    </motion.button>
  );
}
