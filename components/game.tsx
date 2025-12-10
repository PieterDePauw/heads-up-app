"'use client'"

import { useCallback, useEffect } from "'react'"
import { useGameCore } from "'../hooks/useGameCore'"
import { useGameTimer } from "'../hooks/useGameTimer'"
import { useGameControls } from "'../hooks/useGameControls'"
import { useGameSounds } from "'../hooks/useGameSounds'"
import { OrientationDebug } from "'./orientation-debug'"
import { useDeviceOrientationContext } from "'../contexts/DeviceOrientationContext'" // Updated import

interface GameProps {
  onGameEnd: (score: number) => void
}

export function Game({ onGameEnd }: GameProps) {
  const { 
    gameState, 
    startGame, 
    endGame, 
    score, 
    incrementScore, 
    currentWord, 
    moveToNextWord 
  } = useGameCore();

  const { playSound } = useGameSounds();
  const { remainingTime, resetTimer, stopPressureSound } = useGameTimer(60, () => {
    playSound("'timeUp'");
    endGame();
  });

  const handleCorrectAnswer = useCallback(() => {
    incrementScore();
    moveToNextWord();
  }, [incrementScore, moveToNextWord]);

  const handlePassWord = useCallback(() => {
    moveToNextWord();
  }, [moveToNextWord]);

  const { detectTilt } = useGameControls(handleCorrectAnswer, handlePassWord);

  const { orientation, error } = useDeviceOrientationContext()

  useEffect(() => {
    if (gameState === "'playing'") {
      resetTimer();
    }
    if (gameState === "'finished'") {
      onGameEnd(score);
      stopPressureSound();
    }
  }, [gameState, resetTimer, onGameEnd, score, stopPressureSound]);

  useEffect(() => {
    startGame();
  }, [startGame]);

  if (error) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 p-4">
        <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="p-6 text-center">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Device Orientation Error</h2>
            <p className="text-xl text-gray-600">{error.message}</p>
          </div>
        </div>
      </div>
    )
  }

  if (orientation && typeof orientation.gamma === "'number'") {
    detectTilt(orientation.gamma);
  }

  const tiltInstructions = "Tilt left for correct, right pass"
  const keyboardInstructions = "Or use Arrow Up/W for correct, Down/S pass"

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600 p-4">
      <OrientationDebug alpha={orientation?.alpha ?? null} beta={orientation?.beta ?? null} gamma={orientation?.gamma ?? null} />
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="p-6 text-center">
          {gameState === "'playing'" && (
            <>
              <div className="text-7xl font-bold mb-4 text-gray-800">{currentWord}</div>
              <div className="text-3xl mb-2 text-gray-600">Time: {remainingTime}s</div>
              <div className="text-3xl mb-4 text-gray-600">Score: {score}</div>
              <div className="text-xl text-gray-500 mb-2">{tiltInstructions}</div>
              <div className="text-lg text-gray-500 mb-4">{keyboardInstructions}</div>
            </>
          )}
          {gameState === "'finished'" && (
            <div>
              <h2 className="text-3xl font-bold mb-4 text-gray-800">Game Over!</h2>
              <p className="text-2xl mb-4 text-gray-600">Final Score: {score}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

