import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronDown,
  Clock,
  Heart,
  MapPin,
  Phone,
  RotateCcw,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { WEDDING_DATA, getGoogleMapsUrl } from './data/weddingData';
import { EnvelopeGatefold } from './components/EnvelopeGatefold';
import { YouTubeMusicPlayer, MusicPlayerHandle } from './components/YouTubeMusicPlayer';
import {
  FloatingButterflies,
  MughalTopArch,
  SectionArchDivider,
  SideLatticeBorders,
} from './components/OrnamentalFrames';
import { ScratchHeartReveal } from './components/ScratchHeartReveal';
import { CountdownTimer } from './components/CountdownTimer';

export default function App() {
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [showButterflies, setShowButterflies] = useState(false);
  const [coupleImgFailed, setCoupleImgFailed] = useState(false);
  const [mehediImgFailed, setMehediImgFailed] = useState(false);
  const [venueExtFailed, setVenueExtFailed] = useState(false);
  const [venueIntFailed, setVenueIntFailed] = useState(false);

  const musicRef = useRef<MusicPlayerHandle | null>(null);

  const handleTapOpen = () => {
    if (isOpening || isOpened) return;
    setIsOpening(true);
    setShowButterflies(true);

    // Start background wedding music immediately inside user gesture
    musicRef.current?.startMusic();

    window.setTimeout(() => {
      setIsOpened(true);
    }, 1050);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpened(false);
    setIsOpening(false);
    setShowButterflies(false);
  };

  return (
    <div className="emerald-velvet relative min-h-screen w-full overflow-x-hidden">
      {/* Persistent YouTube Music Controller + Top-Right Sound Button */}
      <YouTubeMusicPlayer ref={musicRef} isCardOpened={isOpened} />

      {/* Interactive Gatefold Envelope Cover */}
      <EnvelopeGatefold
        isOpened={isOpened}
        isOpening={isOpening}
        onTapOpen={handleTapOpen}
      />

      {/* Main Luxury Parchment Invitation Card */}
      <main className="relative mx-auto flex min-h-screen w-full justify-center px-0 py-0 sm:px-6 sm:py-8">
        <article className="parchment-surface relative w-full max-w-[540px] overflow-hidden shadow-[0_28px_85px_rgba(0,0,0,0.58)] sm:rounded-[24px] sm:border sm:border-[#b8924a]/50">
          {/* Repeating side gold-and-emerald lattice borders */}
          <SideLatticeBorders />

          {/* Animated golden butterflies released when envelope opens */}
          <FloatingButterflies active={showButterflies} />

          {/* Ornate Mughal Scalloped Arch Crown */}
          <MughalTopArch />

          {/* 1. HERO ARCH: BISMILLAH & COUPLE INTRODUCTION */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={isOpened || isOpening ? { opacity: 1, y: 0 } : { opacity: 0.9, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative z-10 -mt-12 px-8 pt-2 pb-4 text-center sm:px-12"
          >
            <p className="font-editorial text-sm font-medium tracking-[0.16em] text-[#7a5b28]">
              {WEDDING_DATA.bismillahArabic}
            </p>
            <p className="mt-1 font-editorial text-sm italic text-[#404842]">
              {WEDDING_DATA.bismillahEnglish}
            </p>

            <div className="my-4 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-10 bg-[#b8924a]/55" />
              <Heart className="h-3.5 w-3.5 fill-[#1b3b32] text-[#1b3b32]" />
              <span className="h-px w-10 bg-[#b8924a]/55" />
            </div>

            <p className="font-editorial text-base italic tracking-wide text-[#3b423d]">
              {WEDDING_DATA.tagline}
            </p>

            {/* Bride Details */}
            <div className="mt-5">
              <h1 className="font-calligraphy text-5xl leading-tight text-[#16342b] sm:text-[3.35rem]">
                {WEDDING_DATA.bride.name}
              </h1>
              <p className="mt-1.5 font-editorial text-sm text-[#433e36]">
                Daughter of <span className="font-semibold text-[#1e2621]">{WEDDING_DATA.bride.father}</span> &amp;{' '}
                <span className="font-semibold text-[#1e2621]">{WEDDING_DATA.bride.mother}</span>
              </p>
              <p className="mx-auto mt-1 max-w-xs font-editorial text-xs leading-relaxed text-[#5e5548]">
                {WEDDING_DATA.bride.address}
              </p>
            </div>

            <div className="my-3 font-calligraphy text-3xl text-[#9a7332]">&amp;</div>

            {/* Groom Details */}
            <div>
              <h2 className="font-calligraphy text-5xl leading-tight text-[#16342b] sm:text-[3.35rem]">
                {WEDDING_DATA.groom.name}
              </h2>
              <p className="mt-1.5 font-editorial text-sm text-[#433e36]">
                Son of <span className="font-semibold text-[#1e2621]">{WEDDING_DATA.groom.father}</span> &amp;{' '}
                <span className="font-semibold text-[#1e2621]">{WEDDING_DATA.groom.mother}</span>
              </p>
              <p className="mx-auto mt-1 max-w-xs font-editorial text-xs leading-relaxed text-[#5e5548]">
                {WEDDING_DATA.groom.address}
              </p>
            </div>

            {/* Subtle scroll cue */}
            <a
              href="#invitation-message"
              className="animate-gentle-float mt-7 inline-flex flex-col items-center gap-1 font-editorial text-[11px] font-semibold tracking-[0.26em] text-[#6d5936] uppercase transition hover:text-[#1b3b32]"
            >
              <span>Scroll</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.section>

          <SectionArchDivider />

          {/* 2. PARENTS & SIBLINGS INVITATION MESSAGES */}
          <section
            id="invitation-message"
            aria-labelledby="parents-invite-heading"
            className="relative z-10 px-8 py-2 text-center sm:px-12"
          >
            <h2
              id="parents-invite-heading"
              className="font-editorial text-xs font-semibold tracking-[0.2em] text-[#7a5b28] uppercase"
            >
              {WEDDING_DATA.parentsInvitation.heading}
            </h2>

            <p className="mt-4 font-editorial text-lg font-semibold text-[#1b3b32]">
              {WEDDING_DATA.parentsInvitation.greeting}
            </p>
            <p className="mt-0.5 font-editorial text-base italic text-[#403a31]">
              {WEDDING_DATA.parentsInvitation.salutation}
            </p>
            <p className="mx-auto mt-3 max-w-md font-editorial text-base leading-relaxed text-[#2d2923]">
              {WEDDING_DATA.parentsInvitation.message}
            </p>

            <div className="mt-5 flex flex-col items-center gap-1">
              <span className="font-editorial text-xs tracking-[0.16em] text-[#7a5b28] uppercase">
                {WEDDING_DATA.parentsInvitation.hostedByLabel}
              </span>
              <p className="font-editorial text-base font-semibold text-[#1b3b32]">
                {WEDDING_DATA.parentsInvitation.hosts[0]} &amp; {WEDDING_DATA.parentsInvitation.hosts[1]}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {WEDDING_DATA.parentsInvitation.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#b8924a]/45 bg-[#f5efe3] px-3.5 py-1.5 font-editorial text-xs font-semibold text-[#1b3b32] tabular-nums transition hover:bg-[#1b3b32] hover:text-[#f5efe4]"
                >
                  <Phone className="h-3 w-3" aria-hidden="true" />
                  <span>{phone}</span>
                </a>
              ))}
            </div>

            {/* Siblings Invitation */}
            <div className="mx-auto mt-8 max-w-sm border-t border-[#b8924a]/35 pt-6">
              <h3 className="font-editorial text-xs font-semibold tracking-[0.2em] text-[#7a5b28] uppercase">
                {WEDDING_DATA.siblingsInvitation.heading}
              </h3>
              <p className="mt-3 font-editorial text-base italic text-[#403a31]">
                {WEDDING_DATA.siblingsInvitation.salutation}
              </p>
              <p className="mt-1.5 font-editorial text-base leading-relaxed text-[#2d2923]">
                {WEDDING_DATA.siblingsInvitation.message}
              </p>
              <p className="mt-3 font-editorial text-sm italic text-[#5e5548]">
                {WEDDING_DATA.siblingsInvitation.signOff}
              </p>
              <p className="mt-0.5 font-calligraphy text-3xl text-[#1b3b32]">
                {WEDDING_DATA.siblingsInvitation.names}
              </p>
            </div>
          </section>

          <SectionArchDivider />

          {/* 3. INTERACTIVE SCRATCH TO REVEAL HEART + SAVE THE DATE */}
          <div className="relative z-10">
            <ScratchHeartReveal />
          </div>

          {/* 4. EDITORIAL COUPLE PHOTOGRAPH */}
          <section className="relative z-10 px-8 py-6 sm:px-12" aria-label="Couple celebration portrait">
            <div className="overflow-hidden rounded-2xl border border-[#b8924a]/45 bg-[#1b3b32] shadow-[0_12px_30px_rgba(24,42,35,0.16)]">
              {!coupleImgFailed ? (
                <img
                  src={WEDDING_DATA.assets.coupleHands}
                  alt="Bride and groom holding hands during their wedding celebration"
                  referrerPolicy="no-referrer"
                  onError={() => setCoupleImgFailed(true)}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#1b3b32] to-[#112620] p-6 text-center text-[#f5efe4]">
                  <Heart className="h-8 w-8 text-[#d7b56c]" />
                  <p className="mt-2 font-calligraphy text-3xl">
                    {WEDDING_DATA.bride.shortName} &amp; {WEDDING_DATA.groom.shortName}
                  </p>
                  <p className="font-editorial text-sm text-[#dfd2b7]">8 January 2027</p>
                </div>
              )}
            </div>
          </section>

          {/* 5. COUNTING DOWN TO FOREVER */}
          <div className="relative z-10">
            <CountdownTimer />
          </div>

          <SectionArchDivider />

          {/* 6. PROGRAM TIMELINE & MEHEDI NIGHT */}
          <section aria-labelledby="timeline-heading" className="relative z-10 px-8 py-2 text-center sm:px-12">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#b8924a]/45 text-[#1b3b32]">
              <Clock className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 id="timeline-heading" className="mt-3 font-calligraphy text-4xl text-[#1b3b32] sm:text-5xl">
              Program Timeline
            </h2>

            {/* Mehedi Night */}
            <div className="mt-6 rounded-2xl border border-[#b8924a]/40 bg-[#f6f0e4]/75 p-5 shadow-sm">
              <div className="inline-flex items-center gap-1.5 font-editorial text-xs font-semibold tracking-[0.2em] text-[#8c672a] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{WEDDING_DATA.mehediNight.title}</span>
              </div>
              <p className="mt-2 font-editorial text-xl font-semibold text-[#1b3b32] tabular-nums">
                {WEDDING_DATA.mehediNight.date}
              </p>
              <p className="font-editorial text-base italic text-[#3f3a32]">
                {WEDDING_DATA.mehediNight.dayAndTime}
              </p>
              <p className="mt-2 font-editorial text-sm font-semibold text-[#1e2621]">
                {WEDDING_DATA.mehediNight.venueName}
              </p>
              <p className="font-editorial text-xs text-[#5d5447]">
                {WEDDING_DATA.mehediNight.venueAddress}
              </p>

              {/* Mehedi Evening Visual Vignette */}
              <div className="mt-4 overflow-hidden rounded-xl border border-[#b8924a]/35">
                {!mehediImgFailed ? (
                  <img
                    src={WEDDING_DATA.assets.mehediLanterns}
                    alt="Warm evening Mehedi courtyard with marigold garlands and brass lanterns"
                    referrerPolicy="no-referrer"
                    onError={() => setMehediImgFailed(true)}
                    className="aspect-[16/10] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/10] w-full items-center justify-center bg-[#18382f] text-[#e5c57d]">
                    <Sparkles className="h-6 w-6" />
                  </div>
                )}
              </div>
            </div>

            {/* Wedding Day Schedule */}
            <div className="mt-6 rounded-2xl border border-[#b8924a]/40 bg-[#f6f0e4]/75 p-5 shadow-sm">
              <p className="font-editorial text-xs font-semibold tracking-[0.2em] text-[#8c672a] uppercase">
                {WEDDING_DATA.wedding.title}
              </p>
              <p className="mt-2 font-editorial text-xl font-semibold text-[#1b3b32] tabular-nums">
                {WEDDING_DATA.wedding.displayDate}
              </p>
              <p className="mt-0.5 font-editorial text-xs text-[#5e5548]">
                {WEDDING_DATA.wedding.banglaHijriDate}
              </p>

              <div className="mt-5 space-y-4 border-t border-[#b8924a]/30 pt-4 text-left">
                {WEDDING_DATA.wedding.schedule.map((item, idx) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <span className="w-20 shrink-0 pt-0.5 font-editorial text-sm font-bold text-[#1b3b32] tabular-nums">
                      {item.time}
                    </span>
                    <div className="flex-1">
                      <p className="flex items-center gap-1.5 font-editorial text-base font-semibold text-[#1e2421]">
                        {idx === 1 && <Utensils className="h-3.5 w-3.5 text-[#8c672a]" aria-hidden="true" />}
                        <span>{item.title}</span>
                      </p>
                      <p className="font-editorial text-xs italic text-[#5d5447]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <SectionArchDivider />

          {/* 7. VENUE & GOOGLE MAPS */}
          <section aria-labelledby="venue-heading" className="relative z-10 px-8 py-2 text-center sm:px-12">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-[#b8924a]/45 text-[#1b3b32]">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 id="venue-heading" className="mt-3 font-calligraphy text-4xl text-[#1b3b32] sm:text-5xl">
              Venue
            </h2>
            <p className="mt-2 font-editorial text-xl font-semibold text-[#1b3b32]">
              {WEDDING_DATA.wedding.venueName}
            </p>
            <p className="mx-auto mt-1 max-w-xs font-editorial text-sm text-[#4d463c]">
              {WEDDING_DATA.wedding.venueAddress}
            </p>

            {/* Stylized Map Card + Direct Google Maps Link */}
            <div className="mx-auto mt-5 max-w-sm overflow-hidden rounded-2xl border border-[#b8924a]/45 bg-[#e6dccb] shadow-sm">
              <div className="relative h-40 w-full overflow-hidden bg-[#d8cebc]">
                {/* Crisp architectural map pattern */}
                <svg viewBox="0 0 400 180" className="h-full w-full" aria-hidden="true">
                  <rect width="400" height="180" fill="#E4DAC7" />
                  <path d="M0 45 L400 68 M0 120 L400 105 M90 0 L125 180 M285 0 L255 180" stroke="#CBBCA2" strokeWidth="5" />
                  <path d="M180 0 L195 180" stroke="#1B3B32" strokeOpacity="0.22" strokeWidth="8" />
                  <circle cx="190" cy="86" r="24" fill="#1B3B32" fillOpacity="0.12" />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1b3b32] text-[#f5efe4] shadow-lg">
                    <MapPin className="h-5 w-5 text-[#e5c57d]" />
                  </div>
                  <span className="mt-2 rounded-md bg-[#f6f0e4]/95 px-3 py-1 font-editorial text-xs font-semibold text-[#1b3b32] shadow">
                    Sitakunda · Chattogram
                  </span>
                </div>
              </div>

              <div className="bg-[#f4ede0] px-4 py-3">
                <a
                  href={getGoogleMapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1b3b32] px-5 py-2.5 font-editorial text-xs font-semibold tracking-[0.16em] text-[#f5efe4] uppercase transition hover:bg-[#234d41]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#e5c57d]" aria-hidden="true" />
                  <span>Open in Maps</span>
                </a>
              </div>
            </div>
          </section>

          <SectionArchDivider />

          {/* 8. VENUE GALLERY & FAMILY QUERIES */}
          <section aria-label="Venue Photos" className="relative z-10 px-8 pt-2 pb-6 sm:px-12">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-2xl border border-[#b8924a]/45 bg-[#1b3b32] shadow-sm">
                {!venueExtFailed ? (
                  <img
                    src={WEDDING_DATA.assets.venueExterior}
                    alt="King of Kumira Convention Hall exterior entrance"
                    referrerPolicy="no-referrer"
                    onError={() => setVenueExtFailed(true)}
                    className="aspect-[3/4] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[3/4] w-full flex-col items-center justify-center bg-[#18382f] p-4 text-center text-[#f5efe4]">
                    <MapPin className="h-6 w-6 text-[#d7b56c]" />
                    <p className="mt-2 font-editorial text-sm">King of Kumira Convention Hall</p>
                  </div>
                )}
              </figure>

              <figure className="overflow-hidden rounded-2xl border border-[#b8924a]/45 bg-[#1b3b32] shadow-sm">
                {!venueIntFailed ? (
                  <img
                    src={WEDDING_DATA.assets.venueInterior}
                    alt="King of Kumira Convention Hall interior celebration hall"
                    referrerPolicy="no-referrer"
                    onError={() => setVenueIntFailed(true)}
                    className="aspect-[3/4] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[3/4] w-full flex-col items-center justify-center bg-[#18382f] p-4 text-center text-[#f5efe4]">
                    <Sparkles className="h-6 w-6 text-[#d7b56c]" />
                    <p className="mt-2 font-editorial text-sm">Convention Hall Interior</p>
                  </div>
                )}
              </figure>
            </div>
          </section>

          <section aria-labelledby="queries-heading" className="relative z-10 px-8 pb-8 pt-2 text-center sm:px-12">
            <div className="mx-auto max-w-sm border-t border-[#b8924a]/30 pt-6 text-center">
              <h2
                id="queries-heading"
                className="font-editorial text-xs font-semibold tracking-[0.18em] text-[#7a6030] uppercase"
              >
                {WEDDING_DATA.parentsInvitation.queriesLabel}
              </h2>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                {WEDDING_DATA.parentsInvitation.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#1b3b32]/30 bg-[#f6f0e4] px-4 py-2 font-editorial text-sm font-semibold text-[#1b3b32] tabular-nums transition hover:bg-[#1b3b32] hover:text-[#f5efe4]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{phone}</span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* 9. QUIET HEIRLOOM FOOTER */}
          <footer className="relative z-10 border-t border-[#b8924a]/35 bg-[#e5dac6]/70 px-8 py-6 text-center">
            <p className="font-calligraphy text-3xl text-[#1b3b32]">
              {WEDDING_DATA.bride.shortName} &amp; {WEDDING_DATA.groom.shortName}
            </p>
            <p className="mt-1 font-editorial text-xs tracking-[0.16em] text-[#6a5c46] uppercase">
              7 – 8 January 2027 · Chattogram
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 font-editorial font-semibold text-[#1b3b32] underline-offset-4 hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Opening Card</span>
              </button>
              <span aria-hidden="true" className="text-[#9e8a6c]">
                ·
              </span>
              <span className="font-editorial font-medium text-[#5c5142]">
                Created By : Saeid&apos;s Best Friend Mehebub
              </span>
            </div>
          </footer>
        </article>
      </main>
    </div>
  );
}
