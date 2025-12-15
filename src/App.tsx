import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import PWABadge from './PWABadge.tsx';
import GameEndModal from './components/game-end-modal.tsx';
import WordLine from './components/grid/word-line.tsx';
import Keyboard from './components/keyboard/keyboard.tsx';
import SettingsModal from './components/settings-modal.tsx';
import { getCorrectWord } from './lib/getCorrectWord.ts';
import { useWordsStore } from './stores/wordsStore.ts';
import { useTheme } from './hooks/use-theme.ts';

const App = () => {
  const [isSettingsOpened, setIsSettingsOpened] = useState(false);
  const [theme, toggleTheme] = useTheme();

  const guessedWords = useWordsStore((state) => state.guessedWords);
  const currentWord = useWordsStore((state) => state.currentWord);
  const tries = useWordsStore((state) => state.tries);

  const setCorrectWord = useWordsStore((state) => state.setCorrectWord);

  useEffect(() => {
    const initWord = async () => {
      const word = await getCorrectWord();
      setCorrectWord(word);
    };
    initWord();
  }, [setCorrectWord]);

  return (
    <>
      <header
        style={{
          margin: '0 auto',
          width: '100%',
          maxWidth: 800,
          display: 'flex',
          justifyContent: 'flex-end',
          padding: '16px',
        }}>
        <button
          onClick={() => setIsSettingsOpened(true)}
          style={{
            padding: '8px 16px',
          }}
          aria-label="Nastavenia">
          ⚙️ Nastavenia
        </button>
      </header>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          width: '100%',
          padding: '0 16px',
          margin: '0 auto',
          maxWidth: 800,
          gap: 64,
        }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            maxWidth: 500,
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
        <PWABadge />
        <SettingsModal
          isOpened={isSettingsOpened}
          setIsOpened={setIsSettingsOpened}
          theme={theme}
          toggleTheme={toggleTheme}
        />
        <GameEndModal />
        <Toaster position="top-center" />
      </div>
    </>
  );
};

export default App;
