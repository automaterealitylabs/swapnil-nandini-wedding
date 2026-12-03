import { motion } from 'framer-motion';

/**
 * Floating mute/unmute toggle for optional royal ambient soundscape.
 * Always starts muted (user-initiated audio only).
 */
export function AudioToggle({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isPlaying ? 'Stop wedding music' : 'Play wedding music'}
      aria-pressed={isPlaying}
      className="fixed bottom-4 left-4 z-50 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-[#C6A15B]/75 bg-gradient-to-b from-[#2C0B15]/92 to-[#160D0E]/95 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E9D4A5] shadow-[0_8px_26px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all hover:border-[#E9D4A5] hover:shadow-[0_0_20px_rgba(233,212,165,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5]"
      style={{ fontFamily: 'var(--font-royal)' }}
    >
      {isPlaying && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-[#E9D4A5] shadow-[0_0_6px_#E9D4A5]"
        />
      )}
      <span className="relative flex h-4 w-4 items-center justify-center">
        {isPlaying ? (
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
            <path
              d="M3 8.5H6.5L11 4.5V15.5L6.5 11.5H3V8.5Z"
              fill="currentColor"
            />
            <path
              d="M14 7.2C14.9 8.1 15.4 9.1 15.4 10C15.4 10.9 14.9 11.9 14 12.8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M16.2 5.2C17.6 6.6 18.3 8.3 18.3 10C18.3 11.7 17.6 13.4 16.2 14.8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4 opacity-75">
            <path
              d="M3 8.5H6.5L11 4.5V15.5L6.5 11.5H3V8.5Z"
              fill="currentColor"
            />
            <path
              d="M14 7.5L18 12.5M18 7.5L14 12.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>
      <span className="hidden sm:inline">{isPlaying ? 'Stop Music' : 'Play Music'}</span>
    </motion.button>
  );
}
