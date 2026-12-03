import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AudioToggle } from './components/AudioToggle';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { GatewaySection } from './sections/GatewaySection';
import { getStoredResponses } from './services/rsvpService';
import {
  isRoyalAudioPlaying,
  playRoyalChime,
  startRoyalAmbience,
  stopRoyalAmbience,
} from './utils/royalAudio';
import { initSmoothScroll } from './utils/smoothScroll';

const loadSunsetHero = () =>
  import('./sections/SunsetHero').then((m) => ({ default: m.SunsetHero }));
const SunsetHero = lazy(loadSunsetHero);

const loadCountdownSection = () =>
  import('./sections/CountdownSection').then((m) => ({
    default: m.CountdownSection,
  }));
const CountdownSection = lazy(loadCountdownSection);

const loadJharokhaSection = () =>
  import('./sections/JharokhaSection').then((m) => ({
    default: m.JharokhaSection,
  }));
const JharokhaSection = lazy(loadJharokhaSection);

const loadFamilySection = () =>
  import('./sections/FamilySection').then((m) => ({
    default: m.FamilySection,
  }));
const FamilySection = lazy(loadFamilySection);

const loadEventSection = () =>
  import('./sections/EventSection').then((m) => ({
    default: m.EventSection,
  }));
const EventSection = lazy(loadEventSection);

const loadVenueSection = () =>
  import('./sections/VenueSection').then((m) => ({
    default: m.VenueSection,
  }));
const VenueSection = lazy(loadVenueSection);

const loadWishesWall = () =>
  import('./components/WishesWall').then((m) => ({
    default: m.WishesWall,
  }));
const WishesWall = lazy(loadWishesWall);

const loadFooterSection = () =>
  import('./sections/FooterSection').then((m) => ({
    default: m.FooterSection,
  }));
const FooterSection = lazy(loadFooterSection);

export function App() {
  // 'closed' | 'opening' | 'invitation'
  const [gateState, setGateState] = useState('closed');
  const [language, setLanguage] = useState('en');
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [rsvpResponses] = useState(() => getStoredResponses());
  const openTimerRef = useRef(null);
  const userMutedRef = useRef(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let cancelled = false;

    const tryStartMusic = async () => {
      if (cancelled || userMutedRef.current || isRoyalAudioPlaying()) return;
      const started = await startRoyalAmbience();
      if (!cancelled && started) {
        setIsAudioPlaying(true);
      }
    };

    void tryStartMusic();

    const handleFirstInteraction = () => {
      void tryStartMusic();
    };

    window.addEventListener('pointerdown', handleFirstInteraction, {
      capture: true,
      passive: true,
    });
    window.addEventListener('keydown', handleFirstInteraction, {
      capture: true,
      passive: true,
    });

    return () => {
      cancelled = true;
      window.removeEventListener('pointerdown', handleFirstInteraction, {
        capture: true,
      });
      window.removeEventListener('keydown', handleFirstInteraction, {
        capture: true,
      });
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenGate = useCallback(() => {
    if (gateState !== 'closed') return;

    playRoyalChime([440, 554.37, 659.25, 880]);
    setGateState('opening');

    void loadSunsetHero();
    void loadCountdownSection();
    void loadJharokhaSection();
    void loadFamilySection();
    void loadEventSection();
    void loadVenueSection();
    void loadWishesWall();
    void loadFooterSection();

    const isWide = window.matchMedia(
      '(min-width: 768px) and (orientation: landscape), (min-width: 1024px)',
    ).matches;
    const sunsetImg = new Image();
    sunsetImg.src = isWide
      ? 'images/sunset-palace-landscape.webp'
      : 'images/sunset-palace-portrait.webp';

    const entryDurationMs = prefersReducedMotion ? 350 : 2250;
    openTimerRef.current = window.setTimeout(() => {
      setGateState('invitation');
    }, entryDurationMs);
  }, [gateState, prefersReducedMotion]);

  const handleSkipIntro = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    void loadSunsetHero();
    void loadCountdownSection();
    void loadJharokhaSection();
    void loadFamilySection();
    void loadEventSection();
    void loadVenueSection();
    void loadWishesWall();
    void loadFooterSection();
    setGateState('invitation');
  }, []);

  const handleToggleAudio = useCallback(() => {
    if (isAudioPlaying) {
      userMutedRef.current = true;
      stopRoyalAmbience();
      setIsAudioPlaying(false);
    } else {
      userMutedRef.current = false;
      void startRoyalAmbience().then((started) => {
        setIsAudioPlaying(started);
      });
    }
  }, [isAudioPlaying]);

  const showGateway = gateState === 'closed' || gateState === 'opening';
  const showInvitation = gateState === 'opening' || gateState === 'invitation';

  useEffect(() => {
    if (gateState !== 'invitation') return undefined;
    return initSmoothScroll(prefersReducedMotion);
  }, [gateState, prefersReducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <main
        className={`w-full overflow-x-clip bg-[#160D0E] ${
          showGateway ? 'h-dvh overflow-y-hidden' : 'min-h-dvh'
        }`}
      >
        {gateState === 'invitation' && <ScrollProgressBar />}

        {showInvitation && (
          <Suspense
            fallback={<div className="min-h-dvh w-full bg-[#160D0E]" />}
          >
            <div className="w-full overflow-x-clip bg-[#160D0E]">
              <SunsetHero
                language={language}
                onLanguageChange={setLanguage}
                isRevealed={gateState === 'invitation'}
              />
              <CountdownSection
                language={language}
                onLanguageChange={setLanguage}
              />
              <JharokhaSection language={language} />
              <FamilySection language={language} />
              <EventSection language={language} />
              <VenueSection language={language} />
              <WishesWall language={language} responses={rsvpResponses} />
              <FooterSection language={language} />
            </div>
          </Suspense>
        )}

        {showGateway && (
          <GatewaySection
            gateState={gateState}
            onOpenGate={handleOpenGate}
            onSkipIntro={handleSkipIntro}
          />
        )}

        <AudioToggle isPlaying={isAudioPlaying} onToggle={handleToggleAudio} />
      </main>
    </MotionConfig>
  );
}

export default App;
