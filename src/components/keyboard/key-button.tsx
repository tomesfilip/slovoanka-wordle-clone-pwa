import { useEffect, useState } from 'react';
import { useSystemTheme } from '../../hooks/use-system-theme';
import type { LetterStatus } from '../../lib/appTypes';
import {
  DIACRITICS_ROW,
  FIRST_ROW,
  SECOND_ROW,
  THIRD_ROW,
} from '../../lib/constants/game';

interface KeyButtonProps {
  state: LetterStatus;
  fontSize?: number;
  title: string;
  isBig?: boolean;
  onClick?: (letter?: string) => void;
}

const ALLOWED_KEYS = [
  ...FIRST_ROW,
  ...SECOND_ROW,
  ...THIRD_ROW,
  ...DIACRITICS_ROW,
];

const KeyButton = ({
  state,
  fontSize = 24,
  title,
  isBig,
  onClick,
}: KeyButtonProps) => {
  const scheme = useSystemTheme();
  // TODO: could be removed, use CSS pseudo classes instead
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    function keyDownHandler(e: KeyboardEvent) {
      const key = e.key.toUpperCase();
      if (!ALLOWED_KEYS.includes(key)) return;

      if (key === title.toUpperCase() && onClick) {
        e.preventDefault();
        setPressed(true);
        onClick?.(key);
        setTimeout(() => setPressed(false), 100);
      }
    }

    document.addEventListener('keydown', keyDownHandler);

    return () => {
      document.removeEventListener('keydown', keyDownHandler);
    };
  }, [title, onClick]);

  const bgVarMap: Record<LetterStatus, string> = {
    default: 'var(--letterBackground)',
    incorrect: 'var(--letterBackgroundWrong)',
    misplaced: 'var(--letterBackgroundMisplaced)',
    correct: 'var(--letterBackgroundCorrect)',
  };

  const textVarMap: Record<LetterStatus, string> = {
    default:
      scheme === 'dark'
        ? 'var(--letterTextInactive)'
        : 'var(--letterTextInactive)',
    incorrect: 'var(--letterTextActive)',
    misplaced: 'var(--letterTextActive)',
    correct: 'var(--letterTextActive)',
  };

  return (
    <button
      style={{
        backgroundColor: bgVarMap[state],
        flex: isBig ? 1.5 : 1,
        opacity: pressed ? 0.5 : 1,
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onClick={() => {
        // Web-safe fallback "haptic"
        if (navigator.vibrate) navigator.vibrate(10);
        onClick?.(title.toUpperCase());
      }}>
      <span
        style={{
          color: textVarMap[state],
          fontSize: fontSize,
          fontWeight: 'bold',
          textTransform: 'uppercase',
          lineHeight: '28px',
        }}>
        {title}
      </span>
    </button>
  );
};

export default KeyButton;
