"use client";

import { motion } from "motion/react";
import React, { useEffect, useState } from "react";

const GLYPHS = "abcdefghijklmnopqrstuvwxyz0123456789-_/\\*#+~";

interface FlickerTextProps {
  text: string;
  className?: string;
}

export function FlickerText({ text, className = "" }: FlickerTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isFlickering, setIsFlickering] = useState(true);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 8;
    setIsFlickering(true);

    const interval = setInterval(() => {
      frame++;
      if (frame >= totalFrames) {
        setDisplayText(text);
        setIsFlickering(false);
        clearInterval(interval);
      } else {
        const progress = frame / totalFrames;
        const scrambled = text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < progress * text.length) return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("");
        setDisplayText(scrambled);
      }
    }, 24);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <motion.span
      initial={{ opacity: 0.5, filter: "blur(2px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      transition={{ duration: 0.18 }}
      className={`inline-block transition-colors duration-150 ${
        isFlickering ? "text-neutral-900 dark:text-white" : ""
      } ${className}`}
    >
      {displayText}
    </motion.span>
  );
}
