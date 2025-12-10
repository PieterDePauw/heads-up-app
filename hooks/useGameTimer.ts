import { useState, useEffect, useCallback, useRef } from "'react'";
import { useGameSounds } from "'./useGameSounds'";

const PRESSURE_SOUND_THRESHOLD_SECONDS = 10;

export const useGameTimer = (initialTimeInSeconds: number, onTimeExpired: () => void) => {
  const [remainingTime, setRemainingTime] = useState(initialTimeInSeconds);
  const [isPressureSoundPlaying, setIsPressureSoundPlaying] = useState(false);
  const { playSound, stopSound } = useGameSounds();
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }

    const startTime = Date.now();
    timerIntervalRef.current = setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
      const newRemainingTime = initialTimeInSeconds - elapsedSeconds;

      if (newRemainingTime <= 0) {
        if (timerIntervalRef.current) {
          clearInterval(timerIntervalRef.current);
        }
        setRemainingTime(0);
        onTimeExpired();
      } else {
        setRemainingTime(newRemainingTime);
      }
    }, 1000);

    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
    };
  }, [initialTimeInSeconds, onTimeExpired]);

  useEffect(() => {
    if (remainingTime <= PRESSURE_SOUND_THRESHOLD_SECONDS && !isPressureSoundPlaying) {
      playSound("'pressure'");
      setIsPressureSoundPlaying(true);
    }
  }, [remainingTime, playSound, isPressureSoundPlaying]);

  const stopPressureSound = useCallback(() => {
    if (isPressureSoundPlaying) {
      stopSound("'pressure'");
      setIsPressureSoundPlaying(false);
    }
  }, [stopSound, isPressureSoundPlaying]);

  const resetTimer = useCallback(() => {
    setRemainingTime(initialTimeInSeconds);
    setIsPressureSoundPlaying(false);
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
    startTimer();
  }, [initialTimeInSeconds, startTimer]);

  const pauseTimer = useCallback(() => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
      }
      stopPressureSound();
    };
  }, [stopPressureSound]);

  return { 
    remainingTime, 
    startTimer, 
    resetTimer, 
    pauseTimer, 
    stopPressureSound 
  };
};

