import React, { useState, useEffect } from 'react';
import { CountdownTime } from '../types';

const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2026-05-01T00:00:00'); // Set to May 1, 2026

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const TimeUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="flex flex-col items-center group">
      <div className="bg-gradient-card border border-cyan-500/30 rounded-xl p-6 min-w-[90px] transition-all duration-300 group-hover:border-cyan-500/60 group-hover:shadow-lg group-hover:shadow-cyan-500/20 group-hover:-translate-y-1">
        <span className="text-4xl font-bold bg-gradient-accent bg-clip-text text-transparent">{String(value).padStart(2, '0')}</span>
      </div>
      <span className="text-accent-cyan mt-3 text-sm font-bold uppercase tracking-wider">{label}</span>
    </div>
  );

  return (
    <div className="flex justify-center items-center space-x-8">
      <TimeUnit value={timeLeft.days} label="Days" />
      <TimeUnit value={timeLeft.hours} label="Hours" />
      <TimeUnit value={timeLeft.minutes} label="Minutes" />
      <TimeUnit value={timeLeft.seconds} label="Seconds" />
    </div>
  );
};

export default CountdownTimer;
