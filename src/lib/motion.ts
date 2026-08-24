export const easeOut = [0.23, 1, 0.32, 1] as const;
export const easeMove = [0.77, 0, 0.175, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, transform: "translateY(12px)", filter: "blur(4px)" },
  visible: {
    opacity: 1,
    transform: "translateY(0px)",
    filter: "blur(0px)",
    transition: { duration: 0.48, ease: easeOut },
  },
};

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
};
