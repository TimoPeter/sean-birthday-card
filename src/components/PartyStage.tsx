import { useEffect, useRef, useState, type CSSProperties } from 'react';
import confetti from 'canvas-confetti';
import { cardConfig, type PartyItem } from '../config/cardConfig';

interface PartyStageProps {
  /** 1..4 corresponding to Klick 1..4 in Party-Eskalation */
  partyStep: number;
}

function PartyGifCard({ item }: { item: PartyItem }) {
  const [src, setSrc] = useState(item.gifLocalPath);
  const [loaded, setLoaded] = useState(false);

  const cardStyle = {
    '--card-accent': item.accentColor,
    '--card-shadow': item.shadowColor,
    '--card-tilt': `${item.tiltDeg}deg`,
  } as CSSProperties;

  return (
    <article className="party-card" style={cardStyle}>
      <span className="party-card-badge">{item.badge}</span>
      <h2 className="party-card-text">{item.text}</h2>
      <div className="party-gif-frame">
        {!loaded && <div className="party-gif-shimmer" aria-hidden="true" />}
        <img
          src={src}
          alt={item.gifAlt}
          className={`party-gif-img ${loaded ? 'party-gif-img--loaded' : ''}`}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => {
            if (src !== item.gifFallbackUrl) {
              setSrc(item.gifFallbackUrl);
            }
          }}
        />
      </div>
    </article>
  );
}

export function PartyStage({ partyStep }: PartyStageProps) {
  const visibleItemsCount = Math.min(partyStep, cardConfig.party.items.length);
  const showFinale = partyStep >= 4;

  const latestCardRef = useRef<HTMLDivElement | null>(null);
  const finaleRef = useRef<HTMLDivElement | null>(null);

  // Smoothly scroll newly revealed content into view on smaller viewports
  useEffect(() => {
    const target = showFinale ? finaleRef.current : latestCardRef.current;
    if (!target) return;

    const timer = window.setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 120);

    return () => window.clearTimeout(timer);
  }, [partyStep, showFinale]);

  // Trigger a massive multi-wave confetti explosion on Finale (Klick 4)
  useEffect(() => {
    if (!showFinale) return;

    const partyColors = [
      '#FF1E8E',
      '#00F0FF',
      '#C6FF00',
      '#FFE600',
      '#8B2CFF',
      '#FFFFFF',
    ];

    const fireBigCenter = () => {
      confetti({
        particleCount: 110,
        spread: 115,
        startVelocity: 48,
        origin: { x: 0.5, y: 0.55 },
        colors: partyColors,
        scalar: 1.15,
        disableForReducedMotion: true,
      });
    };

    const fireSideCannons = () => {
      confetti({
        particleCount: 65,
        angle: 60,
        spread: 68,
        startVelocity: 55,
        origin: { x: 0, y: 0.72 },
        colors: partyColors,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 65,
        angle: 120,
        spread: 68,
        startVelocity: 55,
        origin: { x: 1, y: 0.72 },
        colors: partyColors,
        disableForReducedMotion: true,
      });
    };

    fireBigCenter();
    const t1 = window.setTimeout(fireSideCannons, 220);
    const t2 = window.setTimeout(fireBigCenter, 580);
    const t3 = window.setTimeout(fireSideCannons, 950);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [showFinale]);

  const visibleItems = cardConfig.party.items.slice(0, visibleItemsCount);

  return (
    <section
      className={`party-stage ${showFinale ? 'party-stage--finale' : ''}`}
      aria-label="Party Escalation"
    >
      <div className="party-ticker" aria-hidden="true">
        <div className="party-ticker-track">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span key={idx} className="party-ticker-item">
              {cardConfig.party.tickerText}
            </span>
          ))}
        </div>
      </div>

      <div className="party-container">
        <div className={`party-grid party-grid--count-${visibleItemsCount}`}>
          {visibleItems.map((item, idx) => {
            const isNewest = idx === visibleItemsCount - 1 && !showFinale;
            return (
              <div
                key={item.id}
                ref={isNewest ? latestCardRef : undefined}
                style={{ width: '100%', display: 'flex' }}
              >
                <PartyGifCard item={item} />
              </div>
            );
          })}
        </div>

        {showFinale && (
          <div
            ref={finaleRef}
            className="party-finale"
            role="region"
            aria-label="Birthday Finale"
          >
            <div className="party-finale-yolo">
              {cardConfig.party.finale.yolo}
            </div>
            <h1 className="party-finale-headline">
              {cardConfig.party.finale.headline}
            </h1>
          </div>
        )}
      </div>
    </section>
  );
}
