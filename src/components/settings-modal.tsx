import { useWordsStore } from '../stores/wordsStore';

interface Props {
  isOpened: boolean;
  setIsOpened: (isOpened: boolean) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const SettingsModal = ({
  isOpened,
  setIsOpened,
  theme,
  toggleTheme,
}: Props) => {
  const hasDiacritics = useWordsStore((state) => state.hasDiacritics);
  const setHasDiacritics = useWordsStore((state) => state.setHasDiacritics);
  return (
    <dialog
      open={isOpened}
      style={{
        display: isOpened ? 'flex' : 'none',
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
          position: 'relative',
        }}>
        <button
          onClick={() => setIsOpened(false)}
          style={{
            width: 28,
            height: 28,
            position: 'absolute',
            background: 'white',
            border: '1px solid black',
            top: 8,
            right: 8,
          }}
          aria-label="Zavrieť modal">
          ✖️
        </button>
        <h2 style={{ color: 'var(--letterTextInactive)', marginBottom: 12 }}>
          Nastavenia
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            style={{
              padding: '6px 12px',
            }}
            onClick={() => setHasDiacritics(!hasDiacritics)}>
            {hasDiacritics ? 'Vypnúť' : 'Zapnúť'} diakritiku
          </button>
          <button
            style={{
              padding: '6px 12px',
            }}
            onClick={toggleTheme}>
            {theme === 'light' ? 'Tmavý' : 'Svetlý'} mód
          </button>
        </div>
      </div>
    </dialog>
  );
};

export default SettingsModal;
