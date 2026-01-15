import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface TypingAreaProps {
  targetText: string;
  userInput: string;
  currentIndex: number;
}

export const TypingArea: React.FC<TypingAreaProps> = ({ targetText, userInput, currentIndex }) => {
  return (
    <div className="w-full max-w-4xl p-8 glass rounded-3xl min-h-[200px] flex items-center justify-center relative overflow-hidden">
      {/* Decorative background flare */}
      <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-brand-primary/50 to-transparent" />
      
      <div className="text-3xl font-mono leading-relaxed tracking-wider text-center flex flex-wrap justify-center gap-x-1">
        {targetText.split('').map((char, index) => {
          let state: 'pending' | 'correct' | 'incorrect' | 'active' = 'pending';
          
          if (index < userInput.length) {
            state = userInput[index] === targetText[index] ? 'correct' : 'incorrect';
          } else if (index === currentIndex) {
            state = 'active';
          }

          return (
            <span
              key={index}
              className={cn(
                "transition-all duration-200 border-b-2",
                state === 'pending' && "text-white/20 border-transparent",
                state === 'correct' && "text-correct border-transparent",
                state === 'incorrect' && "text-incorrect bg-incorrect/10 border-transparent rounded-sm px-0.5",
                state === 'active' && "text-white border-brand-primary animate-pulse"
              )}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          );
        })}
      </div>
    </div>
  );
};
