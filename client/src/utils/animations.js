// Fade in from below, used as sections and cards scroll into view
export const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const staggerContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
