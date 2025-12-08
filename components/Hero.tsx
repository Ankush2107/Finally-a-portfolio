"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin, Instagram, Download } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const Hero = () => {
  const socialLinks = [
    { icon: Github, label: "GitHub", href: portfolioData.social.github },
    { icon: Linkedin, label: "LinkedIn", href: portfolioData.social.linkedin },
    { icon: Instagram, label: "Instagram", href: portfolioData.social.instagram },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 pt-16 sm:pt-20 pb-12 sm:pb-20 relative overflow-hidden">
      {/* Orange Dots Background Pattern */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute top-0 right-0 w-full h-full z-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-10 right-10 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 opacity-40">
          <Image
            src="/orange_dots.png"
            alt="Orange dots pattern"
            fill
            className="object-contain"
            style={{ mixBlendMode: "multiply" }}
          />
        </div>
        <div className="absolute bottom-20 left-10 w-48 h-48 sm:w-64 sm:h-64 opacity-35">
          <Image
            src="/orange_dots.png"
            alt="Orange dots pattern"
            fill
            className="object-contain"
            style={{ mixBlendMode: "multiply" }}
          />
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 sm:space-y-6 order-2 lg:order-1"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            >
              Hey there!{" "}
              <motion.span
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="inline-block"
              >
                👋
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
              >
                I&apos;m {portfolioData.personal.name}, {portfolioData.personal.title}
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-base sm:text-lg md:text-xl opacity-90 max-w-2xl"
            >
              {portfolioData.personal.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-wrap gap-3 sm:gap-4"
            >
              <motion.a
                href="#contact"
                onClick={(e) => handleScrollTo(e, "#contact")}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-white/10 hover:bg-white/20 rounded-lg backdrop-blur-sm transition-all border border-white/20"
              >
                <span>Let&apos;s Talk</span>
                <motion.svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                >
                  <path
                    d="M6 12L10 8L6 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </motion.a>
              <motion.a
                href="#projects"
                onClick={(e) => handleScrollTo(e, "#projects")}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-white/10 hover:bg-white/20 rounded-lg backdrop-blur-sm transition-all border border-white/20"
              >
                View My Work
              </motion.a>
            </motion.div>

            {/* Social Links and CV Download - Icon Only Row Layout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="flex flex-wrap gap-2 sm:gap-3"
            >
              <motion.a
                href={portfolioData.personal.cvLink}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3, type: "spring" }}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-all border border-white/20"
                title="Download CV"
                aria-label="Download CV"
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Download size={18} className="sm:w-5 sm:h-5" />
                </motion.div>
              </motion.a>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4 + index * 0.1, type: "spring", stiffness: 100 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-all border border-white/20"
                  title={social.label}
                  aria-label={social.label}
                >
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <social.icon size={18} className="sm:w-5 sm:h-5" />
                  </motion.div>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex items-center justify-center order-1 lg:order-2 mb-6 lg:mb-0"
          >
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.05 }}
              className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl"
            >
              <Image
                src="/myprofile.jpg"
                alt={`${portfolioData.personal.name} Profile`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 640px) 192px, (max-width: 768px) 256px, (max-width: 1024px) 288px, 320px"
              />
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

