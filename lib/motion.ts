export const cinematicEase = [0.22, 1, 0.36, 1] as const;

export function fadeUpTransition(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: cinematicEase, delay },
  };
}
