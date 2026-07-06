"use client"

import { motion } from "framer-motion"

export function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      {/* 3D-like Glowing Orb 1 */}
      <motion.div
        animate={{
          y: [0, -50, 0],
          x: [0, 30, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] opacity-60 mix-blend-multiply dark:mix-blend-screen"
        style={{ transformOrigin: "center" }}
      />
      
      {/* 3D-like Glowing Orb 2 */}
      <motion.div
        animate={{
          y: [0, 70, 0],
          x: [0, -40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[120px] opacity-50 mix-blend-multiply dark:mix-blend-screen"
      />

      {/* 3D-like Glowing Orb 3 */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          x: [0, 50, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        className="absolute -bottom-32 left-1/2 w-[800px] h-[400px] bg-cyan-300/20 rounded-full blur-[100px] opacity-40 mix-blend-multiply dark:mix-blend-screen"
      />

      {/* Grid Pattern overlay for depth */}
      <div className="absolute inset-0 bg-[url('/images/pattern.svg')] opacity-[0.03] dark:opacity-[0.05]" />
    </div>
  )
}
