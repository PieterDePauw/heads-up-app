import { useState, useEffect, useCallback, useRef } from "'react'";
import { useGameSounds } from "'./useGameSounds'";

const TILT_CENTER_THRESHOLD = 20;
const TILT_LEFT_THRESHOLD = -TILT_CENTER_THRESHOLD;
const TILT_RIGHT_THRESHOLD = TILT_CENTER_THRESHOLD;

type TiltAction = "'none'" | "'correct'" | "'pass'";
type TiltZone = "'center'" | "'left'" | "'right'";

export const useGameControls = (onCorrectAnswer: () => void, onPassWord: () => void) => {
  const [lastTiltZone, setLastTiltZone] = useState<TiltZone>("'center'");
  const lastActionTimeRef = useRef(Date.now());
  const lastTiltActionRef = useRef<TiltAction>("'none'");

  const { playSound } = useGameSounds();

  const handleAction = useCallback((action: () => void, soundType: "'correct'" | "'pass'") => {
    const now = Date.now();
    if (now - lastActionTimeRef.current > 500) { // 500ms debounce
      playSound(soundType);
      action();
      lastActionTimeRef.current = now;
    }
  }, [playSound]);

  const handleCorrectAnswer = useCallback(() => handleAction(onCorrectAnswer, "'correct'"), [handleAction, onCorrectAnswer]);
  const handlePassWord = useCallback(() => handleAction(onPassWord, "'pass'"), [handleAction, onPassWord]);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.key === "'ArrowUp'" || event.key === "'w'") {
      handleCorrectAnswer();
    } else if (event.key === "'ArrowDown'" || event.key === "'s'") {
      handlePassWord();
    }
  }, [handleCorrectAnswer, handlePassWord]);

  useEffect(() => {
    window.addEventListener("'keydown'", handleKeyDown);
    return () => {
      window.removeEventListener("'keydown'", handleKeyDown);
    };
  }, [handleKeyDown]);

  const detectTilt = useCallback((gammaAngle: number | null | undefined) => {
    if (gammaAngle === null || gammaAngle === undefined) return;

    let currentTiltZone: TiltZone = "'center'";

    if (gammaAngle <= TILT_LEFT_THRESHOLD) {
      currentTiltZone = "'left'";
    } else if (gammaAngle >= TILT_RIGHT_THRESHOLD) {
      currentTiltZone = "'right'";
    }

    if (currentTiltZone !== lastTiltZone) {
      if (currentTiltZone === "'center'") {
        if (lastTiltZone === "'left'") {
          handleCorrectAnswer();
        } else if (lastTiltZone === "'right'") {
          handlePassWord();
        }
      }
      setLastTiltZone(currentTiltZone);
    }
  }, [lastTiltZone, handleCorrectAnswer, handlePassWord]);

  return { detectTilt };
};

