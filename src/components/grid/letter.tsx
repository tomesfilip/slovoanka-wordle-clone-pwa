import { useSystemTheme } from '../../hooks/use-system-theme';
import type { LetterStatus } from '../../lib/appTypes';

interface LetterProps {
  state: LetterStatus;
  letter?: string;
}

const Letter = ({ state, letter }: LetterProps) => {
  const scheme = useSystemTheme();

  const bgVarMap: Record<LetterStatus, string> = {
    default: 'var(--letterBackground)',
    incorrect: 'var(--letterBackgroundWrong)',
    misplaced: 'var(--letterBackgroundMisplaced)',
    correct: 'var(--letterBackgroundCorrect)',
  };

  const colorText =
    scheme === 'dark'
      ? 'var(--letterTextActive)'
      : state === 'default'
        ? 'var(--letterTextInactive)'
        : 'var(--letterTextActive)';

  return (
    <div
      style={{
        borderWidth: 2,
        height: 60,
        width: 60,
        borderColor: 'var(--letterBorder)',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bgVarMap[state],
        display: 'flex',
        zIndex: 1,
      }}>
      {
        <span
          style={{
            textAlign: 'center',
            color: colorText,
            fontSize: 24,
            lineHeight: '28px',
            fontWeight: 'bold',
          }}>
          {letter}
        </span>
      }
    </div>
  );
};

export default Letter;
