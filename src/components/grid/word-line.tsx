import { useWordsStore } from '../../stores/wordsStore';
import { normalizeText } from '../../utils/normalizeText';
import Letter from './letter';

interface Props {
  word: string;
  isWriting?: boolean;
}

const WordLine = ({ word, isWriting }: Props) => {
  const correctWord = useWordsStore((state) => state.correctWord);
  const hasDiacritics = useWordsStore((state) => state.hasDiacritics);

  const getLetterState = (letter: string, index: number) => {
    if (isWriting || letter === ' ') return 'default';
    
    const compareLetter = hasDiacritics ? letter : normalizeText(letter);
    const compareCorrectLetter = hasDiacritics ? correctWord[index] : normalizeText(correctWord[index]);
    const compareWord = hasDiacritics ? word : normalizeText(word);
    const compareCorrectWord = hasDiacritics ? correctWord : normalizeText(correctWord);
    
    if (compareCorrectLetter === compareLetter) return 'correct';

    // Count how many of this letter are in correct positions
    const correctCount = compareWord
      .split('')
      .filter((l, i) => l === compareLetter && compareCorrectWord[i] === compareLetter).length;
    // Count total occurrences of this letter in correct word
    const totalInCorrect = compareCorrectWord
      .split('')
      .filter((l) => l === compareLetter).length;
    // Count how many of this letter we've seen so far (including current)
    const seenSoFar = compareWord
      .split('')
      .slice(0, index + 1)
      .filter((l) => l === compareLetter).length;

    return seenSoFar <= totalInCorrect - correctCount
      ? 'misplaced'
      : 'incorrect';
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(5, 1fr)',
        gap: '8px',
      }}>
      {word
        .padEnd(5, ' ')
        .split('')
        .map((letter, index) => (
          <Letter
            key={index}
            state={getLetterState(letter, index)}
            letter={letter}
          />
        ))}
    </div>
  );
};

export default WordLine;
