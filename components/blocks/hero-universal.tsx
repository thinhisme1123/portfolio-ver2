"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function HeroUniversal() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
      {/* Badge */}
      <motion.div 
        className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm font-medium text-white/90 backdrop-blur-md mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <span className="relative flex h-2 w-2 mr-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
        Available for new projects
      </motion.div>

      {/* Heading */}
      <motion.h1 
        className="max-w-5xl text-6xl md:text-[7rem] leading-tight font-black tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white via-purple-200 to-indigo-400"
        style={{ filter: "drop-shadow(0 0 20px rgba(167, 139, 250, 0.3))" }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      >
        Trần Phạm Gia Thịnh
      </motion.h1>

      {/* Subtitle */}
      <motion.p 
        className="max-w-2xl text-lg text-white/80 sm:text-xl md:text-2xl mb-10 leading-relaxed font-light"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
      >
        Creative Professional & Digital Strategist.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div 
        className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button 
            size="lg" 
            className="w-full sm:w-auto rounded-full bg-white text-black hover:bg-white/90 font-medium h-12 px-8"
            onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View My Work
          </Button>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button 
            size="lg" 
            variant="outline" 
            className="w-full sm:w-auto rounded-full border border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-md bg-transparent h-12 px-8"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Let&apos;s Talk
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
