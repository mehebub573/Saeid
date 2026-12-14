import { useEffect, useRef, useState } from 'react';
import { CalendarPlus, Check } from 'lucide-react';
import { WEDDING_DATA, downloadWeddingCalendarICS } from '../data/weddingData';

const CONFETTI_PIECES = [
  { id: 1, left: '18%', tx: '-26px', color: '#D7B56C', delay: '0s', dur: '1.7s' },
  { id: 2, left: '30%', tx: '-14px', color: '#1B3B32', delay: '0.08s', dur: '1.9s' },
  { id: 3, left: '42%', tx: '8px', color: '#E4C680', delay: '0.04s', dur: '1.6s' },
  { id: 4, left: '54%', tx: '18px', color: '#8C672A', delay: '0.12s', dur: '2.0s' },
  { id: 5, left: '66%', tx: '-12px', color: '#245244', delay: '0.06s', dur: '1.8s' },
  { id: 6, left: '78%', tx: '24px', color: '#D7B56C', delay: '0.15s', dur: '1.75s' },
  { id: 7, left: '24%', tx: '15px', color: '#C59E52', delay: '0.18s', dur: '1.85s' },
  { id: 8, left: '60%', tx: '-20px', color: '#1B3B32', delay: '0.1s', dur: '1.95s' },
];

export function ScratchHeartReveal() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [calendarSaved, setCalendarSaved] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const size = 240;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    // Draw emerald glitter foil inside heart clip path
    ctx.save();
    ctx.beginPath();
    drawHeartPath(ctx, size / 2, size / 2 + 8, 96);
    ctx.clip();

    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#3C6A5B');
    grad.addColorStop(0.45, '#254C40');
    grad.addColorStop(1, '#16342B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle metallic speckle texture across the emerald heart
    for (let i = 0; i < 420; i++) {
      const x = ((i * 73) % size);
      const y = ((i * 137) % size);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(232, 206, 142, 0.35)' : 'rgba(255, 255, 255, 0.14)';
      ctx.fillRect(x, y, i % 5 === 0 ? 2 : 1.2, i % 5 === 0 ? 2 : 1.2);
    }

    ctx.restore();

    // Subtle antique gold outline around the heart
    ctx.beginPath();
    drawHeartPath(ctx, size / 2, size / 2 + 8, 96);
    ctx.strokeStyle = 'rgba(184, 146, 74, 0.7)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }, []);

  const checkRevealProgress = () => {
    if (isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let totalOpaque = 0;
    let cleared = 0;

    // Sample every 16th pixel for instant performance
    for (let i = 3; i < data.length; i += 64) {
      if (data[i] === 0) {
        cleared++;
      } else {
        totalOpaque++;
      }
    }

    const total = cleared + totalOpaque;
    if (total > 0 && cleared / total > 0.56) {
      setIsRevealed(true);
    }
  };

  const scratchAtPoint = (clientX: number, clientY: number) => {
    if (isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 240;
    const y = ((clientY - rect.top) / rect.height) * 240;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      checkRevealProgress();
    }
  };

  const handleSaveDate = () => {
    downloadWeddingCalendarICS();
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 3500);
  };

  return (
    <section aria-labelledby="scratch-reveal-heading" className="relative px-6 py-4 text-center">
      <h2
        id="scratch-reveal-heading"
        className="font-calligraphy text-4xl text-[#1b3b32] sm:text-5xl"
      >
        {isRevealed ? 'Our forever begins' : 'Scratch to Reveal'}
      </h2>

      {!isRevealed && (
        <p className="mt-1.5 font-editorial text-sm tracking-wide text-[#5a554c]">
          Gently rub the emerald heart with your finger or cursor
        </p>
      )}

      {/* Confetti burst when heart is revealed */}
      {isRevealed && (
        <div className="pointer-events-none relative mx-auto h-0 w-60 overflow-visible" aria-hidden="true">
          {CONFETTI_PIECES.map((piece) => (
            <span
              key={piece.id}
              className="animate-confetti absolute top-2 h-2.5 w-2.5 rounded-sm"
              style={
                {
                  left: piece.left,
                  backgroundColor: piece.color,
                  '--tx': piece.tx,
                  '--delay': piece.delay,
                  '--dur': piece.dur,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      {/* Heart Container */}
      <div className="relative mx-auto mt-4 flex h-[240px] w-[240px] items-center justify-center select-none">
        {/* Revealed parchment heart beneath */}
        <div className="relative flex h-full w-full items-center justify-center">
          <svg
            viewBox="0 0 240 240"
            className="absolute inset-0 h-full w-full drop-shadow-[0_6px_16px_rgba(30,50,42,0.12)]"
            aria-hidden="true"
          >
            <path
              d="M120 208 C120 208 26 146 26 78 C26 44 52 24 80 24 C100 24 114 36 120 48 C126 36 140 24 160 24 C188 24 214 44 214 78 C214 146 120 208 120 208 Z"
              fill="#F5EFE3"
              stroke="#B8924A"
              strokeWidth="2.2"
            />
          </svg>

          <div className="relative z-0 px-6 pb-4 text-center">
            <p className="font-editorial text-xs font-semibold tracking-[0.18em] text-[#8c672a] uppercase">
              You&apos;re Invited
            </p>
            <p className="mt-1.5 font-editorial text-xl font-semibold text-[#1b3b32]">
              {WEDDING_DATA.wedding.date}
            </p>
            <p className="font-editorial text-sm italic text-[#464139]">
              {WEDDING_DATA.wedding.day} · 7:30 PM
            </p>
          </div>
        </div>

        {/* Scratchable Emerald Foil Canvas */}
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            isDrawingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratchAtPoint(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDrawingRef.current) return;
            scratchAtPoint(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            isDrawingRef.current = false;
            checkRevealProgress();
          }}
          onPointerCancel={() => {
            isDrawingRef.current = false;
          }}
          className={`absolute inset-0 z-10 h-full w-full touch-none cursor-grab active:cursor-grabbing transition-opacity duration-500 ${
            isRevealed ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
          aria-label="Scratchable emerald heart revealing wedding date"
        />
      </div>

      {!isRevealed && (
        <button
          type="button"
          onClick={() => setIsRevealed(true)}
          className="mt-1 font-editorial text-xs tracking-wider text-[#6e6454] underline underline-offset-4 transition hover:text-[#1b3b32]"
        >
          Tap here to reveal directly
        </button>
      )}

      {/* Save the Date CTA matching deep emerald pill/rounded button in video */}
      <div className="mt-5 flex flex-col items-center">
        <button
          type="button"
          onClick={handleSaveDate}
          className="inline-flex items-center gap-2.5 rounded-lg bg-[#1b3b32] px-7 py-3 font-editorial text-sm font-semibold tracking-[0.14em] text-[#f5efe4] uppercase shadow-[0_8px_20px_rgba(27,59,50,0.28)] transition duration-200 hover:bg-[#234d41] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3b32]"
        >
          {calendarSaved ? (
            <>
              <Check className="h-4 w-4 text-[#e5c57d]" />
              <span>Added to Calendar</span>
            </>
          ) : (
            <>
              <CalendarPlus className="h-4 w-4 text-[#e5c57d]" />
              <span>Save the Date</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}

function drawHeartPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number
) {
  const topCurveHeight = size * 0.3;
  ctx.moveTo(cx, cy + size * 0.65);
  ctx.bezierCurveTo(
    cx - size * 0.95,
    cy + size * 0.15,
    cx - size * 0.95,
    cy - size * 0.55,
    cx - size * 0.48,
    cy - size * 0.62
  );
  ctx.bezierCurveTo(
    cx - size * 0.18,
    cy - size * 0.66,
    cx,
    cy - topCurveHeight,
    cx,
    cy - size * 0.32
  );
  ctx.bezierCurveTo(
    cx,
    cy - topCurveHeight,
    cx + size * 0.18,
    cy - size * 0.66,
    cx + size * 0.48,
    cy - size * 0.62
  );
  ctx.bezierCurveTo(
    cx + size * 0.95,
    cy - size * 0.55,
    cx + size * 0.95,
    cy + size * 0.15,
    cx,
    cy + size * 0.65
  );
  ctx.closePath();
}
