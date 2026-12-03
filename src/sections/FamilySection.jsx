import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ROYAL_EASE,
  createSectionReveal,
  createStaggerContainer,
} from '../animations/royalMotion';
import { ChildrensScroll } from '../components/ChildrensScroll';
import { FamilyPlaque } from '../components/FamilyPlaque';
import { CornerFiligree, GoldDivider } from '../components/Ornaments';
import { SectionBackdrop } from '../components/SectionBackdrop';
import { INVITATION_META } from '../data/theme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Milestone 6: Royal Family Hosts, Swagatotsuk Welcomers, Children's Invitation,
 * Special Invitation from Agastya, and Special Note Ribbon.
 */
export function FamilySection({ language = 'en' }) {
  const hostsRef = useRef(null);
  const welcomersRef = useRef(null);
  const agastyaRef = useRef(null);
  const hostsInView = useInView(hostsRef, { once: true, amount: 0.2 });
  const welcomersInView = useInView(welcomersRef, { once: true, amount: 0.18 });
  const agastyaInView = useInView(agastyaRef, { once: true, amount: 0.22 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const { hosts, welcomers, children, agastya, note } = INVITATION_META.family;

  const hostContainerVariants = createStaggerContainer(prefersReducedMotion, 0.14, 0.32);
  const welcomerContainerVariants = createStaggerContainer(prefersReducedMotion, 0.12, 0.3);
  const plaqueVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: 18, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: prefersReducedMotion
        ? { duration: 0.2 }
        : { duration: 0.7, ease: ROYAL_EASE },
    },
  };

  return (
    <section
      id="family-section"
      aria-label={isMarathi ? hosts.headingMr : hosts.headingEn}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="images/backgrounds/bg-family.webp"
        scrimClassName="bg-[#160D0E]/42"
      />

      {/* Warm Golden Palace Lighting Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_50%_20%,rgba(233,212,165,0.12)_0%,transparent_58%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-14 sm:gap-16 text-center">
        {/* 1. FAMILY HOSTS */}
        <div ref={hostsRef} className="w-full">
          <motion.p
            initial={{ opacity: 0 }}
            animate={hostsInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, delay: 0.08, ease: ROYAL_EASE }}
            lang={isMarathi ? 'mr' : 'en'}
            className="text-[clamp(0.65rem,1.4vw,0.82rem)] font-semibold uppercase tracking-[0.28em] text-[#E9D4A5]/85"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            {isMarathi ? hosts.eyebrowMr : hosts.eyebrowEn}
          </motion.p>

          <div className="mt-2 overflow-hidden py-0.5">
            <motion.h2
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
              animate={hostsInView ? { opacity: 1, y: '0%' } : undefined}
              transition={{
                duration: prefersReducedMotion ? 0.25 : 0.8,
                delay: prefersReducedMotion ? 0 : 0.2,
                ease: ROYAL_EASE,
              }}
              lang={isMarathi ? 'mr' : 'en'}
              className={`${
                !prefersReducedMotion && hostsInView
                  ? 'royal-gold-sweep-text'
                  : 'royal-gold-gradient-text'
              } text-[clamp(1.45rem,3.8vw,2.4rem)] font-bold tracking-wide`}
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-display)'
                  : 'var(--font-royal)',
                animationDelay: prefersReducedMotion ? undefined : '0.42s',
              }}
            >
              {isMarathi ? hosts.headingMr : hosts.headingEn}
            </motion.h2>
          </div>

          {!isMarathi && (
            <motion.p
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={hostsInView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.36,
                ease: ROYAL_EASE,
              }}
              lang="mr"
              className="mt-1 text-lg sm:text-xl text-[#E9D4A5]/90"
              style={{ fontFamily: 'var(--font-marathi-display)' }}
            >
              {hosts.headingMr}
            </motion.p>
          )}

          <GoldDivider isInView={hostsInView} className="my-5 max-w-[180px]" />

          <motion.div
            variants={hostContainerVariants}
            initial="hidden"
            animate={hostsInView ? 'visible' : 'hidden'}
            className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {hosts.members.map((member) => {
              const displayName =
                isMarathi && member.mr ? member.mr : member.en;
              return (
                <FamilyPlaque
                  key={member.en}
                  name={displayName}
                  variant="host"
                  variants={plaqueVariants}
                />
              );
            })}
          </motion.div>
        </div>

        {/* Subtle Transition Hairline Between Family Groups */}
        <span
          aria-hidden="true"
          className="h-px w-28 bg-gradient-to-r from-transparent via-[#C6A15B]/45 to-transparent"
        />

        {/* 2. SWAGATOTSUK — WELCOMING FAMILY */}
        <div ref={welcomersRef} className="w-full">
          <motion.p
            initial={{ opacity: 0 }}
            animate={welcomersInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, delay: 0.08, ease: ROYAL_EASE }}
            lang={isMarathi ? 'mr' : 'en'}
            className="text-[clamp(0.65rem,1.4vw,0.82rem)] font-semibold uppercase tracking-[0.28em] text-[#E9D4A5]/85"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            {isMarathi ? welcomers.eyebrowMr : welcomers.eyebrowEn}
          </motion.p>

          <div className="mt-2 overflow-hidden py-0.5">
            <motion.h2
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
              animate={welcomersInView ? { opacity: 1, y: '0%' } : undefined}
              transition={{
                duration: prefersReducedMotion ? 0.25 : 0.8,
                delay: prefersReducedMotion ? 0 : 0.2,
                ease: ROYAL_EASE,
              }}
              lang={isMarathi ? 'mr' : 'en'}
              className={`${
                !prefersReducedMotion && welcomersInView
                  ? 'royal-gold-sweep-text'
                  : 'royal-gold-gradient-text'
              } text-[clamp(1.45rem,3.8vw,2.3rem)] font-bold tracking-wide`}
              style={{
                fontFamily: isMarathi
                  ? 'var(--font-marathi-display)'
                  : 'var(--font-royal)',
                animationDelay: prefersReducedMotion ? undefined : '0.42s',
              }}
            >
              {isMarathi ? welcomers.headingMr : 'Swagatotsuk'}
            </motion.h2>
          </div>

          {!isMarathi && (
            <motion.p
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={welcomersInView ? { opacity: 1, y: 0 } : undefined}
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.65,
                delay: prefersReducedMotion ? 0 : 0.36,
                ease: ROYAL_EASE,
              }}
              lang="mr"
              className="mt-1 text-lg sm:text-xl text-[#E9D4A5]/90"
              style={{ fontFamily: 'var(--font-marathi-display)' }}
            >
              {welcomers.headingMr}
            </motion.p>
          )}

          <GoldDivider isInView={welcomersInView} className="my-5 max-w-[160px]" />

          <motion.div
            variants={welcomerContainerVariants}
            initial="hidden"
            animate={welcomersInView ? 'visible' : 'hidden'}
            className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {welcomers.members.map((member) => (
              <FamilyPlaque
                key={member}
                name={member}
                variant="welcomer"
                variants={plaqueVariants}
              />
            ))}
          </motion.div>
        </div>

        {/* 3. CHILDREN'S INVITATION & 4. SPECIAL LITTLE INVITATION */}
        <div className="flex w-full flex-col items-center">
          <ChildrensScroll data={children} isMarathi={isMarathi} />

          {/* Subtle Vertical Gold Connector */}
          <span
            aria-hidden="true"
            className="my-6 h-8 w-px bg-gradient-to-b from-[#C6A15B]/55 via-[#E9D4A5]/45 to-[#C6A15B]/55"
          />

          {/* 4. SPECIAL INVITATION FROM AGASTYA */}
          <motion.div
            ref={agastyaRef}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.96 }}
            animate={agastyaInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: prefersReducedMotion ? 0.25 : 0.8, ease: ROYAL_EASE }}
            className="relative mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-[#C6A15B]/75 bg-gradient-to-b from-[#164E4A]/65 via-[#172C2A]/82 to-[#2B0A14]/95 p-2 text-center shadow-[0_18px_46px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(245,235,221,0.14)] backdrop-blur-sm"
          >
            <div className="relative rounded-xl border border-[#E9D4A5]/32 px-6 py-7 sm:px-9 sm:py-8">
              <motion.div
                initial={{ opacity: 0 }}
                animate={agastyaInView ? { opacity: 1 } : undefined}
                transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.2 }}
              >
                <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 h-4 w-4 opacity-80" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={agastyaInView ? { opacity: 1 } : undefined}
                transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.28 }}
              >
                <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 h-4 w-4 opacity-80" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={agastyaInView ? { opacity: 1 } : undefined}
                transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.36 }}
              >
                <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 h-4 w-4 opacity-80" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={agastyaInView ? { opacity: 1 } : undefined}
                transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.44 }}
              >
                <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 h-4 w-4 opacity-80" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={agastyaInView ? { opacity: 1 } : undefined}
                transition={{ duration: prefersReducedMotion ? 0.2 : 0.6, delay: 0.36, ease: ROYAL_EASE }}
                lang={isMarathi ? 'mr' : 'en'}
                className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E9D4A5]/90"
                style={{
                  fontFamily: isMarathi
                    ? 'var(--font-marathi-body)'
                    : 'var(--font-royal)',
                }}
              >
                {isMarathi ? agastya.eyebrowMr : agastya.eyebrowEn}
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={agastyaInView ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: prefersReducedMotion ? 0.2 : 0.7, delay: 0.5, ease: ROYAL_EASE }}
                lang="mr"
                className="mt-3.5 text-[16.5px] sm:text-[18.5px] leading-[1.75] text-[#F5EBDD]"
                style={{ fontFamily: 'var(--font-marathi-body)' }}
              >
                {agastya.message}
              </motion.p>

              <GoldDivider isInView={agastyaInView} className="my-4 max-w-[140px]" />

              {/* Prominent Signature Presentation for Agastya Kahalkar */}
              <div className="overflow-hidden py-0.5">
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
                  animate={agastyaInView ? { opacity: 1, y: '0%' } : undefined}
                  transition={{ duration: prefersReducedMotion ? 0.25 : 0.8, delay: 0.72, ease: ROYAL_EASE }}
                  className="inline-block rounded-lg border border-[#C6A15B]/35 bg-[#16070B]/45 px-5 py-2"
                >
                  <p
                    className={`${
                      !prefersReducedMotion && agastyaInView
                        ? 'royal-gold-sweep-text'
                        : 'royal-gold-gradient-text'
                    } text-[1.15rem] sm:text-[1.35rem] font-bold uppercase tracking-[0.14em]`}
                    style={{
                      fontFamily: 'var(--font-royal)',
                      animationDelay: prefersReducedMotion ? undefined : '0.92s',
                    }}
                  >
                    {agastya.name}
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 5. SPECIAL NOTE RIBBON */}
        <motion.div
          {...createSectionReveal(prefersReducedMotion)}
          className="w-full max-w-lg"
        >
          <div className="relative flex items-center justify-center rounded-full border border-[#C6A15B]/75 bg-gradient-to-r from-[#280A13] via-[#4D1422] to-[#280A13] px-6 py-3 shadow-[0_8px_28px_rgba(0,0,0,0.5)]">
            <span aria-hidden="true" className="mr-3 text-xs text-[#E9D4A5]">
              ✦
            </span>
            <p
              lang="mr"
              className="text-sm sm:text-base font-semibold tracking-wide text-[#E9D4A5]"
              style={{ fontFamily: 'var(--font-marathi-display)' }}
            >
              {note.text}
            </p>
            <span aria-hidden="true" className="ml-3 text-xs text-[#E9D4A5]">
              ✦
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
