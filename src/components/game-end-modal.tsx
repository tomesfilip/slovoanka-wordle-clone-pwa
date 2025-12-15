import { getCorrectWord } from '../lib/getCorrectWord';
import { useWordsStore } from '../stores/wordsStore';

const GameEndModal = () => {
  const gameState = useWordsStore((state) => state.gameState);
  const resetGame = useWordsStore((state) => state.resetGame);
  const setCorrectWord = useWordsStore((state) => state.setCorrectWord);
  const correctWord = useWordsStore((state) => state.correctWord);

  const handlePlayAgain = async () => {
    resetGame();
    const word = await getCorrectWord();
    setCorrectWord(word);
  };

  const isVisible = gameState !== 'default';

  return (
    <dialog
      open={isVisible}
      style={{
        display: isVisible ? 'flex' : 'none',
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        margin: 0,
        border: 'none',
        zIndex: 1000,

        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <div
        style={{
          padding: 32,
          borderRadius: 12,
          backgroundColor: 'var(--background)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          minWidth: 250,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
        }}>
        <p
          style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: 'var(--letter-text-active)',
          }}>
          {gameState === 'won' ? '🎉 Vyhrávaš!' : '😔 Koniec hry'}
        </p>
        <p
          style={{
            fontSize: 16,
            textAlign: 'center',
            color: 'var(--letter-text-active)',
          }}>
          Hádané slovo bolo:{' '}
          <span style={{ fontWeight: 'bold' }}>{correctWord}</span>
        </p>
        <a
          style={{
            fontSize: 14,
            color: 'var(--letter-text-active)',
            textDecoration: 'underline',
          }}
          href={`https://slovnik.aktuality.sk/pravopis/kratky-slovnik/?q=${correctWord.toLowerCase()}`}
          target="_blank"
          rel="noopener noreferrer">
          čo to znamená?
        </a>
        <button
          style={{
            backgroundColor: 'var(--letterBackgroundCorrect)',
            padding: '12px 24px',
            borderRadius: 8,
            border: 'none',
            cursor: 'pointer',
          }}
          onClick={handlePlayAgain}>
          <span
            style={{
              color: 'white',
              fontSize: 16,
              fontWeight: 'bold',
            }}>
            Hrať znova
          </span>
        </button>
      </div>
    </dialog>
  );
};

export default GameEndModal;
