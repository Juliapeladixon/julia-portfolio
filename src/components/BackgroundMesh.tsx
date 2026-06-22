"use client";

import { motion } from "framer-motion";

export default function BackgroundMesh() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#0d1117]" />
      <motion.div
        className="absolute -right-32 top-0 h-[500px] w-[500px] rounded-full bg-[#14b8a6]/5 blur-[120px]"
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -left-20 bottom-0 h-[400px] w-[400px] rounded-full bg-[#2dd4bf]/5 blur-[100px]"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
