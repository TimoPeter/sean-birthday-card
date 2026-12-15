import { cardConfig } from '../config/cardConfig';

export type ButtonTheme = 'elegant' | 'twist' | 'party';

interface NextButtonProps {
  theme: ButtonTheme;
  onClick: () => void;
}

export function NextButton({ theme, onClick }: NextButtonProps) {
  return (
    <nav className="next-dock" aria-label="Card Navigation">
      <button
        type="button"
        className={`next-btn next-btn--${theme}`}
        onClick={onClick}
      >
        {cardConfig.nextButtonLabel}
      </button>
    </nav>
  );
}
