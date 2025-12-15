import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { MAX_TRIES, MAX_WORD_LENGTH } from '../../lib/constants/game';
import { useWordsStore } from '../../stores/wordsStore';
import { normalizeText } from '../../utils/normalizeText';
import KeyButton from './key-button';

const KeyEnter = () => {
  const currentWord = useWordsStore((state) => state.currentWord);
  const setCurrentWord = useWordsStore((state) => state.setCurrentWord);

  const correctWord = useWordsStore((state) => state.correctWord);

  const tries = useWordsStore((state) => state.tries);
  const incrementTries = useWordsStore((state) => state.incrementTries);

  const setGameState = useWordsStore((state) => state.setGameState);

  const guessedWords = useWordsStore((state) => state.guessedWords);
  const setGuessedWords = useWordsStore((state) => state.setGuessedWords);

  const availableWords = useWordsStore((state) => state.availableWords);
  const hasDiacritics = useWordsStore((state) => state.hasDiacritics);

  const handleEnter = () => {
    if (currentWord.length !== MAX_WORD_LENGTH) {
      return;
    }

    const isValidWord = hasDiacritics
      ? availableWords.some((w) => w.toUpperCase() === currentWord.toUpperCase())
      : availableWords.some((w) => 
          normalizeText(w.toUpperCase()) === normalizeText(currentWord.toUpperCase())
        );

    if (!isValidWord) {
      toast.error('Slovo nie je platné');
      return;
    }

    setGuessedWords([...guessedWords, currentWord]);
    incrementTries();
    setCurrentWord('');

    const isCorrect = hasDiacritics
      ? currentWord === correctWord
      : normalizeText(currentWord) === normalizeText(correctWord);

    if (isCorrect) {
      setGameState('won');
      return;
    }

    if (tries + 1 >= MAX_TRIES) {
      setGameState('lost');
    }
  };

  useEffect(() => {
    function keyDownHandler(e: KeyboardEvent) {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleEnter();
      }
    }

    document.addEventListener('keydown', keyDownHandler);

    return () => {
      document.removeEventListener('keydown', keyDownHandler);
    };
  }, [handleEnter]);

  return (
    <KeyButton
      state="default"
      fontSize={12}
      title="Enter"
      isBig
      onClick={handleEnter}
    />
  );
};

export default KeyEnter;
