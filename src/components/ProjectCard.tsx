"use client";

import { motion } from "framer-motion";

type Project = {
  title: string;
  tech: string;
  bullets: string[];
  link?: string;
};

export default function ProjectCard({
  title,
  tech,
  bullets,
  link,
}: Project) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0 },
      }}
      className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition duration-300"
    >
      <h3 className="text-2xl font-semibold mb-3">
        {title}
      </h3>

      <p className="text-gray-400 mb-4">
        {tech}
      </p>

      <ul className="text-gray-300 space-y-2 mb-4">
        {bullets.map((item, index) => (
          <li key={index}>• {item}</li>
        ))}
      </ul>

      {link && (
        <a
          href={link}
          target="_blank"
          className="text-purple-400 hover:text-purple-300 transition"
        >
          View Project →
        </a>
      )}
    </motion.div>
  );
}