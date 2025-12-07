import { useWordsStore } from '../../stores/wordsStore';
import Letter from './letter';

interface Props {
  word: string;
  isWriting?: boolean;
}

const WordLine = ({ word, isWriting }: Props) => {
  const correctWord = useWordsStore((state) => state.correctWord);

  const getLetterState = (letter: string, index: number) => {
    if (isWriting || letter === ' ') return 'default';
    if (correctWord[index] === letter) return 'correct';

    // Count how many of this letter are in correct positions
    const correctCount = word
      .split('')
      .filter((l, i) => l === letter && correctWord[i] === letter).length;
    // Count total occurrences of this letter in correct word
    const totalInCorrect = correctWord
      .split('')
      .filter((l) => l === letter).length;
    // Count how many of this letter we've seen so far (including current)
    const seenSoFar = word
      .split('')
      .slice(0, index + 1)
      .filter((l) => l === letter).length;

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
