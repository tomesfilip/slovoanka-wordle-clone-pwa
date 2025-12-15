import {
  DIACRITICS_ROW,
  FIRST_ROW,
  SECOND_ROW,
  THIRD_ROW,
} from '../../lib/constants/game';
import { useWordsStore } from '../../stores/wordsStore';
import { normalizeText } from '../../utils/normalizeText';
import KeyBackspace from './key-backspace';
import KeyButton from './key-button';
import KeyEnter from './key-enter';

interface KeyboardRowProps {
  letters: string[];
  hasEnter?: boolean;
  hasBackspace?: boolean;
}

const KeyboardRow = ({ letters, hasEnter, hasBackspace }: KeyboardRowProps) => {
  const currentWord = useWordsStore((state) => state.currentWord);
  const setCurrentWord = useWordsStore((state) => state.setCurrentWord);

  const guessedWords = useWordsStore((state) => state.guessedWords);
  const correctWord = useWordsStore((state) => state.correctWord);
  const hasDiacritics = useWordsStore((state) => state.hasDiacritics);

  const handleAddLetter = (letter?: string) => {
    if (!letter) return;
    if (currentWord.length >= 5) return;
    setCurrentWord(currentWord + letter);
  };

  const getKeyState = (letter: string) => {
    const compareLetter = hasDiacritics ? letter : normalizeText(letter);
    const compareGuessedWords = hasDiacritics ? guessedWords : guessedWords.map(normalizeText);
    const compareCorrectWord = hasDiacritics ? correctWord : normalizeText(correctWord);
    const allGuessedLetters = compareGuessedWords.join('');

    if (!allGuessedLetters.includes(compareLetter)) return 'default';
    if (!compareCorrectWord.includes(compareLetter)) return 'incorrect';

    for (let wordIndex = 0; wordIndex < compareGuessedWords.length; wordIndex++) {
      const word = compareGuessedWords[wordIndex];
      for (let i = 0; i < word.length; i++) {
        if (word[i] === compareLetter && compareCorrectWord[i] === compareLetter) {
          return 'correct';
        }
      }
    }

    return 'misplaced';
  };

  return (
    <div
      style={{ display: 'flex', gap: 6, width: '100%', margin: '0 auto 8px' }}>
      {hasEnter && <KeyEnter />}
      {letters.map((letter) => (
        <KeyButton
          key={letter}
          title={letter}
          onClick={handleAddLetter}
          state={getKeyState(letter)}
        />
      ))}
      {hasBackspace && <KeyBackspace />}
    </div>
  );
};

const Keyboard = () => {
  const hasDiacritics = useWordsStore((state) => state.hasDiacritics);

  return (
    <div
      style={{
        height: 'auto',
        width: '100%',
      }}>
      {hasDiacritics && <KeyboardRow letters={DIACRITICS_ROW} />}

      <KeyboardRow letters={FIRST_ROW} />
      <KeyboardRow letters={SECOND_ROW} />
      <KeyboardRow letters={THIRD_ROW} hasEnter hasBackspace />
    </div>
  );
};

export default Keyboard;
