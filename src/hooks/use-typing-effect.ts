"use client";

import { useState, useEffect } from 'react';

/**
 * A custom hook that creates a typing effect for a given string.
 * @param text The full text to be typed out.
 * @param speed The speed of typing in milliseconds per character.
 * @param start A boolean to control when the effect starts.
 * @returns The portion of the text that has been "typed" so far.
 */
export function useTypingEffect(
  text: string,
  speed: number = 50,
  start: boolean = true
): string {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    if (!start || !text) {
      return;
    }

    setDisplayedText(''); 
    let i = 0;
    const intervalId = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(intervalId);
      }
    }, speed);

    return () => clearInterval(intervalId);
  }, [text, speed, start]);

  return displayedText;
}
