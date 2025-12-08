"use client";

import { motion } from "framer-motion";
import Image from "next/image";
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
    <section id="about" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 relative overflow-hidden">
      {/* Orange Dots Background Pattern */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="absolute top-1/2 right-10 -translate-y-1/2 w-52 h-52 sm:w-72 sm:h-72 md:w-96 md:h-96 opacity-10 pointer-events-none"
      >
        <Image
          src="/orange_dots.png"
          alt="Orange dots pattern"
          fill
          className="object-contain"
          style={{ mixBlendMode: "multiply" }}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs sm:text-sm opacity-80 mb-6 sm:mb-8"
        >
          Technologies, topics, or tools that I worked with
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
          <div className="space-y-6 sm:space-y-8">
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
                  className="text-lg sm:text-xl font-semibold mb-2"
                >
                  {category.title}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="text-xs sm:text-sm opacity-80 leading-relaxed"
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
              className="flex items-center gap-2 text-xs sm:text-sm opacity-80 hover:opacity-100 transition-opacity"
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

          <div className="space-y-4 sm:space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, type: "spring" }}
              className="text-sm sm:text-base leading-relaxed"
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
            <div className="space-y-3 sm:space-y-4">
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
                  className="text-sm sm:text-base leading-relaxed opacity-90 cursor-default"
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

