import { useEffect } from 'react';
import { useWordsStore } from '../../stores/wordsStore';
import KeyButton from './key-button';

const KeyBackspace = () => {
  const currentWord = useWordsStore((state) => state.currentWord);
  const setCurrentWord = useWordsStore((state) => state.setCurrentWord);

  const handleBackSpace = () => {
    setCurrentWord(currentWord.slice(0, currentWord.length - 1));
  };

  useEffect(() => {
    function keyDownHandler(e: KeyboardEvent) {
      if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackSpace();
      }
    }

    document.addEventListener('keydown', keyDownHandler);

    return () => {
      document.removeEventListener('keydown', keyDownHandler);
    };
  }, [handleBackSpace]);

  return (
    <KeyButton
      state="default"
      fontSize={12}
      title="Back"
      isBig
      onClick={handleBackSpace}
    />
  );
};

export default KeyBackspace;
