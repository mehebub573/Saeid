import { useEffect, useState } from 'react';
import { WEDDING_DATA } from '../data/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(WEDDING_DATA.wedding.isoTarget).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days) },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section aria-labelledby="countdown-heading" className="px-6 py-4 text-center">
      <h2 id="countdown-heading" className="font-calligraphy text-4xl text-[#1b3b32] sm:text-5xl">
        Counting Down to Forever
      </h2>

      {timeLeft.isPast ? (
        <p className="mt-4 font-editorial text-lg italic text-[#464139]">
          Alhamdulillah — the wedding day has arrived.
        </p>
      ) : (
        <div className="mx-auto mt-6 grid max-w-[380px] grid-cols-4 divide-x divide-[#b8924a]/35 border-y border-[#b8924a]/35 py-4">
          {units.map((unit) => (
            <div key={unit.label} className="px-2 text-center">
              <div className="font-editorial text-3xl font-semibold tracking-tight text-[#1b3b32] tabular-nums sm:text-4xl">
                {unit.value}
              </div>
              <div className="mt-1 font-editorial text-[11px] font-medium tracking-[0.16em] text-[#6d5c40] uppercase">
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
