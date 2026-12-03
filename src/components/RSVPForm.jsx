import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ROYAL_EASE } from '../animations/royalMotion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { submitRsvpResponse } from '../services/rsvpService';
import { CornerFiligree, GoldDivider } from './Ornaments';

const INITIAL_FORM = {
  guestName: '',
  attendance: '',
  guestCount: 1,
  events: ['vivah'],
  blessing: '',
  consentToDisplay: false,
};

/**
 * Interactive bilingual Royal RSVP form with validation,
 * duplicate-submit guard, and localStorage persistence via rsvpService.
 */
export function RSVPForm({ copy, isMarathi, onSubmitted }) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const isAccepting = form.attendance === 'accept';
  const isDecliningWithBlessing =
    form.attendance === 'decline' && form.blessing.trim().length > 0;

  const validate = () => {
    const nextErrors = {};
    if (!form.guestName.trim()) {
      nextErrors.guestName = copy.errors.nameRequired;
    }
    if (form.attendance !== 'accept' && form.attendance !== 'decline') {
      nextErrors.attendance = copy.errors.attendanceRequired;
    }
    if (isAccepting) {
      const count = Number(form.guestCount);
      if (!Number.isInteger(count) || count < 1 || count > 20) {
        nextErrors.guestCount = copy.errors.guestsInvalid;
      }
      if (form.events.length === 0) {
        nextErrors.events = copy.errors.eventsRequired;
      }
    }
    return nextErrors;
  };

  const handleToggleEvent = (eventId) => {
    setForm((prev) => {
      const exists = prev.events.includes(eventId);
      const nextEvents = exists
        ? prev.events.filter((id) => id !== eventId)
        : [...prev.events, eventId];
      return { ...prev, events: nextEvents };
    });
    setErrors((prev) => ({ ...prev, events: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setShowSuccess(false);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    const saved = submitRsvpResponse({
      guestName: form.guestName,
      attendance: form.attendance,
      guestCount: isAccepting ? form.guestCount : 0,
      events: isAccepting ? form.events : [],
      blessing: form.blessing,
      consentToDisplay: isAccepting ? true : form.consentToDisplay,
    });

    onSubmitted?.(saved);
    setForm(INITIAL_FORM);
    setIsSubmitting(false);
    setShowSuccess(true);
  };

  const labelFont = {
    fontFamily: isMarathi ? 'var(--font-marathi-body)' : 'var(--font-royal)',
  };

  return (
    <div className="relative mx-auto w-full max-w-xl rounded-2xl border border-[#C6A15B]/60 bg-gradient-to-b from-[#3B101B]/90 via-[#280A13]/92 to-[#1A060B]/96 px-7 pt-9 pb-7 sm:px-10 sm:py-9 text-left shadow-[0_20px_55px_rgba(0,0,0,0.6)] backdrop-blur-sm">
      <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 h-4 w-4 sm:h-5 sm:w-5 opacity-75" />
      <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 h-4 w-4 sm:h-5 sm:w-5 opacity-75" />
      <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 h-4 w-4 sm:h-5 sm:w-5 opacity-75" />
      <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 h-4 w-4 sm:h-5 sm:w-5 opacity-75" />

      <AnimatePresence mode="wait">
        {showSuccess && (
          <motion.div
            key="rsvp-success"
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.45, ease: ROYAL_EASE }}
            className="mb-6 rounded-xl border border-[#C6A15B]/75 bg-[#164E4A]/55 px-5 py-4 text-center"
          >
            <p
              lang={isMarathi ? 'mr' : 'en'}
              className="text-base sm:text-lg font-bold text-[#E9D4A5]"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-display)'
                  : 'var(--font-royal)',
              }}
            >
              {copy.successTitle}
            </p>
            <p
              lang={isMarathi ? 'mr' : 'en'}
              className="mt-1 text-xs sm:text-sm text-[#F5EBDD]/90"
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-body)'
                  : 'var(--font-serif-elegant)',
              }}
            >
              {copy.successMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-5">
        {/* Guest Name */}
        <div>
          <label
            htmlFor="rsvp-guest-name"
            lang={isMarathi ? 'mr' : 'en'}
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#E9D4A5]"
            style={labelFont}
          >
            {copy.nameLabel} <span aria-hidden="true">*</span>
          </label>
          <input
            id="rsvp-guest-name"
            type="text"
            required
            value={form.guestName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, guestName: e.target.value }));
              setErrors((prev) => ({ ...prev, guestName: undefined }));
              setShowSuccess(false);
            }}
            placeholder={copy.namePlaceholder}
            className="mt-2 w-full rounded-lg border border-[#C6A15B]/45 bg-[#160D0E]/75 px-4 py-2.5 text-sm sm:text-base text-[#F5EBDD] placeholder:text-[#F5EBDD]/40 focus:border-[#E9D4A5] focus:outline-none focus:ring-1 focus:ring-[#E9D4A5]"
          />
          {errors.guestName && (
            <p role="alert" className="mt-1.5 text-xs text-[#F6B88E]">
              {errors.guestName}
            </p>
          )}
        </div>

        {/* Attendance Confirmation */}
        <fieldset>
          <legend
            lang={isMarathi ? 'mr' : 'en'}
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#E9D4A5]"
            style={labelFont}
          >
            {copy.attendanceLabel} <span aria-hidden="true">*</span>
          </legend>
          <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { value: 'accept', label: copy.acceptLabel },
              { value: 'decline', label: copy.declineLabel },
            ].map((opt) => {
              const selected = form.attendance === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setForm((prev) => ({ ...prev, attendance: opt.value }));
                    setErrors((prev) => ({ ...prev, attendance: undefined }));
                    setShowSuccess(false);
                  }}
                  className={`min-h-[46px] cursor-pointer rounded-lg border px-4 py-2.5 text-xs sm:text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5] ${
                    selected
                      ? 'border-[#E9D4A5] bg-[#164E4A]/70 text-[#F5EBDD] shadow-[0_0_16px_rgba(233,212,165,0.22)]'
                      : 'border-[#C6A15B]/40 bg-[#160D0E]/60 text-[#F5EBDD]/80 hover:border-[#C6A15B]/75'
                  }`}
                  style={{
                    fontFamily: isMarathi
                      ? 'var(--font-marathi-body)'
                      : 'var(--font-serif-elegant)',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {errors.attendance && (
            <p role="alert" className="mt-1.5 text-xs text-[#F6B88E]">
              {errors.attendance}
            </p>
          )}
        </fieldset>

        {/* Conditional Fields for Accepting Guests */}
        {isAccepting && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-5"
          >
            {/* Number of Guests (1..20) */}
            <div>
              <label
                htmlFor="rsvp-guest-count"
                lang={isMarathi ? 'mr' : 'en'}
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#E9D4A5]"
                style={labelFont}
              >
                {copy.guestsLabel}
              </label>
              <input
                id="rsvp-guest-count"
                type="number"
                min={1}
                max={20}
                value={form.guestCount}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, guestCount: e.target.value }));
                  setErrors((prev) => ({ ...prev, guestCount: undefined }));
                }}
                className="mt-2 w-32 rounded-lg border border-[#C6A15B]/45 bg-[#160D0E]/75 px-4 py-2 text-sm sm:text-base text-[#F5EBDD] focus:border-[#E9D4A5] focus:outline-none focus:ring-1 focus:ring-[#E9D4A5]"
              />
              {errors.guestCount && (
                <p role="alert" className="mt-1.5 text-xs text-[#F6B88E]">
                  {errors.guestCount}
                </p>
              )}
            </div>

            {/* Events Attending */}
            <fieldset>
              <legend
                lang={isMarathi ? 'mr' : 'en'}
                className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#E9D4A5]"
                style={labelFont}
              >
                {copy.eventsLabel} <span aria-hidden="true">*</span>
              </legend>
              <div className="mt-2 space-y-2.5">
                {copy.eventsOptions.map((ev) => {
                  const checked = form.events.includes(ev.id);
                  return (
                    <label
                      key={ev.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-2.5 text-xs sm:text-sm transition-colors ${
                        checked
                          ? 'border-[#C6A15B]/80 bg-[#164E4A]/40 text-[#F5EBDD]'
                          : 'border-[#C6A15B]/35 bg-[#160D0E]/55 text-[#F5EBDD]/80 hover:border-[#C6A15B]/65'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleToggleEvent(ev.id)}
                        className="h-4 w-4 accent-[#C6A15B]"
                      />
                      <span
                        lang={isMarathi ? 'mr' : 'en'}
                        style={{
                          fontFamily: isMarathi
                            ? 'var(--font-marathi-body)'
                            : 'var(--font-serif-elegant)',
                        }}
                      >
                        {ev.label}
                      </span>
                    </label>
                  );
                })}
              </div>
              {errors.events && (
                <p role="alert" className="mt-1.5 text-xs text-[#F6B88E]">
                  {errors.events}
                </p>
              )}
            </fieldset>
          </motion.div>
        )}

        {/* Optional Blessing Message */}
        <div>
          <label
            htmlFor="rsvp-blessing"
            lang={isMarathi ? 'mr' : 'en'}
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#E9D4A5]"
            style={labelFont}
          >
            {copy.blessingLabel}
          </label>
          <textarea
            id="rsvp-blessing"
            rows={3}
            maxLength={320}
            value={form.blessing}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, blessing: e.target.value }))
            }
            placeholder={copy.blessingPlaceholder}
            className="mt-2 w-full rounded-lg border border-[#C6A15B]/45 bg-[#160D0E]/75 px-4 py-2.5 text-sm sm:text-base text-[#F5EBDD] placeholder:text-[#F5EBDD]/40 focus:border-[#E9D4A5] focus:outline-none focus:ring-1 focus:ring-[#E9D4A5]"
          />
        </div>

        {/* Explicit Consent Checkbox when Declining with a Blessing */}
        {isDecliningWithBlessing && (
          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-[#C6A15B]/35 bg-[#160D0E]/55 px-4 py-2.5 text-xs sm:text-sm text-[#F5EBDD]/90">
            <input
              type="checkbox"
              checked={form.consentToDisplay}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  consentToDisplay: e.target.checked,
                }))
              }
              className="h-4 w-4 accent-[#C6A15B]"
            />
            <span lang={isMarathi ? 'mr' : 'en'}>{copy.consentLabel}</span>
          </label>
        )}

        <GoldDivider className="my-2 max-w-[140px]" />

        {/* Submit Button */}
        <div className="flex justify-center pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[50px] w-full sm:w-auto cursor-pointer items-center justify-center rounded-full border border-[#C6A15B]/85 bg-gradient-to-b from-[#4E1524] via-[#3B101B] to-[#260911] px-8 py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#E9D4A5] shadow-[0_8px_28px_rgba(0,0,0,0.55)] transition-all duration-300 hover:border-[#E9D4A5] hover:shadow-[0_8px_32px_rgba(233,212,165,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9D4A5] disabled:cursor-not-allowed disabled:opacity-60"
            style={labelFont}
          >
            {isSubmitting ? copy.submittingLabel : copy.submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
}
