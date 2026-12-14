import React from 'react';

export function MughalTopArch() {
  return (
    <div className="pointer-events-none relative w-full overflow-hidden select-none">
      <svg
        viewBox="0 0 600 265"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="goldFoil" x1="0" y1="0" x2="600" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9E7735" />
            <stop offset="35%" stopColor="#D7B56C" />
            <stop offset="65%" stopColor="#B88E44" />
            <stop offset="100%" stopColor="#8C672A" />
          </linearGradient>
          <linearGradient id="emeraldArch" x1="0" y1="0" x2="600" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#14322A" />
            <stop offset="50%" stopColor="#1E463B" />
            <stop offset="100%" stopColor="#132F27" />
          </linearGradient>
        </defs>

        {/* Outer spandrel fill: deep forest emerald inside ornate corners */}
        <path
          d="M0 0 H600 V245 C565 180 515 118 445 92 C382 68 332 55 300 24 C268 55 218 68 155 92 C85 118 35 180 0 245 Z"
          fill="url(#emeraldArch)"
        />

        {/* Delicate gold arabesque vine swirls in the top corners */}
        <g stroke="url(#goldFoil)" strokeWidth="1.35" strokeLinecap="round" opacity="0.9">
          <path d="M22 24 C65 20 105 42 128 72 C95 85 52 75 26 48 Z" fill="#1C4237" />
          <path d="M578 24 C535 20 495 42 472 72 C505 85 548 75 574 48 Z" fill="#1C4237" />
          <path d="M30 108 C55 92 88 94 108 118 C82 132 48 130 28 112" />
          <path d="M570 108 C545 92 512 94 492 118 C518 132 552 130 572 112" />
          <circle cx="72" cy="48" r="7" fill="#D7B56C" fillOpacity="0.28" />
          <circle cx="528" cy="48" r="7" fill="#D7B56C" fillOpacity="0.28" />
          <circle cx="44" cy="78" r="4" fill="#D7B56C" />
          <circle cx="556" cy="78" r="4" fill="#D7B56C" />
        </g>

        {/* Scalloped Mughal arch gold double outline */}
        <path
          d="M0 248 Q26 196 58 175 Q80 144 115 130 Q145 100 188 92 Q226 68 265 60 Q286 42 300 22 Q314 42 335 60 Q374 68 412 92 Q455 100 485 130 Q520 144 542 175 Q574 196 600 248"
          stroke="url(#goldFoil)"
          strokeWidth="3.2"
          fill="none"
        />
        <path
          d="M10 256 Q34 208 66 188 Q88 158 122 144 Q152 115 194 106 Q230 82 268 74 Q288 57 300 38 Q312 57 332 74 Q370 82 406 106 Q448 115 478 144 Q512 158 534 188 Q566 208 590 256"
          stroke="url(#goldFoil)"
          strokeWidth="1.5"
          strokeDasharray="3 4"
          fill="none"
        />

        {/* Top crown floral finial */}
        <g transform="translate(300, 20)" fill="url(#goldFoil)">
          <path d="M0 -14 C6 -6 6 2 0 10 C-6 2 -6 -6 0 -14 Z" />
          <path d="M-16 0 C-9 -4 -4 0 0 6 C-6 6 -12 4 -16 0 Z" />
          <path d="M16 0 C9 -4 4 0 0 6 C6 6 12 4 16 0 Z" />
        </g>

        {/* Tiny hanging floral drops along inner scallop peaks */}
        {[122, 194, 268, 332, 406, 478].map((x, idx) => (
          <circle
            key={x}
            cx={x}
            cy={idx === 2 || idx === 3 ? 78 : idx === 1 || idx === 4 ? 110 : 148}
            r="3.2"
            fill="url(#goldFoil)"
          />
        ))}
      </svg>
    </div>
  );
}

export function SectionArchDivider() {
  return (
    <div className="my-8 flex w-full items-center justify-center px-4 select-none" aria-hidden="true">
      <svg viewBox="0 0 520 92" fill="none" className="w-full max-w-[440px] h-auto">
        <defs>
          <linearGradient id="divGold" x1="0" y1="0" x2="520" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9C7636" stopOpacity="0.2" />
            <stop offset="25%" stopColor="#C49A4E" />
            <stop offset="50%" stopColor="#8E682B" />
            <stop offset="75%" stopColor="#C49A4E" />
            <stop offset="100%" stopColor="#9C7636" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Ornamental scalloped arch bridge */}
        <path
          d="M12 72 Q68 72 108 56 Q152 38 196 34 Q236 30 260 12 Q284 30 324 34 Q368 38 412 56 Q452 72 508 72"
          stroke="url(#divGold)"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M36 78 Q88 76 128 62 Q170 46 212 42 Q242 38 260 24 Q278 38 308 42 Q350 46 392 62 Q432 76 484 78"
          stroke="#1E463B"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          fill="none"
        />

        {/* Center floral jewel */}
        <g transform="translate(260, 14)">
          <path d="M0 -10 L5 0 L0 10 L-5 0 Z" fill="#1B3B32" stroke="#C49A4E" strokeWidth="1.2" />
          <circle cx="-16" cy="10" r="2.2" fill="#B88E44" />
          <circle cx="16" cy="10" r="2.2" fill="#B88E44" />
        </g>

        {/* Botanical side leaves */}
        <path d="M165 44 C172 34 185 33 190 40 C180 46 172 46 165 44 Z" fill="#B88E44" fillOpacity="0.7" />
        <path d="M355 44 C348 34 335 33 330 40 C340 46 348 46 355 44 Z" fill="#B88E44" fillOpacity="0.7" />
        <line x1="20" y1="84" x2="500" y2="84" stroke="url(#divGold)" strokeWidth="0.9" strokeOpacity="0.5" />
      </svg>
    </div>
  );
}

export function SideLatticeBorders() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 sm:w-6 border-r border-[#b8924a]/35"
        style={{
          backgroundImage:
            'repeating-linear-gradient(180deg, rgba(24,58,48,0.16) 0px, rgba(24,58,48,0.16) 14px, rgba(184,146,74,0.28) 14px, rgba(184,146,74,0.28) 16px, transparent 16px, transparent 28px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-4 sm:w-6 border-l border-[#b8924a]/35"
        style={{
          backgroundImage:
            'repeating-linear-gradient(180deg, rgba(24,58,48,0.16) 0px, rgba(24,58,48,0.16) 14px, rgba(184,146,74,0.28) 14px, rgba(184,146,74,0.28) 16px, transparent 16px, transparent 28px)',
        }}
      />
    </>
  );
}

export function FloatingButterflies({ active }: { active: boolean }) {
  if (!active) return null;

  const butterflies = [
    { id: 1, left: '16%', top: '34%', delay: '0.2s', dur: '4.4s', size: 22 },
    { id: 2, left: '78%', top: '30%', delay: '0.45s', dur: '4.8s', size: 20 },
    { id: 3, left: '28%', top: '52%', delay: '0.7s', dur: '5.1s', size: 18 },
    { id: 4, left: '68%', top: '48%', delay: '0.9s', dur: '4.6s', size: 24 },
    { id: 5, left: '48%', top: '38%', delay: '0.35s', dur: '5.3s', size: 19 },
    { id: 6, left: '38%', top: '62%', delay: '1.1s', dur: '4.9s', size: 16 },
  ];

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[480px] overflow-hidden" aria-hidden="true">
      {butterflies.map((b) => (
        <svg
          key={b.id}
          width={b.size}
          height={b.size}
          viewBox="0 0 32 32"
          fill="none"
          className="animate-butterfly absolute opacity-0"
          style={
            {
              left: b.left,
              top: b.top,
              '--delay': b.delay,
              '--dur': b.dur,
            } as React.CSSProperties
          }
        >
          <path
            d="M15 16 C10 8 3 6 4 13 C5 18 11 19 15 17 Z"
            fill="#D8B671"
            fillOpacity="0.88"
            stroke="#8B6629"
            strokeWidth="0.7"
          />
          <path
            d="M17 16 C22 8 29 6 28 13 C27 18 21 19 17 17 Z"
            fill="#E5C886"
            fillOpacity="0.88"
            stroke="#8B6629"
            strokeWidth="0.7"
          />
          <path
            d="M15 17 C11 19 7 24 11 26 C14 27 15 22 15.5 18 Z"
            fill="#C79F53"
            fillOpacity="0.85"
          />
          <path
            d="M17 17 C21 19 25 24 21 26 C18 27 17 22 16.5 18 Z"
            fill="#C79F53"
            fillOpacity="0.85"
          />
          <line x1="16" y1="12" x2="16" y2="23" stroke="#5A4014" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      ))}
    </div>
  );
}
