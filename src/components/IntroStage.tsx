import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { cardConfig } from '../config/cardConfig';

export function IntroStage() {
  useEffect(() => {
    const colors = ['#D4AF37', '#F2E2B6', '#C69B4B', '#FFFFFF', '#E8D2A6'];

    const fireSubtleBurst = () => {
      confetti({
        particleCount: 28,
        spread: 70,
        startVelocity: 24,
        gravity: 0.55,
        ticks: 240,
        scalar: 0.85,
        origin: { x: 0.5, y: 0.32 },
        colors,
        disableForReducedMotion: true,
      });
    };

    const initialTimer = window.setTimeout(fireSubtleBurst, 220);

    const interval = window.setInterval(() => {
      confetti({
        particleCount: 7,
        angle: 90,
        spread: 110,
        startVelocity: 16,
        gravity: 0.42,
        ticks: 260,
        scalar: 0.72,
        origin: { x: 0.25 + Math.random() * 0.5, y: -0.05 },
        colors,
        disableForReducedMotion: true,
      });
    }, 2400);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section className="intro-stage" aria-label="Birthday Introduction">
      <p className="intro-eyebrow">{cardConfig.intro.eyebrow}</p>
      <h1 className="intro-headline">{cardConfig.intro.headline}</h1>
      <div className="intro-ornament" aria-hidden="true">
        <span className="intro-ornament-line" />
        <span className="intro-ornament-star">✦</span>
        <span className="intro-ornament-line intro-ornament-line--right" />
      </div>
    </section>
  );
}
