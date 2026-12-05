import React from "react";

export function KevinDzakyWordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 80"
      fill="none"
      {...props}
    >
      <text
        x="50%"
        y="55%"
        dominantBaseline="middle"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-mono), monospace, system-ui, sans-serif"
        fontWeight="800"
        fontSize="36"
        letterSpacing="0.2em"
      >
        DIFVO ERZA
      </text>
    </svg>
  );
}

export function getWordmarkSVG(color: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 80" fill="none"><text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" fill="${color}" font-family="monospace, system-ui, sans-serif" font-weight="800" font-size="36" letter-spacing="0.2em">DIFVO ERZA</text></svg>`;
}
