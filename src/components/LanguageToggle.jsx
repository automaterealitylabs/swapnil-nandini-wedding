/**
 * Accessible EN | मराठी language switch in antique gold and deep maroon.
 */
export function LanguageToggle({ language, onChange }) {
  return (
    <div
      role="group"
      aria-label="Language switch"
      className="inline-flex items-center rounded-full border border-[#C6A15B]/65 bg-[#160D0E]/75 p-1 shadow-[0_4px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm"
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
            className={`min-h-[36px] min-w-[54px] cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold tracking-wider transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5] ${
              isActive
                ? 'bg-gradient-to-b from-[#E9D4A5] to-[#C6A15B] text-[#260911] shadow-sm'
                : 'text-[#E9D4A5]/85 hover:text-[#F5EBDD]'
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
