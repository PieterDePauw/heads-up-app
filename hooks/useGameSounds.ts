import { useEffect, useState, useCallback, useRef } from "react"

const SOUNDS = {
  pass: "'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pass-def-oTQFJIi5rTk7tn8MSVAs1kFWOwbvra.mp3'",
  correct: "'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/correct-def-L3OA4FujUYu0rsL7srFZfu2WjdYHUb.mp3'",
  pressure: "'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/countdown-pressure-def-GJpUjSQkPZiqpUrTUqaICY5ATLvBM6.mp3'",
  timeUp: "'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/countdown-timeup-def-VlVGQ5XFFJniA1SCKhtm9Ns7xsDEfv.mp3'",
};

type SoundType = keyof typeof SOUNDS;

export const useGameSounds = () => {
  const audioRefs = useRef<{ [key in SoundType]?: HTMLAudioElement }>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    Object.entries(SOUNDS).forEach(([key, url]) => {
      const audio = new Audio(url);
      audio.preload = "'auto'";
      audio.load();
      audioRefs.current[key as SoundType] = audio;
    });
    setIsLoaded(true);
  }, []);

  const playSound = useCallback((sound: SoundType) => {
    if (!isLoaded) return;
    const audio = audioRefs.current[sound];
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch((err) => console.error(`Failed to play sound: ${sound}`, err));
    } else {
      console.warn(`Sound not loaded: ${sound}`);
    }
  }, [isLoaded]);

  const stopSound = useCallback((sound: SoundType) => {
    if (!isLoaded) return;
    const audio = audioRefs.current[sound];
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    } else {
      console.warn(`Sound not loaded: ${sound}`);
    }
  }, [isLoaded]);

  const cleanupSounds = useCallback(() => {
    Object.values(audioRefs.current).forEach(audio => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
      }
    });
    audioRefs.current = {};
  }, []);

  return { playSound, stopSound, cleanupSounds };
};

