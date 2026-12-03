import { motion } from 'framer-motion';
import {
  ROYAL_VIEWPORT,
  createSectionReveal,
  createStaggerContainer,
  createStaggerItem,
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
  const prefersReducedMotion = usePrefersReducedMotion();
  const isMarathi = language === 'mr';
  const { hosts, welcomers, children, agastya, note } = INVITATION_META.family;

  const containerVariants = createStaggerContainer(prefersReducedMotion, 0.08, 0.05);
  const itemVariants = createStaggerItem(prefersReducedMotion, 14);

  return (
    <section
      id="family-section"
      aria-label={isMarathi ? hosts.headingMr : hosts.headingEn}
      className="relative w-full max-w-full overflow-hidden royal-velvet-bg px-4 py-14 sm:px-8 sm:py-20"
    >
      <SectionBackdrop
        src="/images/backgrounds/bg-family.webp"
        scrimClassName="bg-[#160D0E]/52"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-16 sm:gap-20 text-center">
        {/* 1. FAMILY HOSTS */}
        <motion.div
          {...createSectionReveal(prefersReducedMotion)}
          className="w-full"
        >
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-[clamp(0.65rem,1.4vw,0.82rem)] font-semibold uppercase tracking-[0.28em] text-[#E9D4A5]/85"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            {isMarathi ? hosts.eyebrowMr : hosts.eyebrowEn}
          </p>

          <h2
            lang={isMarathi ? 'mr' : 'en'}
            className="royal-gold-gradient-text mt-2 text-[clamp(1.45rem,3.8vw,2.4rem)] font-bold tracking-wide"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-display)'
                : 'var(--font-royal)',
            }}
          >
            {isMarathi ? hosts.headingMr : hosts.headingEn}
          </h2>

          {!isMarathi && (
            <p
              lang="mr"
              className="mt-1 text-lg sm:text-xl text-[#E9D4A5]/90"
              style={{ fontFamily: 'var(--font-marathi-display)' }}
            >
              {hosts.headingMr}
            </p>
          )}

          <GoldDivider className="my-5 max-w-[180px]" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={ROYAL_VIEWPORT}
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
                  variants={itemVariants}
                />
              );
            })}
          </motion.div>
        </motion.div>

        {/* 2. SWAGATOTSUK — WELCOMING FAMILY */}
        <motion.div
          {...createSectionReveal(prefersReducedMotion)}
          className="w-full"
        >
          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-[clamp(0.65rem,1.4vw,0.82rem)] font-semibold uppercase tracking-[0.28em] text-[#E9D4A5]/85"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            {isMarathi ? welcomers.eyebrowMr : welcomers.eyebrowEn}
          </p>

          <h2
            lang={isMarathi ? 'mr' : 'en'}
            className="royal-gold-gradient-text mt-2 text-[clamp(1.45rem,3.8vw,2.3rem)] font-bold tracking-wide"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-display)'
                : 'var(--font-royal)',
            }}
          >
            {isMarathi ? welcomers.headingMr : welcomers.headingEn}
          </h2>

          <GoldDivider className="my-5 max-w-[160px]" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={ROYAL_VIEWPORT}
            className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {welcomers.members.map((member) => (
              <FamilyPlaque
                key={member}
                name={member}
                variant="welcomer"
                variants={itemVariants}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* 3. CHILDREN'S INVITATION */}
        <div className="w-full">
          <ChildrensScroll data={children} isMarathi={isMarathi} />
        </div>

        {/* 4. SPECIAL INVITATION FROM AGASTYA */}
        <motion.div
          {...createSectionReveal(prefersReducedMotion)}
          className="relative mx-auto w-full max-w-md rounded-xl border border-[#C6A15B]/60 bg-gradient-to-b from-[#164E4A]/55 via-[#1B2E2D]/70 to-[#280A13]/90 px-6 py-7 text-center shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-sm"
        >
          <CornerFiligree position="top-left" className="absolute left-1.5 top-1.5 h-4 w-4 opacity-75" />
          <CornerFiligree position="top-right" className="absolute right-1.5 top-1.5 h-4 w-4 opacity-75" />
          <CornerFiligree position="bottom-left" className="absolute bottom-1.5 left-1.5 h-4 w-4 opacity-75" />
          <CornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 h-4 w-4 opacity-75" />

          <p
            lang={isMarathi ? 'mr' : 'en'}
            className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E9D4A5]"
            style={{
              fontFamily: isMarathi
                ? 'var(--font-marathi-body)'
                : 'var(--font-royal)',
            }}
          >
            {isMarathi ? agastya.eyebrowMr : agastya.eyebrowEn}
          </p>

          <p
            lang="mr"
            className="mt-3 text-base sm:text-lg leading-relaxed text-[#F5EBDD]"
            style={{ fontFamily: 'var(--font-marathi-body)' }}
          >
            {agastya.message}
          </p>

          <GoldDivider className="my-4 max-w-[120px]" />

          <p
            className="royal-gold-gradient-text text-lg sm:text-xl font-semibold tracking-wider"
            style={{ fontFamily: 'var(--font-royal)' }}
          >
            {agastya.name}
          </p>
        </motion.div>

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
