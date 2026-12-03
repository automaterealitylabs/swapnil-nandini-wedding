/**
 * Accessible EN | मराठी language switch in antique gold and deep maroon.
 */
export function LanguageToggle({ language, onChange }) {
  return (
    <div
      role="group"
      aria-label="Language switch"
      className="inline-flex items-center rounded-full border border-[#C6A15B]/75 bg-[#160D0E]/82 p-0.5 shadow-[0_6px_22px_rgba(0,0,0,0.55)] backdrop-blur-md"
    >
      {[
        { code: 'en', label: 'EN', langAttr: 'en' },
        { code: 'mr', label: 'मराठी', langAttr: 'mr' },
      ].map((option) => {
        const isActive = language === option.code;
        return (
          <button
            key={option.code}
            type="button"
            lang={option.langAttr}
            aria-pressed={isActive}
            onClick={() => onChange(option.code)}
            className={`min-h-[34px] min-w-[48px] cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5] ${
              isActive
                ? 'bg-gradient-to-b from-[#F3DFB2] via-[#E9D4A5] to-[#C6A15B] text-[#220710] font-bold shadow-[0_2px_10px_rgba(233,212,165,0.35)]'
                : 'text-[#E9D4A5]/85 hover:text-[#FFF8EA]'
            }`}
            style={{
              fontFamily:
                option.code === 'mr'
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-royal)',
            }}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
