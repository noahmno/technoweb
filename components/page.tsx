'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl font-bold mb-6"
      >
        Hi, I'm <span className="text-sky-400">Noah</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-xl text-slate-300 max-w-2xl"
      >
        Engineering student & web developer focused on clean,
        modern and performant web experiences.
      </motion.p>
    </>
  )
}