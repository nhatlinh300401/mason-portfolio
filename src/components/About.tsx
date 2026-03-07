"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative py-32 px-8 max-w-4xl mx-auto overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute w-[400px] h-[400px] bg-blue-600 opacity-10 blur-[140px] rounded-full -top-40 right-0"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative z-10"
      >
        <h2
          className="text-4xl font-semibold mb-10
          bg-gradient-to-r from-purple-400 to-blue-400
          bg-clip-text text-transparent"
        >
          About Me
        </h2>

        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
          
          <p>
            I'm a software engineer focused on backend development,
            building scalable systems and high-performance APIs.
            I enjoy solving problems related to distributed systems,
            data processing, and system reliability.
          </p>

          <p>
            My recent work includes building production systems with
            Django, PostgreSQL, and Docker, improving API latency,
            optimizing database performance, and supporting real-world
            applications with thousands of users.
          </p>

          <p>
            I'm particularly interested in backend infrastructure,
            system architecture, and building reliable platforms that
            can scale as products grow.
          </p>

        </div>
      </motion.div>
    </section>
  );
}