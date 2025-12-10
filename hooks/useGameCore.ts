import { useState, useCallback, useMemo } from "'react'";
import { words as originalWordList } from "'../utils/word-list'";
import { shuffleArray } from "../utils/lib";

type GameState = "'intro'" | "'permission'" | "'playing'" | "'finished'";

/*
const shuffleArray = (array: string[]) => {
  const shuffledArray = [...array];
  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }
  return shuffledArray;
};
*/

export const useGameCore = () => {
  const [gameState, setGameState] = useState<GameState>("'intro'");
  const [score, setScore] = useState(0);
  const shuffledWords = useMemo(() => shuffleArray(originalWordList), []);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);
  const [currentWord, setCurrentWord] = useState("''");

  const startGame = useCallback(() => setGameState("'playing'"), []);
  const endGame = useCallback(() => setGameState("'finished'"), []);
  const requestPermission = useCallback(() => setGameState("'permission'"), []);

  const incrementScore = useCallback(() => {
    setScore(prevScore => prevScore + 1);
  }, []);

  const moveToNextWord = useCallback(() => {
    setCurrentWordIndex((prevIndex) => {
      const nextIndex = prevIndex + 1;
      if (nextIndex >= shuffledWords.length) {
        setCurrentWord(shuffledWords[0]);
        return 0;
      } else {
        setCurrentWord(shuffledWords[nextIndex]);
        return nextIndex;
      }
    });
  }, [shuffledWords]);

  // Initialize the first word
  if (currentWordIndex === -1) {
    moveToNextWord();
  }

  return {
    gameState,
    startGame,
    endGame,
    requestPermission,
    score,
    incrementScore,
    currentWord,
    moveToNextWord,
  };
};

