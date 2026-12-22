
"use client";

import { useState, useEffect } from "react";
import { ParticleCanvas } from "@/hooks/particle";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const titles = [
  "Java Full Stack Developer",
  "Java Backend Developer",
  "Microservices Developer",
  "Cloud Application Developer",
];

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen relative overflow-hidden bg-black"
    >
      <ParticleCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.1,
              duration: 1,
              ease: "easeOut",
            }}
            className="relative group w-full lg:w-1/2"
          >
            {/* Name */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl md:text-2xl font-semibold text-content/90 mb-4"
            >
              {"Hi, I'm M Kartikeya Datta"}
            </motion.p>

            {/* Animated Professional Title */}
            <motion.h1
              key={titles[index]}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
              }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold
              bg-gradient-to-r from-primary via-secondary to-tertiary
              bg-clip-text text-transparent mb-6 min-h-[3em]"
            >
              {titles[index]}
            </motion.h1>

            {/* Professional Summary */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.8,
                duration: 0.8,
                ease: "easeOut",
              }}
              className="text-lg md:text-xl text-content/80 mb-8 leading-relaxed"
            >
              I am a Java Full Stack Developer with experience designing
              and developing scalable enterprise applications using Java 17,
              Spring Boot, Microservices, React.js, and Angular.

              I specialize in building secure RESTful APIs, event-driven
              systems, and cloud-native applications using AWS, Google Cloud
              Platform, Apache Kafka, Docker, and Kubernetes.

              My technical interests also include Generative AI, Spring AI,
              LLM integration, and Retrieval-Augmented Generation (RAG).
              I am passionate about developing secure, reliable, and
              high-performance software solutions.
            </motion.p>

            {/* Contact Button */}
            <motion.a
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px 0 rgba(0,0,0,0.1)",
                transition: { duration: 0.1 },
              }}
              whileTap={{ scale: 0.95 }}
              className="relative inline-flex items-center justify-center
              overflow-hidden px-8 py-4 rounded-full bg-surface
              border border-white/10 hover:border-primary/30
              transition-all group"
              href="mailto:kartikeyadatta3@gmail.com?subject=Software%20Development%20Opportunity&body=Hi%20Kartikeya%2C"
              rel="noopener noreferrer"
            >
              <span
                className="relative z-10 text-content/90
                group-hover:text-primary transition-colors
                font-bold font-mono"
              >
                {"Let's Connect"}
              </span>

              <div
                className="absolute inset-0 rounded-full bg-gradient-to-r
                from-primary/10 to-tertiary/10 opacity-0
                group-hover:opacity-100 transition-opacity duration-300"
              />
            </motion.a>
          </motion.div>

          {/* Profile Image Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.1,
              duration: 1.5,
              ease: "easeOut",
            }}
            className="relative w-full lg:w-1/2"
            style={{ y }}
          >
            <div className="relative w-full aspect-square group">

              {/* Animated Background Glow */}
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "easeInOut",
                  repeatType: "mirror",
                }}
                className="absolute inset-0 rounded-3xl bg-gradient-to-r
                from-primary/30 via-secondary/30
                to-tertiary/30 opacity-50"
              />

              {/* Floating Image */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration: 6,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
                className="relative w-full aspect-square rounded-3xl
                overflow-hidden border border-white/10
                bg-surface backdrop-blur-sm"
              >
                <Image
                  src="/projects/me.jpeg"
                  alt="M Kartikeya Datta - Java Full Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover scale-110 group-hover:scale-100
                  transition-transform duration-500"
                />

                {/* Image Overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-t
                  from-black/80 via-black/10 to-transparent"
                />

                {/* Profile Card Text */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="absolute bottom-8 left-8 right-8"
                >
                  <div className="text-2xl font-bold text-white">
                    Java Full Stack Developer

                    <motion.span
                      className="block text-lg md:text-xl bg-gradient-to-r
                      from-primary to-secondary
                      bg-clip-text text-transparent"
                      animate={{
                        backgroundPosition: ["0% 50%", "100% 50%"],
                      }}
                      transition={{
                        duration: 3,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "mirror",
                      }}
                      style={{
                        backgroundSize: "200% 200%",
                      }}
                    >
                      Building Scalable Cloud-Native Applications
                    </motion.span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
