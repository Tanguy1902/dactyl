import { useState, useEffect, useCallback, useRef } from 'react';

export interface TypingStats {
  wpm: number;
  accuracy: number;
  errors: number;
  timeElapsed: number;
  isFinished: boolean;
}

export const useTypingEngine = (targetText: string) => {
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [errors, setErrors] = useState(0);
  const [correctChars, setCorrectChars] = useState(0);
  
  const timerRef = useRef<number | null>(null);
  const [timeElapsed, setTimeElapsed] = useState(0);

  const reset = useCallback(() => {
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setErrors(0);
    setCorrectChars(0);
    setTimeElapsed(0);
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const handleKeyDown = useCallback((key: string) => {
    if (endTime) return;

    // Ignore special keys like Shift, Control, etc.
    if (key.length > 1 && key !== 'Backspace' && key !== 'Enter') return;

    if (!startTime) {
      setStartTime(Date.now());
      timerRef.current = window.setInterval(() => {
        setStartTime(prev => {
          if (prev) setTimeElapsed(Math.floor((Date.now() - prev) / 1000));
          return prev;
        });
      }, 1000);
    }

    if (key === 'Backspace') {
      setUserInput(prev => prev.slice(0, -1));
      return;
    }

    const nextChar = targetText[userInput.length];
    
    if (key === nextChar) {
      setCorrectChars(prev => prev + 1);
    } else {
      setErrors(prev => prev + 1);
    }

    const newInput = userInput + key;
    setUserInput(newInput);

    if (newInput.length >= targetText.length) {
      setEndTime(Date.now());
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [userInput, targetText, startTime, endTime]);

  useEffect(() => {
    reset();
  }, [targetText, reset]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      handleKeyDown(e.key);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyDown]);

  const calculateStats = (): TypingStats => {
    const durationInMinutes = timeElapsed / 60 || 1/60;
    const wpm = Math.round((userInput.length / 5) / durationInMinutes);
    const accuracy = userInput.length > 0 
      ? Math.round(((userInput.length - errors) / userInput.length) * 100) 
      : 100;

    return {
      wpm,
      accuracy: Math.max(0, accuracy),
      errors,
      timeElapsed,
      isFinished: userInput.length >= targetText.length && targetText.length > 0
    };
  };

  return {
    userInput,
    stats: calculateStats(),
    reset,
    currentIndex: userInput.length
  };
};
