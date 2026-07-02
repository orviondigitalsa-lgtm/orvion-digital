"use client";

import { motion } from "framer-motion";

export default function BackgroundGlow() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 150, -100, 0],
          y: [0, -120, 80, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 18,
          ease: "linear",
        }}
        className="absolute left-20 top-40 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/10 blur-[140px]"
      />

      <motion.div
        animate={{
          x: [0, -150, 100, 0],
          y: [0, 120, -100, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 22,
          ease: "linear",
        }}
        className="absolute right-20 bottom-20 h-[600px] w-[600px] rounded-full bg-yellow-500/10 blur-[170px]"
      />
    </>
  );
}