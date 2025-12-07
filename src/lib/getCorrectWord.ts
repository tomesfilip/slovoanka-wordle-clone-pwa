import wordsFile from '../assets/data/word-list-original.json';

const USED_WORDS_KEY = 'usedWords';

const getUsedWords = async (): Promise<string[]> => {
  const stored = localStorage.getItem(USED_WORDS_KEY);
  return stored ? JSON.parse(stored) : [];
};

const saveUsedWords = async (usedWords: string[]) => {
  localStorage.setItem(USED_WORDS_KEY, JSON.stringify(usedWords));
};

const clearUsedWords = async () => {
  localStorage.removeItem(USED_WORDS_KEY);
};

export const getCorrectWord = async (): Promise<string> => {
  const usedWords = await getUsedWords();

  const availableWords = wordsFile.all_words.filter(
    (word: string) => !usedWords.includes(word),
  );

  if (availableWords.length === 0) {
    await clearUsedWords();
    return getCorrectWord();
  }

  const randomIndex = Math.floor(Math.random() * availableWords.length);
  const selectedWord = availableWords[randomIndex];

  await saveUsedWords([...usedWords, selectedWord]);

  console.log(selectedWord, 'Remaining:', availableWords.length - 1);
  return selectedWord.toUpperCase();
};

export const resetWordList = async () => {
  await clearUsedWords();
};
