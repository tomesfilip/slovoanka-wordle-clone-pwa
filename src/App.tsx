import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import PWABadge from './PWABadge.tsx';
import GameEndModal from './components/game-end-modal.tsx';
import WordLine from './components/grid/word-line.tsx';
import Keyboard from './components/keyboard/keyboard.tsx';
import { getCorrectWord } from './lib/getCorrectWord.ts';
import { useWordsStore } from './stores/wordsStore.ts';

const App = () => {
  const guessedWords = useWordsStore((state) => state.guessedWords);

  const currentWord = useWordsStore((state) => state.currentWord);

  const setCorrectWord = useWordsStore((state) => state.setCorrectWord);

  const tries = useWordsStore((state) => state.tries);

  useEffect(() => {
    const initWord = async () => {
      const word = await getCorrectWord();
      setCorrectWord(word);
    };
    initWord();
  }, [setCorrectWord]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
      }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 64,
          maxWidth: 500,
        }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}>
          {Array.from({ length: 5 }).map((_, index) => {
            if (index < tries) {
              return <WordLine key={index} word={guessedWords[index]} />;
            } else if (index === tries) {
              return <WordLine key={index} word={currentWord} isWriting />;
            }
            return <WordLine key={index} word="     " />;
          })}
        </div>
        <Keyboard />
      </div>
      <PWABadge />
      <GameEndModal />
      <Toaster position="top-center" />
    </div>
  );
};

export default App;
