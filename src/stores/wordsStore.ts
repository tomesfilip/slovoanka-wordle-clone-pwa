import { create } from 'zustand';
import wordsFile from '../assets/data/word-list-original.json';

type GameStateType = 'won' | 'lost' | 'default';

type WordsStoreType = {
  guessedWords: string[];
  tries: number;
  currentWord: string;
  gameState: GameStateType;
  correctWord: string;
  availableWords: string[];
};

type WordsStoreActions = {
  setGuessedWords: (words: string[]) => void;
  setCurrentWord: (word: string) => void;
  incrementTries: () => void;
  setGameState: (gameState: GameStateType) => void;
  setCorrectWord: (word: string) => void;
  resetGame: () => void;
};

const initialState: WordsStoreType = {
  guessedWords: [],
  tries: 0,
  currentWord: '',
  gameState: 'default',
  correctWord: '',
  availableWords: wordsFile.all_words,
};

export const useWordsStore = create<WordsStoreType & WordsStoreActions>()(
  (set) => ({
    ...initialState,
    setGuessedWords: (words: string[]) => set({ guessedWords: words }),
    setCurrentWord: (word: string) => set({ currentWord: word }),
    incrementTries: () => set((state) => ({ tries: state.tries + 1 })),
    setGameState: (gameState: GameStateType) => set({ gameState }),
    setCorrectWord: (word: string) => set({ correctWord: word }),
    resetGame: () => set(initialState),
  })
);
