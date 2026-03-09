"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-8 text-center overflow-hidden">
      
      {/* Glow Background */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-10 blur-[150px] rounded-full -bottom-40 left-1/2 -translate-x-1/2"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-3xl mx-auto"
      >
        <h2 className="text-4xl font-semibold mb-6 
                       bg-gradient-to-r from-purple-400 to-blue-400 
                       bg-clip-text text-transparent">
          Let’s Build Something Impactful
        </h2>

        <p className="text-gray-400 text-lg mb-10">
          I'm currently open to Software Engineering opportunities.
          If you're building meaningful systems and need a backend-focused engineer,
          let's connect.
        </p>

        <div className="flex justify-center gap-6 flex-wrap">
          
          {/* Email Button */}
          <a
            href="mailto:masonnguyen.ln@gmail.com"
            className="px-8 py-3 rounded-full 
                       bg-purple-600 
                       hover:bg-purple-500 
                       transition 
                       shadow-[0_0_25px_rgba(168,85,247,0.5)]"
          >
            Email Me
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/mason-ln-nguyen/"
            target="_blank"
            className="px-8 py-3 rounded-full 
                       border border-white/20 
                       hover:border-purple-400 
                       hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] 
                       transition"
          >
            LinkedIn
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/nhatlinh300401"
            target="_blank"
            className="px-8 py-3 rounded-full 
                       border border-white/20 
                       hover:border-purple-400 
                       hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] 
                       transition"
          >
            GitHub
          </a>

        </div>
      </motion.div>
    </section>
  );
}