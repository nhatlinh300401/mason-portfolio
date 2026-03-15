"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-8 relative overflow-hidden pt-28 md:pt-20">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-20 top-20 left-20"></div>
      <div className="absolute w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-20 bottom-20 right-20"></div>

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-6xl font-bold mb-4 relative z-10"
          >
            Mason Nguyen
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-2xl mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent relative z-10"
          >
            Backend-Focused Software Engineer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="max-w-xl text-gray-300 mb-8 relative z-10"
          >
            Building scalable backend systems and optimizing
            performance-critical applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex gap-4 relative z-10"
          >
            <a
              href="#projects"
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg font-medium hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="/mason_resume_2025.pdf"
              target="_blank"
              className="px-6 py-3 border border-gray-500 rounded-lg hover:border-white transition"
            >
              View Resume
            </a>
          </motion.div>
        </div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-100 h-100 rounded-full overflow-hidden
                       border border-white/10
                       shadow-[0_0_60px_rgba(168,85,247,0.25)]"
          >
            <Image
              src="/mason_photo.png"
              alt="Mason Nguyen"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </div>

      
    </section>
  );
}