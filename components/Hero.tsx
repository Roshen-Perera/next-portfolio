"use client";

import React, { useEffect, useState } from "react";
import SectionReveal from "./SectionReveal";
import { motion } from "framer-motion";

const titles = [
  "AI Engineer",
  "Full-Stack Developer",
  "Machine Learning Architect",
  "Creative Technologist",
];

const Hero = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charIndex < current.length) {
            setCharIndex((c) => c + 1);
          } else {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          if (charIndex > 0) {
            setCharIndex((c) => c - 1);
          } else {
            setIsDeleting(false);
            setTitleIndex((i) => (i + 1) % titles.length);
          }
        }
      },
      isDeleting ? 40 : 80,
    );
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, titleIndex]);

  return (
    <div>
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-16">
        <div className="max-w-4xl mx-auto text-center z-10">
          <SectionReveal>
            <motion.p
              className="text-sm font-mono text-primary tracking-widest uppercase mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Welcome to my universe
            </motion.p>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight mb-6">
              <span className="gradient-text text-glow-blue">Alex Chen</span>
            </h1>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <div className="h-10 flex items-center justify-center mb-8">
              <span className="text-xl sm:text-2xl font-light text-muted-foreground">
                {titles[titleIndex].slice(0, charIndex)}
              </span>
              <span className="w-[2px] h-6 bg-primary ml-1 animate-pulse-glow" />
            </div>
          </SectionReveal>

          <SectionReveal delay={0.3}>
            <p className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              Building intelligent systems at the intersection of AI and elegant
              engineering. Passionate about pushing boundaries in machine
              learning and software architecture.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.4}>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="#projects"
                className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-medium text-sm box-glow-blue hover:scale-105 transition-transform duration-300"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-8 py-3 rounded-lg neon-border text-foreground font-medium text-sm hover:box-glow-blue hover:scale-105 transition-all duration-300"
              >
                Get in Touch
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default Hero;
