import { motion, AnimatePresence } from 'motion/react';
import { WEDDING_DATA } from '../data/weddingData';

interface EnvelopeGatefoldProps {
  isOpened: boolean;
  isOpening: boolean;
  onTapOpen: () => void;
}

export function EnvelopeGatefold({ isOpened, isOpening, onTapOpen }: EnvelopeGatefoldProps) {
  return (
    <AnimatePresence>
      {!isOpened && (
        <motion.div
          key="envelope-gatefold"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#0c1f1a]/95 p-0 sm:p-4"
        >
          {/* Centered card envelope frame matching mobile phone proportions from the video */}
          <div className="relative h-full w-full max-w-[460px] overflow-hidden sm:h-[92vh] sm:max-h-[820px] sm:rounded-[28px] sm:border sm:border-[#b8924a]/45 sm:shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
            {/* Inner exposed top champagne archway peeking behind the emerald doors */}
            <div className="parchment-surface absolute inset-0 flex flex-col items-center pt-7 text-center">
              <div className="px-8">
                <p className="font-editorial text-xs tracking-[0.2em] text-[#6d5426] uppercase">
                  {WEDDING_DATA.bismillahArabic}
                </p>
                <p className="mt-1 font-editorial text-sm italic text-[#3a4a42]">
                  {WEDDING_DATA.bismillahEnglish}
                </p>
                <p className="mt-2 font-calligraphy text-3xl text-[#1b3b32]">
                  {WEDDING_DATA.bride.shortName} &amp; {WEDDING_DATA.groom.shortName}
                </p>
              </div>
            </div>

            {/* LEFT GATEFOLD EMERALD DOOR */}
            <motion.div
              initial={{ x: 0, rotateY: 0 }}
              animate={
                isOpening
                  ? { x: '-102%', rotateY: -22 }
                  : { x: 0, rotateY: 0 }
              }
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center', perspective: 1200 }}
              className="emerald-velvet absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r border-[#c8a35a]/45 shadow-[8px_0_28px_rgba(0,0,0,0.45)]"
            >
              {/* Subtle velvet embroidery backdrop image with safe blend */}
              <img
                src={WEDDING_DATA.assets.emeraldCover}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28 mix-blend-luminosity"
              />

              {/* Diagonal top V-cut scalloped neckline illusion matching video */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-10 h-56 w-56 rotate-45 border-b-2 border-[#d3ae64]/60 bg-[#0d221c]/20"
              />

              {/* Embossed gold botanical embroidery along left door edge */}
              <svg
                viewBox="0 0 220 720"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="doorGoldL" x1="0" y1="0" x2="220" y2="720" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#9A7332" />
                    <stop offset="50%" stopColor="#E1C074" />
                    <stop offset="100%" stopColor="#8A6427" />
                  </linearGradient>
                </defs>
                {/* Curved floral stem climbing up left edge */}
                <path
                  d="M28 690 C65 560 30 430 78 310 C112 225 148 165 215 110"
                  stroke="url(#doorGoldL)"
                  strokeWidth="2.2"
                  fill="none"
                />
                <path
                  d="M52 640 C88 615 104 590 112 565 M55 520 C95 495 115 470 120 442 M62 400 C100 375 118 352 124 328 M94 275 C132 252 150 232 162 208"
                  stroke="url(#doorGoldL)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                {/* Delicate embossed gold leaves & blossoms */}
                {[
                  [95, 588],
                  [108, 468],
                  [114, 355],
                  [148, 232],
                  [188, 134],
                ].map(([cx, cy], idx) => (
                  <g key={idx} transform={`translate(${cx}, ${cy})`}>
                    <ellipse rx="10" ry="5" transform="rotate(-32)" fill="url(#doorGoldL)" fillOpacity="0.72" />
                    <circle cx="-12" cy="8" r="3.5" fill="#EFE0BE" fillOpacity="0.85" />
                  </g>
                ))}
                {/* Inner seam gold filigree line */}
                <line x1="216" y1="115" x2="216" y2="710" stroke="url(#doorGoldL)" strokeWidth="1.5" strokeOpacity="0.7" />
              </svg>
            </motion.div>

            {/* RIGHT GATEFOLD EMERALD DOOR */}
            <motion.div
              initial={{ x: 0, rotateY: 0 }}
              animate={
                isOpening
                  ? { x: '102%', rotateY: 22 }
                  : { x: 0, rotateY: 0 }
              }
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'right center', perspective: 1200 }}
              className="emerald-velvet absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l border-[#c8a35a]/45 shadow-[-8px_0_28px_rgba(0,0,0,0.45)]"
            >
              <img
                src={WEDDING_DATA.assets.emeraldCover}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 h-full w-full scale-x-[-1] object-cover opacity-28 mix-blend-luminosity"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -left-10 h-56 w-56 -rotate-45 border-b-2 border-[#d3ae64]/60 bg-[#0d221c]/20"
              />

              <svg
                viewBox="0 0 220 720"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="doorGoldR" x1="220" y1="0" x2="0" y2="720" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#9A7332" />
                    <stop offset="50%" stopColor="#E1C074" />
                    <stop offset="100%" stopColor="#8A6427" />
                  </linearGradient>
                </defs>
                <path
                  d="M192 690 C155 560 190 430 142 310 C108 225 72 165 5 110"
                  stroke="url(#doorGoldR)"
                  strokeWidth="2.2"
                  fill="none"
                />
                <path
                  d="M168 640 C132 615 116 590 108 565 M165 520 C125 495 105 470 100 442 M158 400 C120 375 102 352 96 328 M126 275 C88 252 70 232 58 208"
                  stroke="url(#doorGoldR)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                {[
                  [125, 588],
                  [112, 468],
                  [106, 355],
                  [72, 232],
                  [32, 134],
                ].map(([cx, cy], idx) => (
                  <g key={idx} transform={`translate(${cx}, ${cy})`}>
                    <ellipse rx="10" ry="5" transform="rotate(32)" fill="url(#doorGoldR)" fillOpacity="0.72" />
                    <circle cx="12" cy="8" r="3.5" fill="#EFE0BE" fillOpacity="0.85" />
                  </g>
                ))}
                <line x1="4" y1="115" x2="4" y2="710" stroke="url(#doorGoldR)" strokeWidth="1.5" strokeOpacity="0.7" />
              </svg>
            </motion.div>

            {/* CENTER BOUQUET, GOLDEN BRAIDED CORD & "TAP TO OPEN" WAX MEDALLION */}
            <motion.div
              animate={
                isOpening
                  ? { opacity: 0, scale: 1.18, y: -24 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6"
            >
              {/* Delicate dried baby's breath floral bouquet & golden cord tied around the middle */}
              <div className="relative flex flex-col items-center">
                {/* Horizontal golden cord wrapping around the envelope */}
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 h-[3px] w-[480px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#8c672a] via-[#e4c47a] to-[#8c672a] shadow-[0_3px_10px_rgba(0,0,0,0.45)]"
                />

                {/* Floral bouquet SVG behind medallion */}
                <svg
                  viewBox="0 0 220 260"
                  fill="none"
                  className="pointer-events-none h-64 w-56 drop-shadow-[0_12px_20px_rgba(0,0,0,0.5)]"
                  aria-hidden="true"
                >
                  {/* Stems crossing at center */}
                  <g stroke="#B8924A" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M110 138 C98 100 84 62 72 34" />
                    <path d="M110 138 C106 96 102 58 100 22" />
                    <path d="M110 138 C114 96 122 58 130 24" />
                    <path d="M110 138 C126 102 142 66 156 38" />
                    <path d="M110 144 C102 182 94 214 86 244" />
                    <path d="M110 144 C112 186 112 218 112 248" />
                    <path d="M110 144 C122 182 130 214 138 242" />
                  </g>
                  {/* Tiny ivory baby's breath clusters */}
                  {[
                    [70, 34, 6],
                    [82, 48, 5],
                    [96, 26, 6.5],
                    [114, 34, 5.5],
                    [130, 26, 6],
                    [146, 44, 5.5],
                    [158, 38, 5],
                    [88, 68, 5],
                    [108, 58, 6],
                    [126, 62, 5.5],
                    [140, 74, 4.5],
                    [78, 84, 4.5],
                    [100, 86, 5],
                    [118, 82, 5],
                    [134, 92, 4.5],
                  ].map(([cx, cy, r], i) => (
                    <g key={i}>
                      <circle cx={cx} cy={cy} r={r} fill="#F4ECDC" />
                      <circle cx={cx} cy={cy} r={r * 0.42} fill="#C9A255" />
                    </g>
                  ))}
                  {/* Braided gold cord bow loops */}
                  <path
                    d="M110 140 C82 122 56 128 62 148 C68 164 94 152 110 140 Z"
                    stroke="#D9B76E"
                    strokeWidth="3.2"
                    fill="#8A6427"
                    fillOpacity="0.25"
                  />
                  <path
                    d="M110 140 C138 122 164 128 158 148 C152 164 126 152 110 140 Z"
                    stroke="#D9B76E"
                    strokeWidth="3.2"
                    fill="#8A6427"
                    fillOpacity="0.25"
                  />
                  {/* Hanging bow tails */}
                  <path d="M106 146 C92 174 74 202 58 228" stroke="#D9B76E" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M114 146 C128 174 146 202 162 228" stroke="#D9B76E" strokeWidth="2.8" strokeLinecap="round" />
                </svg>

                {/* Interactive "Tap to Open" Antique Gold Medallion Button */}
                <button
                  type="button"
                  onClick={onTapOpen}
                  className="animate-gold-pulse pointer-events-auto group relative -mt-36 flex h-28 w-28 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-[#edd291] bg-gradient-to-br from-[#caa257] via-[#9e7733] to-[#74531c] text-[#fff8eb] shadow-[0_14px_35px_rgba(0,0,0,0.6),inset_0_2px_6px_rgba(255,244,214,0.5)] transition duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edd291]"
                >
                  <span className="pointer-events-none absolute inset-1.5 rounded-full border border-[#fff2cf]/45" />
                  <span className="font-editorial text-lg leading-tight font-semibold tracking-wide drop-shadow">
                    Tap to
                    <br />
                    Open
                  </span>
                </button>
              </div>

              <div className="mt-16 text-center">
                <p className="font-editorial text-sm tracking-[0.18em] text-[#e7d4ab] uppercase">
                  Wedding Invitation
                </p>
                <p className="mt-1 font-editorial text-base text-[#f6eee0]/90">
                  7 – 8 January 2027 · Chattogram
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
