import { useCallback, useEffect } from "'react'";
import { useGameState } from "'./useGameState'";
import { useWordManager } from "'./useWordManager'";
import { useScoreManager } from "'./useScoreManager'";
import { useTimer } from "'./useTimer'";
import { useGameSounds } from "'./useGameSounds'";
import { usePressureSound } from "'./usePressureSound'";

export const useGameLogic = (onGameEnd: (score: number) => void) => {
  const { gameState, startGame, endGame } = useGameState();
  const { currentWord, nextWord } = useWordManager();
  const { score, incrementScore } = useScoreManager();
  const { playSound } = useGameSounds();
  const { timeLeft, startTimer } = useTimer(60, () => {
    playSound("'timeUp'");
    endGame();
  });
  const { isPressurePlaying, stopPressureSound } = usePressureSound(timeLeft);

  const handleCorrect = useCallback(() => {
    playSound("'correct'");
    incrementScore();
    nextWord();
  }, [playSound, incrementScore, nextWord]);

  const handlePass = useCallback(() => {
    playSound("'pass'");
    nextWord();
  }, [playSound, nextWord]);

  useEffect(() => {
    if (gameState === "'finished'") {
      onGameEnd(score);
      stopPressureSound();
    }
  }, [gameState, score, onGameEnd, stopPressureSound]);

  useEffect(() => {
    startGame();
    startTimer();
  }, [startGame, startTimer]);

  return {
    gameState,
    currentWord,
    score,
    timeLeft,
    handleCorrect,
    handlePass,
  };
};

