"use client";

import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const Technologies = () => {
  const techCategories = [
    {
      title: "Front-end",
      tech: portfolioData.technologies.frontend,
    },
    {
      title: "Back-end",
      tech: portfolioData.technologies.backend,
    },
    {
      title: "Design tools",
      tech: portfolioData.technologies.design,
    },
    {
      title: "Workflow & Productivity",
      tech: portfolioData.technologies.workflow,
    },
  ];

  const aboutText = portfolioData.about;

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-sm opacity-80 mb-8"
        >
          Technologies, topics, or tools that I worked with
        </motion.p>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            {techCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1, duration: 0.6, type: "spring", stiffness: 100 }}
                whileHover={{ x: 5 }}
                className="cursor-default"
              >
                <motion.h2
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.1 }}
                  className="text-xl font-semibold mb-2"
                >
                  {category.title}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="text-sm opacity-80"
                >
                  {category.tech}
                </motion.p>
              </motion.div>
            ))}

            <motion.a
              href={portfolioData.social.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-sm opacity-80 hover:opacity-100 transition-opacity"
            >
              <motion.div
                whileHover={{ rotate: [0, -15, 15, -15, 0] }}
                transition={{ duration: 0.5 }}
              >
                <Github size={16} />
              </motion.div>
              <span>GitHub Profile</span>
            </motion.a>
          </div>

          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, type: "spring" }}
              className="text-base leading-relaxed"
            >
              {aboutText[0].split("feel")[0]}
              <motion.em
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                className="font-semibold inline-block"
              >
                feel
              </motion.em>
              {aboutText[0].split("feel")[1]}
            </motion.p>
            <div className="space-y-4">
              {aboutText.slice(1).map((text, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    delay: 0.2 + index * 0.1,
                    duration: 0.6,
                    type: "spring",
                    stiffness: 100,
                  }}
                  whileHover={{ x: 5 }}
                  className="text-base leading-relaxed opacity-90 cursor-default"
                >
                  {text}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technologies;

