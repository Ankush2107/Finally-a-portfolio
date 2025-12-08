"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolio";

const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [currentText, setCurrentText] = useState(0);

  const texts = [
    "Hello👋",
    `This is ${portfolioData.personal.name.split(" ")[0]}`,
    "Welcome to my portfolio",
  ];

  useEffect(() => {
    const timers = [
      setTimeout(() => setCurrentText(1), 1500), // Show "Hello" for 1.5s
      setTimeout(() => setCurrentText(2), 3000), // Show "This is Ankush" for 1.5s
      setTimeout(() => {
        setCurrentText(3); // Hide all text
        setTimeout(() => onComplete(), 500); // Wait for fade out, then complete
      }, 4500), // Show "Welcome to my portfolio" for 1.5s
    ];

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {currentText < 3 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[antiquewhite]"
        >
          <motion.div className="text-center relative">
            <AnimatePresence mode="wait">
              {currentText === 0 && (
                <motion.h1
                  key="hello"
                  initial={{ opacity: 0, y: 30, scale: 0.5, rotateX: -90 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1, 
                    rotateX: 0,
                  }}
                  exit={{ 
                    opacity: 0, 
                    y: -30, 
                    scale: 0.8,
                    rotateX: 90,
                  }}
                  transition={{ 
                    duration: 0.6,
                    type: "spring",
                    stiffness: 100,
                  }}
                  className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold text-black drop-shadow-lg px-4"
                >
                  Hello👋
                </motion.h1>
              )}
              {currentText === 1 && (
                <motion.h1
                  key="name"
                  initial={{ opacity: 0, y: 30, scale: 0.5, rotateX: -90 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1, 
                    rotateX: 0,
                  }}
                  exit={{ 
                    opacity: 0, 
                    y: -30, 
                    scale: 0.8,
                    rotateX: 90,
                  }}
                  transition={{ 
                    duration: 0.6,
                    type: "spring",
                    stiffness: 100,
                  }}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-black drop-shadow-lg px-4"
                >
                  {texts[1]}
                </motion.h1>
              )}
              {currentText === 2 && (
                <motion.h1
                  key="welcome"
                  initial={{ opacity: 0, y: 30, scale: 0.5, rotateX: -90 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1, 
                    rotateX: 0,
                  }}
                  exit={{ 
                    opacity: 0, 
                    y: -30, 
                    scale: 0.8,
                    rotateX: 90,
                  }}
                  transition={{ 
                    duration: 0.6,
                    type: "spring",
                    stiffness: 100,
                  }}
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-black px-4 sm:px-6 drop-shadow-lg"
                >
                  {texts[2]}
                </motion.h1>
              )}
            </AnimatePresence>
            
            {/* Optional: Add a subtle background animation */}
            <motion.div
              className="absolute inset-0 -z-10"
              animate={{
                background: [
                  "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
                  "radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)",
                  "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;

