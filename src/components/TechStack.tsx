"use client";

import { motion } from "framer-motion";

export default function TechStack() {
  const stack = [
    {
      category: "Languages",
      items: ["Python", "Java", "C/C++", "TypeScript"],
    },
    {
      category: "Backend",
      items: ["Django", "Flask", "Ruby on Rails", "REST", "GraphQL"],
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MySQL"],
    },
    {
      category: "Cloud & Infra",
      items: ["Docker", "AWS", "GCP"],
    },
  ];

  return (
    <section id="tech" className="relative py-32 px-8 max-w-6xl mx-auto overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-10 blur-[150px] rounded-full -top-40 -left-40"></div>
      <div className="absolute w-[500px] h-[500px] bg-blue-600 opacity-10 blur-[150px] rounded-full -bottom-40 -right-40"></div>

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl font-semibold mb-16 text-center 
                   bg-gradient-to-r from-purple-400 to-blue-400 
                   bg-clip-text text-transparent relative z-10"
      >
        Tech Stack
      </motion.h2>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
        className="grid md:grid-cols-2 gap-10 relative z-10"
      >
        {stack.map((group, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            className="backdrop-blur-md bg-white/5 
                       p-8 rounded-2xl 
                       border border-white/10 
                       hover:border-purple-400 
                       hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]
                       transition duration-300"
          >
            <h3 className="text-xl font-semibold mb-6 text-purple-300">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-3">
              {group.items.map((item, i) => (
                <span
                  key={i}
                  className="px-4 py-2 text-sm 
                             bg-white/5 
                             border border-white/10 
                             rounded-full 
                             hover:border-purple-400 
                             hover:shadow-[0_0_15px_rgba(168,85,247,0.6)]
                             transition"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}