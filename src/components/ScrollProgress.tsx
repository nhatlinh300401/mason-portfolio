"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 h-[3px] w-full bg-gradient-to-r from-purple-400 to-blue-400 shadow-[0_0_10px_rgba(168,85,247,0.7)] origin-left z-[9999]"
    />
  );
}