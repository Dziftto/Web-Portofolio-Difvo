export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const SPRING_LAYOUT = {
  type: "spring" as const,
  stiffness: 320,
  damping: 32,
};

export const SPRING_PRESS = {
  type: "spring" as const,
  stiffness: 400,
  damping: 25,
};
