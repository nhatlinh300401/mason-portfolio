"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "Discovery Portal",
      tech: "Django · PostgreSQL · Docker",
      bullets: [
        "Reduced API latency by 30%",
        "Improved site speed by 50%",
        "Maintained 99.9% uptime",
      ],
    },
    {
      title: "Lowell Observatory System",
      tech: "Flask · React · SQL",
      bullets: [
        "Designed 4-server architecture",
        "Handled 10K+ monthly observations",
        "Built scalable SQL logging system",
      ],
      link: "https://github.com/nhatlinh300401/Empyrean.git",
    },
    {
      title: "KPI Dashboard",
      tech: "Python · Django · Plotly",
      bullets: [
        "Reduced manual reporting time by 40%",
        "Optimized job runtimes by 25%",
        "Built interactive analytics dashboard",
      ],
    },
  ];

  return (
    <section
      id="projects"
      className="py-32 px-8 max-w-6xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-semibold mb-16 text-center"
      >
        Projects
      </motion.h2>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        className="grid md:grid-cols-2 gap-10"
      >
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </motion.div>
    </section>
  );
}