'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function ConfettiTrigger({ autoPlay = true }: { autoPlay?: boolean }) {
  useEffect(() => {
    if (!autoPlay) return;

    // First burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f59e0b', '#ec4899', '#8b5cf6', '#10b981', '#3b82f6'],
    });

    // Secondary cannon from left and right
    const timeout = setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
      });
    }, 400);

    return () => clearTimeout(timeout);
  }, [autoPlay]);

  return null;
}
