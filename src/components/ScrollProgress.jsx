import { motion, useScroll, useSpring } from "motion/react";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-30 h-[3px] origin-left bg-gradient-to-r from-lavender via-royal to-fuchsia"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
