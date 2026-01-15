import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const QWERTY_LAYOUT = [
  ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
  ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
  ['CapsLock', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'Enter'],
  ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'Shift'],
  ['Space']
];

const AZERTY_LAYOUT = [
  ['²', '&', 'é', '"', "'", '(', '-', 'è', '_', 'ç', 'à', ')', '=', 'Backspace'],
  ['Tab', 'a', 'z', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '^', '$', '*'],
  ['CapsLock', 'q', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'ù', 'Enter'],
  ['Shift', 'w', 'x', 'c', 'v', 'b', 'n', ',', ';', ':', '!', 'Shift'],
  ['Space']
];

interface KeyboardProps {
  activeKey?: string;
  targetKey?: string;
  layout?: 'qwerty' | 'azerty';
}

export const Keyboard: React.FC<KeyboardProps> = ({ activeKey, targetKey, layout = 'qwerty' }) => {
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const currentLayout = layout === 'azerty' ? AZERTY_LAYOUT : QWERTY_LAYOUT;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => setPressedKey(e.key.toLowerCase());
    const handleKeyUp = () => setPressedKey(null);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const getKeyWidth = (key: string) => {
    switch (key) {
      case 'Backspace': return 'w-24';
      case 'Tab': return 'w-16';
      case 'CapsLock': return 'w-20';
      case 'Enter': return 'w-24';
      case 'Shift': return 'w-28';
      case 'Space': return 'w-96';
      default: return 'w-12';
    }
  };

  return (
    <div className="flex flex-col gap-1 p-4 glass rounded-2xl select-none">
      {currentLayout.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1 justify-center">
          {row.map((key) => {
            const isActive = pressedKey === key.toLowerCase() || (key === 'Space' && pressedKey === ' ');
            const isTarget = targetKey?.toLowerCase() === key.toLowerCase() || (key === 'Space' && targetKey === ' ');

            return (
              <motion.div
                key={key}
                animate={isActive ? { scale: 0.95, y: 2 } : { scale: 1, y: 0 }}
                className={cn(
                  "h-12 flex items-center justify-center rounded-md border text-sm font-medium transition-colors",
                  getKeyWidth(key),
                  isActive 
                    ? "bg-brand-primary text-white border-brand-primary shadow-lg shadow-brand-primary/20" 
                    : isTarget
                      ? "bg-brand-secondary/20 text-brand-secondary border-brand-secondary animate-pulse"
                      : "bg-white/5 border-white/10 text-white/60"
                )}
              >
                {key === 'Space' ? '' : key}
              </motion.div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
