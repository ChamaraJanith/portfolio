export const textVariant = (delay = 0) => ({
  hidden: {
    y: 28,
    opacity: 0,
  },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 90,
      damping: 18,
      delay,
    },
  },
});

export const fadeIn = (direction = "", type = "tween", delay = 0, duration = 0.65) => ({
  hidden: {
    x: direction === "left" ? 48 : direction === "right" ? -48 : 0,
    y: direction === "up" ? 42 : direction === "down" ? -42 : 0,
    opacity: 0,
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type,
      delay,
      duration,
      ease: [0.22, 1, 0.36, 1],
    },
  },
});

export const zoomIn = (delay = 0, duration = 0.55) => ({
  hidden: {
    scale: 0.9,
    opacity: 0,
  },
  show: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "tween",
      delay,
      duration,
      ease: [0.22, 1, 0.36, 1],
    },
  },
});

export const slideIn = (direction = "left", type = "tween", delay = 0, duration = 0.75) => ({
  hidden: {
    x: direction === "left" ? "-40px" : direction === "right" ? "40px" : 0,
    y: direction === "up" ? "40px" : direction === "down" ? "-40px" : 0,
    opacity: 0,
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type,
      delay,
      duration,
      ease: [0.22, 1, 0.36, 1],
    },
  },
});

export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});
